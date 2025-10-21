export type Cta = {
  label: string;
  href: string;
  external?: boolean;
};

export type HeroHighlight = {
  label: string;
  value: string;
};

export type NarrativeSection = {
  id: string;
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  image?: {
    src: string;
    alt: string;
  };
  actions?: Cta[];
};

export type ProjectHighlight = {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  tags: string[];
  actions: Cta[];
};

export type SocialLink = {
  platform: string;
  href: string;
  icon: string;
};
