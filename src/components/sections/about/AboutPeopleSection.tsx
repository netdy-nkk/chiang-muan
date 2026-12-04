import type { AboutDictionary } from "@/i18n/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AboutPeopleSectionProps {
  content: AboutDictionary["people"];
}

export function AboutPeopleSection({ content }: AboutPeopleSectionProps) {
  const partnerSlots = Array.from({ length: content.partnerCount }, (_, i) => i);

  return (
    <section className="bg-cm-bg py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader index={content.index} title={content.title} />

        {/* 4 Team Portraits */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {content.members.map((member, idx) => (
            <article key={`${member.name}-${idx}`}>
              <MediaPlaceholder
                aspectClass="aspect-[4/5]"
                caption={member.photoCaption}
              />
              <h3 className="mt-3 text-sm font-bold text-cm-text">
                {member.name}
              </h3>
              <p className="mt-0.5 text-xs text-cm-text-muted">{member.role}</p>
            </article>
          ))}
        </div>

        {/* 5 Partner Organization Logo Placeholders */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 lg:grid-cols-5">
          {partnerSlots.map((slot) => (
            <MediaPlaceholder
              key={slot}
              aspectClass="aspect-[16/7]"
              caption={content.partnerCaption}
              className="rounded-lg"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
