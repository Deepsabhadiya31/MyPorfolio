import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  Mail, 
  FileText, 
  Radio, 
  Terminal,
  Shield,
  Sparkles,
  GitPullRequest,
  FolderGit2,
  Cpu
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { portfolioData } from '../data/portfolio';
import { Button } from '../components/ui/Button';
import { SocialLink } from '../components/ui/SocialLink';
import { fadeInUp } from '../lib/animations';

export const HeroSection: React.FC = () => {
  const highlights = [
    {
      icon: GitPullRequest,
      label: 'Open-Source Milestones',
      value: '10/10 PRs Merged',
      detail: 'AlgoScope & MiniGit',
    },
    {
      icon: FolderGit2,
      label: 'Featured Deployments',
      value: 'KeepConnect & Shram Setu',
      detail: 'Hackathons & Web Apps',
    },
    {
      icon: Cpu,
      label: 'Specialized Focus',
      value: 'AI & Workflow Automation',
      detail: 'n8n · Python · Full-Stack',
    },
  ];

  return (
    <section
      id="home"
      aria-label="Developer Profile Hero Section"
      className="relative min-h-[calc(100vh-4.5rem)] pt-24 pb-16 md:pt-28 md:pb-20 flex flex-col justify-center overflow-hidden bg-tactical-grid"
    >
      {/* Background Ambience & VALORANT-inspired Red Flares */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-[#FF4655]/10 rounded-full blur-3xl"
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-1/2 -right-40 w-[30rem] h-[30rem] bg-[#FF4655]/5 rounded-full blur-[100px]"
      />

      {/* Background Decorative Large Typography Watermark */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute select-none right-4 top-1/4 opacity-[0.03] font-display font-black text-8xl md:text-9xl text-white tracking-widest uppercase overflow-hidden"
      >
        TACTICAL
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* Top HUD Breadcrumb / Metadata Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#303038]/60 text-xs font-mono-tactical text-[#A1A1AA]"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#FF4655] clip-badge" />
            <span className="text-[#FF4655] font-bold">DEVELOPER PROFILE</span>
            <span className="text-[#303038]">//</span>
            <span>001</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
              <Shield className="w-3.5 h-3.5 text-[#FF4655]" />
              SECTOR: 01 // ORIGIN
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#10B981]">
              <Radio className="w-3 h-3 animate-pulse" />
              STATUS: READY
            </span>
          </div>
        </motion.div>

        {/* Enhanced Hero Body */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col text-left"
        >
          {/* Tactical Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B1B22] border border-[#303038] clip-badge text-xs font-mono-tactical text-[#FF4655] mb-5 w-fit">
            <Terminal className="w-3.5 h-3.5" />
            <span className="tracking-widest">AGENT // DS-01 · VERIFIED PROFILE</span>
          </div>

          {/* Main Name Heading */}
          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tight text-[#F5F5F5] leading-none mb-3">
            HI, I'M <span className="text-[#FF4655] glow-text-red">{portfolioData.name.toUpperCase()}</span>
          </h1>

          {/* Professional Role Title */}
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-8 sm:w-12 bg-[#FF4655]" />
            <p className="font-display font-bold text-xl sm:text-2xl md:text-3xl tracking-wider text-[#F5F5F5] uppercase">
              {portfolioData.role}
            </p>
          </div>

          {/* Supporting Headline */}
          <p className="font-display font-bold text-sm sm:text-base md:text-lg text-[#FF4655] tracking-widest uppercase mb-5">
            {portfolioData.headline}
          </p>

          {/* Bio Paragraph */}
          <p className="text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed max-w-3xl mb-8">
            "{portfolioData.bio}"
          </p>

          {/* Tactical Telemetry Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 bg-[#141419]/90 border border-[#303038] hover:border-[#FF4655]/60 transition-colors clip-badge flex items-start gap-3.5"
                >
                  <div className="p-2 bg-[#1B1B22] border border-[#303038] clip-badge text-[#FF4655] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase tracking-wider block">
                      {item.label}
                    </span>
                    <span className="font-display font-bold text-base text-[#F5F5F5] uppercase block leading-tight">
                      {item.value}
                    </span>
                    <span className="text-xs font-mono-tactical text-[#A1A1AA]">
                      {item.detail}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons & Status Badge */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Button
              variant="primary"
              size="lg"
              href="#contributions"
              icon={<ChevronRight className="w-4 h-4 text-white" />}
            >
              OPEN-SOURCE COMMITS
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href="#projects"
              icon={<Terminal className="w-4 h-4 text-[#FF4655]" />}
            >
              MISSION ARCHIVE
            </Button>

            <div className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#141419] border border-[#303038] clip-badge text-xs font-mono-tactical">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
              </span>
              <span className="text-[#F5F5F5] font-semibold tracking-wide">
                {portfolioData.availability.label}
              </span>
            </div>
          </div>

          {/* Tactical Social Channels Bar */}
          <div className="pt-6 border-t border-[#303038]/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider">
                TACTICAL LINKS:
              </span>
              <div className="flex items-center gap-2.5">
                {portfolioData.socials.github && (
                  <SocialLink
                    href={portfolioData.socials.github}
                    icon={<GithubIcon className="w-4 h-4" />}
                    label="GitHub Profile"
                  />
                )}
                {portfolioData.socials.linkedin && (
                  <SocialLink
                    href={portfolioData.socials.linkedin}
                    icon={<LinkedinIcon className="w-4 h-4" />}
                    label="LinkedIn Profile"
                  />
                )}
                {portfolioData.socials.email && (
                  <SocialLink
                    href={`mailto:${portfolioData.socials.email}`}
                    icon={<Mail className="w-4 h-4" />}
                    label="Send Direct Email"
                  />
                )}
                {portfolioData.socials.resumeUrl && (
                  <SocialLink
                    href={portfolioData.socials.resumeUrl}
                    icon={<FileText className="w-4 h-4" />}
                    label="Download Résumé"
                    download
                  />
                )}
              </div>
            </div>

            <div className="text-[11px] font-mono-tactical text-[#71717A] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4655]" />
              <span>FIRST-YEAR UNDERGRADUATE // B.TECH AI & ML</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
