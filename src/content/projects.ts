import type { ProjectHighlight } from "./types";

export const projectHighlights: ProjectHighlight[] = [
  {
    title: "n8n Automation Server",
    description:
      "A self-hosted automation environment orchestrating secure workflows for research, teaching, and operational tasks across FITM-KMUTNB.",
    image: {
      src: "/images/pic02.jpg",
      alt: "Interface of the n8n automation server.",
    },
    tags: ["Automation", "Workflow", "Cloud"],
    actions: [
      {
        label: "Launch n8n Server",
        href: "https://n8n.anirach.com",
        external: true,
      },
    ],
  },
  {
    title: "Doctor Chatty Bot",
    description:
      "An AI assistant experiment that delivers empathetic health guidance through conversational interfaces while reinforcing responsible automation practices.",
    image: {
      src: "/images/pic03.jpg",
      alt: "An interface mock for Doctor Chatty Bot.",
    },
    tags: ["Agentic AI", "Healthcare", "Experiment"],
    actions: [
      {
        label: "Try Doctor Chatty Bot",
        href: "https://doctor-chatty-bot.lovable.app",
        external: true,
      },
    ],
  },
];
