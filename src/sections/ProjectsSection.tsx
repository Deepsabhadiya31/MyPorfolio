import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projectsData } from '../data/projects';
import { FileText, ArrowUpRight, Layers, CheckCircle2, AlertCircle, Wrench } from 'lucide-react';
import { GithubIcon } from '../components/ui/Icons';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      aria-label="Projects Section: Genuine Technical Deployments"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="05 // DEPLOYMENTS"
          title="TECHNICAL PROJECTS"
          subtitle="Engineered systems, security frameworks, and architectural implementations with verified problem statements, solutions, and repositories."
        />

        <div className="space-y-10">
          {projectsData.map((project, index) => (
            <article
              key={project.id}
              className="p-6 md:p-10 bg-[#141419] border border-[#303038] hover:border-[#FF4655]/70 clip-chamfer transition-all shadow-[0_0_20px_rgba(0,0,0,0.25)] group"
            >
              {/* Project Header Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#303038]/70">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono-tactical text-[#FF4655] font-bold">
                      PROJECT // 00{index + 1}
                    </span>
                    {project.featured && (
                      <span className="px-2 py-0.5 bg-[#FF4655]/15 border border-[#FF4655]/40 text-[#FF4655] font-mono-tactical text-[10px] clip-badge">
                        FEATURED
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm font-mono-tactical text-[#A1A1AA]">
                    {project.tagline}
                  </p>
                </div>

                {/* Direct Action Links: Repo & Documentation */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1B1B22] hover:bg-[#FF4655] text-[#F5F5F5] hover:text-white border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shadow-sm"
                    aria-label={`Open GitHub repository for ${project.name}`}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GITHUB REPOSITORY</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {project.docsUrl && (
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B0B0F] hover:bg-[#1B1B22] text-[#A1A1AA] hover:text-[#FF4655] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
                      aria-label={`View documentation for ${project.name}`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>DOCUMENTATION</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* 2-Column Detail Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left 7 Columns: Problem Statement & Implemented Solution */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Problem Statement */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>PROBLEM STATEMENT</span>
                    </div>
                    <p className="text-sm md:text-base text-[#D4D4D8] leading-relaxed font-light">
                      {project.problemStatement}
                    </p>
                  </div>

                  {/* Implemented Solution */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>IMPLEMENTED SOLUTION</span>
                    </div>
                    <p className="text-sm md:text-base text-[#D4D4D8] leading-relaxed font-light">
                      {project.solution}
                    </p>
                  </div>

                  {/* Technical Architecture */}
                  <div className="p-4 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F5F5F5] font-bold uppercase tracking-wider">
                      <Layers className="w-3.5 h-3.5 text-[#FF4655]" />
                      <span>TECHNICAL ARCHITECTURE OVERVIEW</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light">
                      {project.architecture}
                    </p>
                  </div>
                </div>

                {/* Right 5 Columns: Individual Contribution & Technologies Used */}
                <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
                  {/* Individual Contribution */}
                  <div className="p-5 bg-[#1B1B22] border-l-2 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
                      <Wrench className="w-3.5 h-3.5" />
                      <span>MY INDIVIDUAL CONTRIBUTION</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                      {project.individualContribution}
                    </p>
                  </div>

                  {/* Technologies Used */}
                  <div className="space-y-2.5">
                    <span className="text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider block">
                      TECHNOLOGIES & TOOLS:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[#1B1B22] border border-[#303038] text-[11px] font-mono-tactical text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF4655]/50 clip-badge transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
