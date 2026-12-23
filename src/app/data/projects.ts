import { Project } from "../types";

export const featuredProjects: Project[] = [
  {
    id: "ultrasound-assistant",
    lines: ["A", "B"],
    title: "AI Ultrasound Reporting Assistant",
    period: "Dec 2026",
    summary:
      "A doctor dictates heart-scan findings and gets a completed report to check, correct and download as a Word file.",
    points: [
      "A solo project: I designed, built and deployed all of it, from speech-to-text to document export.",
      "Every value links back to the words it came from, and anything unverified is **flagged for the doctor**.",
      "Filled **53 of 56 fields** correctly across three synthetic test exams.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Whisper", "OpenRouter", "Auth0", "AWS S3"],
    links: [
      { label: "Live site (in Vietnamese)", href: "https://ai-ultrasound-frontend.vercel.app" },
    ],
    image: {
      src: "/projects/ultrasound.webp",
      alt: "The ultrasound app: dictated recordings on the left, and on the right a report form with each measurement linked to its recording",
      width: 1400,
      height: 875,
      caption: "Dictation on the left, the report it fills on the right. Demo prototype with synthetic patient data.",
    },
  },
  {
    id: "nutrition-assistant",
    lines: ["A", "B"],
    title: "AI Nutrition Assistant",
    period: "Nov – Dec 2026",
    summary:
      "A team project that plans a week of meals for people with diabetes. A clinician reviews every plan before the patient sees it.",
    points: [
      "Redesigned planning so the LLM picks the dishes and a mathematical optimiser fixes portions and limits.",
      "That raised the pass rate from **53% to 92%** and made each valid plan about **59 times cheaper**.",
      "Built the patient and clinician screens for planning, weekly tracking and approval.",
    ],
    stack: ["FastAPI", "LangGraph", "SciPy", "PostgreSQL", "Next.js"],
    links: [],
    chart: {
      title: "Meal plans that met every requirement",
      note: "36 runs each on the same development benchmark.",
      bars: [
        { label: "LLM + optimiser", value: 92, display: "92%", highlight: true },
        { label: "LLM alone", value: 53, display: "53%" },
      ],
    },
  },
  {
    id: "thesis",
    lines: ["A"],
    title: "Can LLMs write useful tests for Java libraries?",
    period: "Bachelor's thesis, Apr – Jun 2026",
    summary:
      "A Python pipeline that generates, runs and repairs unit tests for released Java libraries. Graded 8.5/10.",
    points: [
      "Tested **34 libraries and 350 classes** from Maven Central.",
      "Feeding compiler errors back to a local model raised compilation success from **44% to 58%** in a 20-library pilot.",
      "With a stronger model, the pipeline beat EvoSuite, an established test generator, on median line coverage.",
    ],
    stack: ["Python", "Java", "Maven", "JUnit", "JaCoCo", "Ollama"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/llm-test-generation" },
      { label: "Archived release", href: "https://doi.org/10.5281/zenodo.20718478" },
    ],
    chart: {
      title: "Median line coverage",
      note: "34 Java libraries, up to two repair attempts for each LLM.",
      bars: [
        { label: "My pipeline, DeepSeek V4 Flash", value: 80.5, display: "80.5%", highlight: true },
        { label: "EvoSuite", value: 68.2, display: "68.2%" },
        { label: "My pipeline, Qwen2.5-Coder 7B", value: 28.1, display: "28.1%" },
      ],
    },
  },
];

export const moreProjects: Project[] = [
  {
    id: "support-agent",
    lines: ["A"],
    title: "Support Triage Agent",
    period: "May 2026",
    summary:
      "Answers support tickets from 150+ help articles and passes sensitive or uncertain ones to a person. Top 30% of 1,349 entrants in a HackerRank hackathon.",
    stack: ["Python", "RAG", "ChromaDB", "OpenAI"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/support-agent-hackerrank-orchestrate" },
    ],
  },
  {
    id: "cs-revision",
    lines: ["B"],
    title: "CS Revision Platform",
    period: "Sep 2025",
    summary:
      "Past papers, notes and syllabuses in one place for the students I tutor, with accounts and progress tracking.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    links: [
      { label: "Live site", href: "https://cs-revision.vercel.app/" },
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/cs-revision-web" },
    ],
  },
  {
    id: "bill-splitter",
    lines: ["B"],
    title: "Bill Splitter",
    period: "Feb – Apr 2024",
    summary:
      "A desktop app for sharing group expenses that settles everyone's debts in as few payments as possible. Built in a team of five.",
    stack: ["Java", "Spring Boot", "JavaFX"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/splitty_manage_expenses" },
    ],
  },
];
