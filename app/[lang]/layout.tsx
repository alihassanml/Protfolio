import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FloatingContact from "../components/FloatingContact";
import { site, gmailHref, whatsappHref } from "@/lib/site";
import { pageMetadata, siteNameFor } from "@/lib/metadata";
import { address, jsonLd, personId, sameAs, websiteId } from "@/lib/schema";
import {
  getDictionary,
  localeInfo,
  localePath,
  locales,
  resolveLocale,
  type Dictionary,
} from "@/lib/i18n";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Archivo has no Arabic glyphs; the browser falls back to this per character.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  return {
    // Defaults for any page that doesn't set its own (e.g. the 404).
    ...pageMetadata({
      locale,
      path: "/",
      title: t.meta.siteTitle,
      shareTitle: t.meta.shareTitle,
      description: t.meta.summary,
      siteName: siteNameFor(t),
      imageAlt: t.meta.ogAlt,
    }),
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteTitle, template: t.meta.titleTemplate },
    keywords: t.meta.keywords,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    applicationName: siteNameFor(t),
    category: "technology",
    verification: {
      google: "vQRJdUMkJO6VkfOc_Hpew0EeEWHKx2xFP1RtVYdPlmI",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b1f1d",
  colorScheme: "dark",
};

/** Person + WebSite graph, emitted on every page in that page's language.
 * Other pages refer to the Person by its @id rather than restating it. */
function siteSchema(t: Dictionary, lang: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: [site.handle, "Ali Hassan ML", "علي حسن"],
        url: site.url,
        jobTitle: t.meta.fullRole,
        description: t.meta.summary,
        email: `mailto:${site.email}`,
        address,
        knowsAbout: [
          "Artificial Intelligence",
          "Agentic AI",
          "Multi-Agent Systems",
          "AI Voice Agents",
          "Generative AI",
          "Large Language Models",
          "Retrieval Augmented Generation",
          "Knowledge Graphs",
          "Federated Learning",
          "LangChain",
          "LangGraph",
          "Pydantic AI",
          "Model Context Protocol",
          "AI Automation",
          "n8n",
          "Machine Learning",
          "Deep Learning",
          "Computer Vision",
          "YOLO Object Detection",
          "Natural Language Processing",
          "MLOps",
          "Data Science",
          "Python",
          "PyTorch",
          "TensorFlow",
          "FastAPI",
          "Next.js",
          "TypeScript",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: siteNameFor(t),
        description: t.meta.summary,
        publisher: { "@id": personId },
        inLanguage: lang,
      },
    ],
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  const { dir, hreflang } = localeInfo[locale];

  const links = [
    { href: localePath(locale, "/projects"), label: t.nav.work },
    { href: localePath(locale, "/services"), label: t.nav.services },
    { href: localePath(locale, "/about"), label: t.nav.about },
    { href: localePath(locale, "/contact"), label: t.nav.contact },
  ];

  return (
    <html
      lang={hreflang}
      dir={dir}
      className={`${archivo.variable} ${plexArabic.variable} ${plexMono.variable}`}
    >
      <body className="bg-ground text-paper antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteSchema(t, hreflang))} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2.5 focus:text-body focus:text-ground"
        >
          {t.common.skip}
        </a>
        <SiteHeader
          locale={locale}
          name={t.meta.name}
          homeLabel={t.nav.home}
          links={links}
          labels={{
            menu: t.common.menu,
            close: t.common.close,
            primaryNav: t.common.primaryNav,
            language: t.common.language,
            changeLanguage: t.common.changeLanguage,
          }}
        />
        <main id="main">{children}</main>
        <SiteFooter locale={locale} t={t} />
        <FloatingContact
          whatsappHref={whatsappHref(t.messages.whatsappGreeting)}
          gmailHref={gmailHref(t.messages.emailSubject)}
          whatsappLabel={t.floating.whatsapp}
          emailLabel={t.floating.email.replace("{email}", site.email)}
        />
      </body>
    </html>
  );
}
