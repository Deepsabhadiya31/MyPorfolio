import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { portfolioData } from '../data/portfolio';
import {
  Terminal,
  GraduationCap,
  Target,
  Compass,
  CheckCircle2,
  BookOpen,
  UserCheck,
  Building2,
  Calendar,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { aboutDetails } = portfolioData;

  const infoTiles = [
    {
      label: 'Degree Program',
      value: aboutDetails.degree,
      icon: BookOpen,
      valueClass: 'text-[#F5F5F5]',
    },
    {
      label: 'Current Standing',
      value: aboutDetails.academicYear,
      icon: UserCheck,
      valueClass: 'text-[#FF4655]',
    },
    {
      label: 'Institution',
      value: aboutDetails.institution,
      icon: Building2,
      valueClass: 'text-[#F5F5F5]',
    },
    {
      label: 'Target Graduation',
      value: aboutDetails.graduationYear || '2030',
      icon: Calendar,
      valueClass: 'text-[#10B981]',
    },
  ];

  return (
    <section
      id="about"
      aria-label="About Section: Academic Background & Learning Focus"
      className="relative py-24 bg-[#141419] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="02 // INTEL"
          title="ABOUT ME"
          subtitle="Academic foundation, current learning focus, and engineering aspirations."
        />

        {/* Primary Bio & Academic Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="p-6 sm:p-8 md:p-10 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-chamfer-br mb-8 shadow-[0_0_20px_rgba(0,0,0,0.3)]"
        >
          <div className="flex items-center gap-2 mb-4 text-[#FF4655] font-mono-tactical text-xs tracking-wider">
            <Terminal className="w-4 h-4 shrink-0" />
            <span>OPERATOR BRIEFING // BIOGRAPHICAL INTEL</span>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-[#F5F5F5] font-light leading-relaxed mb-7 max-w-5xl">
            {aboutDetails.bioParagraph}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#303038]/80 text-xs font-mono-tactical">
            {infoTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <div
                  key={tile.label}
                  className="bg-[#141419] p-3.5 border border-[#303038] hover:border-[#FF4655]/50 transition-colors clip-badge flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-center gap-1.5 text-[#A1A1AA] text-[10px] uppercase tracking-wider">
                    <Icon className="w-3.5 h-3.5 text-[#FF4655] shrink-0" />
                    <span>{tile.label}</span>
                  </div>
                  <span className={`${tile.valueClass} font-semibold leading-snug`}>
                    {tile.value}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* 3 Structured Tactical Columns: Academic Journey, What I Am Exploring, My Engineering Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Academic Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
            className="p-6 sm:p-7 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-chamfer flex flex-col"
          >
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs tracking-wider">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>ACADEMIC FOUNDATION</span>
            </div>
            <h4 className="font-display font-bold text-xl text-[#F5F5F5] uppercase tracking-wide mb-3">
              My Academic Journey
            </h4>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Currently pursuing B.Tech in Artificial Intelligence and Machine Learning at Newton School of Technology. Building strong foundations in programming, mathematics, computer science, and AI through practical learning.
            </p>
          </motion.div>

          {/* Card 2: Areas of Interest */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
            className="p-6 sm:p-7 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-chamfer flex flex-col"
          >
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs tracking-wider">
              <Compass className="w-4 h-4 shrink-0" />
              <span>AREAS OF INTEREST</span>
            </div>
            <h4 className="font-display font-bold text-xl text-[#F5F5F5] uppercase tracking-wide mb-3">
              What I Am Exploring
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              {aboutDetails.focusAreas.map((area, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF4655] shrink-0 mt-0.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 3: Future Objective */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.19, ease: 'easeOut' }}
            className="p-6 sm:p-7 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-chamfer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs tracking-wider">
                <Target className="w-4 h-4 shrink-0" />
                <span>FUTURE OBJECTIVE</span>
              </div>
              <h4 className="font-display font-bold text-xl text-[#F5F5F5] uppercase tracking-wide mb-3">
                My Engineering Mission
              </h4>
              <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">
                {aboutDetails.careerObjectives}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#141419] border border-[#303038] clip-badge text-[11px] font-mono-tactical text-[#10B981] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping shrink-0" />
              <span>OPEN TO LEARNING · COLLABORATION · HACKATHONS</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
