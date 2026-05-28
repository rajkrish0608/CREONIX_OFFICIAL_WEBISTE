'use client';

import { motion } from 'motion/react';

export default function SectionDivider() {
  return (
    <div className="relative w-full h-32 overflow-hidden" aria-hidden="true" role="presentation">
      {/* Gradient fade */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, 
            transparent 0%, 
            rgba(232,255,71,0.02) 30%, 
            rgba(124,58,237,0.03) 50%, 
            rgba(232,255,71,0.02) 70%, 
            transparent 100%
          )`,
        }}
      />
      {/* Thin line */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent"
        initial={{ width: '0%' }}
        whileInView={{ width: '80%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Center dot */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-signal/30"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 500, damping: 25 }}
      />
    </div>
  );
}
