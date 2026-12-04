"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const pathname = usePathname();

  const buildLocaleHref = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const rest = pathname.replace(new RegExp(`^/${currentLocale}(?=/|$)`), "");
    return `/${targetLocale}${rest}`;
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-cm-border bg-cm-surface p-0.5 text-[11px] font-bold"
    >
      {LOCALES.map((locale) => {
        const isActive = locale === currentLocale;
        return (
          <Link
            key={locale}
            href={buildLocaleHref(locale)}
            hrefLang={locale}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
              isActive
                ? "bg-cm-accent text-white"
                : "text-cm-text-muted hover:text-cm-text"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
