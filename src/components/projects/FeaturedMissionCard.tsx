import React from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { ShieldAlert, ExternalLink, ArrowUpRight, CheckCircle2, Wrench, Eye } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

interface FeaturedMissionCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const FeaturedMissionCard: React.FC<FeaturedMissionCardProps> = ({ project, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(project)}
      className="p-8 md:p-10 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] hover:border-[#FF4655] clip-chamfer-br transition-all duration-300 shadow-[0_0_35px_rgba(255,70,85,0.15)] group cursor-pointer relative overflow-hidden"
    >
      {/* Background Decorative Grid Accent */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 bg-[#FF4655]/5 rounded-full blur-3xl"
      />

      {/* Top HUD Metadata Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#303038]/70">
        <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655]">
          <ShieldAlert className="w-4 h-4 animate-pulse" />
          <span className="font-bold tracking-widest uppercase">FEATURED HACKATHON MISSION</span>
          <span className="text-[#303038]">//</span>
          <span>MISSION 000</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-[#FF4655]/15 border border-[#FF4655]/50 text-[#FF4655] font-mono-tactical text-xs font-bold clip-badge">
            HACKTOBERFEST 2026
          </span>
          <span className="px-2.5 py-1 bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] font-mono-tactical text-xs clip-badge">
            PRODUCTION DEPLOYED
          </span>
        </div>
      </div>

      {/* Main Content Grid: Title, Description, Problem, Solution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors">
            {project.name}
          </h3>
          <p className="font-display font-bold text-base text-[#FF4655] uppercase tracking-wide">
            {project.tagline}
          </p>
          <p className="text-sm md:text-base text-[#D4D4D8] font-light leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Key Capabilities */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider block">
              SECURITY HIGHLIGHTS:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#A1A1AA]">
              {project.features.slice(0, 4).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Info Box: Individual Contribution Highlight */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-[#141419] p-6 border border-[#303038] clip-badge">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
              <Wrench className="w-3.5 h-3.5" />
              <span>VERIFIED INDIVIDUAL CONTRIBUTION</span>
            </div>
            <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed font-light">
              {project.individualContribution}
            </p>
          </div>

          {/* Technology Badges */}
          <div className="space-y-2 pt-4 border-t border-[#303038]/80">
            <span className="text-[11px] font-mono-tactical text-[#71717A] uppercase block">
              STACK LOADOUT:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA] clip-badge"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="pt-6 border-t border-[#303038]/70 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project);
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.4)]"
          aria-label={`Open full mission briefing for ${project.name}`}
        >
          <Eye className="w-4 h-4" />
          <span>INSPECT FULL MISSION BRIEFING</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#141419] hover:bg-[#10B981] text-[#10B981] hover:text-white border border-[#10B981]/50 hover:border-[#10B981] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>LIVE WEB APP</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#141419] hover:bg-[#22222A] text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GITHUB REPOSITORY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
