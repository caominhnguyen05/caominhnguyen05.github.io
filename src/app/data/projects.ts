import { Project } from "../types";

export const featuredProjects: Project[] = [
  {
    id: "ultrasound-assistant",
    title: "AI Ultrasound Reporting Assistant",
    period: "Dec 2026",
    summary:
      "A doctor dictates heart-scan findings and gets a completed report to check, correct and download as a Word file.",
    points: [
      "A solo project: I designed, built and deployed all of it, from speech-to-text to document export.",
      "Every value links back to the words it came from, and anything unverified is **flagged for the doctor**.",
      "Filled **53 of 56 fields** correctly across three synthetic test exams.",
    ],
    languages: ["TypeScript", "Python"],
    tools: [
      ["Frameworks", "Next.js, FastAPI"],
      ["AI", "Whisper speech-to-text, LLM via OpenRouter"],
      ["Data and cloud", "PostgreSQL, AWS S3, Auth0, Docker"],
    ],
    links: [
      { label: "Live site (in Vietnamese)", href: "https://ai-ultrasound-frontend.vercel.app" },
    ],
    image: {
      src: "/projects/ultrasound-landing.webp",
      alt: "Landing page of the ultrasound app: a doctor at an ultrasound machine, with the headline Dictate the scan, the report fills itself",
      width: 1440,
      height: 900,
      caption: "Landing page, translated for this picture. A demo prototype that uses synthetic patient data.",
    },
  },
  {
    id: "nutrition-assistant",
    title: "AI Nutrition Assistant",
    period: "Nov – Dec 2026",
    summary:
      "A team project that plans a week of meals for people with diabetes. A clinician reviews every plan before the patient sees it.",
    points: [
      "Redesigned planning so the LLM picks the dishes and a mathematical optimiser fixes portions and limits.",
      "That raised the pass rate from **53% to 92%** and made each valid plan about **59 times cheaper**.",
      "Built the patient and clinician screens for planning, weekly tracking and approval.",
    ],
    languages: ["Python", "TypeScript"],
    tools: [
      ["Frameworks", "FastAPI, Next.js"],
      ["AI", "LangGraph, SciPy optimiser"],
      ["Data and cloud", "PostgreSQL, Auth0, Docker"],
    ],
    links: [],
    image: {
      src: "/projects/nutrition-landing.webp",
      alt: "Landing page of the NutriAI meal planner, showing its three steps: enter ingredients, expert review, approved plan",
      width: 1440,
      height: 900,
      caption: "Landing page, translated for this picture. The code is in a private team repository.",
    },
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
    title: "Can LLMs write useful tests for Java libraries?",
    period: "Bachelor's thesis, Apr – Jun 2026",
    summary:
      "A Python pipeline that generates, runs and repairs unit tests for released Java libraries. Graded 8.5/10.",
    points: [
      "Tested **34 libraries and 350 classes** from Maven Central.",
      "Feeding compiler errors back to a local model raised compilation success from **44% to 58%** in a 20-library pilot.",
      "With a stronger model, the pipeline beat EvoSuite, an established test generator, on median line coverage.",
    ],
    languages: ["Python", "Java"],
    tools: [
      ["Testing", "JUnit, JaCoCo, Maven"],
      ["AI", "Ollama, OpenRouter"],
    ],
    links: [
      { label: "Paper (TU Delft repository)", href: "https://repository.tudelft.nl/record/uuid:0a3ad840-f579-48cc-84db-3bc4c5a5da94" },
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/llm-test-generation" },
      { label: "Full poster", href: "/projects/thesis-poster.webp" },
      { label: "Archived release", href: "https://doi.org/10.5281/zenodo.20718478" },
    ],
    image: {
      src: "/projects/thesis-poster.webp",
      alt: "My TU Delft thesis poster, with the pipeline diagram and coverage results",
      width: 2245,
      height: 1587,
    },
    chart: {
      title: "Median line coverage",
      note: "My pipeline with two LLMs, against EvoSuite, on 34 Java libraries.",
      bars: [
        { label: "DeepSeek V4 Flash", value: 80.5, display: "80.5%", highlight: true },
        { label: "EvoSuite", value: 68.2, display: "68.2%" },
        { label: "Qwen2.5-Coder 7B", value: 28.1, display: "28.1%" },
      ],
    },
  },
];

export const moreProjects: Project[] = [
  {
    id: "support-agent",
    title: "Support Triage Agent",
    period: "May 2026",
    summary:
      "Answers support tickets from 150+ help articles and passes sensitive or uncertain ones to a person. Top 30% of 1,349 entrants in a HackerRank hackathon.",
    languages: ["Python"],
    tools: [
      ["AI", "OpenAI, RAG, scikit-learn"],
      ["Data", "ChromaDB"],
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/support-agent-hackerrank-orchestrate" },
    ],
    image: {
      src: "/projects/support-agent.webp",
      alt: "Terminal output of the agent answering one support ticket and escalating a payment ticket to a person",
      width: 1440,
      height: 900,
      caption: "Saved results from a run, in the format the program prints.",
    },
  },
  {
    id: "cs-revision",
    title: "CS Revision Platform",
    period: "Sep 2025",
    summary:
      "Past papers, notes and syllabuses in one place for the students I tutor, with accounts and progress tracking.",
    languages: ["TypeScript"],
    tools: [
      ["Frameworks", "Next.js, Tailwind CSS, Better Auth"],
      ["Data", "PostgreSQL, Prisma"],
    ],
    links: [
      { label: "Live site", href: "https://cs-revision.vercel.app/" },
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/cs-revision-web" },
    ],
    image: {
      src: "/projects/cs-revision.webp",
      alt: "Home page of the CS revision site, with past papers, books, syllabus and revision notes",
      width: 1440,
      height: 900,
    },
  },
  {
    id: "bill-splitter",
    title: "Bill Splitter",
    period: "Feb – Apr 2024",
    summary:
      "A desktop app for sharing group expenses that settles everyone's debts in as few payments as possible. Built in a team of five.",
    languages: ["Java"],
    tools: [
      ["Frameworks", "Spring Boot, JavaFX"],
      ["Data", "H2, JPA"],
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/caominhnguyen05/splitty_manage_expenses" },
    ],
    image: {
      src: "/projects/bill-splitter.webp",
      alt: "The Bill Splitter app showing the participants and expenses of a group event",
      width: 856,
      height: 805,
    },
  },
];
