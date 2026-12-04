import type { HomeDictionary } from "@/i18n/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpecimenTag } from "@/components/ui/SpecimenTag";

interface FieldNotesSectionProps {
  content: HomeDictionary["fieldNotes"];
}

export function FieldNotesSection({ content }: FieldNotesSectionProps) {
  return (
    <section
      id="field-notes"
      className="border-y border-cm-border bg-cm-surface/65 bg-journal-grid py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index={content.index}
          title={content.title}
          accentText={content.accentText}
        />

        <div className="mt-10 grid grid-cols-1 gap-7 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {content.items.map((note, idx) => (
            <article
              key={note.id}
              className={`group flex flex-col ${
                idx === 2
                  ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-1 lg:max-w-none"
                  : ""
              }`}
            >
              {/* Polaroid Photo Card with top masking tape */}
              <div className="relative rounded-xl border border-cm-border bg-white p-3.5 shadow-sm transition-transform duration-200 group-hover:-translate-y-1">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 rounded-xs bg-cm-tape/80"
                />

                <p className="mb-2 font-mono text-[10px] tracking-wider text-cm-text-muted">
                  {note.date}
                </p>

                <MediaPlaceholder aspectClass="aspect-[4/3]" />

                <h3 className="mt-3.5 text-sm leading-snug font-bold text-cm-text">
                  {note.title}
                </h3>
              </div>

              {/* Attached Specimen Index Card */}
              <SpecimenTag
                code={note.specimenCode}
                label={note.specimenLabel}
                meta={note.location}
                className="mt-3"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
