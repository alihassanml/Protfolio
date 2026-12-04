import type { Metadata } from "next";
import PageIntro from "@/app/components/PageIntro";
import Closing from "@/app/components/Closing";
import { absoluteUrl, pageMetadata, siteNameFor } from "@/lib/metadata";
import { jsonLd, personId } from "@/lib/schema";
import { fill, getDictionary, localeInfo, resolveLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/services",
    title: t.services.title,
    shareTitle: t.services.shareTitle,
    description: t.services.description,
    siteName: siteNameFor(t),
    imageAlt: t.meta.ogAlt,
  });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  const pageUrl = absoluteUrl(locale, "/services");

  /** Service graph: what is on offer, provided by the site's Person. */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${pageUrl}#service`,
    name: t.services.shareTitle,
    url: pageUrl,
    description: t.services.description,
    inLanguage: localeInfo[locale].hreflang,
    areaServed: t.services.areaServed,
    serviceType: t.services.items.map((service) => service.title),
    provider: { "@id": personId },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema)} />

      <PageIntro title={t.services.heading}>
        <p>{fill(t.services.intro, { location: t.meta.location })}</p>
      </PageIntro>

      <section aria-label={t.services.sectionLabel} className="wrap pb-24 md:pb-32">
        <ol className="border-t border-rule">
          {t.services.items.map((service) => (
            <li key={service.title} className="grid gap-5 border-b border-rule py-12 md:grid-cols-12 md:gap-8 md:py-14">
              <h2 className="item md:col-span-5">{service.title}</h2>
              <div className="md:col-span-6 md:col-start-7">
                <p className="text-paper-soft">{service.body}</p>
                <p className="small mt-5">
                  <span className="text-paper-soft">{t.services.youGet}</span> {service.deliverables}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="formats-heading" className="tone-light">
        <div className="wrap py-20 md:py-28">
          <h2 id="formats-heading" className="title">{t.services.formatsHeading}</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.services.formats.map((format) => (
              <li key={format.name} className="border-t border-paper pt-6">
                <h3 className="item">{format.name}</h3>
                <p className="mt-3 text-paper-soft">{format.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing t={t} title={t.services.closingTitle} />
    </>
  );
}
