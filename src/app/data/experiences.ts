import { Experience } from "../types";

export const experiences: Experience[] = [
  {
    id: "vinsmart-future",
    role: "AI Engineer Intern",
    company: "Vinsmart Future",
    companyUrl: "https://www.linkedin.com/company/vinsmart-future",
    location: "Hanoi, Vietnam",
    period: "Dec 2026 – present",
    points: [],
    stack: [],
  },
  {
    id: "fpt-2026",
    role: "Backend Engineer Intern",
    company: "FPT Software",
    companyUrl: "https://fptsoftware.com/en",
    location: "Hanoi, Vietnam",
    period: "Sep – Nov 2026",
    points: [
      "Delivered **15+ production REST APIs** for a platform that manages medical equipment for multiple client organisations.",
      "Built equipment alerts that reach users in **near real time** through long polling.",
    ],
    stack: ["Java", "Spring Boot", "Keycloak", "PostgreSQL"],
  },
  {
    id: "teaching-assistant",
    role: "Teaching Assistant, Big Data Processing",
    company: "TU Delft",
    companyUrl: "https://www.tudelft.nl/en/",
    location: "Delft, Netherlands",
    period: "Sep – Nov 2025",
    points: [
      "Helped **30+ students** build and debug distributed data-processing applications.",
      "Explained functional programming, Unix tooling, and batch and stream processing.",
    ],
    stack: ["Apache Spark", "Apache Flink", "Scala"],
  },
  {
    id: "fpt-2025",
    role: "Software Engineering Intern",
    company: "FPT Software",
    companyUrl: "https://fptsoftware.com/en",
    location: "Remote",
    period: "Jun – Sep 2025",
    points: [
      "Built the serverless backend for a healthcare app that assesses patients' speech exercises and returns feedback in **under 15 seconds**.",
      "Deployed **10+ REST APIs on AWS**, with Cognito sign-in and Amazon Transcribe for speech-to-text.",
    ],
    stack: ["Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito"],
  },
  {
    id: "dizconto",
    role: "Software Engineer Intern",
    company: "Dizconto",
    companyUrl: "https://www.dizconto.com/",
    location: "Remote",
    period: "May – Oct 2025",
    points: [
      "Moved the ticketing module from Django to NestJS microservices, cutting its code by **about 30%**.",
      "Integrated Asaas payments, keeping orders consistent when a payment **fails or stalls**.",
    ],
    stack: ["NestJS", "TypeScript", "Django", "PostgreSQL"],
  },
  {
    id: "ret",
    role: "Software Engineer Intern",
    company: "RET, Rotterdam's public transport operator",
    companyUrl: "https://www.ret.nl/en/",
    location: "Rotterdam, Netherlands",
    period: "Apr – Jun 2025",
    points: [
      "Built **20+ REST APIs** for a dashboard mapping **80+ business processes**, replacing spreadsheets and hand-drawn diagrams.",
      "Designed the database schema that traces how a change in one process affects the others.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "React"],
  },
];
