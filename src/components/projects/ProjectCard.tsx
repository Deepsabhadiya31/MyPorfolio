import React from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { Eye, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(project)}
      className="p-6 md:p-8 bg-[#141419] border border-[#303038] hover:border-[#FF4655] clip-chamfer transition-all duration-300 group cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_25px_rgba(255,70,85,0.18)] flex flex-col justify-between"
    >
      <div>
        {/* Top Header Bar */}
        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#303038]/60">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#FF4655] clip-badge" />
            <span className="font-mono-tactical text-[11px] font-bold text-[#FF4655] tracking-widest">
              MISSION // {project.number}
            </span>
          </div>
          <span className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA] clip-badge">
            {project.category}
          </span>
        </div>

        {/* Project Title & Tagline */}
        <h3 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors mb-2">
          {project.name}
        </h3>
        <p className="text-xs font-mono-tactical text-[#FF4655]/80 mb-4 line-clamp-1">
          {project.tagline}
        </p>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-[#A1A1AA] font-light leading-relaxed mb-6 line-clamp-3">
          {project.shortDescription}
        </p>
      </div>

      {/* Bottom Area: Tech Chips & Action Buttons */}
      <div className="pt-4 border-t border-[#303038]/60 space-y-4">
        {/* Technology Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA] clip-badge"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#71717A] clip-badge">
              +{project.technologies.length - 4} MORE
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FF4655]/15 hover:bg-[#FF4655] text-[#FF4655] hover:text-white border border-[#FF4655]/40 hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
            aria-label={`Open mission briefing for ${project.name}`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>INSPECT MISSION</span>
          </button>

          <div className="flex items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 bg-[#1B1B22] hover:bg-[#10B981] text-[#10B981] hover:text-white border border-[#303038] hover:border-[#10B981] clip-badge transition-colors"
                title="Open Live Application"
                aria-label={`Open Live Demo for ${project.name}`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 bg-[#1B1B22] hover:bg-[#FF4655] text-[#A1A1AA] hover:text-white border border-[#303038] hover:border-[#FF4655] clip-badge transition-colors"
                title="Open GitHub Repository"
                aria-label={`Open GitHub repository for ${project.name}`}
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
