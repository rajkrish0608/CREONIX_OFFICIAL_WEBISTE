'use client';

import { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SPRING_BOUNCY, STAGGER_CHILDREN, fadeInUp, staggerContainer } from '@/lib/motion-config';
import { ChevronDown } from 'lucide-react';

function Particles() {
  const particles = useMemo(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 2,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 4,
      opacity: 0.1 + Math.random() * 0.25,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-signal animate-float"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

const badges = [
  'AR/VR Labs',
  'Robotics Kits',
  'AI Curriculum',
  '3D Modeling',
  'Drone Tech',
  'Python Coding',
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const words = ['Make', 'learning', 'feel', 'alive.'];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(800px circle at 50% 45%, rgba(232,255,71,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(255,255,255,0.5) 59px, rgba(255,255,255,0.5) 60px),
            repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(255,255,255,0.5) 59px, rgba(255,255,255,0.5) 60px)
          `,
        }}
      />

      {/* Floating particles */}
      <Particles />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Label */}
        <motion.span
          className="label text-ink-3 mb-6 md:mb-8"
          variants={fadeInUp}
          custom={0}
        >
          EMPOWERING THE NEXT GENERATION
        </motion.span>

        {/* Headline */}
        <h1 className="display-hero mb-6 md:mb-8">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block mr-[0.25em] ${
                word === 'alive.'
                  ? 'text-signal'
                  : ''
              }`}
              style={
                word === 'alive.'
                  ? { textShadow: '0 0 60px rgba(232,255,71,0.3)' }
                  : undefined
              }
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2 + i * STAGGER_CHILDREN * 2,
                ...SPRING_BOUNCY,
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtext */}
        <motion.p
          className="body-lg text-ink-2 max-w-2xl mb-8 md:mb-10"
          variants={fadeInUp}
          custom={3}
        >
          Creonix Technologies transforms traditional education with hands-on AR/VR,
          Robotics, and AI — for students from Class 1 to 12.
        </motion.p>

        {/* Badge marquee */}
        <motion.div
          className="w-full max-w-xl overflow-hidden mb-8 md:mb-10"
          variants={fadeInUp}
          custom={4}
        >
          <div className="flex whitespace-nowrap marquee">
            {[...badges, ...badges].map((badge, i) => (
              <span
                key={i}
                className="inline-flex items-center mx-3 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider text-ink-3 border border-wire bg-depth-3"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mb-12 md:mb-16"
          variants={fadeInUp}
          custom={5}
        >
          <motion.button
            className="px-8 py-3.5 bg-signal text-void font-semibold rounded-xl text-sm tracking-wide"
            whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(232,255,71,0.25)' }}
            whileTap={{ scale: 0.98 }}
            transition={SPRING_BOUNCY}
          >
            Start Learning
          </motion.button>
          <motion.button
            className="px-8 py-3.5 border border-wire text-ink-2 font-medium rounded-xl text-sm tracking-wide"
            whileHover={{ borderColor: 'rgba(255,255,255,0.12)' }}
            whileTap={{ scale: 0.98 }}
            transition={SPRING_BOUNCY}
          >
            See Curriculum
          </motion.button>
        </motion.div>

        {/* Live stat strip */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-3 font-mono"
          variants={fadeInUp}
          custom={6}
        >
          {['500+ Students', '50+ Schools', '6 Tech Labs', 'Class 1-12'].map(
            (stat, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-signal/40" />
                {stat}
              </span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <span className="text-xs text-ink-3 uppercase tracking-[0.2em] font-mono">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-ink-3" />
        </motion.div>
      </motion.div>
    </section>
  );
}
