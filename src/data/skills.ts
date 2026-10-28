import type { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "SECTOR // 01",
    skills: [
      { name: "React", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Next.js", category: "frontend" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "HTML5 / CSS3", category: "frontend" },
      { name: "JavaScript (ES6+)", category: "frontend" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    subtitle: "SECTOR // 02",
    skills: [
      { name: "Node.js", category: "backend" },
      { name: "Express", category: "backend" },
      { name: "PostgreSQL", category: "backend" },
      { name: "REST APIs", category: "backend" },
    ],
  },
  {
    id: "languages",
    title: "Core Languages",
    subtitle: "SECTOR // 03",
    skills: [
      { name: "TypeScript", category: "languages" },
      { name: "JavaScript", category: "languages" },
      { name: "Python", category: "languages" },
      { name: "C / C++", category: "languages" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Deployment",
    subtitle: "SECTOR // 04",
    skills: [
      { name: "Git & GitHub", category: "tools" },
      { name: "Vite", category: "tools" },
      { name: "Docker", category: "tools" },
      { name: "Linux / Bash", category: "tools" },
      { name: "Figma", category: "tools" },
    ],
  },
];
