import React from 'react';
import { motion } from 'motion/react';

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  download?: boolean;
}

export const SocialLink: React.FC<SocialLinkProps> = ({ href, icon, label, download }) => {
  return (
    <motion.a
      href={href}
      target={download ? undefined : '_blank'}
      rel={download ? undefined : 'noopener noreferrer'}
      download={download}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={label}
      className="relative flex items-center justify-center w-10 h-10 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655] text-[#A1A1AA] hover:text-[#FF4655] clip-btn transition-colors shadow-sm hover:shadow-[0_0_12px_rgba(255,70,85,0.3)] focus-visible:outline-2 focus-visible:outline-[#FF4655]"
    >
      <span className="shrink-0">{icon}</span>
    </motion.a>
  );
};
