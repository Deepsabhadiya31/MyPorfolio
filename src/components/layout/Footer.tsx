import React from 'react';
import { portfolioData } from '../../data/portfolio';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#303038] bg-[#0B0B0F] py-8 text-[#A1A1AA] text-xs font-mono-tactical">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-[#FF4655] clip-badge" />
          <span className="text-[#F5F5F5] font-display text-sm tracking-wider uppercase">
            {portfolioData.name}
          </span>
          <span className="text-[#303038]">//</span>
          <span>{portfolioData.callsign}</span>
        </div>

        <div className="text-center sm:text-right">
          <p>© {currentYear} ALL RIGHTS RESERVED // TACTICAL AGENT PROFILE</p>
          <p className="text-[10px] text-[#71717A] mt-0.5">
            INSPIRED BY VALORANT AESTHETICS • DESIGNED & BUILT WITH REACT & TAILWIND
          </p>
        </div>
      </div>
    </footer>
  );
};
