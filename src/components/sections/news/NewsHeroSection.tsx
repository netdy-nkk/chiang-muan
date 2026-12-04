import type { NewsPageDictionary } from "@/i18n/types";

interface NewsHeroSectionProps {
  content: NewsPageDictionary["hero"];
}

export function NewsHeroSection({ content }: NewsHeroSectionProps) {
  return (
    <section className="bg-cm-bg pt-12 pb-8 sm:pt-16 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-cm-text-muted uppercase">
          {content.kicker}
        </p>

        <div className="mt-3 grid items-end gap-5 lg:grid-cols-12 lg:gap-8">
          <h1 className="text-4xl leading-[1.08] font-black tracking-tight text-cm-text sm:text-5xl lg:col-span-7 lg:text-6xl">
            <span className="block">{content.titleLine1}</span>
            <span className="block">{content.titleLine2}</span>
          </h1>

          <p className="max-w-md text-sm leading-7 text-cm-text-muted lg:col-span-5 lg:pb-1">
            {content.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
