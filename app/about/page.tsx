'use client';

import { motion } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import StatCounter from '@/components/ui/StatCounter';
import { Target, Lightbulb, Shield, GraduationCap, Wrench, BookOpen } from 'lucide-react';
import SectionDivider from '@/components/effects/SectionDivider';

const values = [
  {
    title: 'Mission',
    desc: 'Make advanced technology accessible to every school student in India, regardless of their school\'s budget or location.',
    icon: Target,
  },
  {
    title: 'Vision',
    desc: 'A generation of students who don\'t just consume technology — they build it, improve it, and use it to solve real-world problems.',
    icon: Lightbulb,
  },
  {
    title: 'Values',
    desc: 'Safety-first learning. Age-appropriate kits. Every student learns by doing, not watching.',
    icon: Shield,
  },
];

const reasons = [
  {
    title: 'Age-Appropriate Kits',
    desc: 'Every kit is designed for a specific age group — from safe Straw Bots for Class 1 to Arduino projects for Class 8+.',
    icon: Shield,
  },
  {
    title: 'Trained Instructors',
    desc: 'Our team conducts all sessions. Your teachers observe and learn alongside students.',
    icon: GraduationCap,
  },
  {
    title: 'Complete Lab Setup',
    desc: 'We provide everything — tables, kits, workstations, 3D printers, AR headsets. Turnkey solution.',
    icon: Wrench,
  },
  {
    title: 'Curriculum Aligned',
    desc: 'Our programs map to CBSE, ICSE, and state board learning outcomes for Science and Computer Science.',
    icon: BookOpen,
  },
];

