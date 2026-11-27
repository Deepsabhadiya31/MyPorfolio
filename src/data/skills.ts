import type { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    title: "SECTOR // 01 — PROGRAMMING LANGUAGES",
    subtitle: "SECTOR // 01 · CORE LANGUAGES",
    skills: [
      {
        name: "Python",
        category: "languages",
        description:
          "Practical scripting, data handling, and automation logic for building tools, bots, and utility workflows.",
        tag: "CORE LANGUAGE",
      },
      {
        name: "HTML5",
        category: "languages",
        description:
          "Structuring semantic, accessible web pages with modern standards, clear content hierarchy, and clean layouts.",
        tag: "WEB MARKUP",
      },
      {
        name: "CSS3",
        category: "languages",
        description:
          "Crafting modern layouts using Flexbox and Grid, custom tactical styling, media queries, and responsive interfaces.",
        tag: "STYLING & LAYOUT",
      },
    ],
  },
  {
    id: "automation",
    title: "SECTOR // 02 — AUTOMATION & WORKFLOW TECHNOLOGIES",
    subtitle: "SECTOR // 02 · PIPELINES & BOTS",
    skills: [
      {
        name: "n8n",
        category: "automation",
        description:
          "Visual node-based workflow automation platform connecting webhooks, third-party services, and custom logic into robust execution pipelines.",
        tag: "NODE WORKFLOWS",
      },
      {
        name: "Telegram Bot Automation",
        category: "automation",
        description:
          "Configuring Telegram bots via BotFather and webhooks to interact with users, handle commands, and route conversational data.",
        tag: "BOT ARCHITECTURE",
      },
      {
        name: "Google Sheets Integration",
        category: "automation",
        description:
          "Automating real-time data persistence, appending incoming customer entries, and synchronizing operational spreadsheets through API nodes.",
        tag: "DATA PERSISTENCE",
      },
      {
        name: "Workflow Automation",
        category: "automation",
        description:
          "Orchestrating multi-step automated sequences to eliminate repetitive manual processes and bridge disparate web services.",
        tag: "PROCESS LOGIC",
      },
      {
        name: "API Integration",
        category: "automation",
        description:
          "Connecting RESTful endpoints, configuring secure webhook triggers, parsing JSON payloads, and formatting data between APIs.",
        tag: "REST & WEBHOOKS",
      },
    ],
  },
  {
    id: "tools",
    title: "SECTOR // 03 — DEVELOPMENT TOOLS",
    subtitle: "SECTOR // 03 · ENVIRONMENT & PLATFORMS",
    skills: [
      {
        name: "Git & GitHub",
        category: "tools",
        description:
          "Tracking code revisions, managing commit history, and collaborating through repositories and cloud version control.",
        tag: "VERSION CONTROL",
      },
      {
        name: "Visual Studio Code",
        category: "tools",
        description:
          "Primary development editor configured with extensions for Python scripting, web authoring, and integrated terminal management.",
        tag: "CODE EDITOR",
      },
      {
        name: "Antigravity",
        category: "tools",
        description:
          "Agentic AI development environment and IDE for rapid prototyping, workflow design, and assisted code analysis.",
        tag: "AI IDE & PROTOTYPING",
      },
      {
        name: "Replit",
        category: "tools",
        description:
          "Cloud-based coding platform and hosting environment used for rapid development, testing, and live web deployments.",
        tag: "CLOUD WORKSPACE",
      },
      {
        name: "n8n",
        category: "tools",
        description:
          "Visual node-based workflow editor used to construct, test, and debug multi-step automations and trigger-action pipelines.",
        tag: "WORKFLOW ENGINE",
      },
      {
        name: "macOS Terminal",
        category: "tools",
        description:
          "Command-line environment for running developer utilities, testing scripts, and managing local filesystem workflows.",
        tag: "SHELL ENVIRONMENT",
      },
    ],
  },
  {
    id: "other",
    title: "SECTOR // 04 — OTHER TECHNICAL SKILLS",
    subtitle: "SECTOR // 04 · FOUNDATIONAL PRACTICES",
    skills: [
      {
        name: "CLI & Shell Basics",
        category: "other",
        description:
          "Navigating directories, executing command-line utilities, running scripts, and automating basic terminal tasks.",
        tag: "COMMAND LINE",
      },
      {
        name: "macOS zsh",
        category: "other",
        description:
          "Managing local shell configurations, setting environment variables, and organizing shell aliases for development efficiency.",
        tag: "SHELL CONFIG",
      },
      {
        name: "Git Version Control",
        category: "other",
        description:
          "Everyday source control fundamentals including staging changes, writing meaningful commit messages, and managing branches.",
        tag: "SOURCE CONTROL",
      },
      {
        name: "Debugging & Problem Solving",
        category: "other",
        description:
          "Analyzing execution errors, reading console traces and webhook logs, and systematically isolating issues in scripts.",
        tag: "DIAGNOSTICS",
      },
      {
        name: "Responsive Web Design",
        category: "other",
        description:
          "Crafting responsive web layouts that render consistently across desktop monitors, tablets, and mobile smartphones.",
        tag: "CROSS-DEVICE UI",
      },
      {
        name: "Prompt Engineering",
        category: "other",
        description:
          "Designing structured, context-rich prompts to guide AI models effectively during problem solving and code generation.",
        tag: "AI PROMPTING",
      },
    ],
  },
];
