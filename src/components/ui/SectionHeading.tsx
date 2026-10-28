import React from 'react';
import { motion } from 'motion/react';
import { fadeInUp } from '../../lib/animations';

interface SectionHeadingProps {
  indicator: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  indicator,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`relative mb-10 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {/* Tactical indicator tag */}
      <div className={`flex items-center gap-2 mb-2 font-mono-tactical text-xs tracking-widest text-[#FF4655] ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <span className="inline-block w-2 h-2 bg-[#FF4655] clip-badge" />
        <span className="font-bold">{indicator}</span>
        <span className="text-[#303038]">//</span>
        <span className="text-[#A1A1AA] uppercase">SYS_LOG</span>
      </div>

      {/* Main uppercase display title */}
      <div className="relative inline-block">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#F5F5F5]">
          {title}
        </h2>
        {/* Subtle accent underline */}
        <div className="h-1 w-16 bg-[#FF4655] mt-2 clip-badge" />
      </div>

      {subtitle && (
        <p className="mt-3 text-sm md:text-base text-[#A1A1AA] max-w-2xl font-light">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
