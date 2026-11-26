import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { majorOpenSourceContributions } from '../data/contributions';
import { saiContributionsData } from '../data/saiContributions';
import { 
  GitPullRequest, 
  ArrowUpRight, 
  ExternalLink, 
  Terminal, 
  CheckCircle2, 
  Award
} from 'lucide-react';

export const ContributionsSection: React.FC = () => {
  const [activeTaskId, setActiveTaskId] = useState<string>(saiContributionsData[0].taskId);

  const algoscope = majorOpenSourceContributions.find((c) => c.id === 'algoscope')!;
  const minigit = majorOpenSourceContributions.find((c) => c.id === 'minigit')!;
  const activeTask = saiContributionsData.find((t) => t.taskId === activeTaskId) || saiContributionsData[0];

  return (
    <section
      id="contributions"
      aria-label="Open-Source Contributions Section: Contribution Log"
      className="relative py-24 bg-[#141419] border-t-2 border-t-[#FF4655] overflow-hidden"
    >
      {/* Background Ambience Glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-10 right-10 w-[32rem] h-[32rem] bg-[#FF4655]/8 rounded-full blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <SectionHeading
          indicator="04 // CONTRIBUTION LOG"
          title="OPEN-SOURCE // CONTRIBUTION LOG"
          subtitle="Record of verified open-source contributions, pull requests, and core architectural engineering in public repositories."
        />

        {/* ========================================================
            FEATURE 01: ALGOSCOPE — MY BIGGEST CONTRIBUTION (HERO)
           ======================================================== */}
        <div className="mb-16">
          <div className="p-8 sm:p-10 bg-[#1B1B22] border-2 border-[#FF4655] clip-chamfer shadow-[0_0_40px_rgba(255,70,85,0.2)] relative">
            
            {/* Crown / Top Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#303038]/80">
              <div className="flex items-center gap-2.5 text-xs font-mono-tactical text-[#FF4655]">
                <Award className="w-5 h-5 text-[#FF4655] animate-bounce" />
                <span className="font-bold tracking-widest uppercase text-sm text-[#FF4655]">
                  MAJOR MILESTONE // MY BIGGEST OPEN-SOURCE CONTRIBUTION
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-[#FF4655] text-white font-mono-tactical text-xs font-extrabold clip-badge shadow-sm">
                  10 PRODUCTION PRS VERIFIED
                </span>
                <span className="px-3 py-1 bg-[#10B981]/15 border border-[#10B981]/50 text-[#10B981] font-mono-tactical text-xs font-bold clip-badge">
                  100% REGRESSION PASS
                </span>
              </div>
            </div>

            {/* Header: Title, Overview, Direct CTAs */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
              <div className="space-y-3 max-w-3xl">
                <h3 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wider text-[#F5F5F5]">
                  {algoscope.name}
                </h3>
                <p className="font-display font-bold text-sm sm:text-base text-[#FF4655] uppercase tracking-wide">
                  {algoscope.tagline}
                </p>
                <p className="text-sm md:text-base text-[#D4D4D8] font-light leading-relaxed">
                  {algoscope.overview}
                </p>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed pt-2 border-l-2 border-l-[#FF4655] pl-4">
                  <strong className="text-[#F5F5F5] font-semibold">My Role & Impact: </strong>
                  {algoscope.myContributionSummary}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                {algoscope.demoUrl && (
                  <a
                    href={algoscope.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_20px_rgba(16,185,129,0.35)]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>LAUNCH ALGOSCOPE LIVE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <a
                  href={algoscope.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.4)]"
                >
                  <GitPullRequest className="w-4 h-4" />
                  <span>VIEW S&AI REPO</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/S-AI-Projects/AlgoScope/pulls?q=is%3Apr+author%3ADeepsabhadiya31"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#141419] hover:bg-[#22222A] text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all"
                >
                  <Terminal className="w-4 h-4 text-[#FF4655]" />
                  <span>ALL 10 PRS BY DEEP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Key Achievements Bullet Highlights */}
            <div className="p-5 bg-[#141419] border border-[#303038] clip-badge mb-8">
              <span className="text-xs font-mono-tactical text-[#FF4655] uppercase font-bold tracking-wider block mb-3">
                KEY TECHNICAL HIGHLIGHTS & ARCHITECTURAL ACHIEVEMENTS:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-[#A1A1AA]">
                {algoscope.keyHighlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Task Inspector for all 10 Tasks */}
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#F5F5F5] font-bold uppercase tracking-wider">
                  <Terminal className="w-4 h-4 text-[#FF4655]" />
                  <span>INTERACTIVE S&AI TASK INSPECTOR (SELECT A TASK):</span>
                </div>
                <span className="text-[11px] font-mono-tactical text-[#71717A]">
                  COHORT R62 · ALL 10 TASKS VERIFIED
                </span>
              </div>

              {/* Task Selector Buttons (Horizontal Scroll / Wrap) */}
              <div className="flex flex-wrap gap-2">
                {saiContributionsData.map((task) => {
                  const isActive = task.taskId === activeTaskId;
                  return (
                    <button
                      key={task.taskId}
                      type="button"
                      onClick={() => setActiveTaskId(task.taskId)}
                      className={`px-3 py-1.5 font-mono-tactical text-xs font-bold clip-badge transition-all flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-[#FF4655] text-white shadow-[0_0_12px_rgba(255,70,85,0.4)]'
                          : 'bg-[#141419] border border-[#303038] text-[#A1A1AA] hover:border-[#FF4655] hover:text-[#F5F5F5]'
                      }`}
                    >
                      <span>{task.taskId}</span>
                      <span className="text-[10px] opacity-75">#{task.prNumber}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Selected Task Card */}
              <div className="p-6 bg-[#141419] border border-[#FF4655]/60 clip-chamfer space-y-4 mt-3 shadow-inner">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#303038]/60">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#FF4655] text-white font-mono-tactical font-bold text-xs clip-badge">
                        {activeTask.taskId}
                      </span>
                      <span className="text-xs font-mono-tactical text-[#10B981]">
                        TASK {activeTask.taskIndex} · VERIFIED
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-[#F5F5F5] uppercase tracking-wide">
                      {activeTask.title}
                    </h4>
                  </div>

                  <a
                    href={activeTask.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all self-start sm:self-auto shrink-0 shadow-sm"
                  >
                    <GitPullRequest className="w-3.5 h-3.5" />
                    <span>OPEN PR #{activeTask.prNumber} ON GITHUB</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-sm">
                  {/* Modifications */}
                  <div className="lg:col-span-7 space-y-2">
                    <span className="text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider block">
                      CODE MODIFICATIONS:
                    </span>
                    <ul className="space-y-2 text-xs text-[#D4D4D8]">
                      {activeTask.modifications.map((mod, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-[#FF4655] shrink-0 mt-1.5 clip-badge" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical Rationale & Checks */}
                  <div className="lg:col-span-5 bg-[#1B1B22] p-4 border border-[#303038] clip-badge space-y-3">
                    <div>
                      <span className="text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider block mb-1">
                        TECHNICAL RATIONALE:
                      </span>
                      <p className="text-xs text-[#A1A1AA] font-light leading-relaxed">
                        "{activeTask.technicalRationale}"
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#303038] text-[11px] font-mono-tactical space-y-1">
                      <div className="flex justify-between text-[#A1A1AA]">
                        <span>REGRESSION:</span>
                        <span className="text-[#10B981] font-bold">{activeTask.verificationChecks.testResult}</span>
                      </div>
                      <div className="flex justify-between text-[#A1A1AA]">
                        <span>BUILD:</span>
                        <span className="text-[#F5F5F5]">{activeTask.verificationChecks.buildResult}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================
            FEATURE 02: MINIGIT — PYTHON GIT INTERNALS
           ======================================================== */}
        <div>
          <div className="p-8 sm:p-10 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655] clip-chamfer transition-all duration-300 group shadow-[0_0_20px_rgba(0,0,0,0.2)]">
            
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6 pb-6 border-b border-[#303038]/70">
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655]">
                  <Terminal className="w-4 h-4" />
                  <span className="font-bold tracking-widest uppercase">OPEN-SOURCE CLI SYSTEM</span>
                  <span className="text-[#303038]">//</span>
                  <span>PYTHON GIT IMPLEMENTATION</span>
                </div>

                <h3 className="font-display font-black text-3xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors">
                  {minigit.name}
                </h3>

                <p className="font-display font-bold text-sm text-[#FF4655] uppercase tracking-wide">
                  {minigit.tagline}
                </p>

                <p className="text-sm md:text-base text-[#D4D4D8] font-light leading-relaxed">
                  {minigit.overview}
                </p>
              </div>

              {/* Action Button */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={minigit.prs![0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.4)]"
                >
                  <GitPullRequest className="w-4 h-4" />
                  <span>VIEW MY PR #4 ON GITHUB</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={minigit.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141419] hover:bg-[#22222A] text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all"
                >
                  <span>MINIGIT REPOSITORY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 2-Column Grid: Contribution Details vs Tech Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Contribution Summary & Details */}
              <div className="lg:col-span-8 space-y-4">
                <div className="p-5 bg-[#141419] border-l-2 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge space-y-2">
                  <span className="text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider block">
                    MY VERIFIED PULL REQUEST CONTRIBUTION:
                  </span>
                  <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                    {minigit.myContributionSummary}
                  </p>
                  <p className="text-xs text-[#A1A1AA] pt-2 border-t border-[#303038]/60 font-mono-tactical">
                    {minigit.prs![0].technicalChanges}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono-tactical text-[#A1A1AA] uppercase tracking-wider block">
                    KEY HIGHLIGHTS:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                    {minigit.keyHighlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Technologies */}
              <div className="lg:col-span-4 bg-[#141419] p-5 border border-[#303038] clip-badge space-y-3">
                <span className="text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider block">
                  CLI & LANGUAGE STACK:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {minigit.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#1B1B22] border border-[#303038] text-[11px] font-mono-tactical text-[#A1A1AA] clip-badge"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
