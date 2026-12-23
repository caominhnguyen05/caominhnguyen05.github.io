/** The three lines on the map: AI, Backend and Data. */
export type LineId = "A" | "B" | "D";

interface Stop {
  /** Anchor used by the map, e.g. "ret" for #ret. */
  id: string;
  lines: LineId[];
}

export interface Education extends Stop {
  institution: string;
  website: string;
  degree: string;
  period: string;
  result?: string;
  details: string[];
}

export interface Experience extends Stop {
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  period: string;
  /** Wrap the words a skimming reader should catch in **double asterisks**. */
  points: string[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ResultChart {
  title: string;
  note: string;
  bars: { label: string; value: number; display: string; highlight?: boolean }[];
}

export interface Project extends Stop {
  title: string;
  period: string;
  summary: string;
  points?: string[];
  stack: string[];
  links: ProjectLink[];
  image?: { src: string; alt: string; width: number; height: number; caption: string };
  chart?: ResultChart;
}
