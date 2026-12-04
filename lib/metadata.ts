import type { Metadata } from "next";
import { site } from "./site";
import { defaultLocale, localeInfo, localePath, locales, type Locale } from "./i18n/config";
import type { Dictionary } from "./i18n/dictionaries/en";

/** Site name in one language, e.g. "Ali Hassan, KI-Ingenieur". */
export const siteNameFor = (t: Dictionary) => `${t.meta.name}, ${t.meta.role}`;

/** Absolute URL of `path` in `locale`. */
export const absoluteUrl = (locale: Locale, path: string) =>
  `${site.url}${localePath(locale, path) === "/" ? "" : localePath(locale, path)}`;

/**
 * hreflang map for one page: every language version, plus x-default pointing
 * at English for visitors whose language isn't offered.
 */
export function languageAlternates(path: string) {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[localeInfo[locale].hreflang] = absoluteUrl(locale, path);
  languages["x-default"] = absoluteUrl(defaultLocale, path);
  return languages;
}

type PageMeta = {
  locale: Locale;
  /** Locale-free path, e.g. "/projects". */
  path: string;
  /** Shown in the tab, run through the layout's title template unless `absoluteTitle`. */
  title: string;
  absoluteTitle?: boolean;
  /** Used for social cards; defaults to `title`. */
  shareTitle?: string;
  description: string;
  /** Site name in this language, e.g. "Ali Hassan, KI-Ingenieur". */
  siteName: string;
  /** Alt text for the share image, in this language. */
  imageAlt: string;
};

/**
 * Per-page metadata in one language. Next.js replaces (not merges) a parent's
 * `openGraph` and `twitter` objects, so every page restates the shared fields.
 */
export function pageMetadata({
  locale,
  path,
  title,
  absoluteTitle,
  shareTitle,
  description,
  siteName,
  imageAlt,
}: PageMeta): Metadata {
  const social = shareTitle ?? title;
  const url = absoluteUrl(locale, path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      siteName,
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      title: social,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: imageAlt, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      site: `@${site.handle}`,
      creator: `@${site.handle}`,
      title: social,
      description,
      images: [{ url: "/twitter-image.png", alt: imageAlt }],
    },
  };
}
