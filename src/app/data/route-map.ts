import { LineId } from "../types";

export const lines: Record<LineId, { name: string; paths: string[] }> = {
  // Coordinates live on a 1440 x 410 grid; every bend is 45 degrees.
  A: {
    name: "AI",
    paths: ["M620 150 L690 80 H1150 L1207 137 H1304"],
  },
  B: {
    name: "Backend",
    paths: [
      "M90 205 H345 L400 150 H700 L755 205 H1150 L1206 149 H1304",
      "M345 205 L400 260 H700 L755 205",
    ],
  },
  D: {
    name: "Data",
    paths: ["M90 205 L230 345 H860 L1000 205"],
  },
};

export const lineOrder: LineId[] = ["A", "B", "D"];

export interface Station {
  href: string;
  name: string;
  date: string;
  summary: string;
  lines: LineId[];
  x: number;
  y: number;
  label: "above" | "below";
}

/** In travel order, which is also the order of the vertical map on small screens. */
export const stations: Station[] = [
  { href: "#tu-delft", name: "TU Delft", date: "Sep 2023", summary: "Started BSc Computer Science and Engineering", lines: ["B", "D"], x: 90, y: 205, label: "above" },
  { href: "#bill-splitter", name: "Bill Splitter", date: "Feb 2024", summary: "Desktop app that settles group debts in few payments", lines: ["B"], x: 260, y: 205, label: "above" },
  { href: "#ret", name: "RET", date: "Apr 2025", summary: "Internship: 20+ APIs for a business process dashboard", lines: ["B"], x: 440, y: 150, label: "above" },
  { href: "#dizconto", name: "Dizconto", date: "May 2025", summary: "Internship: ticketing and payments in NestJS", lines: ["B"], x: 530, y: 260, label: "below" },
  { href: "#fpt-2025", name: "FPT Software", date: "Jun 2025", summary: "Internship: serverless AWS backend for a healthcare app", lines: ["A", "B"], x: 620, y: 150, label: "below" },
  { href: "#teaching-assistant", name: "Teaching Assistant", date: "Sep 2025", summary: "Big Data Processing at TU Delft, 30+ students", lines: ["D"], x: 740, y: 345, label: "below" },
  { href: "#cs-revision", name: "CS Revision", date: "Sep 2025", summary: "Revision site for the students I tutor", lines: ["B"], x: 820, y: 205, label: "above" },
  { href: "#support-agent", name: "Support Agent", date: "May 2026", summary: "Hackathon agent, top 30% of 1,349 entrants", lines: ["A"], x: 850, y: 80, label: "above" },
  { href: "#thesis", name: "Thesis", date: "Jun 2026", summary: "LLM-written tests for 34 Java libraries", lines: ["A"], x: 985, y: 80, label: "above" },
  { href: "#tu-delft", name: "Graduated cum laude", date: "Jun 2026", summary: "BSc from TU Delft with a GPA of 8.57/10", lines: ["B", "D"], x: 1000, y: 205, label: "above" },
  { href: "#fpt-2026", name: "FPT Software", date: "Sep 2026", summary: "Internship: 15+ production APIs for medical equipment", lines: ["B"], x: 1110, y: 205, label: "below" },
  { href: "#vinuni", name: "VinUniversity", date: "Nov 2026", summary: "12-week Applied AI Training Program", lines: ["A"], x: 1110, y: 80, label: "above" },
  { href: "#nutrition-assistant", name: "Nutrition AI", date: "Nov 2026", summary: "Meal planner: pass rate raised from 53% to 92%", lines: ["A", "B"], x: 1236, y: 143, label: "below" },
  { href: "#ultrasound-assistant", name: "Ultrasound AI", date: "Dec 2026", summary: "Dictated heart scans become finished reports", lines: ["A", "B"], x: 1304, y: 143, label: "above" },
];

export const terminus = {
  href: "#contact",
  name: "Your team?",
  date: "2027",
  summary: "Looking for a graduate or junior software role in Europe",
  x: 1384,
  y: 143,
};
