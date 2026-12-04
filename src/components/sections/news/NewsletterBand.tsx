"use client";

import { useState, type FormEvent } from "react";
import type { NewsPageDictionary } from "@/i18n/types";

interface NewsletterBandProps {
  content: NewsPageDictionary["newsletter"];
}

export function NewsletterBand({ content }: NewsletterBandProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="border-b border-white/10 bg-cm-dark py-12 text-white sm:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#b9a89d] uppercase">
            {content.kicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {content.title}
          </h2>
          <p className="mt-1.5 text-xs text-[#c7b8ae] sm:text-sm">
            {content.subtitle}
          </p>
        </div>

        <div className="lg:col-span-6">
          {submitted ? (
            <p className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white">
              {content.successMessage}
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={content.placeholder}
                aria-label={content.placeholder}
                className="w-full rounded-full bg-white px-5 py-2.5 text-sm text-cm-text placeholder:text-cm-text-muted/70 focus:outline-none sm:max-w-xs"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-cm-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cm-accent-hover cursor-pointer"
              >
                {content.cta}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
