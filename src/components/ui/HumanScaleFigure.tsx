interface HumanScaleFigureProps {
  className?: string;
}

export function HumanScaleFigure({ className = "" }: HumanScaleFigureProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-24 w-auto text-[#8b756b] sm:h-28 ${className}`}
    >
      {/* Head */}
      <circle cx="14" cy="11" r="7.5" fill="currentColor" />
      {/* Tapered museum-style body & legs */}
      <path
        d="M7 23 C7 21.5, 8.2 20.5, 9.7 20.5 H18.3 C19.8 20.5, 21 21.5, 21 23 L19.4 55 C19.3 56.5, 18.2 57.5, 16.8 57.5 H15.5 L14.7 107 C14.65 108.4, 13.35 108.4, 13.3 107 L12.5 57.5 H11.2 C9.8 57.5, 8.7 56.5, 8.6 55 L7 23 Z"
        fill="currentColor"
      />
    </svg>
  );
}
