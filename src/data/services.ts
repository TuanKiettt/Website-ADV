export interface ServiceItem {
  id: string;
  index: string;
  shortTitle: string;
  fullTitle: string;
  description: string;
  image: string;
  url: string;
  variant: "paper" | "red";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "event-technology",
    index: "01",
    shortTitle: "Event Technology",
    fullTitle: "Event Technology",
    description:
      "Design responsive websites, landing pages and applications tailored to business needs.",
    image: "",
    url: "",
    variant: "paper",
  },
  {
    id: "social-media",
    index: "02",
    shortTitle: "Social Media",
    fullTitle: "Social Media",
    description:
      "Create and manage social content, visual assets, animations and community interactions.",
    image: "",
    url: "",
    variant: "red",
  },
  {
    id: "ai-production",
    index: "03",
    shortTitle: "AI production",
    fullTitle: "AI Production",
    description:
      "Develop scripts and produce TVCs, viral videos, short clips and conceptual photography.",
    image: "",
    url: "",
    variant: "paper",
  },
];