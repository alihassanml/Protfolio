import Link from "next/link";
import type { Metadata } from "next";
import Hero from "../components/Hero";
import CapabilityStory, { type StoryChapter } from "../components/CapabilityStory";
import FeaturedProject from "../components/FeaturedProject";
import ProjectRows from "../components/ProjectRows";
import Closing from "../components/Closing";
import { linkFor } from "@/lib/projects";
import { github } from "@/lib/site";
import { pageMetadata, siteNameFor } from "@/lib/metadata";
import {
  fill,
  getDictionary,
  localePath,
  localizedFeatured,
  localizedProjects,
  resolveLocale,
} from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  // The home page is the layout's own segment, so its title is absolute.
  return pageMetadata({
    locale,
    path: "/",
    title: t.meta.siteTitle,
    absoluteTitle: true,
    shareTitle: t.meta.shareTitle,
    description: t.home.description,
    siteName: siteNameFor(t),
    imageAlt: t.meta.ogAlt,
  });
}

/** Which projects prove each capability chapter, in chapter order. */
const proofSlugs = [
  ["yolo11-face-emotion-detection", "smoking-detection-yolo11", "sign-language-detection"],
  ["phynxa", "voice-ai-deepseek", "adaptive-llm-chat"],
  ["agentic-ai-stock-analysis", "researchmind-ai", "knowledge-graph-rag"],
];

export default async function Page({ params }: PageProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const t = getDictionary(locale);
  const all = localizedProjects(locale);

  const chapters: StoryChapter[] = t.story.chapters.map((chapter, i) => ({
    title: chapter.title,
    body: chapter.body,
    proof: proofSlugs[i].flatMap((slug, n) => {
      const project = all.find((p) => p.slug === slug);
      return project ? [{ name: project.title, href: linkFor(project), note: chapter.notes[n] }] : [];
    }),
  }));

  const numbers = { repos: github.repos, stars: github.stars };

  return (
    <>
      <Hero copy={t.hero} contactHref={localePath(locale, "/contact")} />

      <FeaturedProject copy={t.phynxa} />

      <CapabilityStory heading={t.story.heading} chapters={chapters} demoLabels={t.story.demoLabels} />

      {/* Selected work */}
      <section id="work" aria-labelledby="work-heading" className="tone-light scroll-mt-20">
        <div className="wrap py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-heading" className="title max-w-[16ch]">
              {t.home.workHeading}
            </h2>
            <Link href={localePath(locale, "/projects")} className="btn btn-line">
              {fill(t.home.allProjects, { n: all.length })}{" "}
              <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </div>
          <div className="mt-12">
            <ProjectRows items={localizedFeatured(locale)} categoryLabels={t.categories} />
          </div>
        </div>
      </section>

      {/* Record */}
      <section aria-label={t.home.recordLabel} className="border-t border-rule">
        <div className="wrap py-20 md:py-28">
          <p className="title max-w-[26ch] text-paper-mute">
            {t.home.record.map((part, i) =>
              part.strong ? (
                <span key={i} className="text-paper">
                  {fill(part.text, numbers)}
                </span>
              ) : (
                <span key={i}>{fill(part.text, numbers)}</span>
              ),
            )}
          </p>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="tone-light">
        <div className="wrap py-20 md:py-28">
          <h2 id="process-heading" className="title">{t.home.processHeading}</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.home.process.map((step, i) => (
              <li key={step.title} className="border-t border-paper pt-6">
                <h3 className="item">
                  <span className="text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span> {step.title}
                </h3>
                <p className="mt-3 text-paper-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Closing t={t} />
    </>
  );
}
