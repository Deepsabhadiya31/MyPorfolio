import React from 'react';
import { motion } from 'motion/react';
import type { HTMLMotionProps } from 'motion/react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  icon,
  children,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs font-semibold tracking-wider',
    md: 'px-6 py-2.5 text-sm font-bold tracking-widest',
    lg: 'px-8 py-3.5 text-base font-extrabold tracking-widest',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#FF4655] hover:bg-[#ff2b3d] text-white clip-btn shadow-[0_0_15px_-3px_rgba(255,70,85,0.4)] hover:shadow-[0_0_25px_-1px_rgba(255,70,85,0.7)] border-none',
    secondary:
      'bg-[#1B1B22] hover:bg-[#22222A] text-[#F5F5F5] border border-[#303038] hover:border-[#FF4655] clip-btn hover:shadow-[0_0_15px_-3px_rgba(255,70,85,0.25)]',
    outline:
      'bg-transparent text-[#FF4655] border-2 border-[#FF4655] hover:bg-[#FF4655] hover:text-white clip-btn hover:shadow-[0_0_20px_rgba(255,70,85,0.5)]',
    ghost:
      'bg-transparent hover:bg-[#1B1B22] text-[#A1A1AA] hover:text-[#F5F5F5] border border-transparent',
  }[variant];

  const content = (
    <span className="relative flex items-center justify-center gap-2 uppercase font-display">
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {variant === 'primary' && (
        <span className="w-1.5 h-1.5 bg-white/70 rotate-45 ml-1 transition-transform group-hover:translate-x-1" />
      )}
    </span>
  );

  const baseClasses = `group relative inline-flex items-center justify-center transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#FF4655] focus-visible:outline-offset-2 ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={baseClasses}
      {...props}
    >
      {content}
    </motion.button>
  );
};
