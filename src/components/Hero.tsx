"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Profile } from "@/content/profile";
import { ButtonLink } from "./ButtonLink";

type HeroProps = {
  profile: Profile;
};

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="top"
      className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-32 sm:px-10"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.8fr)]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <span className="inline-flex w-fit rounded-full border border-border/50 bg-surface-muted/70 px-4 py-1 text-xs uppercase tracking-[0.3em] text-muted backdrop-blur">
            {profile.titles.join(" · ")}
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <p className="max-w-2xl text-lg text-muted md:text-xl">
            {profile.summary}
          </p>
          <p className="max-w-2xl text-base text-muted">
            {profile.tagline}
          </p>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={profile.primaryAction.href} external={profile.primaryAction.external}>
              {profile.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={profile.secondaryAction.href} variant="secondary">
              {profile.secondaryAction.label}
            </ButtonLink>
          </div>
          <dl className="grid gap-6 pt-6 sm:grid-cols-2">
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-border/40 bg-surface-muted/70 p-6 backdrop-blur"
              >
                <dt className="text-xs uppercase tracking-[0.25em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-3 text-base text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative overflow-hidden rounded-[36px] border border-border/40 bg-surface-muted/70 p-6 backdrop-blur-xl"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-border/40">
            <Image
              src={profile.heroImage.src}
              alt={profile.heroImage.alt}
              fill
              priority
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-6 rounded-3xl border border-border/30 bg-elevated/60 p-5 text-sm text-muted">
            <p className="font-medium text-foreground">
              {profile.institution.name}
            </p>
            <a
              href={profile.institution.href}
              className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-accent hover:text-accent/90"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit institution
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
