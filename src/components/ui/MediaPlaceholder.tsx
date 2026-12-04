interface MediaPlaceholderProps {
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export function MediaPlaceholder({
  caption,
  aspectClass = "aspect-[16/10]",
  className = "",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-cm-border/80 bg-cm-surface-alt/70 text-cm-text-muted ${aspectClass} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="h-7 w-7 opacity-40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="1.5" />
        <path d="M21 16l-5-5-4 4-2-2-7 7" />
      </svg>
      {caption ? (
        <span className="mt-2 px-4 text-center text-xs text-cm-text-muted/80">
          {caption}
        </span>
      ) : null}
    </div>
  );
}
