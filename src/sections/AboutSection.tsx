import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Terminal, Shield, Zap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About Section: Player Intelligence"
      className="relative py-24 bg-[#141419] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="02 // INTEL"
          title="BEHIND THE DEVELOPER"
          subtitle="Agent background, development philosophy, and technical mission."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#1B1B22] border border-[#303038] clip-chamfer">
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs">
              <Terminal className="w-4 h-4" />
              <span>CURRENT FOCUS</span>
            </div>
            <p className="text-[#A1A1AA] text-sm leading-relaxed">
              Engineering modern web applications with strict type safety, modular design systems, and responsive user interfaces.
            </p>
          </div>

          <div className="p-6 bg-[#1B1B22] border border-[#303038] clip-chamfer">
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs">
              <Shield className="w-4 h-4" />
              <span>DEVELOPMENT PHILOSOPHY</span>
            </div>
            <p className="text-[#A1A1AA] text-sm leading-relaxed">
              Prioritizing clarity, maintainability, and clean architecture without over-engineering or sacrificing performance.
            </p>
          </div>

          <div className="p-6 bg-[#1B1B22] border border-[#303038] clip-chamfer">
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs">
              <Zap className="w-4 h-4" />
              <span>NEXT OBJECTIVE</span>
            </div>
            <p className="text-[#A1A1AA] text-sm leading-relaxed">
              Collaborating on impactful, high-scale products and continuously leveling up across full-stack ecosystems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
