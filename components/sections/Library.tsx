'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import { Glasses, Plane, Code2, Printer, CircuitBoard, Bot } from 'lucide-react';
import CodeBlock from '@/components/ui/CodeBlock';

const labs = [
  {
    title: 'Robotics Lab',
    description: 'From Straw Bot Kits for beginners to Arduino-powered robots for advanced students. Every kit is designed for a specific age group — safe, hands-on, and incredibly fun.',
    kits: ['Straw Bot Kit', 'PlayMax Kit', 'Arduino Kit'],
    icon: Bot,
    span: 'col-span-1 md:col-span-2',
    color: 'signal',
    hasDemo: true,
  },
  {
    title: 'AR/VR Lab',
    description: '360° immersive worlds. Students design virtual environments, build AR apps, and take virtual field trips.',
    kits: ['AR/VR Kit', 'VR Headsets'],
    icon: Glasses,
    span: 'col-span-1',
    color: 'plasma',
  },
  {
    title: 'Electronics Lab',
    description: 'Paper Circuit Kits, Snap Circuits, and sensor-based projects — from glowing cards to smart devices.',
    kits: ['Paper Circuit Kit', 'Snap Circuit Kit'],
    icon: CircuitBoard,
    span: 'col-span-1',
    color: 'aurora',
  },
  {
    title: 'Coding Lab',
    description: 'From block-based coding in PlayMax to Python and AI programming. Real text-based coding for real projects.',
    kits: ['Python', 'Block Coding', 'AI/ML'],
    icon: Code2,
    span: 'col-span-1 md:col-span-2',
    color: 'aurora',
    hasCode: true,
  },
  {
    title: '3D Design Lab',
    description: '3D Pens for creative exploration and full 3D Printers for prototyping. From screen to reality.',
    kits: ['3D Pen', '3D Printer', 'CAD Software'],
    icon: Printer,
    span: 'col-span-1',
    color: 'ember',
  },
  {
    title: 'Drone Tech',
    description: 'Build, program, and fly. From assembly to autonomous navigation and aerial photography.',
    kits: ['Drone Kit', 'Flight Controller'],
    icon: Plane,
    span: 'col-span-1',
    color: 'signal',
  },
];

const codeSnippet = `def greet(name):
  return f"Hello, {name}!"

greet("Creonix Student")
# Output: Hello, Creonix Student!`;

function RoboticsDemo() {
  return (
    <div className="relative w-full h-32 mt-4">
      {[
        { cx: 15, cy: 25, label: 'Straw Bot' },
        { cx: 45, cy: 15, label: 'PlayMax' },
        { cx: 75, cy: 35, label: 'Arduino' },
        { cx: 30, cy: 65, label: 'Snap Circuit' },
        { cx: 60, cy: 70, label: 'Paper Circuit' },
      ].map((node, i) => (
        <motion.div
          key={i}
          className="absolute flex flex-col items-center"
          style={{ left: `${node.cx}%`, top: `${node.cy}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 400, damping: 20 }}
        >
          <motion.div
            className="w-3 h-3 rounded-full bg-signal"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2.5,
              delay: i * 0.4,
              repeat: Infinity,
            }}
          />
          <span className="text-[8px] text-ink-3 mt-1 whitespace-nowrap font-mono">{node.label}</span>
        </motion.div>
      ))}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100">
        {[
          [15, 25, 45, 15],
          [45, 15, 75, 35],
          [15, 25, 30, 65],
          [75, 35, 60, 70],
          [30, 65, 60, 70],
        ].map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={i}
            x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}
            stroke="rgba(232,255,71,0.12)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5 + i * 0.2, duration: 1 }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Library() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="relative py-24 md:py-40 px-4 sm:px-6">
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
            THE TECH LABS
          </motion.span>
          <motion.h2 className="display-xl text-ink-1" variants={fadeInUp} custom={1}>
            Six Labs. Infinite Possibilities.
          </motion.h2>
          <motion.p className="body-md text-ink-2 max-w-2xl mx-auto mt-4" variants={fadeInUp} custom={2}>
            Each lab is equipped with age-appropriate kits — from safe Straw Bots for Class 1 to advanced Arduino robots for Class 12.
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {labs.map((lab, i) => {
            const Icon = lab.icon;
            return (
              <motion.div
                key={i}
                className={`${lab.span} group relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.06)] bg-depth-3 p-8 md:p-10`}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.08,
                  ...SPRING_BOUNCY,
                }}
                whileHover={{
                  borderColor: 'rgba(255,255,255,0.12)',
                  backgroundColor: '#1a1a22',
                  y: -2,
                  boxShadow: '0 24px 48px rgba(0,0,0,0.5), 0 0 60px rgba(232,255,71,0.08)',
                }}
              >
                <div className={`inline-flex p-3 rounded-xl mb-4 ${
                  lab.color === 'signal' ? 'bg-signal/10 text-signal' :
                  lab.color === 'plasma' ? 'bg-plasma/10 text-plasma' :
                  lab.color === 'aurora' ? 'bg-aurora/10 text-aurora' :
                  'bg-ember/10 text-ember'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-ink-1 mb-2 font-display">{lab.title}</h3>
                <p className="body-md text-ink-2 mb-3">{lab.description}</p>

                {/* Kit badges */}
                <div className="flex flex-wrap gap-2 mb-2">
                  {lab.kits.map((kit) => (
                    <span
                      key={kit}
                      className="inline-flex px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-depth-5 text-ink-3 border border-wire"
                    >
                      {kit}
                    </span>
                  ))}
                </div>

                {lab.hasDemo && <RoboticsDemo />}
                {lab.hasCode && (
                  <div className="mt-6">
                    <CodeBlock code={codeSnippet} language="python" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
