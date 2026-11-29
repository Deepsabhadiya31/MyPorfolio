import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { Mail, ArrowUpRight, Terminal, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { Button } from '../components/ui/Button';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-label="Contact Section: Communication Channel & Official Handles"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="07 // COMMS"
          title="COMMUNICATION CHANNELS"
          subtitle="Direct contact routes for software engineering opportunities, internships, and collaborative development."
        />

        <div className="max-w-4xl mx-auto p-8 md:p-10 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-chamfer-br shadow-[0_0_30px_rgba(0,0,0,0.3)]">
          
          <div className="flex items-center gap-2 mb-4 text-[#FF4655] font-mono-tactical text-xs tracking-wider">
            <Terminal className="w-4 h-4" />
            <span>SECURE COMMS DIRECTORY // VERIFIED CHANNELS</span>
          </div>

          <p className="text-base sm:text-lg text-[#F5F5F5] font-light leading-relaxed mb-8">
            I am actively interviewing for software engineering internships and junior developer roles. Whether you have an open technical position, an algorithm challenge, or a collaborative project, my inbox is open.
          </p>

          {/* Primary Action Button: Direct Email */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Button
              variant="primary"
              size="lg"
              href={`mailto:${portfolioData.socials.email}`}
              icon={<Mail className="w-4 h-4 text-white" />}
            >
              SEND DIRECT EMAIL // {portfolioData.socials.email}
            </Button>
          </div>

          {/* Official Handles Directory */}
          <div className="pt-6 border-t border-[#303038] grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* GitHub Card */}
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-[#141419] border border-[#303038] hover:border-[#FF4655] clip-badge transition-all flex items-center justify-between group"
              aria-label={`Official GitHub profile: ${portfolioData.socials.githubHandle}`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#1B1B22] border border-[#303038] clip-badge text-[#A1A1AA] group-hover:text-[#FF4655] transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono-tactical text-[#71717A] uppercase">
                    <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                    <span>OFFICIAL S&AI SUBMISSION HANDLE</span>
                  </div>
                  <span className="font-display font-bold text-base text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors">
                    github.com/{portfolioData.socials.githubHandle}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#FF4655] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-[#141419] border border-[#303038] hover:border-[#FF4655] clip-badge transition-all flex items-center justify-between group"
              aria-label="Official LinkedIn profile"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#1B1B22] border border-[#303038] clip-badge text-[#A1A1AA] group-hover:text-[#FF4655] transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase block">
                    PROFESSIONAL NETWORK
                  </span>
                  <span className="font-display font-bold text-base text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors">
                    linkedin.com/in/deep-sabhadiya-540988419
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#FF4655] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

          </div>

          <div className="mt-6 pt-4 border-t border-[#303038]/50 flex items-center justify-between text-[11px] font-mono-tactical text-[#71717A]">
            <span>STATUS: READY FOR INQUIRIES</span>
            <span className="text-[#10B981]">COMMS ENCRYPTION: ACTIVE</span>
          </div>

        </div>
      </div>
    </section>
  );
};
