import type { Metadata } from "next";
import PageIntro from "../../components/PageIntro";
import Closing from "../../components/Closing";
import { linkFor } from "@/lib/projects";
import { github, site } from "@/lib/site";
import { absoluteUrl, pageMetadata, siteNameFor } from "@/lib/metadata";
import { jsonLd, personId } from "@/lib/schema";
import { fill, getDictionary, localeInfo, localizedProjects, resolveLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/about",
    title: t.about.title,
    absoluteTitle: true,
    description: t.about.description,
    siteName: siteNameFor(t),
    imageAlt: t.meta.ogAlt,
  });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  const numbers = { repos: github.repos, stars: github.stars, handle: site.handle };

  /** ProfilePage pointing at the site's Person (declared in the layout). */
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${absoluteUrl(locale, "/about")}#profilepage`,
    url: absoluteUrl(locale, "/about"),
    name: t.about.title,
    description: t.about.description,
    inLanguage: localeInfo[locale].hreflang,
    mainEntity: { "@id": personId },
  };

  const mostStarred = localizedProjects(locale)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 4);

  const facts: { term: string; detail: string; href?: string }[] = [
    { term: t.about.facts.basedIn, detail: t.meta.location },
    { term: t.about.facts.github, detail: fill(t.about.facts.githubDetail, numbers), href: site.links.github },
    { term: t.about.facts.focus, detail: t.about.facts.focusDetail },
    { term: t.about.facts.clients, detail: "Upwork", href: site.links.upwork },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profileSchema)} />

      <PageIntro title={t.about.heading} />

      <section aria-label={t.about.bioLabel} className="wrap pb-24 md:pb-32">
        <div className="grid gap-14 border-t border-rule pt-12 md:grid-cols-12 md:gap-8">
          <div className="lead space-y-6 md:col-span-7">
            <p>
              <span className="text-paper">{t.about.p1Lead}</span> {t.about.p1Rest}
            </p>
            <p>{fill(t.about.p2, numbers)}</p>
            <p>
              {t.about.p3Before}
              {mostStarred.map((project, i) => (
                <span key={project.slug}>
                  {i > 0 && (i === mostStarred.length - 1 ? t.about.listLast : t.about.listSep)}
                  <a href={linkFor(project)} target="_blank" rel="noreferrer" className="link text-paper">
                    {project.title}
                  </a>{" "}
                  ({project.stars})
                </span>
              ))}
              {t.about.p3After}
            </p>
          </div>

          <dl className="md:col-span-4 md:col-start-9">
            {facts.map((fact) => (
              <div key={fact.term} className="border-b border-rule py-5 first:pt-0">
                <dt className="label">{fact.term}</dt>
                <dd className="mt-1.5">
                  {fact.href ? (
                    <a href={fact.href} target="_blank" rel="noreferrer" className="link">
                      {fact.detail}
                    </a>
                  ) : (
                    fact.detail
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="tone-light">
        <div className="wrap py-20 md:py-28">
          <h2 id="principles-heading" className="title max-w-[20ch]">
            {t.about.principlesHeading}
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-14">
            {t.about.principles.map((principle) => (
              <li key={principle.title} className="border-t border-paper pt-6">
                <h3 className="item">{principle.title}</h3>
                <p className="mt-3 max-w-md text-paper-soft">{principle.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="stack-heading" className="border-t border-rule">
        <div className="wrap py-20 md:py-28">
          <h2 id="stack-heading" className="title">{t.about.stackHeading}</h2>
          <dl className="mt-12 border-t border-rule">
            {t.about.stack.map((group) => (
              <div key={group.discipline} className="grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-8">
                <dt className="item md:col-span-4">{group.discipline}</dt>
                <dd className="text-paper-soft md:col-span-8">{group.tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Closing t={t} title={t.about.closingTitle} />
    </>
  );
}
