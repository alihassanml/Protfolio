import Link from "next/link";
import { profiles, site } from "@/lib/site";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";

export default function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const nav = [
    { href: "/", label: t.nav.home },
    { href: "/projects", label: t.nav.projects },
    { href: "/services", label: t.nav.services },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-rule">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="item">{t.meta.name}</p>
          <p className="mt-3 text-paper-soft">{t.common.footerLine}</p>
        </div>

        <ul className="flex flex-col md:col-span-3">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={localePath(locale, item.href)} className="nav-link text-paper-soft transition-colors hover:text-paper">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex flex-col md:col-span-3">
          {profiles.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="nav-link text-paper-soft transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap small flex flex-wrap justify-between gap-2 border-t border-rule py-8">
        <p>© {new Date().getFullYear()} {t.meta.name}</p>
        <p>{site.handle}</p>
      </div>
    </footer>
  );
}
