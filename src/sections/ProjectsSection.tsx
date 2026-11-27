import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projectsData } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { KeepConnectDossier } from '../components/projects/KeepConnectDossier';
import { ShramSetuDossier } from '../components/projects/ShramSetuDossier';
import { FeaturedMissionCard } from '../components/projects/FeaturedMissionCard';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectDetailModal } from '../components/projects/ProjectDetailModal';
import { Shield, Sparkles, Filter, FileText, HeartHandshake, Zap } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<'all' | 'ai' | 'fullstack'>('all');

  const keepConnectProject = projectsData.find((p) => p.id === 'keepconnect');
  const shramSetuProject = projectsData.find((p) => p.id === 'shram-setu');
  const depVaultProject = projectsData.find((p) => p.id === 'depvault');
  const n8nProjects = projectsData.filter((p) => p.category === 'N8N AUTOMATION');
  const personalProjects = projectsData.filter(
    (p) =>
      p.id !== 'keepconnect' &&
      p.id !== 'shram-setu' &&
      p.id !== 'depvault' &&
      p.category !== 'N8N AUTOMATION'
  );

  const filteredPersonalProjects = personalProjects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'ai') return p.category === 'AI / LLM EXPLORATION';
    if (filter === 'fullstack') return p.category === 'FULL-STACK PLATFORM';
    return true;
  });

  return (
    <section
      id="projects"
      aria-label="Mission Archive: Projects Section"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60 overflow-hidden"
    >
      {/* Background Decorative Ambience */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-1/4 -left-40 w-96 h-96 bg-[#FF4655]/5 rounded-full blur-[100px]"
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute bottom-1/3 -right-40 w-96 h-96 bg-[#FF4655]/5 rounded-full blur-[100px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <SectionHeading
          indicator="05 // MISSION ARCHIVE"
          title="MISSION ARCHIVE // MY PROJECTS"
          subtitle="Tactical engineering deployments, interactive AI laboratories, and full-stack software systems."
        />

        {/* 1. FEATURED MISSIONS AREA */}
        <div className="mb-16 space-y-10">
          
          {/* A. STANDOUT DOSSIER: MISSION FILE // KEEP CONNECT */}
          {keepConnectProject && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#303038]/60">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] tracking-widest uppercase">
                  <FileText className="w-4 h-4 text-[#FF4655]" />
                  <span>01 // FEATURED MISSION DOSSIER</span>
                </div>
                <span className="text-[11px] font-mono-tactical text-[#A1A1AA] hidden sm:inline">
                  PRODUCT × AI HACKATHON BUILD
                </span>
              </div>

              <KeepConnectDossier
                project={keepConnectProject}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            </div>
          )}

          {/* B. CIVIC TECH MISSION DOSSIER: SHRAM SETU */}
          {shramSetuProject && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#303038]/60">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] tracking-widest uppercase">
                  <HeartHandshake className="w-4 h-4 text-[#FF4655]" />
                  <span>02 // CIVIC TECH MISSION DOSSIER</span>
                </div>
                <span className="text-[11px] font-mono-tactical text-[#A1A1AA] hidden sm:inline">
                  BUILD WHAT MOVES INDIA 2026 · OPENAI PARTNERSHIP
                </span>
              </div>

              <ShramSetuDossier
                project={shramSetuProject}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            </div>
          )}

          {/* C. FEATURED SECURITY MISSION: DEPVault */}
          {depVaultProject && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#303038]/60">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] tracking-widest uppercase">
                  <Shield className="w-4 h-4 text-[#FF4655]" />
                  <span>03 // FEATURED SECURITY MISSION</span>
                </div>
                <span className="text-[11px] font-mono-tactical text-[#A1A1AA] hidden sm:inline">
                  HACKTOBERFEST 2026 TEAM INITIATIVE
                </span>
              </div>

              <FeaturedMissionCard
                project={depVaultProject}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            </div>
          )}

        </div>

        {/* 2. N8N AUTOMATION PROJECTS */}
        {n8nProjects.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between gap-3 mb-6 pb-3 border-b border-[#303038]/60">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] tracking-widest uppercase">
                <Zap className="w-4 h-4 text-[#FF4655]" />
                <span>04 // N8N AUTOMATION WORKFLOWS</span>
              </div>
              <span className="text-[11px] font-mono-tactical text-[#A1A1AA] hidden sm:inline">
                TELEGRAM · GOOGLE SHEETS · NO-CODE PIPELINES
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {n8nProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(proj) => setSelectedProject(proj)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 3. PERSONAL PROJECTS CATEGORY */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-3 border-b border-[#303038]/60">
            <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] tracking-widest uppercase">
              <Sparkles className="w-4 h-4" />
              <span>05 // PERSONAL MISSIONS & AI LABS</span>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 text-xs font-mono-tactical">
              <Filter className="w-3.5 h-3.5 text-[#71717A] hidden sm:block" />
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 clip-badge transition-colors cursor-pointer ${
                  filter === 'all'
                    ? 'bg-[#FF4655] text-white font-bold'
                    : 'bg-[#141419] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                ALL ({personalProjects.length})
              </button>
              <button
                onClick={() => setFilter('ai')}
                className={`px-3 py-1 clip-badge transition-colors cursor-pointer ${
                  filter === 'ai'
                    ? 'bg-[#FF4655] text-white font-bold'
                    : 'bg-[#141419] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                AI / LLM ({personalProjects.filter((p) => p.category === 'AI / LLM EXPLORATION').length})
              </button>
              <button
                onClick={() => setFilter('fullstack')}
                className={`px-3 py-1 clip-badge transition-colors cursor-pointer ${
                  filter === 'fullstack'
                    ? 'bg-[#FF4655] text-white font-bold'
                    : 'bg-[#141419] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                FULL-STACK ({personalProjects.filter((p) => p.category === 'FULL-STACK PLATFORM').length})
              </button>
            </div>
          </div>

          {/* Personal Missions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPersonalProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};