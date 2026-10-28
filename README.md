# VALORANT-Inspired Personal Developer Portfolio

A modern, responsive, tactical developer portfolio inspired by the visual identity of VALORANT. Features dark tactical palettes (`#0B0B0F`), signature red accents (`#FF4655`), angular chamfered edges, smooth single-page scrolling, and micro-interactions powered by React, TypeScript, Tailwind CSS, and Motion.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Production Build & Preview
```bash
npm run build
npm run preview
```

---

## 🛠️ Personalization & Customization

All personal details, skills, and experience are centralized in typed configuration files—no need to touch UI components!

| Item | Location | Description |
| :--- | :--- | :--- |
| **Profile & Bio** | `src/data/portfolio.ts` | Name, callsign, role, headline, bio, location, coordinates, and availability status |
| **Social Links & Email** | `src/data/portfolio.ts` | GitHub, LinkedIn, email, and résumé URL |
| **Profile Photograph** | `public/images/profile.webp` | Drop your real photo here (PNG/WebP/JPG). Automatically falls back to the tactical SVG avatar if missing. |
| **Technical Skills** | `src/data/skills.ts` | Categorized tech stack (Frontend, Backend, Languages, Tools) |
| **Experience & Projects**| `src/data/experience.ts` | Professional history, academic projects, hackathons, and contributions |
| **Résumé PDF** | `public/resume.pdf` | Optional downloadable résumé file |

---

## 📁 Project Architecture

```
Portfolio/
├── public/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   └── profile.webp (drop photo here)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── SocialLink.tsx
│   │       ├── Reveal.tsx
│   │       └── Icons.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   ├── data/
│   │   ├── portfolio.ts
│   │   ├── skills.ts
│   │   └── experience.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── lib/
│   │   └── animations.ts
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🎨 Design System

- **Primary Background**: `#0B0B0F` (Deep tactical dark)
- **Secondary Background**: `#141419`
- **Elevated Surfaces**: `#1B1B22`
- **Primary Accent**: `#FF4655` (VALORANT signature crimson)
- **Primary Text**: `#F5F5F5`
- **Subtle Borders**: `#303038`
- **Display Typography**: Barlow Condensed
- **Body Typography**: Inter
- **Tactical Metadata**: JetBrains Mono
