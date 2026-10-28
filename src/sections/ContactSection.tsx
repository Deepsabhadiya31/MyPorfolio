import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { portfolioData } from '../data/portfolio';
import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { Button } from '../components/ui/Button';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-label="Contact Section: Communication Channel"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          indicator="05 // COMMS"
          title="LET'S BUILD SOMETHING"
          subtitle="Have an idea, an opportunity, or a project worth discussing? Let's connect."
        />

        <div className="max-w-3xl p-8 bg-[#1B1B22] border border-[#303038] clip-chamfer">
          <p className="text-base sm:text-lg text-[#F5F5F5] font-light leading-relaxed mb-6">
            I am currently open to new software engineering opportunities, internships, and collaborative development projects. Secure line is open.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            {portfolioData.socials.email && (
              <Button
                variant="primary"
                size="lg"
                href={`mailto:${portfolioData.socials.email}`}
                icon={<Mail className="w-4 h-4" />}
              >
                OPEN COMMS: {portfolioData.socials.email}
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#303038] text-sm font-mono-tactical text-[#A1A1AA]">
            {portfolioData.socials.github && (
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#FF4655] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {portfolioData.socials.linkedin && (
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#FF4655] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

