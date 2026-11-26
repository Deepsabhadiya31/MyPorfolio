import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { Terminal, GraduationCap, Target, Cpu, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { aboutDetails } = portfolioData;

  return (
    <section
      id="about"
      aria-label="About Section: Player Intelligence & Academic Background"
      className="relative py-24 bg-[#141419] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="02 // INTEL"
          title="ABOUT ME"
          subtitle="Academic foundation, engineering discipline, and professional trajectory."
        />

        {/* Primary Comprehensive Bio Card */}
        <div className="p-8 md:p-10 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-chamfer-br mb-8 shadow-[0_0_20px_rgba(0,0,0,0.3)]">
          <div className="flex items-center gap-2 mb-4 text-[#FF4655] font-mono-tactical text-xs tracking-wider">
            <Terminal className="w-4 h-4" />
            <span>OPERATOR BRIEFING // BIOGRAPHICAL INTEL</span>
          </div>

          {/* 3-5 Sentence Mandatory Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-[#F5F5F5] font-light leading-relaxed mb-6">
            {aboutDetails.bioParagraph}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#303038]/80 text-xs font-mono-tactical">
            <div className="bg-[#141419] p-3 border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Degree Program</span>
              <span className="text-[#F5F5F5] font-semibold">B.Tech Computer Science</span>
            </div>
            <div className="bg-[#141419] p-3 border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Current Standing</span>
              <span className="text-[#FF4655] font-semibold">{aboutDetails.academicYear}</span>
            </div>
            <div className="bg-[#141419] p-3 border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Target Graduation</span>
              <span className="text-[#F5F5F5] font-semibold">{aboutDetails.graduationYear}</span>
            </div>
            <div className="bg-[#141419] p-3 border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Base of Operations</span>
              <span className="text-[#10B981] font-semibold">{portfolioData.location}</span>
            </div>
          </div>
        </div>

        {/* 3 Structured Tactical Columns: Academic Details, Technical Areas of Focus, Professional Objective */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Academic Enrollment */}
          <div className="p-6 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-chamfer">
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs">
              <GraduationCap className="w-4 h-4" />
              <span>ACADEMIC FOUNDATION</span>
            </div>
            <h4 className="font-display font-bold text-lg text-[#F5F5F5] uppercase mb-2">
              {aboutDetails.degree}
            </h4>
            <p className="text-sm font-mono-tactical text-[#A1A1AA] mb-3">
              {aboutDetails.institution}
            </p>
            <p className="text-xs text-[#71717A] leading-relaxed">
              Curriculum focused on rigorous computational foundations: Algorithms, Data Structures, System Architecture, Database Design, and Computer Networks.
            </p>
          </div>

          {/* Card 2: Technical Focus Areas */}
          <div className="p-6 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-chamfer">
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs">
              <Cpu className="w-4 h-4" />
              <span>AREAS OF TECHNICAL FOCUS</span>
            </div>
            <h4 className="font-display font-bold text-lg text-[#F5F5F5] uppercase mb-3">
              CORE SPECIALIZATIONS
            </h4>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              {aboutDetails.focusAreas.map((area, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Professional Objectives */}
          <div className="p-6 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-chamfer">
            <div className="flex items-center gap-2 mb-3 text-[#FF4655] font-mono-tactical text-xs">
              <Target className="w-4 h-4" />
              <span>PROFESSIONAL OBJECTIVE</span>
            </div>
            <h4 className="font-display font-bold text-lg text-[#F5F5F5] uppercase mb-2">
              CAREER & INTERNSHIP MISSION
            </h4>
            <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">
              {aboutDetails.careerObjectives}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#141419] border border-[#303038] clip-badge text-[11px] font-mono-tactical text-[#10B981]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
              <span>OPEN FOR RECRUITMENT</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
