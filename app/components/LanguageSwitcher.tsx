"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Languages } from "lucide-react";
import {
  localeCookie,
  localeInfo,
  localePath,
  locales,
  splitPath,
  type Locale,
} from "@/lib/i18n/config";

/** Remembers the choice, so unprefixed links keep the visitor in their language. */
function remember(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** The current page in every language, for the switcher's links. */
function useAlternates() {
  const { path } = splitPath(usePathname() || "/");
  return locales.map((locale) => ({ locale, href: localePath(locale, path), ...localeInfo[locale] }));
}

/** Desktop: the current language, opening a list of all four. */
export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const options = useAlternates();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${label}: ${localeInfo[locale].name}`}
        className="nav-link gap-2 text-paper-soft transition-colors hover:text-paper"
      >
        <Languages size={20} aria-hidden />
        <span lang={localeInfo[locale].hreflang}>{localeInfo[locale].name}</span>
      </button>

      {open && (
        <ul
          id="language-menu"
          className="absolute end-0 top-full z-50 mt-2 min-w-48 border border-rule bg-panel py-2"
        >
          {options.map((option) => (
            <li key={option.locale}>
              <a
                href={option.href}
                hrefLang={option.hreflang}
                lang={option.hreflang}
                aria-current={option.locale === locale ? "true" : undefined}
                onClick={() => remember(option.locale)}
                className={`flex min-h-12 items-center px-5 transition-colors hover:bg-ground ${
                  option.locale === locale ? "text-signal" : "text-paper"
                }`}
              >
                {option.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Mobile menu: every language as a full-width link. */
export function LanguageList({ locale, label }: { locale: Locale; label: string }) {
  const options = useAlternates();
  return (
    <div className="mt-10">
      <p className="label">{label}</p>
      <ul className="mt-3 grid grid-cols-2 border-t border-rule">
        {options.map((option) => (
          <li key={option.locale} className="border-b border-rule">
            <a
              href={option.href}
              hrefLang={option.hreflang}
              lang={option.hreflang}
              aria-current={option.locale === locale ? "true" : undefined}
              onClick={() => remember(option.locale)}
              className={`item flex min-h-14 items-center ${option.locale === locale ? "text-signal" : ""}`}
            >
              {option.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
