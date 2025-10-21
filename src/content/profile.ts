import type { Cta, HeroHighlight } from "./types";

export type Profile = {
  name: string;
  titles: string[];
  institution: {
    name: string;
    href: string;
  };
  tagline: string;
  summary: string;
  heroImage: {
    src: string;
    alt: string;
  };
  highlights: HeroHighlight[];
  primaryAction: Cta;
  secondaryAction: Cta;
};

export const profile: Profile = {
  name: "Anirach Mingkhwan",
  titles: ["Associate Professor", "Researcher & Advisor"],
  institution: {
    name: "Faculty of Industrial Technology & Management, KMUTNB",
    href: "https://www.fitm.kmutnb.ac.th",
  },
  tagline:
    "Agentic AI, resilient digital infrastructure, and human-centred learning for the next generation of technologists.",
  summary:
    "A lecturer and researcher at FITM-KMUTNB driving innovation across AI, computer networks, and modern data algorithms while mentoring the next wave of creators.",
  heroImage: {
    src: "/images/pic01.jpg",
    alt: "Anirach Mingkhwan speaking at an academic event.",
  },
  highlights: [
    {
      label: "Research domains",
      value: "Agentic AI · Network security · Cloud systems",
    },
    {
      label: "Global collaborations",
      value: "Academia, industry, and public sector partners",
    },
    {
      label: "Publications",
      value: "Peer-reviewed articles, IEEE/ACM reviews",
    },
  ],
  primaryAction: {
    label: "View publications",
    href: "https://scholar.google.co.th/citations?user=htY3F_IAAAAJ&hl=en",
    external: true,
  },
  secondaryAction: {
    label: "Get in touch",
    href: "#contact",
  },
};
