import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { saiProjectInfo, saiContributionsData } from '../data/saiContributions';
import { GitPullRequest, ArrowUpRight, CheckCircle2, ShieldCheck, Terminal, Filter } from 'lucide-react';

export const SaiContributionsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'dp-graphs' | 'data-structures' | 'testing'>('all');

  const filteredContributions = saiContributionsData.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'dp-graphs') {
      return ['R62-T050', 'R62-T049', 'R62-T046'].includes(item.taskId);
    }
    if (filter === 'data-structures') {
      return ['R62-T044', 'R62-T043', 'R62-T041'].includes(item.taskId);
    }
    if (filter === 'testing') {
      return ['R62-T050', 'R62-T048', 'R62-T047', 'R62-T045', 'R62-T042'].includes(item.taskId);
    }
    return true;
  });

  return (
    <section
      id="contributions"
      aria-label="S&AI Open-Source Contributions Section"
      className="relative py-24 bg-[#141419] border-t-2 border-t-[#FF4655] overflow-hidden"
    >
      {/* Background Ambience Glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-0 right-0 w-[35rem] h-[35rem] bg-[#FF4655]/5 rounded-full blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <SectionHeading
          indicator="04 // S&AI PROJECTS"
          title="S&AI OPEN-SOURCE CONTRIBUTIONS"
          subtitle="Official open-source contributions to S-AI-Projects/AlgoScope for Cohort R62. All 10 tasks submitted, verified, and backed by automated regression test suites."
        />

        {/* Highlighted Project Repository Banner */}
        <div className="p-6 md:p-8 bg-[#1B1B22] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-chamfer-br mb-8 shadow-[0_0_30px_rgba(255,70,85,0.12)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-bold tracking-widest uppercase">OFFICIAL BASE REPOSITORY</span>
                <span className="text-[#303038]">//</span>
                <span>COHORT R62</span>
              </div>
              
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wider text-[#F5F5F5]">
                {saiProjectInfo.repositoryName}
              </h3>
              
              <p className="text-sm md:text-base text-[#A1A1AA] max-w-3xl leading-relaxed">
                {saiProjectInfo.overview}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={saiProjectInfo.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.4)]"
              >
                <GitPullRequest className="w-4 h-4" />
                <span>EXPLORE ALGOSCOPE REPO</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://github.com/S-AI-Projects/AlgoScope/pulls?q=is%3Apr+author%3ADeepsabhadiya31"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#141419] hover:bg-[#22222A] text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all"
              >
                <Terminal className="w-4 h-4 text-[#FF4655]" />
                <span>ALL 10 PRS BY @{saiProjectInfo.studentHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 mt-6 border-t border-[#303038]/70 text-xs font-mono-tactical">
            <div className="p-2.5 bg-[#141419] border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Tasks Submitted</span>
              <span className="text-[#10B981] font-bold text-sm">10 / 10 COMPLETED</span>
            </div>
            <div className="p-2.5 bg-[#141419] border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Automated Checks</span>
              <span className="text-[#F5F5F5] font-bold text-sm">100% PASS RATE</span>
            </div>
            <div className="p-2.5 bg-[#141419] border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Mutation Testing</span>
              <span className="text-[#FF4655] font-bold text-sm">MUTANTS REJECTED</span>
            </div>
            <div className="p-2.5 bg-[#141419] border border-[#303038] clip-badge">
              <span className="text-[#A1A1AA] block text-[10px] uppercase">Student Contributor</span>
              <span className="text-[#F5F5F5] font-bold text-sm">@{saiProjectInfo.studentHandle}</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#A1A1AA]">
            <Filter className="w-3.5 h-3.5 text-[#FF4655]" />
            <span className="uppercase tracking-wider">FILTER TASKS:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tactical">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 clip-badge transition-all ${
                filter === 'all'
                  ? 'bg-[#FF4655] text-white font-bold'
                  : 'bg-[#1B1B22] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              ALL TASKS (10)
            </button>
            <button
              onClick={() => setFilter('dp-graphs')}
              className={`px-3 py-1.5 clip-badge transition-all ${
                filter === 'dp-graphs'
                  ? 'bg-[#FF4655] text-white font-bold'
                  : 'bg-[#1B1B22] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              DP & GRAPHS (3)
            </button>
            <button
              onClick={() => setFilter('data-structures')}
              className={`px-3 py-1.5 clip-badge transition-all ${
                filter === 'data-structures'
                  ? 'bg-[#FF4655] text-white font-bold'
                  : 'bg-[#1B1B22] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              DATA STRUCTURES (3)
            </button>
            <button
              onClick={() => setFilter('testing')}
              className={`px-3 py-1.5 clip-badge transition-all ${
                filter === 'testing'
                  ? 'bg-[#FF4655] text-white font-bold'
                  : 'bg-[#1B1B22] border border-[#303038] text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              TESTING & COMPLEXITY (5)
            </button>
          </div>
        </div>

        {/* Task Cards List (All 10 Tasks) */}
        <div className="space-y-6">
          {filteredContributions.map((contribution) => (
            <article
              key={contribution.taskId}
              className={`p-6 sm:p-8 bg-[#1B1B22] border transition-all clip-chamfer shadow-md ${
                contribution.highlight
                  ? 'border-[#FF4655]/80 hover:border-[#FF4655] shadow-[0_0_20px_rgba(255,70,85,0.1)]'
                  : 'border-[#303038] hover:border-[#FF4655]/60'
              }`}
            >
              {/* Header: Task ID, PR Title, Direct URL */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 pb-4 border-b border-[#303038]/60">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#FF4655] text-white font-mono-tactical font-bold text-xs clip-badge">
                      {contribution.taskId}
                    </span>
                    <span className="px-2 py-0.5 bg-[#141419] border border-[#303038] text-[#A1A1AA] font-mono-tactical text-[11px] clip-badge">
                      TASK {contribution.taskIndex}
                    </span>
                    <span className="px-2 py-0.5 bg-[#141419] border border-[#10B981]/40 text-[#10B981] font-mono-tactical text-[11px] clip-badge flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>PR #{contribution.prNumber}</span>
                    </span>
                  </div>

                  <h4 className="font-display font-black text-xl sm:text-2xl text-[#F5F5F5] uppercase tracking-wide">
                    {contribution.title}
                  </h4>
                </div>

                <a
                  href={contribution.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#141419] hover:bg-[#FF4655] text-[#F5F5F5] hover:text-white border border-[#303038] hover:border-[#FF4655] font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shrink-0 self-start shadow-sm"
                  aria-label={`Open Pull Request for ${contribution.taskId}`}
                >
                  <GitPullRequest className="w-3.5 h-3.5" />
                  <span>VIEW PR #{contribution.prNumber}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* 2-Column Grid: Description of Modifications vs Technical Rationale */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-sm">
                
                {/* Column 1: Description of Modifications (7 cols) */}
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] uppercase font-bold tracking-wider">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>DESCRIPTION OF CODE MODIFICATIONS</span>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {contribution.modifications.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#FF4655] shrink-0 mt-1.5 clip-badge" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Technical Rationale & Automated Verification (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4 bg-[#141419] p-4 sm:p-5 border border-[#303038] clip-badge">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#FF4655] uppercase font-bold tracking-wider mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>TECHNICAL RATIONALE</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed font-light">
                      "{contribution.technicalRationale}"
                    </p>
                  </div>

                  {/* Verification Results Block */}
                  <div className="pt-3 border-t border-[#303038] text-[11px] font-mono-tactical space-y-1">
                    <div className="flex items-center justify-between text-[#A1A1AA]">
                      <span>REGRESSION:</span>
                      <span className="text-[#10B981] font-semibold">{contribution.verificationChecks.testResult}</span>
                    </div>
                    <div className="flex items-center justify-between text-[#A1A1AA]">
                      <span>BUILD & LINT:</span>
                      <span className="text-[#F5F5F5]">{contribution.verificationChecks.buildResult} · {contribution.verificationChecks.lintResult}</span>
                    </div>
                  </div>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
