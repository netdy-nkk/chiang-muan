import type { DinosaurPageDictionary } from "@/i18n/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface BoneArchiveSectionProps {
  header: DinosaurPageDictionary["archive"];
  bones: DinosaurPageDictionary["skeleton"]["bones"];
}

export function BoneArchiveSection({ header, bones }: BoneArchiveSectionProps) {
  return (
    <section
      id="archive"
      className="border-y border-cm-border bg-cm-surface py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index={header.index}
          title={header.title}
          rightSlot={
            <p className="max-w-xs text-xs leading-relaxed text-cm-text-muted sm:text-right">
              {header.note}
            </p>
          }
        />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {bones.map((bone) => (
            <article
              key={bone.id}
              className="group overflow-hidden rounded-xl border border-cm-border bg-white transition-shadow hover:shadow-sm"
            >
              <MediaPlaceholder
                aspectClass="aspect-[4/3]"
                className="rounded-none border-0"
              />
              <div className="p-3.5 sm:p-4">
                <p className="font-mono text-[10px] font-medium tracking-wider text-cm-text-muted">
                  {bone.code}
                </p>
                <h3 className="mt-1 text-sm font-bold text-cm-text transition-colors group-hover:text-cm-accent">
                  {bone.title}
                </h3>
                <p className="mt-0.5 font-mono text-[10px] text-cm-text-muted/80 uppercase">
                  {bone.scientificName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
