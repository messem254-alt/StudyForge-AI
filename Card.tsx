import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  glass?: boolean;
  hoverEffect?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  glass = true,
  hoverEffect = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'rounded-2xl p-6 transition-all duration-200 border';
  const glassClasses = glass
    ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200/80 dark:border-slate-800/80 shadow-sm'
    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm';

  const hoverClasses = hoverEffect
    ? 'hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800/80 hover:-translate-y-0.5'
    : '';

  return (
    <motion.div
      className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
