import type { DinosaurPageDictionary } from "@/i18n/types";
import { Button } from "@/components/ui/Button";

interface ReferencesSectionProps {
  content: DinosaurPageDictionary["references"];
}

export function ReferencesSection({ content }: ReferencesSectionProps) {
  return (
    <section
      id="references"
      className="border-t border-cm-border bg-cm-surface py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-medium tracking-widest text-cm-text-muted uppercase">
          {content.index}
        </p>

        <ul className="mt-4 space-y-2 text-xs leading-6 text-cm-text-muted sm:text-sm">
          {content.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-6">
          <Button href="#references" variant="outline" size="sm">
            {content.downloadCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
