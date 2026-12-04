interface SpecimenTagProps {
  headerLeft?: string;
  headerRight?: string;
  code: string;
  label: string;
  meta?: string;
  className?: string;
}

export function SpecimenTag({
  headerLeft = "SPECIMEN",
  headerRight,
  code,
  label,
  meta,
  className = "",
}: SpecimenTagProps) {
  return (
    <div
      className={`rounded-md border border-cm-border/90 bg-[#f9f6f2] px-4 py-3.5 shadow-[0_12px_30px_-8px_rgba(59,40,32,0.16)] ${className}`}
    >
      <div className="flex items-center justify-between gap-6 font-mono text-[9px] tracking-widest text-cm-text-muted/80 uppercase">
        <span>{headerLeft}</span>
        {headerRight ? <span>{headerRight}</span> : null}
      </div>

      <p className="mt-1.5 font-mono text-base font-bold tracking-tight text-cm-text">
        {code}
      </p>

      <p className="mt-0.5 text-xs font-bold text-cm-text">{label}</p>

      {meta ? (
        <p className="mt-2.5 border-t border-cm-border pt-2 font-mono text-[8.5px] tracking-wider text-cm-text-muted/85 uppercase">
          {meta}
        </p>
      ) : null}
    </div>
  );
}
