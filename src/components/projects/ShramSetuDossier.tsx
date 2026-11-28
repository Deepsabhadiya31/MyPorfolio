import React from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { 
  Eye, 
  ExternalLink, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles, 
  Globe, 
  ShieldCheck, 
  FileText,
  Building2,
  QrCode,
  User,
  Briefcase,
  Hash,
  MapPin,
  Check
} from 'lucide-react';

interface ShramSetuDossierProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ShramSetuDossier: React.FC<ShramSetuDossierProps> = ({ project, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(project)}
      className="p-6 sm:p-8 md:p-10 bg-[#141419] border-2 border-[#FF4655] clip-chamfer transition-all duration-300 shadow-[0_0_35px_rgba(255,70,85,0.22)] hover:shadow-[0_0_55px_rgba(255,70,85,0.35)] group cursor-pointer relative overflow-hidden"
      aria-label="Mission File: Shram Setu Project Dossier"
    >
      {/* Background Decorative Ambience & Civic Tech Subtle Gradients */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 bg-[#FF4655]/10 rounded-full blur-3xl group-hover:bg-[#FF4655]/15 transition-colors"
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -left-20 -bottom-20 w-80 h-80 bg-[#10B981]/5 rounded-full blur-3xl"
      />

      {/* Corner Tactical HUD Crosshairs */}
      <span aria-hidden="true" className="pointer-events-none absolute top-2 left-3 font-mono-tactical text-[10px] text-[#FF4655]/60 select-none">
        + FILE // SHRAM-SETU-006
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute top-2 right-3 font-mono-tactical text-[10px] text-[#A1A1AA]/50 select-none">
        STATUS // LIVE ON VERCEL +
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-3 font-mono-tactical text-[10px] text-[#A1A1AA]/50 select-none">
        + SECTOR // CIVIC TECH
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 font-mono-tactical text-[10px] text-[#FF4655]/60 select-none">
        HACKATHON // BWMI-2026 +
      </span>

      {/* Top Tactical Dossier HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#303038]/80 mt-2">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4655] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF4655]" />
          </span>
          <span className="font-mono-tactical text-xs sm:text-sm font-bold text-[#FF4655] tracking-widest uppercase">
            MISSION FILE // SHRAM SETU
          </span>
          <span className="text-[#303038] hidden sm:inline">//</span>
          <span className="text-xs font-mono-tactical text-[#10B981] font-semibold hidden sm:inline">
            CIVIC TECH · CITIZEN PROTOTYPE
          </span>
        </div>

        {/* Tactical Hackathon Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {project.hackathonContext && (
            <span className="px-2.5 py-1 bg-[#FF4655]/15 border border-[#FF4655] text-[#FF4655] font-mono-tactical text-[11px] font-bold clip-badge flex items-center gap-1.5 shadow-[0_0_10px_rgba(255,70,85,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4655]" />
              <span>{project.hackathonContext.badgeLabel}</span>
            </span>
          )}
          {project.hackathonContext?.poweredBy && (
            <span className="px-2.5 py-1 bg-[#141419] border border-[#10B981]/60 text-[#10B981] font-mono-tactical text-[11px] font-bold clip-badge flex items-center gap-1">
              <Building2 className="w-3 h-3 text-[#10B981]" />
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
            <div className="flex items-center gap-2 mt-1">
              <span className="font-display font-bold text-base sm:text-lg text-[#FF4655] uppercase tracking-wide">
                {project.tagline}
              </span>
              <span className="text-xs font-mono-tactical text-[#A1A1AA] hidden sm:inline">
                (श्रम सेतु)
              </span>
            </div>
          </div>

          <p className="text-sm md:text-base text-[#D4D4D8] font-light leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Hackathon Context Callout Box */}
          {project.hackathonContext && (
            <div className="p-4 bg-[#1B1B22] border-l-2 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono-tactical text-[#FF4655] font-bold tracking-wider uppercase">
                  EVENT CONTEXT // {project.hackathonContext.eventName}
                </span>
                <span className="text-[10px] font-mono-tactical text-[#A1A1AA]">
                  Varun Mayya × OpenAI Partnership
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
              CORE CITIZEN WORKFLOW CAPABILITIES:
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
            </div>
          </div>
        </div>

        {/* Right Column: Tactical Civic e-Card Preview Frame */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          <div className="relative p-5 bg-[#1B1B22] border border-[#303038] group-hover:border-[#FF4655]/70 clip-badge transition-colors shadow-xl overflow-hidden">
            
            {/* Top HUD Preview Bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#303038] text-[10px] font-mono-tactical">
              <span className="flex items-center gap-1.5 text-[#FF4655]">
                <Globe className="w-3.5 h-3.5" />
                <span className="tracking-wider uppercase">SYS.PORTAL // VERIFIED DEMO INSTANCE</span>
              </span>
              <span className="text-[#10B981] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                ONLINE // VERCEL
              </span>
            </div>

            {/* Stylized Modern Civic e-Card Container */}
            <div className="relative p-4 bg-[#0B0B0F] border border-[#303038] group-hover:border-[#FF4655]/50 transition-colors clip-badge overflow-hidden shadow-2xl">
              
              {/* Civic Tricolor Accent Bar */}
              <div 
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" 
              />

              {/* Card Header */}
              <div className="flex items-start justify-between pt-2 pb-3 border-b border-[#303038]/70">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono-tactical text-[#71717A] tracking-widest uppercase block">
                    DEMO E-SHRAM DIGITIZED PASS
                  </span>
                  <h4 className="font-display font-black text-lg text-[#F5F5F5] uppercase tracking-wide leading-tight">
                    National Worker Registry
                  </h4>
                </div>
                <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#10B981]/10 border border-[#10B981]/30 text-[10px] font-mono-tactical text-[#10B981] clip-badge font-bold shrink-0">
                  <Check className="w-3 h-3 text-[#10B981]" />
                  <span>UAN VERIFIED</span>
                </div>
              </div>

              {/* Card Body: Details & QR Grid */}
              <div className="py-3 flex items-center justify-between gap-3 text-xs font-mono-tactical">
                
                {/* Left: Credential Fields */}
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                    <div>
                      <span className="text-[9px] text-[#71717A] block uppercase">Worker Name</span>
                      <span className="text-[#F5F5F5] font-bold text-xs sm:text-sm">Raju Kumar (राजू कुमार)</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                    <div>
                      <span className="text-[9px] text-[#71717A] block uppercase">Trade / Occupation</span>
                      <span className="text-[#FF4655] font-semibold text-xs">Delivery & Gig Worker</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Hash className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                    <div>
                      <span className="text-[9px] text-[#71717A] block uppercase">Universal Account No (UAN)</span>
                      <span className="text-[#E4E4E7] tracking-wider text-xs">9182 •••• •••• 1029</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                    <div>
                      <span className="text-[9px] text-[#71717A] block uppercase">Portability Coverage</span>
                      <span className="text-[#10B981] font-bold text-xs">INTERSTATE ACTIVE · ALL-INDIA</span>
                    </div>
                  </div>
                </div>

                {/* Right: Modern QR Code Token Box */}
                <div className="flex flex-col items-center justify-center p-2.5 bg-[#141419] border border-[#303038] clip-badge shrink-0 text-center">
                  <QrCode className="w-12 h-12 text-[#F5F5F5] mb-1" />
                  <span className="text-[9px] font-mono-tactical text-[#10B981] font-bold">QR SIGNED</span>
                  <span className="text-[8px] font-mono-tactical text-[#71717A]">SHA-256</span>
                </div>

              </div>

              {/* Card Footer Bar */}
              <div className="pt-2.5 border-t border-[#303038]/70 flex items-center justify-between text-[10px] font-mono-tactical text-[#A1A1AA]">
                <div className="flex items-center gap-1.5 text-[#F5F5F5]">
                  <FileText className="w-3 h-3 text-[#FF4655]" />
                  <span>INSTANT CLIENT-SIDE PDF PASS</span>
                </div>
                <span className="text-[#10B981] font-bold">ZERO-PII CERTIFIED</span>
              </div>

            </div>

            {/* Quick Specs Readout Tiles */}
            <div className="grid grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-[#303038] text-[10px] font-mono-tactical">
              <div className="p-2 bg-[#141419] border border-[#303038] clip-badge">
                <span className="text-[#71717A] block uppercase text-[9px]">Registration Flow</span>
                <span className="text-[#F5F5F5] font-bold">3-Step Jargon-Free</span>
              </div>
              <div className="p-2 bg-[#141419] border border-[#303038] clip-badge">
                <span className="text-[#71717A] block uppercase text-[9px]">Welfare Engine</span>
                <span className="text-[#F5F5F5] font-bold">Scheme Discovery</span>
              </div>
              <div className="p-2 bg-[#141419] border border-[#303038] clip-badge">
                <span className="text-[#71717A] block uppercase text-[9px]">PII Retention</span>
                <span className="text-[#10B981] font-bold">Zero · Local Only</span>
              </div>
              <div className="p-2 bg-[#141419] border border-[#303038] clip-badge">
                <span className="text-[#71717A] block uppercase text-[9px]">Edge Infrastructure</span>
                <span className="text-[#10B981] font-bold">Vercel Edge Network</span>
              </div>
            </div>
          </div>

          {/* Transparency Disclaimer Banner */}
          <div className="p-3 bg-[#1B1B22]/80 border border-[#303038] clip-badge flex items-center justify-between text-xs font-mono-tactical">
            <span className="text-[#A1A1AA] flex items-center gap-1.5 text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>CIVIC PROTOTYPE · ZERO REAL PII TRANSMISSION</span>
            </span>
            <span className="text-[#FF4655] font-bold text-[11px]">DEMO READY</span>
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
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>LAUNCH LIVE CIVIC PORTAL</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
