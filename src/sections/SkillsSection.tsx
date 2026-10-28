import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { skillsData } from '../data/skills';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      aria-label="Skills Section: Technical Loadout"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="03 // LOADOUT"
          title="TECHNICAL LOADOUT"
          subtitle="Battle-tested toolchain, frameworks, and programming languages."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category) => (
            <div
              key={category.id}
              className="p-6 bg-[#141419] border border-[#303038] hover:border-[#FF4655] transition-all clip-chamfer group"
            >
              <div className="text-[11px] font-mono-tactical text-[#FF4655] mb-1">
                {category.subtitle}
              </div>
              <h3 className="font-display font-bold text-xl uppercase tracking-wider text-[#F5F5F5] mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-2.5 py-1 bg-[#1B1B22] border border-[#303038] clip-badge text-xs font-mono-tactical text-[#A1A1AA] group-hover:text-[#F5F5F5] group-hover:border-[#FF4655]/40 transition-colors"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
