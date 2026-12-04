import type { AboutDictionary } from "@/i18n/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AboutMilestonesSectionProps {
  content: AboutDictionary["milestones"];
}

export function AboutMilestonesSection({
  content,
}: AboutMilestonesSectionProps) {
  return (
    <section className="bg-cm-bg py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader index={content.index} title={content.title} />

        {/* Horizontal 5-step timeline on lg+, responsive grid on mobile/iPad */}
        <ol className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {/* Desktop horizontal connector line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[35px] right-0 left-0 hidden h-px bg-cm-border lg:block"
          />

          {content.items.map((item, idx) => (
            <li key={`${item.year}-${idx}`} className="relative flex flex-col">
              <span
                className={`font-mono text-2xl font-black tracking-tight ${
                  item.highlight ? "text-cm-accent" : "text-cm-text-muted/75"
                }`}
              >
                {item.year}
              </span>

              {/* Marker dot on line */}
              <div className="relative mt-2.5 flex items-center">
                <span
                  aria-hidden="true"
                  className={`relative z-10 h-2.5 w-2.5 rounded-full ${
                    item.highlight
                      ? "bg-cm-accent ring-4 ring-cm-accent/20"
                      : "bg-cm-text"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="ml-2 h-px flex-1 bg-cm-border lg:hidden"
                />
              </div>

              <h3 className="mt-3.5 text-sm font-bold text-cm-text">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-6 text-cm-text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
