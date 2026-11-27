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
  {
    id: "keepconnect",
    number: "005",
    name: "KeepConnect",
    tagline: "Student Skill & Project Marketplace",
    category: "FULL-STACK PLATFORM",
    isFeatured: true,
    imageUrl: "/images/projects/keepconnect-desktop.jpg",
    shortDescription:
      "A student-focused digital marketplace that enables students to showcase their skills, publish freelance-style services, discover opportunities, and connect with potential clients through verified seller profiles, saved bookmarks, and an integrated inquiry messaging system with persisted replies.",
    problem:
      "Students possess high-value technical, design, and creative capabilities but face severe friction finding campus gigs and building verified freelance portfolios. Mainstream freelance portals impose prohibitive identity verification barriers, high transaction fees, and lack campus-level trust networks.",
    solution:
      "Engineered an end-to-end student marketplace platform with Clerk authentication, Drizzle ORM and PostgreSQL persistence, multi-criteria service discovery with instant faceted filtering, seller portfolio management, service lifecycle controls (publish, edit, pause, archive), and an integrated client inquiry communication channel with persistent replies.",
    architecture:
      "Full-stack architecture built on Node.js and Express 5 backend with PostgreSQL and Drizzle ORM, coupled with a reactive React 19 and Vite frontend styled with Tailwind CSS 4 and Radix UI primitives. Validated end-to-end with OpenAPI and Zod contracts, and deployed on Replit cloud infrastructure.",
    features: [
      "Service discovery across categories and subcategories with live faceted search",
      "Advanced filtering by skills, pricing tiers, delivery duration, and student availability",
      "Professional seller profiles showcasing verified skills, bio, and portfolio assets",
      "Full service lifecycle management: create, edit, publish, pause, and archive listings",
      "Saved services, bookmarks, and quick inquiry history",
      "Integrated inquiry system with bidirectional, persisted student-client replies",
      "Clerk-powered authentication, session security, and account management",
      "Fully responsive desktop and mobile interface with fluid touch interactions",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Vite",
      "Radix UI",
      "TanStack Query",
      "React Hook Form",
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "Drizzle ORM",
      "Clerk",
      "REST APIs",
      "OpenAPI",
      "Zod",
      "Replit",
    ],
    groupedTechStack: {
      frontend: ["React 19", "TypeScript", "Tailwind CSS 4", "Vite"],
      uiState: ["Radix UI", "TanStack Query", "React Hook Form"],
      backend: ["Node.js", "Express 5"],
      database: ["PostgreSQL", "Drizzle ORM"],
      auth: ["Clerk"],
      apiValidation: ["REST APIs", "OpenAPI", "Zod"],
      deployment: ["Replit"],
    },
    hackathonContext: {
      eventName: "CoNSTruct 2.0 — Build for Impact",
      badgeLabel: "BUILT AT CoNSTruct 2.0 · PRODUCT × AI HACKATHON",
      collaboration: "Newton School of Technology × Replit",
      poweredBy: "POWERED BY REPLIT",
      description:
        "Developed in the context of CoNSTruct 2.0 — Build for Impact, a Product × AI Hackathon organized at Newton School of Technology in collaboration with Replit. The event brought together students to build and launch real products through mentorship and intensive product-building sprints.",
    },
    individualContribution:
      "Led end-to-end full-stack development: architected relational schema with PostgreSQL and Drizzle ORM, implemented Express 5 REST APIs with Zod schema validation, crafted the responsive React 19 / Tailwind 4 interface, and integrated Clerk authentication with persistent client inquiry threads.",
    githubUrl: "https://github.com/Deepsabhadiya31/KeepConnect",
    demoUrl: "https://keep-connect.replit.app/",
    docsUrl: "https://github.com/Deepsabhadiya31/KeepConnect/blob/main/replit.md",
  },
  {
    id: "shram-setu",
    number: "006",
    name: "Shram Setu",
    tagline: "Citizen-Centric Unorganised & Migrant Worker Digital Facilitation Portal",
    category: "CIVIC TECH",
    isFeatured: true,
    shortDescription:
      "A citizen-focused civic tech prototype built for Build What Moves India 2026 that removes bureaucratic barriers for India's 400M+ unorganised workers through a 3-step jargon-free registration workflow, portable interstate benefit tracking, and instant client-side PDF e-card generation.",
    problem:
      "India's 400M+ unorganised, platform, and migrant workers face severe bureaucratic friction registering on national social security portals. Confusing National Classification of Occupations (NCO) trade codes, multi-step forms, and lack of plain-language guidance prevent vulnerable citizens from accessing formal welfare safety nets.",
    solution:
      "Engineered an accessible citizen-first civic portal that distills worker registration into 3 plain-language steps, eliminates NCO jargon by mapping colloquial job titles to formal trades, generates instant downloadable PDF e-cards, maps contextual welfare schemes, and assists migrant workers with interstate benefits portability.",
    architecture:
      "Client-side React 18 and Vite SPA deployed to Vercel Edge Network. Features client-side PDF vector generation for mock e-cards, reactive state machines for 3-step registration, instant format validators for Indian mobile and Aadhaar numbers without storing PII, and offline-resilient local persistence.",
    userJourney: [
      "1. Identity & Mobile: Worker or CSC facilitator inputs basic personal information with client-side format checks (featuring a 1-click 'Raju test user' simulation).",
      "2. Plain-Language Occupation: Worker selects their everyday trade (e.g. delivery, carpentry, domestic work) which the system maps automatically to formal occupational classifications without NCO jargon.",
      "3. Address & Interstate Portability: Worker selects home state/district and indicates current migration destination to configure portable social-security continuity.",
      "4. Instant e-Card Generation: The application issues a mock e-Card with a unique Universal Account Number (UAN) and QR badge, instantly downloadable as a client-side PDF.",
      "5. Grounded Scheme Explorer & CSC Locator: Workers explore contextual welfare schemes (accidental cover, pension, healthcare) and locate nearby Common Service Centres.",
    ],
    features: [
      "3-step guided worker registration workflow removing bureaucratic complexity",
      "Plain-language occupation mapping without confusing NCO trade codes",
      "Instant client-side PDF e-Card generation with Universal Account Number (UAN) and QR code",
      "State and district migration portability guidance for interstate migrant workers",
      "Grounded welfare scheme discovery mapping worker profiles to eligible benefits",
      "Mock Common Service Centre (CSC) directory across major Indian states",
      "Bilingual UI foundation with English & Hindi field support",
      "One-click 'Raju test user' simulation for instant evaluation",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Client-Side PDF Gen",
      "Local Storage",
      "Civic Tech",
      "Vercel",
    ],
    groupedTechStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Vite"],
      uiState: ["Plain-Language Form Engine", "Stateful Wizard Hook"],
      pdfEngine: ["Client-Side PDF Rendering", "QR Code Generator"],
      persistence: ["Local Browser Storage", "Zero-PII Data Model"],
      deployment: ["Vercel Edge Network"],
    },
    hackathonContext: {
      eventName: "Build What Moves India 2026",
      badgeLabel: "BUILD WHAT MOVES INDIA 2026",
      collaboration: "Presented by Varun Mayya in partnership with OpenAI",
      poweredBy: "OPENAI / CODEX POWERED",
      description:
        "Developed for the Build What Moves India 2026 hackathon presented by Varun Mayya in partnership with OpenAI, challenging builders to improve real Indian public-service experiences through functional, citizen-focused prototypes with meaningful AI assistance.",
    },
    limitations: [
      "Demonstration & prototype build for hackathon evaluation only — not an official government website.",
      "No official government endorsement or affiliation with the Ministry of Labour & Employment.",
      "Uses mock OTP and client-side format validation; does not connect to UIDAI, bank APIs, or payment gateways.",
      "Does not transmit or store real citizen Personally Identifiable Information (PII).",
    ],
    individualContribution:
      "Designed and developed the accessible citizen-facing frontend architecture, the 3-step registration wizard with NCO jargon abstraction, client-side PDF e-card generation routines, welfare scheme explorer, and mock CSC directory.",
    demoUrl: "https://shram-setu-main.vercel.app/",
  },

  // ── N8N AUTOMATION PROJECTS ──────────────────────────────────────────────
  {
    id: "n8n-restaurant-booking",
    number: "007",
    name: "Restaurant Food Booking Automation",
    tagline: "Automated Telegram-to-Google-Sheets Food Ordering Pipeline",
    category: "N8N AUTOMATION",
    isFeatured: false,
    shortDescription:
      "An automated restaurant ordering workflow that uses a Telegram bot to collect customer food orders and routes them through n8n to organize and persist the data in Google Sheets — all without writing a single line of server code.",
    problem:
      "Small restaurants manually track phone or chat orders in spreadsheets, leading to missed orders, duplicate entries, and no real-time visibility into what customers are ordering.",
    solution:
      "Built an n8n workflow that listens for Telegram bot messages, parses order details, and automatically appends structured rows to a Google Sheets document — giving instant, organized order tracking with zero manual data entry.",
    architecture:
      "Event-driven n8n workflow: Telegram Trigger node → Message Parser → Google Sheets Append node. No backend server required; the entire pipeline runs inside n8n's cloud-hosted or self-hosted runtime.",
    features: [
      "Telegram bot receives customer orders in natural language",
      "n8n workflow parses and structures order data automatically",
      "Orders appended to Google Sheets in real time",
      "No manual data entry or backend server required",
      "Easily extendable with confirmation reply to customers",
    ],
    technologies: ["n8n", "Telegram Bot API", "Google Sheets API", "Webhook Triggers"],
    groupedTechStack: {
      automation: ["n8n Workflow Engine", "Webhook Trigger"],
      messaging: ["Telegram Bot API"],
      persistence: ["Google Sheets API"],
    },
    individualContribution:
      "Designed and built the complete n8n workflow: configured the Telegram bot trigger, implemented message parsing logic, and set up the Google Sheets integration to log orders with timestamps and customer details.",
  },
  {
    id: "n8n-telegram-chatbot",
    number: "008",
    name: "Telegram Customer Support Chatbot",
    tagline: "Automated 24/7 Customer Assistant with Multi-Topic Routing",
    category: "N8N AUTOMATION",
    isFeatured: false,
    shortDescription:
      "A Telegram chatbot built entirely with n8n that responds to common customer questions, provides helpful information, and routes users through basic support interactions — all through automated decision logic with no code.",
    problem:
      "Businesses without dedicated support teams struggle to respond promptly to common customer queries, leading to poor response times and inconsistent answers.",
    solution:
      "Created an n8n-powered Telegram chatbot workflow that uses a Switch/Router node to identify customer intent from incoming messages and routes each query to the appropriate automated reply, delivering instant 24/7 support responses.",
    architecture:
      "Linear n8n workflow: Telegram Trigger → Intent Router (Switch node) → Conditional Reply nodes → Telegram Send Message. Entirely no-code, running inside n8n with no external server.",
    features: [
      "Telegram bot handles incoming customer messages automatically",
      "Intent-based routing via n8n Switch node",
      "Automated replies for multiple common query types",
      "24/7 availability without human intervention",
      "Modular design — new topics added by extending the router",
    ],
    technologies: ["n8n", "Telegram Bot API", "Webhook Triggers", "Switch & Router Nodes"],
    groupedTechStack: {
      automation: ["n8n Workflow Engine", "Switch / Router Nodes"],
      messaging: ["Telegram Bot API", "Webhook Triggers"],
    },
    individualContribution:
      "Designed the full n8n workflow: set up the Telegram bot listener, built the multi-branch Switch router for intent detection, and authored automated reply templates for each supported query category.",
  },
];
