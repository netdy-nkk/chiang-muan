import type { ContactPageDictionary } from "@/i18n/types";

interface ContactInfoMapSectionProps {
  infoStrip: ContactPageDictionary["infoStrip"];
  map: ContactPageDictionary["map"];
}

export function ContactInfoMapSection({
  infoStrip,
  map,
}: ContactInfoMapSectionProps) {
  return (
    <section className="bg-cm-bg pb-14 sm:pb-20">
      {/* 4-Column Contact Info Strip */}
      <div className="border-y border-cm-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-cm-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {infoStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`px-4 py-5 sm:px-6 ${
                idx < 2 ? "sm:border-b sm:border-cm-border lg:border-b-0" : ""
              } ${
                idx % 2 === 0
                  ? "sm:border-r sm:border-cm-border lg:border-r-0"
                  : ""
              }`}
            >
              <p className="font-mono text-[10px] tracking-widest text-cm-text-muted uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-bold text-cm-text">
                {item.value}
              </p>
              {item.subValue ? (
                <p className="mt-0.5 text-xs text-cm-text-muted">
                  {item.subValue}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* Wide Map Placeholder */}
      <div className="mx-auto mt-10 max-w-6xl px-4 sm:mt-12 sm:px-6">
        <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl border border-cm-border bg-cm-surface-alt/75 p-6 text-center sm:aspect-[16/7]">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cm-border bg-white text-cm-accent shadow-xs"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" />
                <circle cx="12" cy="11" r="2" />
              </svg>
            </span>

            <a
              href="https://maps.google.com/?q=Kaeng+Luang+Forest+Park+Chiang+Muan+Phayao"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-cm-dark px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cm-accent"
            >
              {map.buttonLabel}
            </a>
          </div>

          <p className="mt-3 font-mono text-[11px] text-cm-text-muted/80">
            {map.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
