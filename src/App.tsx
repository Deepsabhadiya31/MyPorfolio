import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { SaiContributionsSection } from './sections/SaiContributionsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { EducationSection } from './sections/EducationSection';
import { ContactSection } from './sections/ContactSection';
import { useActiveSection } from './hooks/useActiveSection';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'contributions',
  'projects',
  'education',
  'contact',
];

export const App: React.FC = () => {
  const { activeSection } = useActiveSection(SECTION_IDS, 120);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-[#F5F5F5] flex flex-col font-sans selection:bg-[#FF4655] selection:text-white">
      {/* Sticky Tactical Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Single-Page Content Area with All 6 Mandatory S&AI Sections */}
      <main id="main-content" className="flex-grow">
        {/* 01. Profile & Hero */}
        <HeroSection />

        {/* 02. About Me (1 Mark) */}
        <AboutSection />

        {/* 03. Skills with Direct Project & PR Links (1.5 Marks) */}
        <SkillsSection />

        {/* 04. S&AI Open-Source Contributions (3 Marks - Highest Priority) */}
        <SaiContributionsSection />

        {/* 05. Technical Projects (2.5 Marks) */}
        <ProjectsSection />

        {/* 06. Education & Verified Achievements (1 Mark) */}
        <EducationSection />

        {/* 07. Contact with Matching GitHub Handle (1 Mark) */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
