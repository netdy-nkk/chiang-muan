import type { AboutDictionary } from "@/i18n/types";

interface AboutStorySectionProps {
  content: AboutDictionary["story"];
}

export function AboutStorySection({ content }: AboutStorySectionProps) {
  return (
    <section className="border-y border-cm-border/80 bg-cm-surface py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-medium tracking-widest text-cm-text-muted uppercase">
            {content.index}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-cm-text sm:text-4xl">
            {content.title}
          </h2>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {content.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm leading-7 text-cm-text-muted sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}

          <blockquote className="pt-2 text-base leading-relaxed font-bold text-cm-accent sm:text-lg">
            {content.quote}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
