# VALORANT-Inspired Personal Developer Portfolio
### S&AI Project Portfolio Guidelines Compliant Edition

A modern, responsive, tactical developer portfolio inspired by the visual identity of VALORANT. Features dark tactical palettes (`#0B0B0F`), signature red accents (`#FF4655`), angular chamfered edges, smooth single-page scrolling, and micro-interactions powered by React 19, TypeScript, Tailwind CSS v4, and Motion.

Audit and optimized against the official **S&AI Project Portfolio Guidelines** (10-Mark Rubric).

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

### 3. Production Build & Verification
```bash
npm run build
npm run preview
```

---

## 🏆 S&AI Portfolio Evaluation Structure (10 Marks)

| Section | Rubric Marks | Component | Data Source | Key Content Included |
| :--- | :--- | :--- | :--- | :--- |
| **1. About Me** | **1.0 Mark** | `AboutSection.tsx` | `src/data/portfolio.ts` | 4-sentence bio covering degree program, institution, academic standing, technical focus, and professional objectives. |
| **2. Skills** | **1.5 Marks** | `SkillsSection.tsx` | `src/data/skills.ts` | Categorized stack (Languages, Frameworks, Tools, Other). **100% evidence-backed** with direct links to S&AI PRs or project code. |
| **3. S&AI Contributions** | **3.0 Marks** | `SaiContributionsSection.tsx` | `src/data/saiContributions.ts` | Highest content priority. Features `S-AI-Projects/AlgoScope`, all 10 tasks (R62-T041 to R62-T050), Task IDs, PR titles, direct URLs, descriptions of modifications, and technical rationales. |
| **4. Projects** | **2.5 Marks** | `ProjectsSection.tsx` | `src/data/projects.ts` | 3 comprehensive technical projects: AlgoScope, DepVault, and Tactical Portfolio. Includes problem statement, solution, architecture, tech stack, individual contribution, repo link, and docs link. |
| **5. Education & Achievements** | **1.0 Mark** | `EducationSection.tsx` | `src/data/education.ts` | Degree, institution, timeline, expected graduation date, plus 4 verified achievements with dates and external verification links. |
| **6. Contact** | **1.0 Mark** | `ContactSection.tsx` | `src/data/portfolio.ts` | Direct email, verified GitHub handle (`Deepsabhadiya31` matching official S&AI submissions), and LinkedIn. |

---

## 🛠️ Personalization & Centralized Data Architecture

All personal details, skills, projects, and contributions are strictly separated from UI components:

| Item | Location | Description |
| :--- | :--- | :--- |
| **Profile, Bio & Socials** | `src/data/portfolio.ts` | Name, callsign, role, academic bio, location, coordinates, email, GitHub (`Deepsabhadiya31`), and LinkedIn |
| **Technical Skills** | `src/data/skills.ts` | Categorized tech stack with mandatory external evidence links |
| **S&AI Contributions** | `src/data/saiContributions.ts` | Repository metadata and all 10 S&AI pull requests with Task IDs, descriptions, and technical rationales |
| **Projects** | `src/data/projects.ts` | Detailed technical projects with problem statements, solutions, architectures, and links |
| **Education & Achievements** | `src/data/education.ts` | Academic degree progress, institution details, and verified accomplishments with verification URLs |
| **Profile Photograph** | `public/images/profile.webp` | Real photograph (PNG/WebP/JPG). Automatically falls back to tactical SVG avatar if missing |

---

## 📁 Project Architecture

```
Portfolio/
├── public/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   └── profile.webp (drop photo here)
│   ├── icons.svg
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
│   │   ├── SaiContributionsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── EducationSection.tsx
│   │   └── ContactSection.tsx
│   ├── data/
│   │   ├── portfolio.ts
│   │   ├── skills.ts
│   │   ├── saiContributions.ts
│   │   ├── projects.ts
│   │   ├── education.ts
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
