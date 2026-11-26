import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: "depvault",
    number: "000",
    name: "DepVault — Hacktoberfest 2026",
    tagline: "Automated Package Security Scanner & Malicious Dependency Blocker",
    category: "FEATURED MISSION",
    isFeatured: true,
    shortDescription:
      "A collaborative team hackathon project focusing on dependency security and detecting potentially malicious npm and PyPI packages before installation through automated in-memory analysis and Allow/Warn/Block decisions.",
    problem:
      "Modern web developers and CI/CD pipelines frequently install third-party packages from registries like npm and PyPI that contain supply chain vectors, obfuscated payloads, reverse shells, or decompression bombs.",
    solution:
      "Built an automated security scan backend that downloads packages directly into memory, verifies SHA integrity hashes, runs multi-stage AST pattern heuristics, and delivers an instant Allow / Warn / Block verdict with forensic proof without executing package code.",
    architecture:
      "Layered Node.js 20+ and Express microservice featuring an isolated inspection sandbox, strict Content Security Policy, token-bucket IP rate limiting, archive stream safety validators, and Netlify/Render deployment pipelines.",
    features: [
      "In-memory npm & PyPI package inspection without local execution",
      "Three-tier verdict classification: Allow, Warn, and Block with evidence",
      "Defense against SSRF, prototype pollution, and zip slip decompression bombs",
      "Cryptographic SHA-512 hash validation against official registry metadata",
      "Detailed vulnerability explanations with line-by-line file forensics",
    ],
    technologies: [
      "Node.js 20+",
      "Express.js",
      "Security Middleware",
      "CORS",
      "CSP",
      "Rate Limiting",
      "SSRF Protection",
      "Jest",
      "Render",
      "Netlify",
    ],
    individualContribution:
      "Authored PR #4 to implement the comprehensive security policy: engineered strict Content Security Policy (CSP) headers, CORS origin whitelisting, IP sliding-window rate limiters, SSRF private network guards, and safe archive extraction utilities.",
    githubUrl: "https://github.com/VaikunthAnkola/DepVault",
    docsUrl: "https://github.com/VaikunthAnkola/DepVault/pull/4",
    demoUrl: "https://depvault.netlify.app",
  },
  {
    id: "perplexity-explorer",
    number: "001",
    name: "Perplexity Explorer (Surprisal)",
    tagline: "In-Browser Causal Language Model Token Probability & Perplexity Laboratory",
    category: "AI / LLM EXPLORATION",
    isFeatured: false,
    shortDescription:
      "An interactive educational application that demonstrates how causal language models tokenize text, calculate token probabilities, predict subsequent tokens, and measure sequence perplexity in real time.",
    problem:
      "Concepts like tokenization, negative log-likelihood, surprisal (-log₂ P), and sequence perplexity in Large Language Models are mathematically abstract, making it difficult for students and developers to visualize how models evaluate textual fluency.",
    solution:
      "Engineered an interactive browser laboratory powered by Transformers.js and DistilGPT-2 running 100% on the client with zero backend requirements or API keys, providing interactive next-token candidate probability bars and color-coded surprisal heatmaps.",
    architecture:
      "WebAssembly-accelerated client-side model inference using Transformers.js running DistilGPT-2 ONNX models in the browser, custom token probability visualizers, and reactive mathematical computation.",
    features: [
      "100% client-side inference using Transformers.js and DistilGPT-2 (zero API keys needed)",
      "Interactive token-by-token surprisal heatmap visualization (-log₂ P)",
      "Real-time sequence perplexity calculation: e^(cross-entropy)",
      "Next-token candidate ranking with top-k probability distributions",
      "Dynamic text input testing with instant visualization updates",
    ],
    technologies: [
      "JavaScript (ES6+)",
      "Transformers.js",
      "DistilGPT-2",
      "ONNX Runtime",
      "HTML5",
      "CSS3",
      "Math Calculations",
    ],
    individualContribution:
      "Sole architect and developer. Implemented client-side model loading, tokenizer integration, mathematical cross-entropy and perplexity calculation routines, and color-scaled surprisal heatmap rendering.",
    githubUrl: "https://github.com/Deepsabhadiya31/Perplexity-Explorer",
    docsUrl: "https://github.com/Deepsabhadiya31/Perplexity-Explorer/blob/main/README.md",
  },
  {
    id: "llm-pipeline",
    number: "002",
    name: "LLM Pipeline Explorer",
    tagline: "Interactive 3D Scientific Visualization Lab for LLM Token & Embedding Transformations",
    category: "AI / LLM EXPLORATION",
    isFeatured: false,
    shortDescription:
      "An interactive AI learning laboratory that visualizes tokenization, subword decomposition, 384-dimensional neural embeddings, and PCA dimensionality reduction in an interactive 3D semantic vector space.",
    problem:
      "Educational resources often explain LLMs conceptually but fail to visualize the intermediate transformations between raw text, discrete token IDs, high-dimensional vector spaces, and clustering behavior.",
    solution:
      "Developed a full pipeline visualizer that takes arbitrary user sentences, breaks them down into subwords, extracts high-dimensional embeddings, and computes 3D Principal Component Analysis (PCA) projections for real-time spatial exploration.",
    architecture:
      "Pure frontend visualizer with custom 3D canvas rendering, linear algebra routines for covariance matrix eigen-decomposition (PCA), and dynamic vector clustering algorithms deployed to Vercel.",
    features: [
      "End-to-end LLM pipeline stage visualization (Raw Text → Subwords → IDs → Embeddings → 3D Space)",
      "In-browser 3D semantic vector space with orbit controls, rotation, and distance measurement",
      "Principal Component Analysis (PCA) reducing 384-D vector representations to 3D Cartesian coordinates",
      "Cosine similarity calculation between tokens and sentence vectors",
      "Responsive, dark-themed scientific laboratory interface",
    ],
    technologies: [
      "JavaScript",
      "HTML5 Canvas",
      "3D Vector Math",
      "Linear Algebra / PCA",
      "CSS3",
      "Vercel",
    ],
    individualContribution:
      "Sole designer and engineer. Built the 3D projection engine, PCA dimensionality reduction math, interactive orbital controls, and deployed the production application to Vercel.",
    githubUrl: "https://github.com/Deepsabhadiya31/llm-pipeline",
    docsUrl: "https://github.com/Deepsabhadiya31/llm-pipeline/blob/main/README.md",
    demoUrl: "https://llm-pipeline-nine.vercel.app",
  },
  {
    id: "shopledger",
    number: "003",
    name: "ShopLedger",
    tagline: "Digital Retail Ledger & Real-Time Payment Tracking System",
    category: "FULL-STACK PLATFORM",
    isFeatured: false,
    shortDescription:
      "A digital retail ledger and payment-tracking platform designed for neighborhood merchants and customers, featuring passwordless authentication, balance settlements, and retail transaction workflows.",
    problem:
      "Small and medium retail merchants struggle with manual paper credit logs, delayed customer settlements, reconciliation errors, and lack of verified digital payment audit trails.",
    solution:
      "Engineered a cloud-native dual-portal web application with Google OAuth/OpenID authentication, real-time balance reconciliation, automated UPI QR generation, customer statement exports, and multi-staff management.",
    architecture:
      "Full-stack TypeScript application with React/Tailwind frontend, Express/Node.js API gateway, file-backed atomic transaction database, and Vercel serverless deployment.",
    features: [
      "Passwordless Google OAuth 2.0 / OpenID Connect authentication flow",
      "Dual-role merchant dashboard and customer ledger views",
      "Real-time purchase recording, credit tracking, and instant balance settlement",
      "Dynamic UPI QR payment code generation per transaction",
      "Downloadable digital invoice receipts and customer credit logs",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "Google OAuth 2.0",
      "Vercel",
    ],
    individualContribution:
      "Designed and developed the full-stack architecture, OAuth authentication engine, daily ledger reconciliation state machine, and clean responsive mobile-first UI for merchant operations.",
    githubUrl: "https://github.com/Deepcode31/ShopLedger",
    docsUrl: "https://github.com/Deepcode31/ShopLedger/blob/main/README.md",
  },
  {
    id: "factloom-ai",
    number: "004",
    name: "FactLoom AI — Multimodal Agentic Platform",
    tagline: "Autonomous Agentic AI Workbench with Multimodal Tool Orchestration & Monaco Code Execution",
    category: "AI / LLM EXPLORATION",
    isFeatured: false,
    shortDescription:
      "An interactive multimodal AI agent and developer workbench designed for advanced text conversation, Monaco code editing, multi-turn reasoning, image analysis, and automated tool-calling workflows.",
    problem:
      "Generic chat interfaces cannot handle complex multi-turn developer workflows that require switching between conversational reasoning, interactive code editing, visual artifact generation, and server-side tool orchestration.",
    solution:
      "Engineered an autonomous agentic platform using Google's GenAI SDK (@google/genai v2.4), featuring intent-aware tool calling, integrated Monaco code editor, dynamic server-side function execution, and multimodal visual document reasoning.",
    architecture:
      "Express/TSX backend server (server.ts) with server-side Gemini 2.0 API orchestration, Monaco Editor embedded in a reactive React/Tailwind frontend, and an intent routing engine that activates tools on-demand.",
    features: [
      "Autonomous agent orchestration: routes requests between conversational, coding, reasoning, and visual tools",
      "Embedded Monaco Code Editor with syntax highlighting and code generation",
      "Server-side tool execution via Google GenAI SDK (@google/genai)",
      "Multimodal image and document comprehension capabilities",
      "Structured conversation state management and live execution feedback",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Google GenAI SDK",
      "Monaco Editor",
      "Tailwind CSS v4",
      "Express",
    ],
    individualContribution:
      "Architected the agent system prompt and intent routing logic, built the server-side Gemini API gateway, integrated the Monaco Editor component, and styled the high-productivity developer interface.",
    githubUrl: "https://github.com/Deepcode31/Factloom-Ai",
    docsUrl: "https://github.com/Deepcode31/Factloom-Ai/blob/main/README.md",
  },
];
