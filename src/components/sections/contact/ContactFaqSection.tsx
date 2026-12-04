"use client";

import { useState } from "react";
import type { ContactPageDictionary } from "@/i18n/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ContactFaqSectionProps {
  content: ContactPageDictionary["faq"];
}

export function ContactFaqSection({ content }: ContactFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-cm-border bg-cm-surface py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader index={content.kicker} title={content.title} />

        <div className="mt-8 divide-y divide-cm-border border-y border-cm-border">
          {content.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-cm-accent cursor-pointer"
                >
                  <span className="text-sm font-bold text-cm-text sm:text-base">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-lg font-medium text-cm-text-muted"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <p className="pb-5 pr-8 text-sm leading-7 text-cm-text-muted">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
