interface Stop {
  /** Anchor of the entry, e.g. "ret" for #ret. */
  id: string;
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
  companyUrl?: string;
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
  /** The one outcome to show while the project is closed. */
  result?: string;
  points?: string[];
  /** Shown first, as solid chips: the quickest thing to scan for. */
  languages: string[];
  /** The rest of the stack, grouped, e.g. ["Data", "PostgreSQL"]. A closed project shows the first group. */
  tools: [group: string, names: string][];
  links: ProjectLink[];
  image: { src: string; alt: string; width: number; height: number; caption?: string };
  chart?: ResultChart;
}
