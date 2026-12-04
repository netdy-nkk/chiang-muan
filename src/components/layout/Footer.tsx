import type { HomeDictionary } from "@/i18n/types";

interface FooterProps {
  content: HomeDictionary["footer"];
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-cm-dark text-[#d8cbc2]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-10">
          {content.columns.map((col, idx) => (
            <div
              key={col.heading}
              className={idx === 2 ? "col-span-2 sm:col-span-1" : ""}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90">
                {col.heading}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#c7b8ae] sm:mt-4">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Giant watermarked wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none border-t border-white/10 pt-5 text-center sm:mt-12 sm:pt-6"
        >
          <p className="text-[clamp(2.1rem,11.5vw,7.5rem)] leading-none font-black tracking-[0.05em] whitespace-nowrap text-cm-dark-muted">
            CHIANG MUAN
          </p>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 text-center text-[11px] text-[#9b8a80] sm:mt-6 sm:flex-row sm:text-left">
          <p>{content.copyright}</p>
          <p>{content.location}</p>
        </div>
      </div>
    </footer>
  );
}
