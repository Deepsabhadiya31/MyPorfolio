import React, { useState } from 'react';
import { Menu, X, Shield, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioData } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

const navItems = [
  { id: 'home', label: '01 // PROFILE' },
  { id: 'about', label: '02 // ABOUT' },
  { id: 'skills', label: '03 // SKILLS' },
  { id: 'contributions', label: '04 // OPEN-SOURCE' },
  { id: 'projects', label: '05 // MISSIONS' },
  { id: 'education', label: '06 // CREDENTIALS' },
  { id: 'contact', label: '07 // COMMS' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FF4655] focus:text-white focus:outline-none clip-badge font-display tracking-wider"
      >
        Skip to main content
      </a>

      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-[#0B0B0F]/85 backdrop-blur-md border-b border-[#303038]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3 text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#FF4655]"
            aria-label="Deep Sabhadiya - Developer Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-[#1B1B22] border border-[#303038] group-hover:border-[#FF4655] transition-colors clip-chamfer shadow-[0_0_12px_rgba(255,70,85,0.15)]">
              <span className="font-display font-black text-lg text-[#FF4655] tracking-tighter">
                DS
              </span>
              {/* Corner accent notch */}
              <span className="absolute top-0 right-0 w-2 h-2 bg-[#FF4655] clip-badge" />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors leading-none">
                DEEP SABHADIYA
              </span>
              <span className="font-mono-tactical text-[10px] tracking-widest text-[#A1A1AA] flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                SYSTEM // ONLINE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-4 py-2 font-display text-sm tracking-wider uppercase transition-colors select-none focus-visible:outline-2 focus-visible:outline-[#FF4655] ${
                    isActive
                      ? 'text-[#FF4655] font-bold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#FF4655] shadow-[0_0_8px_#FF4655]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {isActive && (
                    <span className="absolute top-1 right-1 w-1 h-1 bg-[#FF4655] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action / Status Banner */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-[#141419] border border-[#303038] clip-badge text-xs font-mono-tactical text-[#A1A1AA]">
              <Shield className="w-3.5 h-3.5 text-[#FF4655]" />
              <span className="text-[#F5F5F5] font-medium">PROTOCOL V1.0</span>
            </div>

            <a
              href="#contact"
              className="px-4 py-1.5 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs tracking-widest uppercase clip-btn transition-all shadow-[0_0_12px_-2px_rgba(255,70,85,0.4)] focus-visible:outline-2 focus-visible:outline-[#FF4655]"
            >
              INITIALIZE COMMS
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 text-[#A1A1AA] hover:text-white bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655] clip-badge transition-colors focus-visible:outline-2 focus-visible:outline-[#FF4655]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#FF4655]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-b border-[#303038] bg-[#0B0B0F]/95 backdrop-blur-xl overflow-hidden px-4 py-6"
            >
              <div className="flex flex-col space-y-2">
                <div className="font-mono-tactical text-xs text-[#71717A] mb-2 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#FF4655]" />
                  MISSION_NAV // DIRECTORY
                </div>
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={closeMobileMenu}
                      className={`flex items-center justify-between px-4 py-3 border font-display tracking-wider text-base uppercase transition-all clip-btn ${
                        isActive
                          ? 'bg-[#1B1B22] border-[#FF4655] text-[#FF4655] font-bold shadow-[0_0_10px_rgba(255,70,85,0.2)]'
                          : 'bg-[#141419] border-[#303038] text-[#F5F5F5] hover:border-[#FF4655]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 bg-[#FF4655] clip-badge" />
                      )}
                    </a>
                  );
                })}

                <div className="pt-4 mt-2 border-t border-[#303038]/60 flex justify-between items-center text-xs font-mono-tactical text-[#A1A1AA]">
                  <span>CALLSIGN: {portfolioData.callsign}</span>
                  <span className="text-[#FF4655]">ACTIVE</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
