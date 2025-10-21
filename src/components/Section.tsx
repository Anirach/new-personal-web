import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  reverse?: boolean;
  children?: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  media,
  reverse,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="relative isolate mx-auto w-full max-w-6xl px-6 py-24 sm:px-10"
    >
      <div
        className={`grid gap-16 rounded-[var(--radius-card)] border border-border/40 bg-card/60 p-10 backdrop-blur-xl shadow-[var(--shadow-soft)] transition-transform duration-500 hover:translate-y-[-4px] hover:border-border/60 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] ${
          reverse ? "lg:[&>div:first-child]:order-last" : ""
        }`}
      >
        <div className="flex flex-col gap-6">
          {eyebrow && (
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              {eyebrow}
            </p>
          )}
          {title && (
            <div className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
              {title}
            </div>
          )}
          {description && (
            <div className="space-y-4 text-base text-muted">
              {description}
            </div>
          )}
          {children && <div className="mt-4 flex flex-wrap gap-4">{children}</div>}
        </div>
        {media && (
          <div className="overflow-hidden rounded-3xl border border-border/40 bg-surface-muted/80">
            {media}
          </div>
        )}
      </div>
    </section>
  );
}
