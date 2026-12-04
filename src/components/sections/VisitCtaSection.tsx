import type { Locale } from "@/i18n/config";
import type { HomeDictionary } from "@/i18n/types";
import { Button } from "@/components/ui/Button";

interface VisitCtaSectionProps {
  locale: Locale;
  content: HomeDictionary["visit"];
}

export function VisitCtaSection({ locale, content }: VisitCtaSectionProps) {
  return (
    <section id="visit" className="bg-cm-accent py-14 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 sm:gap-8 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-xs tracking-widest text-white/75 uppercase">
            {content.kicker}
          </p>
          <h2 className="mt-2 text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
            {content.titleLine1}
            <br />
            {content.titleLine2}
          </h2>
        </div>

        <div className="flex flex-col items-start gap-4 md:col-span-5">
          <div className="space-y-1 text-sm text-white/85">
            <p className="font-semibold text-white">{content.museumName}</p>
            <p>{content.hours}</p>
            <p className="text-xs text-white/70">{content.note}</p>
          </div>
          <Button
            href={`/${locale}/contact`}
            variant="light"
            className="w-full sm:w-auto"
          >
            {content.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
