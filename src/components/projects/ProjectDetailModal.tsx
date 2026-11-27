import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { ProjectItem } from '../../types/portfolio';
import { 
  X, 
  ExternalLink, 
  ArrowUpRight, 
  AlertCircle, 
  CheckCircle2, 
  Layers, 
  Wrench, 
  Cpu, 
  Terminal,
  Sparkles,
  BookOpen,
  Route,
  ShieldAlert
} from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  // Close on Escape key press & prevent background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#141419] border-2 border-[#FF4655] clip-chamfer shadow-[0_0_50px_rgba(255,70,85,0.25)] z-10 max-h-[90vh] flex flex-col overflow-hidden my-auto"
        >
          {/* Header Bar */}
          <div className="p-5 sm:p-6 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF4655] clip-badge" />
              <span className="font-mono-tactical text-xs font-bold text-[#FF4655] tracking-widest uppercase">
                MISSION BRIEFING // {project.number}
              </span>
              <span className="text-[#303038]">//</span>
              <span className="text-xs font-mono-tactical text-[#A1A1AA] uppercase">
                {project.category}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 bg-[#141419] hover:bg-[#FF4655] text-[#A1A1AA] hover:text-white border border-[#303038] hover:border-[#FF4655] clip-badge transition-colors"
              aria-label="Close Mission Briefing Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-grow custom-scrollbar">
            
            {/* Title & Tagline */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {project.hackathonContext && (
                  <span className="px-2.5 py-0.5 bg-[#FF4655]/15 border border-[#FF4655]/60 text-[#FF4655] font-mono-tactical text-[11px] font-bold clip-badge">
                    {project.hackathonContext.badgeLabel}
                  </span>
                )}
                {project.hackathonContext?.poweredBy && (
                  <span className="px-2.5 py-0.5 bg-[#1B1B22] border border-[#F26207]/60 text-[#F26207] font-mono-tactical text-[11px] font-bold clip-badge">
                    {project.hackathonContext.poweredBy}
                  </span>
                )}
              </div>
              <h2
                id="modal-title"
                className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-[#F5F5F5] mb-2"
              >
                {project.name}
              </h2>
              <p className="font-display font-bold text-base sm:text-lg text-[#FF4655] uppercase tracking-wide">
                {project.tagline}
              </p>
            </div>

            {/* Optional Screenshot Preview */}
            {project.imageUrl && (
              <div className="relative rounded-sm overflow-hidden border border-[#303038] bg-[#0B0B0F]">
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#1B1B22] border-b border-[#303038] text-[11px] font-mono-tactical text-[#71717A]">
                  <span className="text-[#FF4655] font-bold">SYSTEM INTERFACE RECON // SCREENSHOT</span>
                  <span>STATUS: VERIFIED APPLICATION</span>
                </div>
                <img
                  src={project.imageUrl}
                  alt={`${project.name} Application Preview`}
                  className="w-full max-h-72 object-cover object-top"
                  loading="lazy"
                />
              </div>
            )}

            {/* 1. MISSION OVERVIEW (Problem & Solution) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F5F5F5] font-bold uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-[#FF4655]" />
                <span>MISSION OVERVIEW & OBJECTIVE</span>
              </div>
              <p className="text-xs sm:text-sm text-[#D4D4D8] font-light leading-relaxed">
                {project.shortDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {/* Problem Statement Card */}
                <div className="p-4 sm:p-5 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4" />
                    <span>THE PROBLEM</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] font-light leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                {/* Implemented Solution Card */}
                <div className="p-4 sm:p-5 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>IMPLEMENTED SOLUTION</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] font-light leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. CORE FEATURES */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F5F5F5] font-bold uppercase tracking-wider">
                <Terminal className="w-4 h-4 text-[#FF4655]" />
                <span>CORE FEATURES & SYSTEM CAPABILITIES</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge flex items-start gap-2.5 text-xs text-[#A1A1AA]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. MAIN CITIZEN / USER JOURNEY */}
            {project.userJourney && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F5F5F5] font-bold uppercase tracking-wider">
                  <Route className="w-4 h-4 text-[#FF4655]" />
                  <span>MAIN CITIZEN / USER JOURNEY</span>
                </div>
                <div className="space-y-2">
                  {project.userJourney.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#1B1B22] border-l-2 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge text-xs text-[#D4D4D8] font-light leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="font-mono-tactical font-bold text-[#FF4655] shrink-0">
                        0{idx + 1} //
                      </span>
                      <span>{step.replace(/^\d+\.\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. TECHNICAL ARCHITECTURE OVERVIEW */}
            {project.architecture && (
              <div className="p-5 bg-[#1B1B22] border-l-2 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>TECHNICAL ARCHITECTURE OVERVIEW</span>
                </div>
                <p className="text-xs sm:text-sm text-[#A1A1AA] font-light leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}

            {/* 4. TECH STACK (Grouped or Flat) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>TECH STACK LOADOUT</span>
              </div>

              {project.groupedTechStack ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {project.groupedTechStack.frontend && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        FRONTEND:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.frontend.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.uiState && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        UI & STATE:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.uiState.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.backend && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        BACKEND:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.backend.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.database && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        DATABASE:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.database.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.auth && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        AUTHENTICATION:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.auth.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.apiValidation && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        API & VALIDATION:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.apiValidation.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.deployment && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#10B981] font-bold uppercase block">
                        DEPLOYMENT:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.deployment.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#10B981]/50 text-[10px] font-mono-tactical text-[#10B981] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.pdfEngine && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#FF4655] font-bold uppercase block">
                        PDF & E-CARD ENGINE:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.pdfEngine.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[10px] font-mono-tactical text-[#F5F5F5] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.groupedTechStack.persistence && (
                    <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge space-y-1.5">
                      <span className="text-[10px] font-mono-tactical text-[#10B981] font-bold uppercase block">
                        PERSISTENCE & SECURITY:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.groupedTechStack.persistence.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-[#141419] border border-[#10B981]/50 text-[10px] font-mono-tactical text-[#10B981] clip-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-[#1B1B22] border border-[#303038] text-xs font-mono-tactical text-[#F5F5F5] clip-badge"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* 5. HACKATHON CONTEXT (When present) */}
            {project.hackathonContext && (
              <div className="p-5 bg-[#1B1B22] border border-[#FF4655]/50 clip-badge space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#303038]">
                  <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>HACKATHON CONTEXT // {project.hackathonContext.eventName}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-[#FF4655]/15 border border-[#FF4655]/40 text-[#FF4655] text-[10px] font-mono-tactical clip-badge">
                    {project.hackathonContext.collaboration}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D4D4D8] font-light leading-relaxed">
                  {project.hackathonContext.description}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono-tactical">
                  <span className="px-2.5 py-1 bg-[#141419] border border-[#FF4655]/40 text-[#FF4655] clip-badge font-bold">
                    {project.hackathonContext.badgeLabel}
                  </span>
                  {project.hackathonContext.poweredBy && (
                    <span className="px-2.5 py-1 bg-[#141419] border border-[#F26207]/50 text-[#F26207] clip-badge font-bold">
                      {project.hackathonContext.poweredBy}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* 6. INDIVIDUAL CONTRIBUTION */}
            <div className="p-5 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider">
                <Wrench className="w-4 h-4" />
                <span>VERIFIED INDIVIDUAL CONTRIBUTION</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed font-light">
                {project.individualContribution}
              </p>
            </div>

            {/* 7. PROTOTYPE TRANSPARENCY & LIMITATIONS (When present) */}
            {project.limitations && (
              <div className="p-5 bg-[#1B1B22] border border-[#F59E0B]/50 clip-badge space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F59E0B] font-bold uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>PROTOTYPE TRANSPARENCY & SIMULATION LIMITATIONS</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#A1A1AA] font-light">
                  {project.limitations.map((lim, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#F59E0B] font-bold mt-0.5">•</span>
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 bg-[#1B1B22] border-t border-[#303038] flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex flex-wrap items-center gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>LAUNCH LIVE APPLICATION</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.4)]"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>VIEW GITHUB REPOSITORY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#141419] hover:bg-[#22222A] text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
                >
                  <span>DOCUMENTATION</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#141419] hover:bg-[#22222A] text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#303038] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
            >
              CLOSE MISSION BRIEFING
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};