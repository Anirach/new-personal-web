import Image from "next/image";

import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { MainNavigation } from "@/components/MainNavigation";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { aboutSection, introSection, workSection } from "@/content/narratives";
import { profile } from "@/content/profile";
import { projectHighlights } from "@/content/projects";
import { resourceLinks, socialLinks } from "@/content/links";

const navItems = [
  { href: "#intro", label: "Intro" },
  { href: "#impact", label: "Impact" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const contactEnabled = Boolean(process.env.CONTACT_WEBHOOK_URL);

export default function Home() {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-12 pb-24">
      <MainNavigation brand="ANIRACH" items={navItems} />
      <main className="flex flex-col gap-24">
        <Hero profile={profile} />
        <Section
          id={introSection.id}
          eyebrow={introSection.eyebrow}
          title={introSection.title}
          description={
            <div className="space-y-4">
              {introSection.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          }
          media={
            introSection.image ? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={introSection.image.src}
                  alt={introSection.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            ) : undefined
          }
        />
        <Section
          id={workSection.id}
          eyebrow={workSection.eyebrow}
          title={workSection.title}
          description={
            <div className="space-y-4">
              {workSection.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          }
          media={
            workSection.image ? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={workSection.image.src}
                  alt={workSection.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            ) : undefined
          }
          reverse
        >
          {workSection.actions?.map((action) => (
            <ButtonLink
              key={action.href}
              href={action.href}
              external={action.external}
            >
              {action.label}
            </ButtonLink>
          ))}
        </Section>
        <ProjectGrid projects={projectHighlights} />
        <Section
          id={aboutSection.id}
          eyebrow={aboutSection.eyebrow}
          title={aboutSection.title}
          description={
            <div className="space-y-4">
              {aboutSection.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          }
        >
          {resourceLinks.map((link) => (
            <ButtonLink
              key={link.href}
              href={link.href}
              external={link.external}
              variant="secondary"
            >
              {link.label}
            </ButtonLink>
          ))}
        </Section>
        <ContactSection socialLinks={socialLinks} formEnabled={contactEnabled} />
      </main>
      <footer className="mx-auto w-full max-w-6xl px-6 text-sm text-muted sm:px-10">
        <div className="flex flex-col gap-2 rounded-3xl border border-border/30 bg-surface-muted/70 p-6 text-center backdrop-blur">
          <p>
            © {new Date().getFullYear()} Anirach Mingkhwan. Crafted with Next.js
            and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
