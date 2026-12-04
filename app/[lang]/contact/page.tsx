import type { Metadata } from "next";
import ContactForm from "@/app/components/ContactForm";
import { gmailHref, profiles, site, whatsappHref } from "@/lib/site";
import { absoluteUrl, pageMetadata, siteNameFor } from "@/lib/metadata";
import { jsonLd, personId, websiteId } from "@/lib/schema";
import { fill, getDictionary, localeInfo, resolveLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/contact",
    title: t.contact.title,
    shareTitle: t.contact.shareTitle,
    description: t.contact.description,
    siteName: siteNameFor(t),
    imageAlt: t.meta.ogAlt,
  });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  const whatsapp = whatsappHref(t.messages.whatsappGreeting);

  /** ContactPage pointing at the site's Person (declared in the layout). */
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${absoluteUrl(locale, "/contact")}#contactpage`,
    url: absoluteUrl(locale, "/contact"),
    name: t.contact.shareTitle,
    description: t.contact.description,
    inLanguage: localeInfo[locale].hreflang,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };

  const direct = [
    { label: t.contactRoutes.email, value: site.email, href: gmailHref(t.messages.emailSubject) },
    ...(whatsapp ? [{ label: t.contactRoutes.whatsapp, value: t.contactRoutes.whatsappDetail, href: whatsapp }] : []),
    { label: t.contactRoutes.call, value: t.contactRoutes.callDetail, href: site.links.calendly },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(contactSchema)} />

      <section className="wrap pb-24 pt-20 md:pb-32 md:pt-28">
        <h1 className="display max-w-[14ch]">{t.contact.heading}</h1>

        <div className="mt-14 grid gap-16 border-t border-rule pt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="lead max-w-md">{t.contact.lead}</p>

            <ul className="mt-10 border-t border-rule">
              {direct.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-6 transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="item block transition-colors group-hover:text-signal">{item.label}</span>
                      <span className="mt-1.5 block break-words text-paper-soft">{item.value}</span>
                    </span>
                    <span aria-hidden className="inline-block text-2xl transition-colors group-hover:text-signal rtl:-scale-x-100">↗</span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-10 text-paper-soft">{fill(t.contact.basedIn, { location: t.meta.location })}</p>

            <ul className="mt-4 flex flex-wrap gap-x-6 text-paper-soft">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.href} target="_blank" rel="noreferrer" className="link nav-link">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="tone-light -mx-5 px-5 py-10 md:mx-0 md:p-10 lg:col-span-6 lg:col-start-7">
            <ContactForm copy={t.contact.form} language={localeInfo[locale].hreflang} />
          </div>
        </div>
      </section>
    </>
  );
}
