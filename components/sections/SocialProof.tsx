'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';

const schools = [
  'Delhi Public School', 'Kendriya Vidyalaya', 'Ryan International', 'DAV School',
  'Amity International', 'Mount Carmel', "St. Xavier's", 'Springdales',
  'Modern School', 'The Doon School',
];

const testimonials = [
  {
    quote: 'Creonix brought our computer lab into the 21st century. The students are building actual AI models instead of just reading about them.',
    author: 'Dr. Anita Sharma',
    role: 'Principal, DPS Noida',
  },
  {
    quote: 'My 8th grader built a working robotic arm in a month. The hands-on curriculum is unmatched.',
    author: 'Priya Mehta',
    role: 'Parent',
  },
  {
    quote: "I never thought coding could be this fun. I built my first game in just two weeks!",
    author: 'Arjun',
    role: 'Class 7 Student',
  },
];

function TestimonialCard({ t, index }: { t: typeof testimonials[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="relative rounded-[20px] border border-[rgba(255,255,255,0.12)] bg-depth-3 p-8 md:p-12"
      initial={{ opacity: 0, x: -60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, ...SPRING_BOUNCY }}
    >
      <span className="block text-signal text-7xl md:text-8xl font-display leading-none mb-4 select-none">
        &ldquo;
      </span>
      <p className="text-lg md:text-xl text-ink-1 leading-relaxed mb-6 max-w-3xl">
        {t.quote}
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-depth-5 flex items-center justify-center text-signal font-bold text-sm">
          {t.author[0]}
        </div>
        <div>
          <p className="text-ink-1 font-medium text-sm">{t.author}</p>
          <p className="text-ink-3 text-xs">{t.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SocialProof() {
  return (
    <section className="relative py-24 md:py-40 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-24"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span className="label text-ink-3 block mb-4" variants={fadeInUp} custom={0}>
            TRUSTED BY TOP SCHOOLS
          </motion.span>
          <motion.h2 className="display-xl text-ink-1" variants={fadeInUp} custom={1}>
            Where the future learns.
          </motion.h2>
        </motion.div>

        {/* Logo Wall */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {schools.map((school, i) => (
            <motion.div
              key={i}
              className="flex items-center justify-center py-6 px-4 rounded-xl border border-transparent hover:border-wire transition-colors duration-300 cursor-default group"
              variants={fadeInUp}
              custom={i}
              whileHover={{ opacity: 1, scale: 1.05 }}
              transition={SPRING_BOUNCY}
            >
              <span className="text-sm font-medium text-ink-2 group-hover:text-ink-1 transition-colors text-center whitespace-nowrap">
                {school}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Marquee */}
        <div className="overflow-hidden mb-20 md:mb-32 border-y border-wire py-4">
          <div className="flex whitespace-nowrap marquee">
            {[...schools, ...schools].map((school, i) => (
              <span key={i} className="inline-flex items-center mx-6 text-ink-3 text-sm font-mono">
                <span className="w-1 h-1 rounded-full bg-signal/40 mr-4" />
                {school}
              </span>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-8">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
