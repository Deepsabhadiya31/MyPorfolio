import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { skillsData } from '../data/skills';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      aria-label="Skills Section: Technical Loadout with Verified Evidence"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="03 // LOADOUT"
          title="VERIFIED SKILLS LOADOUT"
          subtitle="Categorized engineering capabilities. Every skill is directly verified with a corresponding S&AI pull request or production codebase link."
        />

        {/* Verification banner */}
        <div className="mb-8 p-4 bg-[#141419] border border-[#303038] clip-badge flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5 text-xs font-mono-tactical text-[#A1A1AA]">
            <ShieldCheck className="w-4 h-4 text-[#FF4655]" />
            <span className="text-[#F5F5F5] font-semibold">100% EVIDENCE-BACKED:</span>
            <span>Click any skill card or evidence badge to open the actual submitted pull request or code implementation.</span>
          </div>
          <span className="text-[11px] font-mono-tactical text-[#FF4655] px-2 py-0.5 bg-[#1B1B22] border border-[#303038] clip-badge">
            NO UNSUPPORTED CLAIMS
          </span>
        </div>

        {/* 4 Categorized Columns: Languages, Frameworks, Tools, Other Technical Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((category) => (
            <div
              key={category.id}
              className="p-6 md:p-8 bg-[#141419] border border-[#303038] hover:border-[#FF4655]/70 transition-all clip-chamfer group shadow-[0_0_15px_rgba(0,0,0,0.2)]"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono-tactical text-[#FF4655] tracking-wider">
                  {category.subtitle}
                </span>
                <span className="text-xs font-mono-tactical text-[#71717A]">
                  {category.skills.length} ITEMS
                </span>
              </div>

              <h3 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5] mb-6 border-b border-[#303038]/60 pb-3">
                {category.title}
              </h3>

              {/* Skills List with Evidence Links */}
              <div className="space-y-3.5">
                {category.skills.map((skill) => (
                  <a
                    key={skill.name}
                    href={skill.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3.5 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655] clip-badge transition-all group/item hover:translate-x-1"
                    aria-label={`Verify skill ${skill.name} via ${skill.evidenceLabel}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#FF4655] clip-badge" />
                        <span className="font-display font-bold text-base text-[#F5F5F5] group-hover/item:text-[#FF4655] transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] font-mono-tactical text-[#FF4655] bg-[#0B0B0F] px-2 py-0.5 border border-[#303038] clip-badge shrink-0">
                        <span>{skill.evidenceLabel}</span>
                        <ArrowUpRight className="w-3 h-3 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>

                    {skill.description && (
                      <p className="text-xs text-[#A1A1AA] font-light leading-relaxed pl-3.5 border-l border-[#303038]/50">
                        {skill.description}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
