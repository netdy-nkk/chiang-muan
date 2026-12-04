"use client";

import { useState, type FormEvent } from "react";
import type { ContactPageDictionary } from "@/i18n/types";

interface ContactHeroFormSectionProps {
  hero: ContactPageDictionary["hero"];
  form: ContactPageDictionary["form"];
}

export function ContactHeroFormSection({
  hero,
  form,
}: ContactHeroFormSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState(form.topics[0] ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [pdpaAccepted, setPdpaAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !pdpaAccepted) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className="bg-cm-bg pt-12 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy Column */}
        <div className="lg:col-span-5 lg:pt-2">
          <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-cm-text-muted uppercase">
            {hero.kicker}
          </p>

          <h1 className="mt-3 text-4xl leading-[1.06] font-black tracking-tight text-cm-text sm:text-5xl lg:text-6xl">
            <span className="block">{hero.titleLine1}</span>
            <span className="block">{hero.titleLine2}</span>
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-7 text-cm-text-muted">
            {hero.subtitle}
          </p>

          <p className="mt-4 text-sm font-bold text-cm-accent">
            {hero.responseTime}
          </p>
        </div>

        {/* Right Form Card */}
        <div className="rounded-2xl border border-cm-border bg-cm-surface p-5 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cm-accent text-lg text-white">
                ✓
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-cm-text">
                {form.successTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-cm-text-muted">
                {form.successBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setPhone("");
                  setMessage("");
                  setPdpaAccepted(false);
                }}
                className="mt-6 rounded-full border border-cm-text/30 px-5 py-2 text-xs font-semibold text-cm-text transition-colors hover:border-cm-accent hover:text-cm-accent cursor-pointer"
              >
                ←
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name & Email */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-cm-text-muted"
                  >
                    {form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={form.namePlaceholder}
                    className="mt-1.5 w-full border-b border-cm-text/35 bg-transparent pb-2 text-sm text-cm-text placeholder:text-cm-text-muted/55 focus:border-cm-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-cm-text-muted"
                  >
                    {form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={form.emailPlaceholder}
                    className="mt-1.5 w-full border-b border-cm-text/35 bg-transparent pb-2 text-sm text-cm-text placeholder:text-cm-text-muted/55 focus:border-cm-accent focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 2: Phone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-cm-text-muted"
                >
                  {form.phoneLabel}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={form.phonePlaceholder}
                  className="mt-1.5 w-full border-b border-cm-text/35 bg-transparent pb-2 text-sm text-cm-text placeholder:text-cm-text-muted/55 focus:border-cm-accent focus:outline-none"
                />
              </div>

              {/* Row 3: Topic Pills */}
              <div>
                <p className="text-xs font-semibold text-cm-text-muted">
                  {form.topicLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {form.topics.map((topic) => {
                    const isActive = topic === selectedTopic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? "bg-cm-dark text-white"
                            : "border border-cm-border bg-white text-cm-text-muted hover:border-cm-accent hover:text-cm-text"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 4: Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-cm-text-muted"
                >
                  {form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={form.messagePlaceholder}
                  className="mt-1.5 w-full resize-none border-b border-cm-text/35 bg-transparent pb-2 text-sm text-cm-text placeholder:text-cm-text-muted/55 focus:border-cm-accent focus:outline-none"
                />
              </div>

              {/* Row 5: PDPA Checkbox */}
              <label className="flex items-center gap-2.5 text-xs text-cm-text-muted cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={pdpaAccepted}
                  onChange={(e) => setPdpaAccepted(e.target.checked)}
                  className="h-4 w-4 rounded border-cm-border accent-cm-accent"
                />
                <span>{form.pdpaLabel}</span>
              </label>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-cm-accent px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-cm-accent-hover cursor-pointer sm:w-auto"
                >
                  {form.submitCta}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
