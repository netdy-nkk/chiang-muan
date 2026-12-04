import type { AboutDictionary } from "@/i18n/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

interface AboutHeroSectionProps {
  content: AboutDictionary["hero"];
}

export function AboutHeroSection({ content }: AboutHeroSectionProps) {
  return (
    <section className="bg-cm-bg pt-12 pb-14 sm:pt-16 sm:pb-20">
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

        <div className="mt-8 sm:mt-10">
          <MediaPlaceholder
            aspectClass="aspect-[16/10] sm:aspect-[16/8]"
            caption={content.imageCaption}
          />
        </div>
      </div>
    </section>
  );
}
