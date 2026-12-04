interface MarqueeStripProps {
  items: string[];
}

export function MarqueeStrip({ items }: MarqueeStripProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden bg-cm-accent py-2.5 text-white"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs font-semibold tracking-widest">
        {repeated.map((word, idx) => (
          <span key={`${word}-${idx}`} className="flex items-center gap-8">
            <span>{word}</span>
            <span className="h-1 w-1 rounded-full bg-white/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
