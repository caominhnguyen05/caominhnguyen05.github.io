import { Education } from "../types";

export const education: Education[] = [
  {
    id: "vinuni",
    lines: ["A"],
    institution: "VinUniversity",
    website: "https://vinuni.edu.vn/",
    degree: "Applied AI Training Program",
    period: "Nov 2026 – present",
    details: [
      "A 12-week programme of project work on AI agents, evaluation and responsible AI, with industry mentors.",
    ],
  },
  {
    id: "tu-delft",
    lines: ["B", "D"],
    institution: "Delft University of Technology",
    website: "https://www.tudelft.nl/en/",
    degree: "BSc Computer Science and Engineering",
    period: "Sep 2023 – Jun 2026",
    result: "Cum laude, GPA 8.57/10",
    details: [
      "Specialised in data: Big Data Processing, Data Mining and Computational Intelligence.",
    ],
  },
  {
    id: "vinschool",
    lines: [],
    institution: "Vinschool The Harmony",
    website: "https://vinschool.edu.vn/en/home-page/",
    degree: "Cambridge International A Levels",
    period: "2021 – 2023",
    result: "A* in Mathematics (97%) and Computer Science (91%)",
    details: [],
  },
];
