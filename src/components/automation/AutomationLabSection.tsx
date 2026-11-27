import React, { useState } from 'react';
import { 
  RESTAURANT_AUTOMATION_PROJECT, 
  CHATBOT_AUTOMATION_PROJECT 
} from '../../data/automations';
import { RestaurantBookingModal } from './RestaurantBookingModal';
import { TelegramChatbotModal } from './TelegramChatbotModal';
import { 
  Cpu, 
  ArrowRight, 
  Bot, 
  FileSpreadsheet, 
  Play, 
  Sparkles, 
  ShieldAlert, 
  Layers 
} from 'lucide-react';

export const AutomationLabSection: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'restaurant' | 'chatbot' | null>(null);

  return (
    <div className="mt-20 pt-16 border-t border-[#303038]/70">
      {/* Section Eyebrow & Title */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2 text-xs font-mono-tactical text-[#FF4655] tracking-widest uppercase">
          <Cpu className="w-4 h-4 text-[#FF4655]" />
          <span>03 // AUTOMATION EXPERIMENTS</span>
        </div>

        <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-[#F5F5F5]">
          AUTOMATION LAB // n8n WORKFLOWS
        </h3>
        <p className="font-mono-tactical text-xs sm:text-sm text-[#A1A1AA] mt-1">
          Practical automation experiments connecting bots, workflows, and everyday applications.
        </p>

        {/* Tactical Simulated Disclaimer Banner */}
        <div className="mt-4 p-3.5 bg-[#141419] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#A1A1AA]">
            <ShieldAlert className="w-4 h-4 text-[#FF4655] shrink-0" />
            <span className="text-[#F5F5F5] font-semibold">INTERACTIVE DEMO · SIMULATED WORKFLOW:</span>
            <span>Simulated frontend prototypes illustrating automated message ingestion, event routing, and data persistence.</span>
          </div>
          <span className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#10B981] clip-badge">
            CLIENT-SIDE SIMULATION
          </span>
        </div>
      </div>

      {/* 2 Automation Project Showcase Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Project 1: Restaurant Food Booking Automation */}
        <article
          onClick={() => setActiveModal('restaurant')}
          className="p-6 md:p-8 bg-[#141419] border border-[#303038] hover:border-[#FF4655] clip-chamfer transition-all duration-300 group cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.25)] hover:shadow-[0_0_35px_rgba(255,70,85,0.2)] flex flex-col justify-between relative overflow-hidden"
        >
          {/* Subtle Ambient Background Accent */}
          <div 
            aria-hidden="true" 
            className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 bg-[#FF4655]/5 rounded-full blur-3xl group-hover:bg-[#FF4655]/10 transition-colors"
          />

          <div>
            {/* Top HUD Metadata */}
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#303038]/60">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#FF4655] clip-badge" />
                <span className="font-mono-tactical text-xs font-bold text-[#FF4655] tracking-wider uppercase">
                  {RESTAURANT_AUTOMATION_PROJECT.number} // WORKFLOW
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 bg-[#FF4655]/15 border border-[#FF4655]/50 text-[#FF4655] font-mono-tactical text-[10px] font-bold clip-badge">
                  {RESTAURANT_AUTOMATION_PROJECT.badge}
                </span>
                <span className="px-2 py-0.5 bg-[#10B981]/10 border border-[#10B981]/40 text-[#10B981] font-mono-tactical text-[10px] clip-badge hidden sm:inline">
                  TELEGRAM ➔ SHEETS
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <h4 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors mb-1.5">
              {RESTAURANT_AUTOMATION_PROJECT.title}
            </h4>
            <p className="font-mono-tactical text-xs text-[#FF4655] mb-3">
              {RESTAURANT_AUTOMATION_PROJECT.tagline}
            </p>

            <p className="text-xs sm:text-sm text-[#A1A1AA] font-light leading-relaxed mb-5">
              {RESTAURANT_AUTOMATION_PROJECT.description}
            </p>

            {/* Node Flow Mini Preview */}
            <div className="mb-5 p-3 bg-[#1B1B22] border border-[#303038] clip-badge">
              <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase block mb-2">
                WORKFLOW NODE SEQUENCE:
              </span>
              <div className="flex items-center gap-1 text-[11px] font-mono-tactical text-[#A1A1AA] overflow-x-auto custom-scrollbar pb-1">
                <span className="px-2 py-1 bg-[#141419] border border-[#303038] text-[#F5F5F5] clip-badge shrink-0 flex items-center gap-1">
                  <Bot className="w-3 h-3 text-[#2AABEE]" />
                  <span>Telegram</span>
                </span>
                <ArrowRight className="w-3 h-3 text-[#FF4655] shrink-0" />
                <span className="px-2 py-1 bg-[#141419] border border-[#303038] text-[#F5F5F5] clip-badge shrink-0 flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-[#FF4655]" />
                  <span>n8n Core</span>
                </span>
                <ArrowRight className="w-3 h-3 text-[#FF4655] shrink-0" />
                <span className="px-2 py-1 bg-[#141419] border border-[#303038] text-[#F5F5F5] clip-badge shrink-0 flex items-center gap-1">
                  <FileSpreadsheet className="w-3 h-3 text-[#10B981]" />
                  <span>Google Sheets</span>
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Area: Tech Stack & CTA Button */}
          <div className="pt-4 border-t border-[#303038]/60 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {RESTAURANT_AUTOMATION_PROJECT.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA] clip-badge"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveModal('restaurant');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.3)]"
            >
              <Play className="w-3.5 h-3.5" />
              <span>LAUNCH INTERACTIVE LAB // TEST WORKFLOW</span>
            </button>
          </div>
        </article>

        {/* Project 2: Telegram Customer Support Chatbot */}
        <article
          onClick={() => setActiveModal('chatbot')}
          className="p-6 md:p-8 bg-[#141419] border border-[#303038] hover:border-[#FF4655] clip-chamfer transition-all duration-300 group cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.25)] hover:shadow-[0_0_35px_rgba(255,70,85,0.2)] flex flex-col justify-between relative overflow-hidden"
        >
          {/* Subtle Ambient Background Accent */}
          <div 
            aria-hidden="true" 
            className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 bg-[#FF4655]/5 rounded-full blur-3xl group-hover:bg-[#FF4655]/10 transition-colors"
          />

          <div>
            {/* Top HUD Metadata */}
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#303038]/60">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#FF4655] clip-badge" />
                <span className="font-mono-tactical text-xs font-bold text-[#FF4655] tracking-wider uppercase">
                  {CHATBOT_AUTOMATION_PROJECT.number} // CHATBOT
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 bg-[#FF4655]/15 border border-[#FF4655]/50 text-[#FF4655] font-mono-tactical text-[10px] font-bold clip-badge">
                  {CHATBOT_AUTOMATION_PROJECT.badge}
                </span>
                <span className="px-2 py-0.5 bg-[#2AABEE]/15 border border-[#2AABEE]/50 text-[#2AABEE] font-mono-tactical text-[10px] clip-badge hidden sm:inline">
                  SUPPORT CHATBOT
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <h4 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors mb-1.5">
              {CHATBOT_AUTOMATION_PROJECT.title}
            </h4>
            <p className="font-mono-tactical text-xs text-[#FF4655] mb-3">
              {CHATBOT_AUTOMATION_PROJECT.tagline}
            </p>

            <p className="text-xs sm:text-sm text-[#A1A1AA] font-light leading-relaxed mb-5">
              {CHATBOT_AUTOMATION_PROJECT.description}
            </p>

            {/* Node Flow Mini Preview */}
            <div className="mb-5 p-3 bg-[#1B1B22] border border-[#303038] clip-badge">
              <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase block mb-2">
                WORKFLOW NODE SEQUENCE:
              </span>
              <div className="flex items-center gap-1 text-[11px] font-mono-tactical text-[#A1A1AA] overflow-x-auto custom-scrollbar pb-1">
                <span className="px-2 py-1 bg-[#141419] border border-[#303038] text-[#F5F5F5] clip-badge shrink-0 flex items-center gap-1">
                  <Bot className="w-3 h-3 text-[#2AABEE]" />
                  <span>Message In</span>
                </span>
                <ArrowRight className="w-3 h-3 text-[#FF4655] shrink-0" />
                <span className="px-2 py-1 bg-[#141419] border border-[#303038] text-[#F5F5F5] clip-badge shrink-0 flex items-center gap-1">
                  <Layers className="w-3 h-3 text-[#FF4655]" />
                  <span>n8n Router</span>
                </span>
                <ArrowRight className="w-3 h-3 text-[#FF4655] shrink-0" />
                <span className="px-2 py-1 bg-[#141419] border border-[#303038] text-[#F5F5F5] clip-badge shrink-0 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#10B981]" />
                  <span>Decision Reply</span>
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Area: Tech Stack & CTA Button */}
          <div className="pt-4 border-t border-[#303038]/60 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {CHATBOT_AUTOMATION_PROJECT.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-[#1B1B22] border border-[#303038] text-[10px] font-mono-tactical text-[#A1A1AA] clip-badge"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveModal('chatbot');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-wider uppercase clip-btn transition-all shadow-[0_0_15px_rgba(255,70,85,0.3)]"
            >
              <Play className="w-3.5 h-3.5" />
              <span>LAUNCH INTERACTIVE LAB // TEST CHATBOT</span>
            </button>
          </div>
        </article>

      </div>

      {/* Interactive Modals */}
      <RestaurantBookingModal
        isOpen={activeModal === 'restaurant'}
        onClose={() => setActiveModal(null)}
      />

      <TelegramChatbotModal
        isOpen={activeModal === 'chatbot'}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
};
