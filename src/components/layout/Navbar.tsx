"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { HomeDictionary } from "@/i18n/types";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

interface NavbarProps {
  locale: Locale;
  content: HomeDictionary["nav"];
}

export function Navbar({ locale, content }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const resolveHref = (href: string) => `/${locale}${href}`;

  const isItemActive = (href: string) => {
    if (href.includes("#")) return false;
    const full = resolveHref(href);
    return pathname === full;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cm-border/60 bg-cm-bg/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-10 lg:py-4">
        {/* Brand lockup */}
        <Link
          href={`/${locale}`}
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-cm-accent"
          />
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[8.5px] font-medium tracking-[0.16em] text-cm-text-muted uppercase sm:text-[9px]">
              {content.brandSub}
            </span>
            <span className="mt-0.5 text-sm font-black tracking-tight text-cm-text">
              {content.brand}
            </span>
          </span>
        </Link>

        {/* Desktop / iPad Landscape Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-xs font-medium text-cm-text-muted lg:flex lg:gap-8"
        >
          {content.items.map((item) => {
            const active = isItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={resolveHref(item.href)}
                aria-current={active ? "page" : undefined}
                className={`transition-colors hover:text-cm-accent ${
                  active ? "font-bold text-cm-accent" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher currentLocale={locale} />

          <Button
            href={`/${locale}/contact`}
            variant="primary"
            size="sm"
            className="hidden px-5 py-2.5 sm:inline-flex"
          >
            {content.cta}
          </Button>

          {/* Hamburger button for Mobile & iPad Portrait */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cm-border bg-cm-surface text-cm-text transition-colors hover:border-cm-accent hover:text-cm-accent cursor-pointer lg:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile / iPad Portrait Dropdown Drawer */}
      {menuOpen ? (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-cm-border/80 bg-cm-bg px-4 pt-3 pb-5 shadow-md sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-cm-border/60">
            {content.items.map((item) => {
              const active = isItemActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={resolveHref(item.href)}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-sm font-semibold transition-colors hover:text-cm-accent ${
                      active ? "text-cm-accent" : "text-cm-text"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 sm:hidden">
            <Button
              href={`/${locale}/contact`}
              variant="primary"
              className="w-full py-3"
              onClick={() => setMenuOpen(false)}
            >
              {content.cta}
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
