import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowDown, 
  ChevronRight, 
  Mail, 
  FileText, 
  Crosshair, 
  Radio, 
  Terminal,
  Activity
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { portfolioData } from '../data/portfolio';
import { Button } from '../components/ui/Button';
import { SocialLink } from '../components/ui/SocialLink';
import { fadeInUp, fadeInLeft, fadeInRight } from '../lib/animations';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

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
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5 text-[#FF4655]" />
              COORD: {portfolioData.coordinates || 'GLOBAL'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#10B981]">
              <Radio className="w-3 h-3 animate-pulse" />
              STATUS: READY
            </span>
          </div>
        </motion.div>

        {/* Main 2-Column Hero Grid: Left Photo, Right Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Agent Profile Photograph Frame */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
              
              {/* Outer Decorative Angular Brackets */}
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

              {/* Decorative Geometric Backplate */}
              <div 
                aria-hidden="true" 
                className="absolute -inset-1.5 bg-gradient-to-br from-[#FF4655]/30 to-transparent clip-chamfer z-0 transition-transform duration-300 group-hover:scale-[1.02] shadow-[0_0_30px_rgba(255,70,85,0.25)]"
              />

              {/* Main Image Frame Container */}
              <div className="relative z-10 w-full aspect-[4/5] bg-[#141419] border border-[#303038] group-hover:border-[#FF4655]/80 transition-colors clip-chamfer overflow-hidden">
                
                {/* Fallback & Image Rendering */}
                <img
                  src={imgError ? "/images/profile-placeholder.svg" : portfolioData.avatarUrl}
                  alt={`${portfolioData.name} - Developer Profile`}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                  width={380}
                  height={475}
                />

                {/* Tactical Scanline & Overlay Gradient */}
                <div 
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-transparent opacity-80 pointer-events-none"
                />
                <div 
                  aria-hidden="true" 
                  className="absolute inset-0 tactical-scanline opacity-20 pointer-events-none"
                />

                {/* Tactical Top Tag on Image */}
                <div className="absolute top-3 left-3 px-2 py-1 bg-[#0B0B0F]/90 backdrop-blur-sm border border-[#303038] clip-badge text-[10px] font-mono-tactical text-[#FF4655] flex items-center gap-1.5 shadow-sm">
                  <Activity className="w-3 h-3 animate-spin" style={{ animationDuration: '6s' }} />
                  IDENT: {portfolioData.callsign}
                </div>

                {/* Tactical Bottom Badge on Image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono-tactical text-[#F5F5F5] bg-[#1B1B22]/90 backdrop-blur-md px-3 py-2 border border-[#303038] clip-btn">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                    <span className="font-bold text-[11px] tracking-wider">VERIFIED AGENT</span>
                  </div>
                  <span className="text-[#FF4655] font-bold text-[10px]">ROLE: CORE</span>
                </div>
              </div>

              {/* Tactical Sub-label under portrait */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-mono-tactical text-[#A1A1AA] px-1">
                <span>SECTOR: 01 // ORIGIN</span>
                <span className="text-[#FF4655]">CLASSIFIED // CLEARED</span>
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

        {/* Scroll Indicator Prompt */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mt-14 sm:mt-16 flex flex-col items-center justify-center text-center font-mono-tactical text-xs text-[#A1A1AA]"
        >
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-[#A1A1AA] hover:text-[#FF4655] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF4655]"
            aria-label="Scroll to Player Intelligence Section"
          >
            <span className="tracking-widest uppercase text-[10px] text-[#71717A] group-hover:text-[#FF4655]">
              SCROLL // INITIALIZE RECON
            </span>
            <div className="w-6 h-9 border border-[#303038] group-hover:border-[#FF4655] clip-badge flex items-start justify-center p-1.5 transition-colors">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 bg-[#FF4655] rounded-full"
              />
            </div>
            <ArrowDown className="w-3.5 h-3.5 text-[#FF4655] animate-bounce" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
