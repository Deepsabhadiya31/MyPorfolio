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
  Terminal 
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
          <div className="p-6 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF4655] clip-badge" />
              <span className="font-mono-tactical text-xs font-bold text-[#FF4655] tracking-widest">
                MISSION BRIEFING // {project.number}
              </span>
              <span className="text-[#303038]">//</span>
              <span className="text-xs font-mono-tactical text-[#A1A1AA]">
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

            {/* Overview & Problem/Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Problem Statement Card */}
              <div className="p-5 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4" />
                  <span>THE PROBLEM</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D4D4D8] font-light leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Implemented Solution Card */}
              <div className="p-5 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>IMPLEMENTED SOLUTION</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D4D4D8] font-light leading-relaxed">
                  {project.solution}
                </p>
              </div>

            </div>

            {/* Key Features List */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F5F5F5] font-bold uppercase tracking-wider">
                <Terminal className="w-4 h-4 text-[#FF4655]" />
                <span>KEY ARCHITECTURAL FEATURES & CAPABILITIES</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge flex items-start gap-2 text-xs text-[#A1A1AA]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Overview */}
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

            {/* Individual Contribution */}
            <div className="p-5 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider">
                <Wrench className="w-4 h-4" />
                <span>VERIFIED INDIVIDUAL CONTRIBUTION</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                {project.individualContribution}
              </p>
            </div>

            {/* Technologies Used */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>TECHNOLOGIES & FRAMEWORKS:</span>
              </div>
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
            </div>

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
