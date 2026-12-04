import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { DinosaurPageDictionary } from "@/i18n/types";
import { Badge } from "@/components/ui/Badge";
import { HumanScaleFigure } from "@/components/ui/HumanScaleFigure";
import { SauropodIllustration } from "@/components/ui/SauropodIllustration";

interface DinosaurHeroSectionProps {
  locale: Locale;
  content: DinosaurPageDictionary["hero"];
}

export function DinosaurHeroSection({
  locale,
  content,
}: DinosaurHeroSectionProps) {
  return (
    <section id="overview" className="bg-cm-bg pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] text-cm-text-muted"
        >
          <Link href={`/${locale}`} className="hover:text-cm-accent">
            {content.breadcrumbs[0]}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{content.breadcrumbs[1]}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-cm-text">
            {content.breadcrumbs[2]}
          </span>
        </nav>

        {/* Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {content.badges.map((badge) => (
            <Badge key={badge} variant="outline" className="font-mono text-[10px]">
              {badge}
            </Badge>
          ))}
        </div>

        {/* Title + Description + Inline Stats */}
        <div className="mt-4 grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h1 className="text-4xl leading-[1.06] font-black tracking-tight text-cm-text sm:text-5xl lg:text-6xl">
              <span className="block">{content.titleLine1}</span>
              <span className="block">{content.titleLine2}</span>
            </h1>
            <p className="mt-2 font-serif text-xs italic text-cm-text-muted">
              {content.scientificName}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm leading-7 text-cm-text-muted">
              {content.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-cm-border pt-4 sm:grid-cols-4">
              {content.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-xl font-extrabold text-cm-text sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-cm-text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Dinosaur Showcase Card */}
        <div className="mt-8 rounded-2xl border border-cm-border bg-cm-surface p-5 sm:p-8 lg:p-10">
          <div className="relative flex items-end justify-center gap-2 sm:gap-4">
            <div className="w-full max-w-3xl">
              <SauropodIllustration
                priority
                imageClassName="drop-shadow-[0_12px_18px_rgba(59,40,32,0.12)]"
              />
            </div>
            <div className="mb-1 shrink-0">
              <HumanScaleFigure className="!h-14 sm:!h-20 lg:!h-24" />
            </div>
          </div>

          <p className="mt-3 text-right font-mono text-[10px] tracking-wider text-cm-text-muted/85">
            {content.scaleNote}
          </p>
        </div>
      </div>

      {/* Sub-navigation Anchor Bar */}
      <div className="mt-10 border-y border-cm-border bg-cm-bg">
        <nav
          aria-label="Section navigation"
          className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-4 py-3.5 text-xs font-medium text-cm-text-muted sm:gap-8 sm:px-6"
        >
          {content.subNav.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`shrink-0 transition-colors hover:text-cm-accent ${
                idx === 1
                  ? "border-b-2 border-cm-accent pb-0.5 font-bold text-cm-text"
                  : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
