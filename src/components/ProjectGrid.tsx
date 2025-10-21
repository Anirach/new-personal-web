import Image from "next/image";
import type { ProjectHighlight } from "@/content/types";
import { ButtonLink } from "./ButtonLink";

type ProjectGridProps = {
  projects: ProjectHighlight[];
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10"
    >
      <div className="flex flex-col gap-8 rounded-[var(--radius-card)] border border-border/40 bg-card/60 p-10 backdrop-blur-xl shadow-[var(--shadow-soft)]">
        <div className="flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">
            Featured Initiatives
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Translating research into applied platforms
          </h2>
          <p className="max-w-2xl text-base text-muted">
            Strategic experiments and tooling that connect academic research
            with practical, deployable outcomes.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col gap-6 rounded-3xl border border-border/40 bg-surface-muted/70 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-border/60"
            >
              <div className="relative h-52 overflow-hidden rounded-2xl border border-border/40">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 400px, 100vw"
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={`${project.title}-${tag}`}
                      className="rounded-full border border-border/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted">{project.description}</p>
              </div>
              <div className="mt-auto flex flex-wrap gap-3">
                {project.actions.map((action) => (
                  <ButtonLink
                    key={action.href}
                    href={action.href}
                    external={action.external}
                    variant="secondary"
                  >
                    {action.label}
                  </ButtonLink>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
