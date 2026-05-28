'use client';

import { motion } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import { Check } from 'lucide-react';

const starterFeatures = [
  'Basic robotics intro',
  '5 coding lessons',
  'Virtual lab tour',
  'Community access',
  'Certificate of completion',
];

const premiumFeatures = [
  'Everything in Starter',
  'Full Robotics Kit (shipped)',
  '1-on-1 AI Tutoring',
  'AR/VR Headset Sessions',
  'Drone Flying Certification',
  'Priority support',
  'Weekly new projects',
];

export default function Pricing() {
  return (
    <section className="relative py-24 md:py-40 px-4 sm:px-6 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(800px circle at 50% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-24"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span className="label text-ink-3 block mb-4" variants={fadeInUp} custom={0}>
            PRICING
          </motion.span>
          <motion.h2 className="display-xl text-ink-1" variants={fadeInUp} custom={1}>
            Choose your learning path.
          </motion.h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[920px] mx-auto">
          {/* Starter Kit */}
          <motion.div
            className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-depth-3 p-10 md:p-12 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPRING_BOUNCY }}
          >
            <span className="label text-ink-3 mb-2">EXPLORER</span>
            <h3 className="text-2xl font-bold text-ink-1 font-display mb-1">Starter Kit</h3>
            <div className="mb-6">
              <span className="display-lg text-ink-1">Free Trial</span>
            </div>

            <ul className="space-y-3 mb-10 flex-1">
              {starterFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-ink-2 text-sm">
                  <Check className="w-4 h-4 text-signal flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <motion.button
              className="w-full py-3.5 rounded-xl border border-wire text-ink-2 font-semibold text-sm tracking-wide"
              whileHover={{ borderColor: 'rgba(255,255,255,0.12)', color: '#fafafa' }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_BOUNCY}
            >
              Start Free Trial
            </motion.button>
          </motion.div>

          {/* Premium Lab */}
          <motion.div
            className="relative rounded-2xl bg-depth-4 p-10 md:p-12 flex flex-col gradient-border"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, ...SPRING_BOUNCY }}
          >
            {/* Badge */}
            <div className="absolute -top-3 right-6 px-3 py-1 bg-signal text-void text-[10px] font-bold uppercase tracking-wider rounded-full">
              Most Popular
            </div>

            <span className="label text-ink-3 mb-2">INNOVATOR</span>
            <h3 className="text-2xl font-bold text-ink-1 font-display mb-1">Premium Lab</h3>
            <div className="mb-6">
              <span className="display-lg text-ink-1">$199</span>
              <span className="text-ink-3 text-sm ml-2">/semester</span>
            </div>

            <ul className="space-y-3 mb-10 flex-1">
              {premiumFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-ink-2 text-sm">
                  <Check className="w-4 h-4 text-signal flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <motion.button
              className="w-full py-3.5 rounded-xl bg-signal text-void font-semibold text-sm tracking-wide"
              whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(232,255,71,0.25)' }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_BOUNCY}
            >
              Get Premium Lab
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
