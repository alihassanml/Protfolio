import type { Metadata } from "next";
import PageIntro from "@/app/components/PageIntro";
import ProjectsExplorer from "@/app/components/ProjectsExplorer";
import FeaturedProject from "@/app/components/FeaturedProject";
import Closing from "@/app/components/Closing";
import { linkFor } from "@/lib/projects";
import { github, site } from "@/lib/site";
import { absoluteUrl, pageMetadata, siteNameFor } from "@/lib/metadata";
import { jsonLd, personId } from "@/lib/schema";
import { fill, getDictionary, localeInfo, localizedProjects, resolveLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/projects",
    title: t.projectsPage.title,
    shareTitle: t.projectsPage.shareTitle,
    description: t.projectsPage.description,
    siteName: siteNameFor(t),
    imageAlt: t.meta.ogAlt,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/projects">) {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  const items = localizedProjects(locale);

  /** ItemList so each project can surface as its own result. */
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.projectsPage.listName,
    description: t.projectsPage.description,
    url: absoluteUrl(locale, "/projects"),
    inLanguage: localeInfo[locale].hreflang,
    author: { "@id": personId },
    numberOfItems: items.length,
    itemListElement: items.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: project.blurb,
      url: linkFor(project),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(itemListSchema)} />

      <PageIntro title={t.projectsPage.heading}>
        <p>
          {fill(t.projectsPage.introBefore, {
            open: items.filter((p) => p.repo).length,
            repos: github.repos,
          })}
          <a href={site.links.github} target="_blank" rel="noreferrer" className="link text-paper">
            {t.projectsPage.introLink}
          </a>
          {t.projectsPage.introAfter}
        </p>
      </PageIntro>

      <FeaturedProject copy={t.phynxa} />

      <section aria-label={t.projectsPage.indexLabel} className="border-t border-rule">
        <div className="wrap pb-24 pt-20 md:pb-32 md:pt-28">
          <ProjectsExplorer
            items={items}
            categoryLabels={t.categories}
            labels={{ all: t.projectsPage.all, filter: t.projectsPage.filterLabel, showing: t.projectsPage.showing }}
          />
        </div>
      </section>

      <Closing t={t} title={t.projectsPage.closingTitle} />
    </>
  );
}
