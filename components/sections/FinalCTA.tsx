'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '@/lib/motion-config';
import { Copy, Check } from 'lucide-react';

export default function FinalCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('creonix.in');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(1200px circle at 50% 50%, rgba(232,255,71,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.8) 100%)',
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-signal animate-float"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              width: 2 + Math.random() * 2,
              height: 2 + Math.random() * 2,
              opacity: 0.1 + Math.random() * 0.2,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          className="display-hero mb-6"
          variants={fadeInUp}
          custom={0}
        >
          Build what you&apos;ve{' '}
          <span className="italic text-signal" style={{ textShadow: '0 0 60px rgba(232,255,71,0.3)' }}>
            imagined.
          </span>
        </motion.h2>

        <motion.p
          className="body-lg text-ink-2 mb-10 md:mb-14"
          variants={fadeInUp}
          custom={1}
        >
          Join 500+ students learning the technologies of tomorrow.
        </motion.p>

        {/* Enroll block */}
        <motion.div
          className="flex items-center gap-3 bg-depth-3 border border-wire rounded-xl px-6 py-4 mb-6"
          variants={fadeInUp}
          custom={2}
        >
          <span className="font-mono text-sm text-ink-2">
            <span className="text-signal mr-2">🚀</span>
            Enroll at{' '}
            <span className="text-ink-1 font-semibold">creonix.in</span>
          </span>
          <motion.button
            className="ml-4 p-2 rounded-lg hover:bg-depth-5 transition-colors text-ink-3 hover:text-ink-1"
            onClick={handleCopy}
            whileTap={{ scale: 0.9 }}
          >
            {copied ? (
              <Check className="w-4 h-4 text-signal" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </motion.button>
        </motion.div>

        <motion.a
          href="#"
          className="text-ink-2 text-sm underline underline-offset-4 hover:text-ink-1 transition-colors"
          variants={fadeInUp}
          custom={3}
        >
          or explore our curriculum →
        </motion.a>
      </motion.div>
    </section>
  );
}
