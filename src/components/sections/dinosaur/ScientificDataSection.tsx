import type { DinosaurPageDictionary } from "@/i18n/types";
import { HumanScaleFigure } from "@/components/ui/HumanScaleFigure";
import { SauropodIllustration } from "@/components/ui/SauropodIllustration";

interface ScientificDataSectionProps {
  content: DinosaurPageDictionary["science"];
}

export function ScientificDataSection({ content }: ScientificDataSectionProps) {
  return (
    <section id="science" className="bg-cm-bg py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Specimen Data Table Card */}
        <div className="rounded-2xl border border-cm-border bg-cm-surface p-5 sm:p-6 lg:col-span-5">
          <p className="font-mono text-[10px] font-semibold tracking-widest text-cm-text-muted uppercase">
            {content.tableHeader}
          </p>

          <dl className="mt-4 divide-y divide-cm-border text-xs sm:text-sm">
            {content.specs.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-2.5"
              >
                <dt className="text-cm-text-muted">{row.label}</dt>
                <dd className="text-right font-semibold text-cm-text">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Scientific Overview & Scale Card */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <p className="font-mono text-xs font-medium tracking-widest text-cm-text-muted uppercase">
            {content.index}
          </p>

          <h2 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-cm-text sm:text-4xl">
            <span className="block">{content.titleLine1}</span>
            <span className="block">{content.titleLine2}</span>
          </h2>

          <p className="text-sm leading-7 text-cm-text-muted">
            {content.description}
          </p>

          <blockquote className="text-base leading-relaxed font-bold text-cm-accent sm:text-lg">
            {content.quote}
          </blockquote>

          {/* Compact Scale Comparison Card */}
          <div className="mt-2 rounded-2xl border border-cm-border bg-cm-surface p-4 sm:p-5">
            <p className="font-mono text-[10px] tracking-wider text-cm-text-muted">
              {content.scaleTitle}
            </p>
            <div className="mt-3 flex items-end justify-center gap-3">
              <div className="w-full max-w-md">
                <SauropodIllustration />
              </div>
              <div className="mb-0.5 shrink-0">
                <HumanScaleFigure className="!h-10 sm:!h-12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
