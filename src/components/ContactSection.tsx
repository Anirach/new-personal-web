"use client";

import { Loader2, Mail, PhoneCall } from "lucide-react";
import { useMemo, useState } from "react";
import type { SocialLink } from "@/content/types";

type ContactSectionProps = {
  socialLinks: SocialLink[];
  formEnabled: boolean;
};

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactSection({ socialLinks, formEnabled }: ContactSectionProps) {
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const disabledCopy = useMemo(
    () =>
      formEnabled
        ? null
        : "Direct messaging is currently routed through social channels while the contact backend is being configured.",
    [formEnabled],
  );

  async function handleSubmit(formData: FormData) {
    if (!formEnabled) {
      return false;
    }

    setStatus("submitting");
    setMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error ?? "Unable to submit message");
      }

      setStatus("success");
      setMessage("Thanks for reaching out. I will respond as soon as possible.");
      return true;
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Unexpected error while sending message.",
      );
      return false;
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-6 pb-32 sm:px-10"
    >
      <div className="grid gap-8 rounded-[var(--radius-card)] border border-border/40 bg-card/60 p-10 backdrop-blur-xl shadow-[var(--shadow-soft)] lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">
            Contact
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Let’s build the next wave of intelligent infrastructure
          </h2>
          <p className="text-base text-muted">
            Share collaboration ideas, research proposals, or speaking invitations.
            For quick updates, connect through the social platforms below.
          </p>
          <dl className="mt-6 grid gap-4 text-sm text-muted">
            <div className="flex items-center gap-3">
              <Mail className="size-4" />
              <dd>
                FITM-KMUTNB • 1518 Pracharat 1 Road, Bangkok 10800, Thailand
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <PhoneCall className="size-4" />
              <dd>Office coordination available through faculty channels.</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
            {socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/40 px-4 py-2 transition-colors hover:border-accent/60 hover:text-foreground"
              >
                <span className="text-xs uppercase tracking-[0.25em]">
                  {link.platform}
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="rounded-[var(--radius-card)] border border-border/40 bg-surface-muted/70 p-8 backdrop-blur">
          <form
            className="flex flex-col gap-5"
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const formData = new FormData(form);
              const ok = await handleSubmit(formData);
              if (formEnabled && ok) {
                form.reset();
              }
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-muted">
                Name
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-border/40 bg-surface px-4 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </label>
              <label className="text-sm text-muted">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-border/40 bg-surface px-4 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </label>
            </div>
            <label className="text-sm text-muted">
              Message
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about the project or opportunity..."
                className="mt-2 w-full rounded-2xl border border-border/40 bg-surface px-4 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full border border-transparent bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={status === "submitting" || !formEnabled}
            >
              {status === "submitting" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Sending
                </span>
              ) : (
                "Send message"
              )}
            </button>
            {message && (
              <p
                className={`text-sm ${
                  status === "success" ? "text-accent" : "text-highlight"
                }`}
              >
                {message}
              </p>
            )}
            {disabledCopy && (
              <p className="text-sm text-muted">{disabledCopy}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