export default function AboutPage() {
  return (
    <>
      <main className="pt-32 pb-24" id="main-content">
        {/* Hero */}
        <section className="px-4 sm:px-6 mb-32 flex flex-col items-center justify-center min-h-[50vh] text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span className="label text-ink-3 block mb-6" variants={fadeInUp}>
              ABOUT CREONIX
            </motion.span>
            <motion.h1 className="display-xl text-ink-1 mb-8 max-w-4xl" variants={fadeInUp}>
              Building the classrooms of <span className="text-signal">tomorrow.</span>
            </motion.h1>
            <motion.p className="body-lg text-ink-2 max-w-2xl mx-auto" variants={fadeInUp}>
              Founded in 2026, Creonix Technologies is on a mission to transform how Indian schools teach technology — through hands-on robotics labs, real-world AI projects, and immersive AR/VR experiences.
            </motion.p>
          </motion.div>
        </section>

        {/* Mission/Vision/Values */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-32">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div 
                  key={i}
                  variants={fadeInUp}
                  className="bg-depth-3 border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-signal/10 flex items-center justify-center text-signal mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-ink-1 mb-3">{v.title}</h3>
                  <p className="body-md text-ink-2">{v.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        <SectionDivider />

        {/* Our Approach */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={SPRING_BOUNCY}
            >
              <h2 className="display-lg text-ink-1 mb-6">Physical labs. Real skills.</h2>
              <p className="body-lg text-ink-2 mb-6">
                We don&apos;t sell software subscriptions. We build physical labs inside your school — equipped with real robots, real 3D printers, and real AR/VR headsets.
              </p>
              <p className="body-lg text-ink-2">
                Our trained instructors run weekly sessions, so your teachers don&apos;t need to be tech experts.
              </p>
            </motion.div>
            
            {/* Abstract Lab Visual */}
            <div className="relative aspect-square md:aspect-video lg:aspect-square bg-depth-3 rounded-3xl border border-wire overflow-hidden flex items-center justify-center">
               <motion.div 
                 className="absolute inset-0"
                 style={{
                   background: 'radial-gradient(circle at center, rgba(232,255,71,0.1) 0%, transparent 70%)'
                 }}
               />
               
               {/* Desk */}
               <motion.div 
                 className="absolute bottom-[20%] w-3/4 h-2 bg-depth-5 rounded-full border border-wire"
                 initial={{ opacity: 0, scaleX: 0 }}
                 whileInView={{ opacity: 1, scaleX: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, delay: 0.2 }}
               />
               
               {/* 3D Printer Box */}
               <motion.div
                 className="absolute bottom-[20%] left-[20%] w-20 h-24 border-2 border-plasma/30 bg-depth-4 rounded-lg"
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: 0.5, ...SPRING_BOUNCY }}
               />
               
               {/* Robotic Arm Base & Arm */}
               <motion.div
                 className="absolute bottom-[20%] right-[30%] w-12 h-4 bg-depth-5 rounded-t-lg border-t border-x border-wire"
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.7 }}
               />
               <motion.div
                 className="absolute bottom-[20%] right-[30%] origin-bottom w-3 h-20 bg-signal/80 rounded-full"
                 style={{ marginLeft: 18, marginBottom: 16 }}
                 initial={{ rotate: -45, opacity: 0 }}
                 whileInView={{ rotate: 15, opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.9, ...SPRING_BOUNCY }}
               />
               
               {/* Screen/Monitor */}
               <motion.div
                 className="absolute bottom-[25%] left-[50%] -translate-x-1/2 w-24 h-16 border-2 border-aurora/40 bg-depth-5 rounded-md"
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.8, ...SPRING_BOUNCY }}
               >
                 <motion.div 
                   className="w-full h-full bg-aurora/10"
                   animate={{ opacity: [0.2, 0.5, 0.2] }}
                   transition={{ duration: 2, repeat: Infinity }}
                 />
               </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-signal/5 border-y border-wire py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
               <div>
                 <div className="text-4xl md:text-5xl font-display font-bold text-signal mb-2">
                   <StatCounter target={500} suffix="+" />
                 </div>
                 <div className="text-sm font-mono text-ink-3 uppercase tracking-wider">Students Trained</div>
               </div>
               <div>
                 <div className="text-4xl md:text-5xl font-display font-bold text-signal mb-2">
                   <StatCounter target={50} suffix="+" />
                 </div>
                 <div className="text-sm font-mono text-ink-3 uppercase tracking-wider">Partner Schools</div>
               </div>
               <div>
                 <div className="text-4xl md:text-5xl font-display font-bold text-signal mb-2">
                   <StatCounter target={6} />
                 </div>
                 <div className="text-sm font-mono text-ink-3 uppercase tracking-wider">Tech Lab Types</div>
               </div>
               <div>
                 <div className="text-4xl md:text-5xl font-display font-bold text-signal mb-2">
                   <StatCounter target={10} suffix="+" />
                 </div>
                 <div className="text-sm font-mono text-ink-3 uppercase tracking-wider">Learning Kits</div>
               </div>
            </div>
          </div>
        </section>

        {/* Why Schools Choose Us */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto py-32">
          <div className="text-center mb-16">
            <h2 className="display-lg text-ink-1">Why Schools Choose Us</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={i}
                  className="flex gap-6 p-8 rounded-2xl bg-depth-2 border border-wire"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, ...SPRING_BOUNCY }}
                >
                  <div className="shrink-0 w-10 h-10 rounded-full bg-depth-4 border border-wire-lit flex items-center justify-center text-ink-1">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-ink-1 mb-2">{r.title}</h4>
                    <p className="body-md text-ink-2">{r.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="px-4 sm:px-6 max-w-4xl mx-auto pb-16">
          <div className="bg-depth-3 border border-wire rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-signal/5 to-transparent pointer-events-none" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-ink-1 mb-8 relative z-10">
              Ready to set up a lab in your school?
            </h2>
            <a 
              href="/contact"
              className="relative z-10 inline-flex items-center justify-center px-8 py-4 bg-signal text-void font-bold rounded-xl hover:bg-signal-dim transition-all hover:scale-105"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
