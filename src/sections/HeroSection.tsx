import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  Mail, 
  FileText, 
  Radio, 
  Terminal,
  Activity,
  Cpu,
  Shield,
  Zap,
  Code2
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { portfolioData } from '../data/portfolio';
import { Button } from '../components/ui/Button';
import { SocialLink } from '../components/ui/SocialLink';
import { fadeInUp, fadeInLeft, fadeInRight } from '../lib/animations';

export const HeroSection: React.FC = () => {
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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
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

        {/* Main 2-Column Hero Grid: Left Tactical Terminal HUD, Right Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Tactical Telemetry & System Status Terminal */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] group">
              
              {/* Outer Decorative Angular Corner Brackets */}
              <div 
                aria-hidden="true"
                className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-[#FF4655] z-20 pointer-events-none"
              />
              <div 
                aria-hidden="true"
                className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-[#FF4655] z-20 pointer-events-none"
              />
              <div 
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-[#FF4655] z-20 pointer-events-none"
              />
              <div 
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-[#FF4655] z-20 pointer-events-none"
              />

              {/* Decorative Geometric Backplate Glow */}
              <div 
                aria-hidden="true" 
                className="absolute -inset-1.5 bg-gradient-to-br from-[#FF4655]/30 to-transparent clip-chamfer z-0 transition-transform duration-300 group-hover:scale-[1.02] shadow-[0_0_30px_rgba(255,70,85,0.25)]"
              />

              {/* Tactical System HUD Container */}
              <div className="relative z-10 w-full bg-[#141419] border border-[#303038] group-hover:border-[#FF4655]/80 transition-colors clip-chamfer p-6 flex flex-col justify-between">
                
                {/* Scanline Effect */}
                <div 
                  aria-hidden="true" 
                  className="absolute inset-0 tactical-scanline opacity-10 pointer-events-none"
                />

                {/* Header: Callout & Live Telemetry Ping */}
                <div className="flex items-center justify-between pb-4 border-b border-[#303038]/80 text-[11px] font-mono-tactical">
                  <div className="flex items-center gap-2 text-[#FF4655]">
                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                    <span className="font-bold tracking-widest">{portfolioData.callsign}</span>
                  </div>
                  <span className="text-[#10B981] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                    ONLINE // SECURE
                  </span>
                </div>

                {/* Tactical Specs & Focus Grid */}
                <div className="py-5 space-y-4 font-mono-tactical">
                  
                  {/* Field: Role Designation */}
                  <div className="p-3 bg-[#0B0B0F]/90 border border-[#303038] clip-badge">
                    <span className="text-[10px] text-[#71717A] uppercase tracking-wider block mb-1">
                      OPERATOR DESIGNATION
                    </span>
                    <span className="text-sm font-display font-bold text-[#F5F5F5] uppercase tracking-wide">
                      {portfolioData.role}
                    </span>
                  </div>

                  {/* Field: Primary Focus Pillars */}
                  <div className="p-3 bg-[#0B0B0F]/90 border border-[#303038] clip-badge space-y-2">
                    <span className="text-[10px] text-[#71717A] uppercase tracking-wider block">
                      CORE OPERATIONAL DOMAINS
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-[#E4E4E7]">
                        <Cpu className="w-3 h-3 text-[#FF4655] shrink-0" />
                        <span>AI & Machine Learning</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#E4E4E7]">
                        <Code2 className="w-3 h-3 text-[#FF4655] shrink-0" />
                        <span>Full-Stack Web</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#E4E4E7]">
                        <Zap className="w-3 h-3 text-[#FF4655] shrink-0" />
                        <span>n8n Workflows</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#E4E4E7]">
                        <Shield className="w-3 h-3 text-[#FF4655] shrink-0" />
                        <span>Open-Source Commits</span>
                      </div>
                    </div>
                  </div>

                  {/* Field: Mission Protocol Status */}
                  <div className="p-3 bg-[#0B0B0F]/90 border border-[#303038] clip-badge flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[#71717A] uppercase tracking-wider block">
                        CLEARANCE & PROTOCOL
                      </span>
                      <span className="text-xs text-[#F5F5F5] font-bold">
                        B.TECH AI & ML · YEAR 01
                      </span>
                    </div>
                    <span className="px-2 py-0.5 bg-[#FF4655]/15 border border-[#FF4655]/40 text-[#FF4655] text-[10px] font-bold clip-badge">
                      CLASS-A
                    </span>
                  </div>

                </div>

                {/* Footer Badge Bar */}
                <div className="pt-3 border-t border-[#303038]/80 flex items-center justify-between text-xs font-mono-tactical text-[#F5F5F5]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    <span className="font-bold text-[11px] tracking-wider text-[#A1A1AA]">
                      SECURITY CLEARANCE: CLEARED
                    </span>
                  </div>
                  <span className="text-[#FF4655] font-bold text-[10px]">VERIFIED AGENT</span>
                </div>

              </div>

              {/* Tactical Sub-label under Terminal */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-mono-tactical text-[#A1A1AA] px-1">
                <span>SYSTEM: NOMINAL // ACT-01</span>
                <span className="text-[#FF4655]">STANDBY // CLEARED</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Profile Introduction, Title, Bio, and CTAs */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Tactical Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B1B22] border border-[#303038] clip-badge text-xs font-mono-tactical text-[#FF4655] mb-4 w-fit">
              <Terminal className="w-3.5 h-3.5" />
              <span className="tracking-widest">DEVELOPER PROFILE // 001</span>
            </div>

            {/* Main Name Heading */}
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tight text-[#F5F5F5] leading-none mb-2">
              HI, I'M <span className="text-[#FF4655] glow-text-red">{portfolioData.name.toUpperCase()}</span>
            </h1>

            {/* Professional Role Title */}
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#FF4655]" />
              <p className="font-display font-bold text-xl sm:text-2xl md:text-3xl tracking-wider text-[#F5F5F5] uppercase">
                {portfolioData.role}
              </p>
            </div>

            {/* Supporting Headline */}
            <p className="font-display font-bold text-sm sm:text-base md:text-lg text-[#FF4655] tracking-widest uppercase mb-4">
              {portfolioData.headline}
            </p>

            {/* Bio Paragraph */}
            <p className="text-sm sm:text-base md:text-lg text-[#A1A1AA] font-light leading-relaxed max-w-2xl mb-6">
              "{portfolioData.bio}"
            </p>

            {/* Availability Status Badge */}
            <div className="mb-8 flex items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#141419] border border-[#303038] clip-badge text-xs font-mono-tactical">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                </span>
                <span className="text-[#F5F5F5] font-semibold tracking-wide">
                  {portfolioData.availability.label}
                </span>
              </div>
            </div>

            {/* Action Buttons (CTAs) */}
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
            </div>

            {/* Tactical Social Channels Bar */}
            <div className="pt-6 border-t border-[#303038]/60 flex flex-wrap items-center gap-4">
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

          </motion.div>

        </div>

      </div>
    </section>
  );
};
