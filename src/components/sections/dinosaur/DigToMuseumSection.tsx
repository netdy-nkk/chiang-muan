import type { DinosaurPageDictionary } from "@/i18n/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface DigToMuseumSectionProps {
  content: DinosaurPageDictionary["digProcess"];
}

export function DigToMuseumSection({ content }: DigToMuseumSectionProps) {
  return (
    <section id="dig-process" className="bg-cm-bg py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader index={content.index} title={content.title} />

        <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.steps.map((step, idx) => (
            <li key={`${step.title}-${idx}`} className="flex flex-col">
              <span className="font-mono text-2xl font-black text-cm-text-muted/70">
                {step.year}
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block h-px w-full bg-cm-border"
              />
              <h3 className="mt-3 text-base font-extrabold text-cm-text">
                {step.title}
              </h3>
              <p className="mt-1 min-h-[2.75rem] text-xs leading-6 text-cm-text-muted">
                {step.description}
              </p>
              <div className="mt-3">
                <MediaPlaceholder
                  aspectClass="aspect-[4/3]"
                  caption={step.photoCaption}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
