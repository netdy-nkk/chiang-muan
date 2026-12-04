import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "solid" | "soft" | "outline";
  className?: string;
}

const STYLES = {
  solid: "bg-cm-accent text-white",
  soft: "bg-cm-surface-alt text-cm-text",
  outline: "border border-cm-border bg-white/80 text-cm-text-muted",
};

export function Badge({
  children,
  variant = "solid",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
