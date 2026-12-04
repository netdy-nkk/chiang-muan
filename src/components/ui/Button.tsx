import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "light" | "icon";
type ButtonSize = "sm" | "md";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-cm-accent text-white hover:bg-cm-accent-hover border border-transparent",
  outline:
    "bg-transparent text-cm-text border border-cm-text/30 hover:border-cm-accent hover:text-cm-accent",
  light:
    "bg-white text-cm-text hover:bg-cm-surface border border-transparent",
  icon:
    "bg-cm-accent text-white hover:bg-cm-accent-hover rounded-full !p-0 h-9 w-9",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonProps =
  | (BaseProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | (BaseProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap",
    VARIANT_CLASSES[variant],
    variant === "icon" ? "" : SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
