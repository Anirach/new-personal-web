import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href">;

const baseStyles =
  "inline-flex items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground border-transparent shadow-sm hover:bg-accent/90",
  secondary:
    "border-accent/40 text-accent hover:border-accent hover:text-accent bg-transparent",
  ghost: "border-transparent text-muted hover:text-foreground",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className = "",
  ...props
}: ButtonLinkProps) {
  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`.trim();

  if (external) {
    return (
      <a
        className={combinedClassName}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={combinedClassName} href={href} {...props}>
      {children}
    </Link>
  );
}
