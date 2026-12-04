import Link from "next/link";
import type { Metadata } from "next";
import { lang } from "next/root-params";
import { getDictionary, isLocale, localePath, defaultLocale } from "@/lib/i18n";

async function currentLocale() {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = getDictionary(await currentLocale());
  return {
    title: t.notFound.metaTitle,
    robots: { index: false, follow: true },
  };
}

export default async function NotFound() {
  const locale = await currentLocale();
  const t = getDictionary(locale);
  return (
    <section className="wrap flex min-h-[65vh] flex-col justify-center py-24">
      <h1 className="display max-w-[14ch]">{t.notFound.heading}</h1>
      <p className="lead mt-6 max-w-lg">{t.notFound.body}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href={localePath(locale, "/")} className="btn btn-solid">{t.notFound.home}</Link>
        <Link href={localePath(locale, "/projects")} className="btn btn-line">{t.notFound.projects}</Link>
      </div>
    </section>
  );
}
