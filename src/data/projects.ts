import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: "algoscope",
    name: "AlgoScope — Algorithm Intelligence & Visualizer Suite",
    tagline: "High-performance algorithm visualizer, complexity lab, and mutation-resistant testing platform",
    featured: true,
    problemStatement:
      "Learning computer science algorithms through static pseudo-code or pre-compiled animations leaves learners unable to inspect intermediate memory states, detect invariant violations, or understand how boundary conditions and edge cases affect runtime execution.",
    solution:
      "Engineered a reactive, educational algorithm workbench featuring pure mathematical implementations, deterministic step generators, visual trace replays, and automated regression test harnesses with mutation testing to prove algorithmic correctness.",
    architecture:
      "Three-layer decoupled architecture: (1) Pure Algorithm Layer with zero DOM/UI dependencies; (2) Replay Engine generating normalized step snapshots (operations, variables, highlights); (3) Reactive React visualizer rendering interactive visual traces backed by Vitest regression suites and Node.js VM sandboxes.",
    technologies: [
      "React",
      "JavaScript (ES6+)",
      "Vite",
      "Vitest",
      "Node.js VM",
      "Tailwind CSS",
      "Dynamic Programming",
      "Graph Theory",
    ],
    individualContribution:
      "Core open-source contributor in S&AI Cohort R62. Implemented 10 pure algorithm modules (including 2D DP Longest Common Subsequence, Kahn's Topological Sort with cycle detection, Monotonic Deque Sliding Window Maximum, and Pancake Sort). Authored 10 pull requests, over 140 regression tests, complexity experiments, and decisive mutation tests.",
    githubUrl: "https://github.com/S-AI-Projects/AlgoScope",
    docsUrl: "https://github.com/S-AI-Projects/AlgoScope/pull/63",
    liveUrl: "https://github.com/S-AI-Projects/AlgoScope",
  },
  {
    id: "depvault",
    name: "DepVault — Package Security & Dependency Auditing Platform",
    tagline: "Automated vulnerability mitigation, defensive middleware, and package sandboxing engine",
    featured: true,
    problemStatement:
      "Modern web applications and package registries frequently consume untrusted third-party archives and external endpoints that can introduce Server-Side Request Forgery (SSRF), Cross-Site Scripting (XSS), archive decompression bombs, and API rate exhaustion.",
    solution:
      "Architected defensive security infrastructure including a strict Content Security Policy (CSP), Cross-Origin Resource Sharing (CORS) origin whitelisting, IP-based sliding window rate limiting, safe archive streaming guards, and private network SSRF defenses.",
    architecture:
      "Express.js middleware security gateway that intercepts incoming requests, enforces token-bucket rate quotas, strips dangerous headers, validates target URLs against internal IP ranges (SSRF protection), and inspects decompressing tar/zip streams for directory traversal vectors.",
    technologies: [
      "Node.js",
      "Express.js",
      "Web Security",
      "CSP",
      "CORS",
      "Rate Limiting",
      "SSRF Protection",
      "Jest",
    ],
    individualContribution:
      "Authored PR #4 to implement the comprehensive security policy: added strict Content-Security-Policy headers, customized CORS policies for production origins, added express rate limiters for sensitive endpoints, and built validation utilities to safeguard package archive extraction.",
    githubUrl: "https://github.com/Deepsabhadiya31/DepVault",
    docsUrl: "https://github.com/VaikunthAnkola/DepVault/pull/4",
    liveUrl: "https://github.com/VaikunthAnkola/DepVault",
  },
  {
    id: "valorant-portfolio",
    name: "VALORANT Tactical Developer Portfolio",
    tagline: "High-performance tactical developer portfolio built with React 19 and Tailwind CSS v4",
    featured: false,
    problemStatement:
      "Most developer portfolios rely on bloated templates, lack accessibility, provide no verifiable evidence for claimed technical skills, or fail to present academic and open-source contributions in a structured, professional format.",
    solution:
      "Developed a responsive, tactical agent-profile portfolio that strictly separates presentation from centralized typed data, guarantees WCAG AA contrast compliance, supports prefers-reduced-motion, and provides direct verification links for every listed skill and open-source contribution.",
    architecture:
      "Single-page component architecture powered by React 19, Tailwind CSS v4 design tokens with custom polygon clip-paths, Motion micro-interactions, an active-section IntersectionObserver hook, and centralized TypeScript data models.",
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "Vite",
      "Lucide React",
    ],
    individualContribution:
      "Sole architect and developer. Designed the complete tactical visual identity, wrote all modular components, built responsive navigation with mobile drawer, implemented keyboard accessibility, and configured automated production build tooling.",
    githubUrl: "https://github.com/Deepsabhadiya31/MyPorfolio",
    docsUrl: "https://github.com/Deepsabhadiya31/MyPorfolio/blob/main/README.md",
    liveUrl: "https://github.com/Deepsabhadiya31/MyPorfolio",
  },
];
