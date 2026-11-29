import type { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-01",
    role: "Open-Source Core Contributor",
    organization: "S-AI-Projects / AlgoScope",
    period: "2026 — PRESENT",
    description: "Architected, refactored, and tested 10 production algorithm modules across dynamic programming, graph theory, monotonic data structures, and sorting algorithms for the AlgoScope visualization engine.",
    contributions: [
      "Implemented pure DP Longest Common Subsequence with multi-tie non-brittle validators and decisive mutation tests (R62-T050)",
      "Refactored Kahn's Topological Sort into pure in-degree queue processing with explicit cycle detection (R62-T046)",
      "Authored over 140 automated regression tests with 100% pass rates across Vitest and Node.js VM sandboxes",
      "Engineered mathematical benchmarking suites measuring runtime scaling across matrix dimensions from N=4 to N=1024",
    ],
    technologies: ["JavaScript (ES6+)", "React", "Vitest", "Vite", "Node.js VM", "Git"],
    type: "project",
  },
  {
    id: "exp-02",
    role: "Open-Source Security & Web Developer",
    organization: "DepVault & Collaborative Open-Source",
    period: "2025 — PRESENT",
    description: "Designed security middleware, defensive web protocols, and accessible frontend interfaces across open-source web repositories.",
    contributions: [
      "Authored comprehensive security suite introducing CSP, CORS, rate limiting, and SSRF prevention guards in DepVault",
      "Collaborated on responsive design fixes and UI accessibility enhancements in Project Archon and NovaStudios",
      "Built modern single-page applications with strict TypeScript typing, Tailwind CSS design systems, and Motion animations",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "Tailwind CSS", "React", "Jest"],
    type: "project",
  },
];
