import type { AboutDictionary } from "@/i18n/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AboutMissionSectionProps {
  content: AboutDictionary["mission"];
}

export function AboutMissionSection({ content }: AboutMissionSectionProps) {
  return (
    <section className="border-y border-cm-border/80 bg-cm-surface py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader index={content.index} title={content.title} />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, idx) => (
            <article
              key={item.number}
              className={`rounded-2xl border border-cm-border bg-white p-6 shadow-xs ${
                idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="font-mono text-2xl font-black text-cm-accent">
                {item.number}
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-cm-text">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-cm-text-muted sm:text-sm">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
