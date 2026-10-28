import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { experienceData } from '../data/experience';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      aria-label="Experience Section: Mission Log"
      className="relative py-24 bg-[#141419] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="04 // MISSIONS"
          title="MISSION LOG"
          subtitle="Record of engineering deployments, projects, and tactical contributions."
        />

        <div className="space-y-6">
          {experienceData.map((item) => (
            <div
              key={item.id}
              className="p-6 md:p-8 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-chamfer-br"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5]">
                    {item.role}
                  </h3>
                  <div className="text-sm font-mono-tactical text-[#FF4655]">
                    {item.organization}
                  </div>
                </div>
                <div className="px-3 py-1 bg-[#141419] border border-[#303038] clip-badge text-xs font-mono-tactical text-[#A1A1AA] self-start sm:self-auto">
                  {item.period}
                </div>
              </div>

              <p className="text-[#A1A1AA] text-sm md:text-base leading-relaxed mb-4">
                {item.description}
              </p>

              {item.technologies && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#303038]/50">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-[#141419] text-[11px] font-mono-tactical text-[#A1A1AA] clip-badge"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
