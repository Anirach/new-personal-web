"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export type NavItem = {
  href: string;
  label: string;
};

type MainNavigationProps = {
  brand: string;
  items: NavItem[];
};

export function MainNavigation({ brand, items }: MainNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav className="flex items-center justify-between rounded-full border border-border/40 bg-surface-muted/80 px-6 py-3 backdrop-blur-xl shadow-[var(--shadow-soft)]">
        <Link
          href="#top"
          onClick={() => setOpen(false)}
          className="text-sm font-medium uppercase tracking-[0.4em] text-muted hover:text-foreground"
        >
          {brand}
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-muted sm:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="leading-none transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="sm:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div className="mt-2 flex flex-col gap-2 rounded-3xl border border-border/40 bg-surface-muted/90 p-4 text-sm font-medium text-muted backdrop-blur-xl sm:hidden">
          {items.map((item) => (
            <Link
              key={`mobile-${item.href}`}
              href={item.href}
              className="rounded-2xl px-4 py-2 transition-colors hover:bg-elevated/40 hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
