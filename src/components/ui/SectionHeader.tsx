import type { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  title: string;
  accentText?: string;
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  title,
  accentText,
  rightSlot,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-cm-text-muted">
          {index}
        </p>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-cm-text sm:text-4xl">
            {title}
          </h2>
          {accentText ? (
            <span className="font-serif text-lg italic text-cm-accent/80">
              {accentText}
            </span>
          ) : null}
        </div>
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
