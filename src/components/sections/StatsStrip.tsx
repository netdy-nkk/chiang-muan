import type { HomeDictionary } from "@/i18n/types";

interface StatsStripProps {
  content: HomeDictionary["stats"];
}

export function StatsStrip({ content }: StatsStripProps) {
  return (
    <section
      aria-label={content.ariaLabel}
      className="border-y border-cm-border bg-cm-surface"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4 sm:divide-x sm:divide-cm-border">
        {content.items.map((stat, idx) => (
          <div
            key={stat.label}
            className={`px-4 py-5 sm:px-6 ${
              idx % 2 === 0 ? "border-r border-cm-border sm:border-r-0" : ""
            } ${idx < 2 ? "border-b border-cm-border sm:border-b-0" : ""}`}
          >
            <p className="font-mono text-xl font-extrabold tracking-tight text-cm-text sm:text-2xl lg:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-cm-text-muted sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
