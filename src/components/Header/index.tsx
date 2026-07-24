"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import {
  localeDirections,
  localeLabels,
  localeLanguageTags,
  locales,
  type Locale,
} from "@/src/lib/i18n";
import type { SiteCopy } from "@/src/lib/localized-content";
import { supportConfig } from "../../lib/support";

const localeShortLabels: Record<Locale, string> = {
  ar: "عربي",
  en: "EN",
  zh: "中文",
};

function persistLocalePreference(locale: Locale) {
  document.cookie = `konjed-locale=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function Header({
  copy,
  locale,
}: {
  copy: SiteCopy;
  locale: Locale;
}) {
  const [activeLocale, setActiveLocale] = useState(locale);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLocalePending, startLocaleTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    document.documentElement.dir = localeDirections[activeLocale];
    document.documentElement.lang = localeLanguageTags[activeLocale];
  }, [activeLocale]);

  const navItems = [
    { href: "/#home", label: copy.nav.home },
    { href: "/#about", label: copy.nav.about },
    { href: "/#gallery", label: copy.nav.gallery },
    { href: "/#faq", label: copy.nav.faq },
  ];

  function changeLocale(nextLocale: Locale) {
    setIsMenuOpen(false);
    setActiveLocale(nextLocale);
    persistLocalePreference(nextLocale);
    startLocaleTransition(() => router.refresh());
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border/80 bg-card/85 px-4 py-3 shadow-sm backdrop-blur-md">
        <Link
          href="/#home"
          className="flex items-center gap-3 text-lg font-bold tracking-tight text-foreground"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-accent-foreground">
            K
          </span>
          <span>Konjed</span>
        </Link>
        <ul className="hidden list-none items-center gap-1 rounded-full bg-muted/50 p-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-card hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div
          aria-label={copy.language.label}
          className="hidden items-center gap-1 rounded-full border border-border bg-background p-1 md:flex"
          role="group"
        >
          {locales.map((item) => (
            <button
              aria-label={localeLabels[item]}
              aria-pressed={activeLocale === item}
              className={`min-w-11 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                activeLocale === item
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              key={item}
              disabled={isLocalePending}
              onClick={() => changeLocale(item)}
              type="button"
            >
              {localeShortLabels[item]}
            </button>
          ))}
        </div>
        <Link
          href={supportConfig.href}
          className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition hover:bg-foreground md:inline-flex"
        >
          {copy.nav.support}
        </Link>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition hover:border-foreground md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          aria-label={
            isMenuOpen ? copy.language.closeMenu : copy.language.openMenu
          }
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span className="sr-only">
            {isMenuOpen ? copy.language.closeMenu : copy.language.openMenu}
          </span>
          <span className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-0.5 rounded-full bg-foreground transition ${
                isMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded-full bg-foreground transition ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded-full bg-foreground transition ${
                isMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
        {isMenuOpen ? (
          <div
            id="mobile-menu"
            className="absolute left-0 right-0 top-16 rounded-2xl border border-border bg-card p-2 shadow-xl md:hidden"
          >
            <ul className="list-none">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <div className="mt-1 rounded-xl px-4 py-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {copy.language.label}
                  </p>
                  <div
                    aria-label={copy.language.label}
                    className="grid grid-cols-3 gap-2"
                    role="group"
                  >
                    {locales.map((item) => (
                      <button
                        aria-label={localeLabels[item]}
                        aria-pressed={activeLocale === item}
                        className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${
                          activeLocale === item
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background text-foreground hover:border-foreground"
                        }`}
                        key={item}
                        disabled={isLocalePending}
                        onClick={() => changeLocale(item)}
                        type="button"
                      >
                        {localeShortLabels[item]}
                      </button>
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <Link
                  href={supportConfig.href}
                  className="mt-1 block rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {copy.nav.support}
                </Link>
              </li>
            </ul>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
