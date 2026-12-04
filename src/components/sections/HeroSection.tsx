import type { Locale } from "@/i18n/config";
import type { HomeDictionary } from "@/i18n/types";
import { Button } from "@/components/ui/Button";
import { HumanScaleFigure } from "@/components/ui/HumanScaleFigure";
import { SauropodIllustration } from "@/components/ui/SauropodIllustration";
import { SpecimenTag } from "@/components/ui/SpecimenTag";

interface HeroSectionProps {
  locale: Locale;
  content: HomeDictionary["hero"];
}

const RULER_TICKS = Array.from({ length: 12 }, (_, idx) => idx);

export function HeroSection({ locale, content }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex flex-col justify-between overflow-hidden bg-cm-bg bg-hero-layers lg:min-h-[calc(100vh-72px)]"
    >
      {/* Full-bleed Right-Cropped Dinosaur Layer (iPad Landscape & Desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute top-1/2 left-[48%] w-[88vw] -translate-y-[44%] xl:left-[46.5%] xl:w-[91vw]">
          <div className="relative w-full">
            <SauropodIllustration
              priority
              imageClassName="drop-shadow-[0_14px_20px_rgba(59,40,32,0.12)]"
            />

            {/* Human scale figure locked to the dinosaur's feet baseline */}
            <div className="absolute bottom-[4%] left-[5.5%] z-20 h-[33%]">
              <HumanScaleFigure className="!h-full w-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Specimen Card (iPad Landscape & Desktop) */}
      <SpecimenTag
        headerLeft={content.specimenHeaderLeft}
        headerRight={content.specimenHeaderRight}
        code={content.specimenCode}
        label={content.specimenLabel}
        meta={content.specimenMeta}
        className="pointer-events-auto absolute top-6 right-10 z-30 hidden w-52 rotate-[2deg] lg:block xl:top-8 xl:right-14 xl:w-60"
      />

      {/* Right-edge Vertical Geological / Height Ruler (iPad Landscape & Desktop) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-3 z-30 hidden flex-col items-end lg:flex xl:top-14 xl:right-5"
      >
        <span className="font-mono text-[9px] tracking-widest text-cm-text-muted/80">
          {content.rulerTop}
        </span>
        <div className="relative mt-2 flex h-[300px] flex-col items-end justify-between border-r border-cm-border pr-2 xl:h-[360px]">
          {RULER_TICKS.map((tick) => (
            <span
              key={tick}
              className={`block h-px bg-cm-border ${
                tick % 3 === 0 ? "w-2.5" : "w-1.5"
              }`}
            />
          ))}
          <span className="absolute top-6 -right-[4.5px] h-2 w-2 rounded-full bg-cm-accent" />
        </div>
        <span className="mt-2 font-mono text-[9px] tracking-widest text-cm-text-muted/80">
          {content.rulerBottom}
        </span>
        <span className="mt-2.5 font-mono text-[10px] tracking-wider text-cm-text-muted/85">
          {content.scaleNote}
        </span>
      </aside>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-10 pb-6 sm:px-6 sm:pt-14 lg:px-10 lg:py-16">
        <div className="w-full lg:w-[46%]">
          <p className="font-mono text-[10px] font-medium tracking-[0.12em] text-cm-text-muted sm:text-[11px] sm:tracking-[0.14em]">
            {content.kicker}
          </p>

          <h1 className="mt-4 text-4xl leading-[1.08] font-black tracking-tight text-cm-text sm:mt-5 sm:text-6xl lg:text-[3.35rem] xl:text-[4.25rem]">
            <span className="block">{content.titleLine1}</span>
            <span className="block">{content.titleLine2}</span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-cm-text-muted sm:mt-6">
            <span className="block">{content.descriptionLine1}</span>
            <span className="block">{content.descriptionLine2}</span>
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Button
              href={`/${locale}/dinosaur#skeleton`}
              variant="primary"
              className="w-full px-6 py-3 sm:w-auto"
            >
              <span>{content.primaryCta}</span>
              <span aria-hidden="true">→</span>
            </Button>
            <Button
              href="#timeline"
              variant="outline"
              className="w-full border-cm-text/50 bg-white/60 px-6 py-3 sm:w-auto"
            >
              {content.secondaryCta}
            </Button>
          </div>

          {/* Mobile & iPad Portrait Half-Body Cropped Dinosaur Stage */}
          <div className="relative mt-10 -mr-4 overflow-hidden sm:-mr-6 md:mt-12 lg:hidden">
            <SpecimenTag
              headerLeft={content.specimenHeaderLeft}
              headerRight={content.specimenHeaderRight}
              code={content.specimenCode}
              label={content.specimenLabel}
              meta={content.specimenMeta}
              className="relative z-20 mr-4 ml-auto mb-3 w-48 rotate-[2deg] sm:mr-6 sm:w-56"
            />

            <div className="relative w-[166%] sm:w-[162%] md:w-[158%]">
              <SauropodIllustration
                priority
                imageClassName="drop-shadow-[0_12px_16px_rgba(59,40,32,0.12)]"
              />
              <div className="absolute bottom-[4%] left-[5.5%] z-20 h-[33%]">
                <HumanScaleFigure className="!h-full w-auto" />
              </div>
            </div>

            <p className="mt-3 pr-4 text-right font-mono text-[10px] tracking-wider text-cm-text-muted/85 sm:pr-6">
              {content.scaleNote}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Cue */}
      <div className="relative z-20 pt-2 pb-5 text-center sm:pb-6">
        <a
          href="#timeline"
          className="inline-block font-mono text-[10px] font-medium tracking-[0.22em] text-cm-text-muted/85 transition-colors hover:text-cm-accent"
        >
          {content.scrollCue}
        </a>
      </div>
    </section>
  );
}
