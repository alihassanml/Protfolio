/**
 * Locales the site is published in. English is the default and keeps the
 * original, unprefixed URLs (/, /projects, ...); the others live under their
 * own prefix (/es, /ar, /de). The Proxy maps unprefixed URLs onto /en.
 */
export const locales = ["en", "es", "ar", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Cookie that remembers a language the visitor picked in the switcher. */
export const localeCookie = "NEXT_LOCALE";

export const localeInfo: Record<
  Locale,
  { name: string; dir: "ltr" | "rtl"; ogLocale: string; hreflang: string }
> = {
  en: { name: "English", dir: "ltr", ogLocale: "en_US", hreflang: "en" },
  es: { name: "Español", dir: "ltr", ogLocale: "es_ES", hreflang: "es" },
  ar: { name: "العربية", dir: "rtl", ogLocale: "ar_AR", hreflang: "ar" },
  de: { name: "Deutsch", dir: "ltr", ogLocale: "de_DE", hreflang: "de" },
};

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** The public path of `path` (always starting with "/") in `locale`. */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Splits a browser path into its locale and the locale-free page path. */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}`.replace(/\/$/, "") || "/" };
  }
  return { locale: defaultLocale, path: pathname || "/" };
}

/** Fills {name} placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
