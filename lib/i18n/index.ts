import { notFound } from "next/navigation";
import { featuredOrder, projects, type Project } from "@/lib/projects";
import { isLocale, type Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import es from "./dictionaries/es";
import ar from "./dictionaries/ar";
import de from "./dictionaries/de";

export * from "./config";
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, es, ar, de };

export const getDictionary = (locale: Locale) => dictionaries[locale];

/** Narrows a route's `lang` param, rendering the 404 for anything unknown. */
export function resolveLocale(lang: string): Locale {
  if (!isLocale(lang)) notFound();
  return lang;
}

/** The project catalogue with titles and descriptions in `locale`. */
export function localizedProjects(locale: Locale): Project[] {
  const copy = dictionaries[locale].projects;
  return projects.map((project) => {
    const t = copy[project.slug];
    return t ? { ...project, title: t.title ?? project.title, blurb: t.blurb } : project;
  });
}

/** The home page's selected work, in `locale`. */
export function localizedFeatured(locale: Locale): Project[] {
  const all = localizedProjects(locale);
  return featuredOrder
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}
