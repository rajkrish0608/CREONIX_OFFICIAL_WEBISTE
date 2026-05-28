'use client';

import { type ReactNode } from 'react';
import { motion } from 'motion/react';

interface GlassCardProps {
  className?: string;
  children: ReactNode;
  hover?: boolean;
}

export default function GlassCard({
  className = '',
  children,
  hover = true,
}: GlassCardProps) {
  return (
    <motion.div
      className={`bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-wire rounded-2xl ${className}`}
      {...(hover
        ? {
            whileHover: {
              y: -2,
              borderColor: 'rgba(255,255,255,0.12)',
              backgroundColor: 'rgba(255,255,255,0.05)',
            },
            transition: {
              type: 'spring',
              stiffness: 400,
              damping: 25,
            },
          }
        : {})}
    >
      {children}
    </motion.div>
  );
}
