import type { OpenSourceProject } from '../types/portfolio';
import { saiContributionsData } from './saiContributions';

export const majorOpenSourceContributions: OpenSourceProject[] = [
  {
    id: "algoscope",
    name: "AlgoScope — Interactive Algorithm Visualizer",
    tagline: "MY BIGGEST OPEN-SOURCE CONTRIBUTION · CORE ENGINEERING MILESTONE",
    isBiggestContribution: true,
    repositoryUrl: "https://github.com/S-AI-Projects/AlgoScope",
    demoUrl: "https://algo-scope-virid.vercel.app",
    overview:
      "AlgoScope is a high-performance educational platform designed to demystify complex computer science data structures and algorithms through interactive, real-time visual traces and step-by-step state animations. It eliminates the opacity of textbook pseudo-code by providing learners with transparent, observable algorithm states.",
    myContributionSummary:
      "As a core contributor in S&AI Cohort R62, I authored, verified, and merged 10 comprehensive production pull requests (R62-T041 through R62-T050). My contributions established pure mathematical algorithmic foundations, decoupled step generator architectures, failure-path safety mechanisms, in-depth complexity benchmarking suites, and decisive mutation-resistant test harnesses with 100% regression pass rates.",
    technologies: [
      "React",
      "JavaScript (ES6+)",
      "Vitest",
      "Vite",
      "Node.js VM",
      "Dynamic Programming",
      "Graph Theory",
      "Tailwind CSS",
    ],
    prs: saiContributionsData.map((c) => ({
      prNumber: c.prNumber,
      taskId: c.taskId,
      title: c.title,
      url: c.prUrl,
      status: 'Verified',
      technicalChanges: c.modifications.join(' • '),
    })),
    keyHighlights: [
      "10 of 10 Official S&AI Production Tasks Submitted & Verified",
      "140+ Automated Vitest Regression Tests with Zero Failures",
      "Decisive Mutation Testing: Inverted comparison operators automatically caught and rejected",
      "O(N²) Quadratic Empirical Scaling Benchmarks across N=4 to N=1024 matrix dimensions",
      "Pure Functional Contracts: Zero in-place input mutation guaranteed across all algorithm modules",
    ],
  },
  {
    id: "minigit",
    name: "MiniGit — Python Implementation of Git Core Internals",
    tagline: "COMMAND-LINE VERSION CONTROL ENGINE & OBJECT STORE",
    isBiggestContribution: false,
    repositoryUrl: "https://github.com/datascientistabhishek/minigit",
    overview:
      "MiniGit is an open-source educational CLI tool written in Python that re-implements the core plumbing and porcelain architecture of Git from scratch. It provides developers and learners with a clean, understandable look into SHA-1 content addressing, blob and tree object serialization, commit DAG structures, and staging index manipulation.",
    myContributionSummary:
      "Contributed Pull Request #4 to enhance the developer experience and terminal feedback in minigit status. Added ANSI terminal colorization differentiating staged files (in green) and unstaged changes (in red), and implemented informative developer advice when minigit add is executed with empty or missing arguments.",
    technologies: [
      "Python 3",
      "Git Internals",
      "SHA-1 Hash Addressing",
      "CLI Engineering",
      "ANSI Terminal Formatting",
      "File I/O",
    ],
    prs: [
      {
        prNumber: 4,
        title: "feat: add status colors and advice on empty add",
        url: "https://github.com/datascientistabhishek/minigit/pull/4",
        status: 'Open',
        technicalChanges:
          "Status Colors in 'minigit status': Highlights staged files in ANSI green and unstaged modifications in red. Advice on empty add: Displays clear guidance when 'minigit add' is invoked without file arguments.",
      },
    ],
    keyHighlights: [
      "Terminal UX Enhancement: Differentiated staged and modified working tree files via ANSI color codes",
      "Defensive CLI Ergonomics: Provided helpful guidance instead of unhandled exceptions on empty input",
      "Object Store Familiarity: Hands-on exploration of Git's .git/objects hierarchy and index serialization",
    ],
  },
];
