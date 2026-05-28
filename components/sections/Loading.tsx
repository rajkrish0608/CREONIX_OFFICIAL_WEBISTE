'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPRING_TIGHT } from '@/lib/motion-config';

const statusMessages = [
  'Initializing robotics lab...',
  'Loading AR/VR modules...',
  'Connecting AI systems...',
  'Preparing your experience...',
];

export default function Loading({ onComplete }: { onComplete?: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    // Cycle status messages
    const msgInterval = setInterval(() => {
      setStatusIndex((prev) => {
        if (prev < statusMessages.length - 1) return prev + 1;
        return prev;
      });
    }, 500);

    // Hide after 2.8s
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 2800);

    return () => {
      clearInterval(msgInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-void"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Outer rotating ring */}
          <div className="relative w-[120px] h-[120px] mb-8">
            <motion.svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#e8ff47"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="339"
                initial={{ strokeDashoffset: 339 }}
                animate={{ strokeDashoffset: 85 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.svg>

            {/* Inner pulsing glow */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(232,255,71,0)',
                  '0 0 40px rgba(232,255,71,0.1)',
                  '0 0 20px rgba(232,255,71,0)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ borderRadius: '50%' }}
            />

            {/* Logo: animated C stroke */}
            <svg
              width="52"
              height="52"
              viewBox="0 0 72 72"
              fill="none"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.path
                d="M52 16C47.2 12.4 41.1 10 36 10C19.4 10 10 22.5 10 36C10 49.5 19.4 62 36 62C41.1 62 47.2 59.6 52 56"
                stroke="#e8ff47"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 1, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.3 },
                }}
              />
            </svg>
          </div>

          {/* CREONIX wordmark */}
          <div className="flex items-center gap-0 mb-4">
            {'CREONIX'.split('').map((char, i) => (
              <motion.span
                key={i}
                className="font-display text-3xl md:text-4xl font-bold text-ink-1 tracking-[-0.04em]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.8 + i * 0.05,
                  ...SPRING_TIGHT,
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Tagline */}
          <motion.p
            className="text-ink-3 text-sm tracking-[0.12em] uppercase font-body mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            The future of learning.
          </motion.p>

          {/* Status messages */}
          <div className="h-5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={statusIndex}
                className="text-xs font-mono text-ink-4 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {statusMessages[statusIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-depth-4">
            <motion.div
              className="h-full bg-signal"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>

          {/* Corner decorative dots */}
          <motion.div
            className="absolute top-6 left-6 w-1 h-1 rounded-full bg-signal/30"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-6 right-6 w-1 h-1 rounded-full bg-plasma/30"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-6 left-6 w-1 h-1 rounded-full bg-aurora/30"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute bottom-6 right-6 w-1 h-1 rounded-full bg-ember/30"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
