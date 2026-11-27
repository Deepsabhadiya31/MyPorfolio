import React from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { 
  Eye, 
  ExternalLink, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles, 
  Terminal, 
  Layers, 
  Globe 
} from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

interface KeepConnectDossierProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const KeepConnectDossier: React.FC<KeepConnectDossierProps> = ({ project, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(project)}
      className="p-6 sm:p-8 md:p-10 bg-[#141419] border-2 border-[#FF4655] clip-chamfer transition-all duration-300 shadow-[0_0_35px_rgba(255,70,85,0.22)] hover:shadow-[0_0_55px_rgba(255,70,85,0.35)] group cursor-pointer relative overflow-hidden"
      aria-label="Mission File: KeepConnect Project Dossier"
    >
      {/* Background Decorative Radar Grid & Subtle Ambient Glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 bg-[#FF4655]/10 rounded-full blur-3xl group-hover:bg-[#FF4655]/15 transition-colors"
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -left-20 -bottom-20 w-80 h-80 bg-[#FF4655]/5 rounded-full blur-3xl"
      />

      {/* Corner Tactical HUD Crosshairs */}
      <span aria-hidden="true" className="pointer-events-none absolute top-2 left-3 font-mono-tactical text-[10px] text-[#FF4655]/60 select-none">
        + FILE // KC-005
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute top-2 right-3 font-mono-tactical text-[10px] text-[#A1A1AA]/50 select-none">
        STATUS // DEPLOYED +
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-3 font-mono-tactical text-[10px] text-[#A1A1AA]/50 select-none">
        + CLEARANCE // UNRESTRICTED
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 font-mono-tactical text-[10px] text-[#FF4655]/60 select-none">
        SEC-ID // 2.0-REPLIT +
      </span>

      {/* Top Tactical Dossier HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#303038]/80 mt-2">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4655] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF4655]" />
          </span>
          <span className="font-mono-tactical text-xs sm:text-sm font-bold text-[#FF4655] tracking-widest uppercase">
            MISSION FILE // KEEP CONNECT
          </span>
          <span className="text-[#303038] hidden sm:inline">//</span>
          <span className="text-xs font-mono-tactical text-[#A1A1AA] hidden sm:inline">
            FULL-STACK MARKETPLACE
          </span>
        </div>

        {/* Tactical Hackathon & Platform Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {project.hackathonContext && (
            <span className="px-2.5 py-1 bg-[#FF4655]/15 border border-[#FF4655] text-[#FF4655] font-mono-tactical text-[11px] font-bold clip-badge flex items-center gap-1.5 shadow-[0_0_10px_rgba(255,70,85,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4655]" />
              <span>{project.hackathonContext.badgeLabel}</span>
            </span>
          )}
          {project.hackathonContext?.poweredBy && (
            <span className="px-2.5 py-1 bg-[#141419] border border-[#F26207]/70 text-[#F26207] font-mono-tactical text-[11px] font-bold clip-badge flex items-center gap-1">
              <Terminal className="w-3 h-3 text-[#F26207]" />
              <span>{project.hackathonContext.poweredBy}</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Grid: Content + Visual Dossier Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
        
        {/* Left Column: Briefing & Specifications */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors">
              {project.name}
            </h3>
            <p className="font-display font-bold text-base sm:text-lg text-[#FF4655] uppercase tracking-wide mt-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-sm md:text-base text-[#D4D4D8] font-light leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Hackathon Context Dispatch Box */}
          {project.hackathonContext && (
            <div className="p-4 bg-[#1B1B22] border-l-2 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono-tactical text-[#FF4655] font-bold tracking-wider uppercase">
                  EVENT CONTEXT // {project.hackathonContext.eventName}
                </span>
                <span className="text-[10px] font-mono-tactical text-[#A1A1AA]">
                  {project.hackathonContext.collaboration}
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] font-light leading-relaxed">
                {project.hackathonContext.description}
              </p>
            </div>
          )}

          {/* Core Feature Highlights */}
          <div className="space-y-2 pt-1">
            <span className="text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider block">
              CORE CAPABILITIES & RECON HIGHLIGHTS:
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

          {/* Stack Loadout Preview */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-mono-tactical text-[#71717A] uppercase block">
              TACTICAL STACK LOADOUT:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 8).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA] clip-badge"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 8 && (
                <span className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#FF4655] clip-badge">
                  +{project.technologies.length - 8} MORE IN DOSSIER
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Tactical Screenshot Preview & Telemetry */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          <div className="relative p-2 bg-[#1B1B22] border border-[#303038] group-hover:border-[#FF4655]/70 clip-badge transition-colors shadow-lg overflow-hidden">
            
            {/* Top HUD Preview Bar */}
            <div className="flex items-center justify-between px-2 py-1 mb-1.5 border-b border-[#303038] text-[10px] font-mono-tactical text-[#71717A]">
              <span className="flex items-center gap-1.5 text-[#FF4655]">
                <Globe className="w-3 h-3" />
                <span>SYS.PREVIEW // LIVE APPLICATION</span>
              </span>
              <span>443 // HTTPS</span>
            </div>

            {/* Actual Screenshot Preview Container */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#0B0B0F] clip-badge">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={`${project.name} - Student Skill & Project Marketplace Interface`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#141419] text-[#71717A] font-mono-tactical text-xs">
                  PREVIEW SENSOR ACTIVE
                </div>
              )}

              {/* Tactical Scanline & Gradient Overlays */}
              <div 
                aria-hidden="true" 
                className="absolute inset-0 bg-gradient-to-t from-[#141419] via-transparent to-transparent opacity-60" 
              />
              <div 
                aria-hidden="true" 
                className="absolute inset-0 tactical-scanline opacity-20 pointer-events-none" 
              />

              {/* Hover Inspection Prompt Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FF4655] text-white font-mono-tactical text-xs font-bold clip-badge shadow-md">
                  <Eye className="w-3.5 h-3.5" />
                  <span>CLICK TO INSPECT DOSSIER</span>
                </span>
              </div>
            </div>

            {/* Telemetry Footer Readout */}
            <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA]">
              <div>
                <span className="text-[#71717A] block">FRONTEND:</span>
                <span className="text-[#F5F5F5] font-semibold">REACT 19 + VITE</span>
              </div>
              <div>
                <span className="text-[#71717A] block">DATABASE & ORM:</span>
                <span className="text-[#F5F5F5] font-semibold">POSTGRES + DRIZZLE</span>
              </div>
              <div>
                <span className="text-[#71717A] block">SECURITY / AUTH:</span>
                <span className="text-[#F5F5F5] font-semibold">CLERK AUTH</span>
              </div>
              <div>
                <span className="text-[#71717A] block">CLOUD INFRA:</span>
                <span className="text-[#10B981] font-semibold">REPLIT CLUSTER</span>
              </div>
            </div>
          </div>

          {/* Quick Verified Status Pill */}
          <div className="p-3 bg-[#1B1B22]/60 border border-[#303038] clip-badge flex items-center justify-between text-xs font-mono-tactical">
            <span className="text-[#A1A1AA] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#FF4655]" />
              <span>MARKETPLACE DISCOVERY & INQUIRY</span>
            </span>
            <span className="text-[#10B981] font-bold">100% OPERATIONAL</span>
          </div>
        </div>

      </div>

      {/* Bottom Tactical Action Footer */}
      <div className="pt-6 border-t border-[#303038]/80 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project);
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.4)]"
          aria-label={`Inspect complete tactical mission file for ${project.name}`}
        >
          <Eye className="w-4 h-4" />
          <span>INSPECT MISSION FILE // DETAILS</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B1B22] hover:bg-[#10B981] text-[#10B981] hover:text-white border border-[#10B981]/50 hover:border-[#10B981] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>LIVE APPLICATION</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B1B22] hover:bg-[#22222A] text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GITHUB REPOSITORY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};