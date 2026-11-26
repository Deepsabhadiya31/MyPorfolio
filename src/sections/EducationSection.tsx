import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { educationData, achievementsData } from '../data/education';
import { GraduationCap, Award, Calendar, ExternalLink, CheckCircle2 } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      aria-label="Education and Verified Achievements Section"
      className="relative py-24 bg-[#141419] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="06 // CREDENTIALS"
          title="EDUCATION & ACHIEVEMENTS"
          subtitle="Formal academic qualification, degree progress, and verified open-source milestones with external proof."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 cols): Academic Qualification */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>FORMAL ACADEMIC DEGREE</span>
            </div>

            <div className="p-6 md:p-8 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-chamfer-br shadow-md space-y-4">
              <div>
                <span className="text-[11px] font-mono-tactical text-[#FF4655] uppercase block mb-1">
                  DEGREE & MAJOR
                </span>
                <h3 className="font-display font-black text-2xl text-[#F5F5F5] uppercase tracking-wide">
                  {educationData.degree}
                </h3>
              </div>

              <div>
                <span className="text-[11px] font-mono-tactical text-[#71717A] uppercase block">
                  INSTITUTION
                </span>
                <p className="text-base text-[#E4E4E7] font-semibold">
                  {educationData.institution}
                </p>
                <span className="text-xs font-mono-tactical text-[#A1A1AA]">
                  {educationData.location}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#303038]/80 text-xs font-mono-tactical">
                <div className="p-2.5 bg-[#141419] border border-[#303038] clip-badge">
                  <span className="text-[#71717A] block text-[10px] uppercase">TIMELINE</span>
                  <span className="text-[#F5F5F5] font-bold">{educationData.period}</span>
                </div>
                <div className="p-2.5 bg-[#141419] border border-[#303038] clip-badge">
                  <span className="text-[#71717A] block text-[10px] uppercase">GRADUATION</span>
                  <span className="text-[#10B981] font-bold">{educationData.expectedGraduation}</span>
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="pt-2">
                <span className="text-[11px] font-mono-tactical text-[#A1A1AA] uppercase tracking-wider block mb-2">
                  CURRICULUM & SPECIALIZATION:
                </span>
                <ul className="space-y-2 text-xs text-[#A1A1AA] leading-relaxed">
                  {educationData.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Verified Achievements with External Links */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>VERIFIED MILESTONES & CONTRIBUTIONS</span>
            </div>

            <div className="space-y-4">
              {achievementsData.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655]/60 clip-chamfer transition-all group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h4 className="font-display font-bold text-lg text-[#F5F5F5] uppercase tracking-wide group-hover:text-[#FF4655] transition-colors">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs font-mono-tactical text-[#A1A1AA] bg-[#141419] px-2.5 py-1 border border-[#303038] clip-badge self-start sm:self-auto shrink-0">
                      <Calendar className="w-3 h-3 text-[#FF4655]" />
                      <span>{item.date}</span>
                    </div>
                  </div>

                  <p className="text-xs font-mono-tactical text-[#FF4655] mb-2">
                    {item.organization}
                  </p>

                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#303038]/60">
                    <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase">
                      STATUS: VERIFIED
                    </span>

                    <a
                      href={item.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono-tactical text-[#FF4655] hover:text-white transition-colors group/link"
                      aria-label={`Verify achievement: ${item.title}`}
                    >
                      <span>{item.verificationLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
