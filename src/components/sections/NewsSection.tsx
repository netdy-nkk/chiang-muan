import type { Locale } from "@/i18n/config";
import type { HomeDictionary } from "@/i18n/types";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface NewsSectionProps {
  locale: Locale;
  content: HomeDictionary["news"];
}

export function NewsSection({ locale, content }: NewsSectionProps) {
  const newsHref = `/${locale}/news`;

  return (
    <section id="news" className="bg-cm-bg py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index={content.index}
          title={content.title}
          rightSlot={
            <Button href={newsHref} variant="outline" size="sm">
              {content.viewAll}
            </Button>
          }
        />

        <ul className="mt-7 divide-y divide-cm-border border-y border-cm-border sm:mt-8">
          {content.items.map((item) => (
            <li key={item.id}>
              <a
                href={newsHref}
                className="group flex flex-col gap-3 py-5 transition-colors hover:bg-cm-surface/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cm-accent"
                  />
                  <div>
                    <span className="font-mono text-[11px] text-cm-text-muted">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 text-sm leading-snug font-bold text-cm-text transition-colors group-hover:text-cm-accent sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pl-4 sm:justify-end sm:gap-5 sm:pl-0">
                  {item.hasPreview ? (
                    <MediaPlaceholder
                      aspectClass="aspect-[16/10]"
                      className="hidden w-24 shrink-0 sm:flex"
                    />
                  ) : null}
                  <span className="font-mono text-xs whitespace-nowrap text-cm-text-muted">
                    {item.date}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-sm text-cm-text-muted transition-transform group-hover:translate-x-1 group-hover:text-cm-accent"
                  >
                    →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
