'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import StatCounter from '@/components/ui/StatCounter';

const paragraphs = [
  'For decades, education meant textbooks, blackboards, and rote memorization. The world moved on. The classroom didn\'t.',
  'We built Creonix to bring the future into every school. Real robots. Real AI models. Real virtual worlds — not videos of them.',
  'Today, Creonix students build drones, train neural networks, and design virtual reality experiences — before they turn 16.',
];

const timeline = [
  { year: '2026', event: 'Creonix Technologies founded' },
  { year: '2026', event: 'First 10 school partnerships' },
  { year: '2026', event: 'Robotics & AI Labs launched' },
  { year: '2026', event: '500+ students enrolled' },
  { year: '2026', event: 'Expanding to 50+ schools' },
];

function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.3em]"
          initial={{ opacity: 0.15 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0.15 }}
          transition={{
            delay: i * 0.03,
            duration: 0.4,
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="flex items-start gap-4"
      initial={{ opacity: 0, x: 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, ...SPRING_BOUNCY }}
    >
      <div className="flex flex-col items-center">
        <svg width="24" height="24" viewBox="0 0 24 24" className="flex-shrink-0">
          <motion.circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-ink-4"
          />
          <motion.circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            strokeWidth="2"
            className="text-signal"
            strokeDasharray="63"
            initial={{ strokeDashoffset: 63 }}
            animate={isInView ? { strokeDashoffset: 0 } : {}}
            transition={{ delay: index * 0.15 + 0.3, duration: 0.6 }}
          />
          <motion.circle
            cx="12"
            cy="12"
            r="4"
            className="fill-signal"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: index * 0.15 + 0.5, type: 'spring', stiffness: 500, damping: 25 }}
          />
        </svg>
        {index < timeline.length - 1 && (
          <motion.div
            className="w-[2px] h-12 bg-ink-4"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: index * 0.15 + 0.4, duration: 0.5 }}
            style={{ transformOrigin: 'top' }}
          />
        )}
      </div>
      <div className="pb-12">
        <span className="text-signal font-mono text-sm font-bold">{item.year}</span>
        <p className="text-ink-2 text-sm mt-0.5">{item.event}</p>
      </div>
    </motion.div>
  );
}

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-40 px-4 sm:px-6 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(255,255,255,0.5) 79px, rgba(255,255,255,0.5) 80px),
            repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(255,255,255,0.5) 79px, rgba(255,255,255,0.5) 80px)
          `,
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Stat Block */}
        <motion.div
          className="grid grid-cols-3 gap-8 mb-20 md:mb-32 text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} custom={0}>
            <StatCounter target={500} suffix="+" />
            <p className="text-ink-3 text-sm mt-2 font-mono uppercase tracking-wider">Students</p>
          </motion.div>
          <motion.div variants={fadeInUp} custom={1}>
            <StatCounter target={50} suffix="+" />
            <p className="text-ink-3 text-sm mt-2 font-mono uppercase tracking-wider">Schools</p>
          </motion.div>
          <motion.div variants={fadeInUp} custom={2}>
            <StatCounter target={6} />
            <p className="text-ink-3 text-sm mt-2 font-mono uppercase tracking-wider">Tech Labs</p>
          </motion.div>
        </motion.div>

        {/* Story + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16 lg:gap-24">
          {/* Paragraphs */}
          <div className="space-y-12">
            {paragraphs.map((text, i) => (
              <WordReveal
                key={i}
                text={text}
                className="display-lg text-ink-1 leading-snug"
              />
            ))}
          </div>

          {/* Timeline */}
          <div className="hidden lg:block">
            <span className="label text-ink-3 mb-8 block">OUR JOURNEY</span>
            <div className="flex flex-col">
              {timeline.map((item, i) => (
                <TimelineItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
