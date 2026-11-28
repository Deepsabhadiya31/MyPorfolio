import type { EducationItem, AchievementItem } from '../types/portfolio';

export const educationData: EducationItem = {
  degree: "Bachelor of Technology (B.Tech) in Artificial Intelligence & Machine Learning",
  institution: "Newton School of Technology",
  period: "2026 — 2030",
  expectedGraduation: "2030",
  location: "Pune, Maharashtra, India",
  highlights: [
    "Core Foundations: Programming Fundamentals, Mathematics for AI/ML, Data Structures & Algorithms, Computer Science Foundations.",
    "Practical Application: Hands-on project development, Web Technologies, Workflow Automation, and Generative AI exploration.",
    "Active Engineering Focus: Continuous practical skill development, hackathon collaboration, and open-source contributions.",
  ],
};

export const achievementsData: AchievementItem[] = [
  {
    id: "sai-contributor",
    title: "Official S&AI Open-Source Contributor (Cohort R62)",
    organization: "S&AI Projects (AlgoScope)",
    date: "November 2026",
    verificationUrl: "https://github.com/S-AI-Projects/AlgoScope/pulls?q=is%3Apr+author%3ADeepsabhadiya31",
    verificationLabel: "Verify on GitHub",
    description: "Successfully authored, verified, and submitted 10 out of 10 algorithmic milestone pull requests for AlgoScope. Built pure dynamic programming implementations, Kahn's topological sort with cycle detection, failure-path safety, and mutation-resistant test suites with 100% test pass rates.",
    category: "open-source",
  },
  {
    id: "depvault-security",
    title: "Security Middleware & Defensive Infrastructure Author",
    organization: "DepVault Open Source",
    date: "2026",
    verificationUrl: "https://github.com/VaikunthAnkola/DepVault/pull/4",
    verificationLabel: "Verify Pull Request",
    description: "Authored comprehensive web security enhancement PR adding Content Security Policy (CSP), CORS origin protection, sliding-window rate limiters, archive decompression sanitization, and SSRF prevention guards.",
    category: "open-source",
  },
  {
    id: "collaborative-ui",
    title: "Open-Source UI/UX Layout Engineering Contributor",
    organization: "Project Archon & NovaStudios",
    date: "July 2026",
    verificationUrl: "https://github.com/Antidoteprashant/Project-_Archon/pull/65",
    verificationLabel: "Verify Pull Request",
    description: "Resolved critical layout rendering bugs, responsive z-index card layering, and accessible form controls across collaborative web development repositories.",
    category: "open-source",
  },
  {
    id: "minigit-cli",
    title: "CLI Git Engine & Status Colorization Contributor",
    organization: "MiniGit",
    date: "2026",
    verificationUrl: "https://github.com/datascientistabhishek/minigit/pull/4",
    verificationLabel: "Verify Pull Request",
    description: "Implemented status colorization and index stage inspections in the MiniGit command-line interface tool.",
    category: "open-source",
  },
];
