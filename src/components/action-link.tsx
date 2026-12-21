import type { ReactNode, MouseEventHandler } from "react";

type Props = {
  href: string;
  variant?: "primary" | "outline" | "outline-dark" | "ghost-gold";
  className?: string;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function ActionLink({
  href,
  variant = "primary",
  className = "",
  children,
  external,
  ariaLabel,
  onClick,
}: Props) {
  const variantClass = {
    primary: "btn-primary",
    outline: "btn-outline",
    "outline-dark": "btn-outline-dark",
    "ghost-gold": "btn-ghost-gold",
  }[variant];

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`btn ${variantClass} ${className}`.trim()}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
