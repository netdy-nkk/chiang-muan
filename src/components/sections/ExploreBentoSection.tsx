import type { Locale } from "@/i18n/config";
import type { HomeDictionary } from "@/i18n/types";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SauropodIllustration } from "@/components/ui/SauropodIllustration";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SPECIMEN_TILES = Array.from({ length: 9 }, (_, i) => i);

interface ExploreBentoSectionProps {
  locale: Locale;
  content: HomeDictionary["explore"];
}

export function ExploreBentoSection({
  locale,
  content,
}: ExploreBentoSectionProps) {
  return (
    <section
      id="explore"
      className="border-t border-cm-border/70 bg-cm-bg py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index={content.index}
          title={content.title}
          rightSlot={
            <a
              href="#field-notes"
              className="text-xs font-semibold text-cm-text-muted transition-colors hover:text-cm-accent"
            >
              {content.jumpLink}
            </a>
          }
        />

        {/* Responsive Bento Grid: 1 col (phone) → 2 cols (iPad portrait) → 12 cols (iPad landscape/desktop) */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Row 1 Left: Large Sauropod Anatomy Card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-cm-border bg-cm-surface p-5 sm:col-span-2 sm:p-6 lg:col-span-8">
            <div className="mx-auto w-full max-w-lg py-2">
              <SauropodIllustration />
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-cm-text sm:text-2xl">
                  {content.anatomyTitle}
                </h3>
                <p className="mt-1 text-xs text-cm-text-muted">
                  {content.anatomySubtitle}
                </p>
              </div>
              <Button
                href={`/${locale}/dinosaur#skeleton`}
                variant="icon"
                aria-label={content.anatomyTitle}
                className="shrink-0"
              >
                →
              </Button>
            </div>
          </article>

          {/* Row 1 Right: Specimen Matrix Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-cm-border bg-cm-surface p-5 sm:p-6 lg:col-span-4">
            <div>
              <p className="font-mono text-2xl font-extrabold text-cm-text">
                {content.specimenCount}
              </p>
              <p className="mt-0.5 text-xs text-cm-text-muted">
                {content.specimenSubtitle}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {SPECIMEN_TILES.map((tile) => {
                const isFeatured = tile === 4;
                return (
                  <div
                    key={tile}
                    className={`flex aspect-square items-center justify-center rounded-lg border font-mono text-[10px] ${
                      isFeatured
                        ? "border-cm-accent bg-cm-accent/15 font-bold text-cm-accent"
                        : "border-cm-border bg-cm-surface-alt/60 text-cm-text-muted/60"
                    }`}
                  >
                    #{String(tile + 1).padStart(2, "0")}
                  </div>
                );
              })}
            </div>
          </article>

          {/* Row 2 Card 1: Location Image Placeholder */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-cm-border bg-cm-surface p-4 lg:col-span-4">
            <MediaPlaceholder
              aspectClass="aspect-[4/3]"
              caption={content.siteCaption}
            />
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs font-bold text-cm-text">
                {content.siteTitle}
              </span>
              <span className="font-mono text-[10px] text-cm-text-muted">
                {content.siteTag}
              </span>
            </div>
          </article>

          {/* Row 2 Card 2: Solid Accent Highlight Card */}
          <article className="flex flex-col justify-between rounded-2xl bg-cm-accent p-5 text-white sm:p-6 lg:col-span-4">
            <span className="font-mono text-[11px] tracking-widest text-white/75 uppercase">
              {content.visitKicker}
            </span>
            <div className="my-5 sm:my-6">
              <h3 className="text-2xl leading-tight font-extrabold sm:text-3xl">
                {content.visitTitleLine1}
                <br />
                {content.visitTitleLine2}
              </h3>
            </div>
            <a
              href="#visit"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 transition-opacity hover:opacity-100"
            >
              {content.visitLink}
              <span aria-hidden="true">→</span>
            </a>
          </article>

          {/* Row 2 Card 3: Editorial Story Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-cm-border bg-cm-surface p-5 sm:p-6 lg:col-span-4">
            <span className="font-mono text-[11px] tracking-widest text-cm-text-muted uppercase">
              {content.storyKicker}
            </span>
            <div className="my-4 sm:my-5">
              <h3 className="text-base leading-snug font-bold text-cm-text sm:text-lg">
                {content.storyTitle}
              </h3>
              <p className="mt-2 text-xs leading-6 text-cm-text-muted">
                {content.storyDescription}
              </p>
            </div>
            <a
              href="#field-notes"
              className="text-xs font-semibold text-cm-accent hover:underline"
            >
              {content.storyLink}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
