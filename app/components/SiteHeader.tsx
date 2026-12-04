"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localePath, splitPath, type Locale } from "@/lib/i18n/config";
import { LanguageList, LanguageMenu } from "./LanguageSwitcher";

type Labels = {
  menu: string;
  close: string;
  primaryNav: string;
  language: string;
  changeLanguage: string;
};

export default function SiteHeader({
  locale,
  name,
  homeLabel,
  links,
  labels,
}: {
  locale: Locale;
  name: string;
  homeLabel: string;
  /** Already in this locale's URLs. */
  links: { href: string; label: string }[];
  labels: Labels;
}) {
  const pathname = usePathname() || "/";
  const { path } = splitPath(pathname);
  const home = localePath(locale, "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu when the route changes, adjusted during render.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  /** Compares locale-free paths, so it works for /projects and /es/projects alike. */
  const isActive = (href: string) => {
    const target = splitPath(href).path;
    return target === "/" ? path === "/" : path.startsWith(target);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled && !open ? "border-rule bg-ground/80 backdrop-blur-md" : "border-transparent bg-ground"
      }`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href={home} className="wide nav-link shrink-0 text-xl font-semibold tracking-tight">
          {name}
        </Link>

        <div className="hidden items-center gap-8 lg:gap-10 md:flex">
          <nav aria-label={labels.primaryNav} className="flex items-center gap-8 lg:gap-10">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`nav-link whitespace-nowrap transition-colors ${
                  isActive(item.href) ? "text-signal" : "text-paper-soft hover:text-paper"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <LanguageMenu locale={locale} label={labels.changeLanguage} />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="nav-link -me-2 px-2 text-paper md:hidden"
        >
          {open ? labels.close : labels.menu}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={labels.primaryNav}
          className="fixed inset-x-0 bottom-0 top-20 z-50 overflow-y-auto bg-ground pb-10 md:hidden"
        >
          <div className="wrap pt-6">
            <ul>
              {[{ href: home, label: homeLabel }, ...links].map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`title block py-5 ${isActive(item.href) ? "text-signal" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageList locale={locale} label={labels.language} />
          </div>
        </nav>
      )}
    </header>
  );
}
