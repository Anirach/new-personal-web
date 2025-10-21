import type { NarrativeSection } from "./types";

export const introSection: NarrativeSection = {
  id: "intro",
  eyebrow: "Research focus",
  title: "Building agentic systems that collaborate with people",
  paragraphs: [
    "Research in agentic AI, coding, and human lifestyle is redefining how people partner with technology. Intelligent systems that learn, adapt, and work alongside humans are transforming healthcare, finance, and smart cities by unlocking decisions at machine speed with human context.",
    "From natural language interfaces to autonomous orchestration, I explore how AI agents can streamline workflows, personalise experiences, and remain responsible through ethical and secure design.",
  ],
  image: {
    src: "/images/pic02.jpg",
    alt: "Abstract network visualisation illustrating connecting nodes.",
  },
};

export const workSection: NarrativeSection = {
  id: "impact",
  eyebrow: "Impact",
  title: "Turning academic insight into deployable solutions",
  paragraphs: [
    "My work bridges university research with real-world outcomes. I design secure, scalable infrastructures that span computer networks, big data, and cloud-native services, helping institutions modernise their digital backbone.",
    "Current collaborations include AI-driven learning models, network forensic tooling, and ontology-based knowledge systems for resilient cybersecurity, automation, and education platforms.",
  ],
  image: {
    src: "/images/pic03.jpg",
    alt: "Anirach Mingkhwan collaborating with students in a lab.",
  },
  actions: [
    {
      label: "Explore collaboration opportunities",
      href: "#contact",
    },
  ],
};

export const aboutSection: NarrativeSection = {
  id: "about",
  eyebrow: "About",
  title: "Guiding future technologists with global perspective",
  paragraphs: [
    "I am an Associate Professor specialising in computer networks, AI, and big data with a Ph.D. from Liverpool John Moores University. At King Mongkut’s University of Technology North Bangkok I have led key programmes that align industrial innovation with academic excellence.",
    "As an IEEE/ACM reviewer and active researcher, I mentor students, collaborate internationally, and continue shaping responsible digital ecosystems that serve communities and industry alike.",
  ],
};
