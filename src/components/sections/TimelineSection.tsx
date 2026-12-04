"use client";

import { useState } from "react";
import type { HomeDictionary } from "@/i18n/types";
import { Badge } from "@/components/ui/Badge";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface TimelineSectionProps {
  content: HomeDictionary["timeline"];
}

export function TimelineSection({ content }: TimelineSectionProps) {
  const [activeId, setActiveId] = useState(
    content.eras[1]?.id ?? content.eras[0].id
  );
  const currentEra =
    content.eras.find((era) => era.id === activeId) ?? content.eras[0];

  return (
    <section id="timeline" className="bg-cm-bg py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index={content.index}
          title={content.title}
          rightSlot={
            <p className="max-w-xs text-xs leading-relaxed text-cm-text-muted sm:text-right">
              {content.subtitle}
            </p>
          }
        />

        {/* 3-Era Interactive Selector Bar */}
        <div
          role="tablist"
          aria-label={content.tabListLabel}
          className="mt-7 grid grid-cols-3 overflow-hidden rounded-xl border border-cm-border bg-cm-surface sm:mt-8"
        >
          {content.eras.map((era) => {
            const isActive = era.id === currentEra.id;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(era.id)}
                className={`flex flex-col items-start px-2.5 py-3 text-left transition-colors cursor-pointer sm:px-6 sm:py-3.5 ${
                  isActive
                    ? "bg-cm-surface-alt text-cm-text shadow-inner"
                    : "text-cm-text-muted hover:bg-cm-surface-alt/50"
                }`}
              >
                <span className="font-mono text-[8.5px] leading-tight tracking-wide uppercase opacity-75 sm:text-[10px]">
                  {era.period}
                </span>
                <span className="mt-1 text-xs font-bold sm:mt-0.5 sm:text-base">
                  {era.name}
                </span>
                <span
                  className={`mt-2 h-0.5 w-full rounded-full transition-colors ${
                    isActive ? "bg-cm-accent" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Era Pill */}
        <div className="mt-5">
          <Badge variant="solid">{currentEra.ageTag}</Badge>
        </div>

        {/* Era Content Layer */}
        <div className="mt-6 grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MediaPlaceholder
              aspectClass="aspect-[16/10]"
              caption={currentEra.placeholderCaption}
            />
          </div>

          <div className="flex flex-col justify-center gap-3.5 sm:gap-4 lg:col-span-5 lg:pt-4">
            <Badge variant="soft" className="w-fit">
              {currentEra.badge}
            </Badge>
            <blockquote className="text-lg leading-snug font-bold text-cm-text sm:text-2xl">
              {currentEra.quote}
            </blockquote>
            <p className="text-sm leading-7 text-cm-text-muted">
              {currentEra.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
