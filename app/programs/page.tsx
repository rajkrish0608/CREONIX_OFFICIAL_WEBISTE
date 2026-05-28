'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import Badge from '@/components/ui/Badge';
import { Brain, Glasses, Printer, Code2, Cpu, Wrench, CircuitBoard, Sparkles, Bot, Rocket } from 'lucide-react';
import SectionDivider from '@/components/effects/SectionDivider';

type GradeLevel = 'Foundation' | 'Explorer' | 'Innovator';

const tabs: { id: GradeLevel; label: string; class: string }[] = [
  { id: 'Foundation', label: 'Foundation', class: 'Class 1-4' },
  { id: 'Explorer', label: 'Explorer', class: 'Class 5-8' },
  { id: 'Innovator', label: 'Innovator', class: 'Class 9-12' },
];

const programs = {
  Foundation: [
    {
      title: 'Straw Bot Kit',
      age: 'Class 1-3',
      desc: 'Build simple robots using straws, connectors, and motors. Perfect introduction to mechanical engineering concepts. Safe, no sharp parts, no soldering.',
      skills: ['Motor skills', 'Basic mechanics', 'Creativity'],
      icon: Bot,
      variant: 'signal' as const,
    },
    {
      title: 'Paper Circuit Kit',
      age: 'Class 1-3',
      desc: 'Create glowing greeting cards and art projects using copper tape, LEDs, and coin batteries. Learn the basics of electrical circuits through craft.',
      skills: ['Circuit basics', 'Art + Science', 'LED technology'],
      icon: Sparkles,
      variant: 'aurora' as const,
    },
    {
      title: 'Snap Circuit Kit',
      age: 'Class 3-5',
      desc: 'Snap together electronic components to build working radios, alarms, and lights. No wires, no soldering — just snap and learn.',
      skills: ['Electronics', 'Logic thinking', 'Component knowledge'],
      icon: CircuitBoard,
      variant: 'plasma' as const,
    },
    {
      title: 'PlayMax Kit',
      age: 'Class 3-5',
      desc: 'Build programmable robots with visual block-based coding. Drag, drop, and watch your robot come alive.',
      skills: ['Block coding', 'Robotics basics', 'Problem solving'],
      icon: Wrench,
      variant: 'signal' as const,
    },
    {
      title: '3D Pen',
      age: 'Class 4-6',
      desc: 'Draw in three dimensions! Create 3D models, structures, and art pieces by hand. Great introduction to spatial thinking and design.',
      skills: ['3D thinking', 'Design', 'Spatial awareness'],
      icon: Printer,
      variant: 'aurora' as const,
    },
  ],
  Explorer: [
    {
      title: 'Straw Bot Advanced',
      age: 'Class 5-7',
      desc: 'Complex robotic builds with gears, pulleys, and basic programming. Bridge from mechanical to programmable robots.',
      skills: ['Gear mechanics', 'Basic programming', 'Engineering design'],
      icon: Bot,
      variant: 'signal' as const,
    },
    {
      title: 'Arduino Kit',
      age: 'Class 6-8',
      desc: 'Program real microcontrollers! Build weather stations, smart lights, line-following robots, and more with Arduino.',
      skills: ['C++ basics', 'Sensor integration', 'IoT concepts'],
      icon: Cpu,
      variant: 'plasma' as const,
    },
    {
      title: 'Python Coding',
      age: 'Class 6-8',
      desc: 'From first print statement to building games and data visualizers. Real text-based programming.',
      skills: ['Python', 'Logic', 'Data thinking'],
      icon: Code2,
      variant: 'aurora' as const,
    },
  ],
  Innovator: [
    {
      title: 'AR/VR Kit',
      age: 'Class 7-10',
      desc: 'Design and experience virtual reality worlds. Build AR apps that overlay digital content on the real world.',
      skills: ['3D modeling', 'Unity basics', 'Immersive design'],
      icon: Glasses,
      variant: 'aurora' as const,
    },
    {
      title: '3D Printer',
      age: 'Class 8-12',
      desc: 'Design in CAD software, slice, and 3D print real objects. From prototyping to product design.',
      skills: ['CAD design', 'Manufacturing', 'Prototyping'],
      icon: Printer,
      variant: 'plasma' as const,
    },
    {
      title: 'Advanced Robotics',
      age: 'Class 9-12',
      desc: 'Build autonomous robots with computer vision, path planning, and AI decision-making. Competition-ready builds.',
      skills: ['AI/ML', 'Computer Vision', 'Autonomous systems'],
      icon: Rocket,
      variant: 'signal' as const,
    },
    {
      title: 'AI & Machine Learning',
      age: 'Class 9-12',
      desc: 'Train neural networks, build chatbots, and create AI-powered applications using Python and TensorFlow.',
      skills: ['Neural networks', 'Data science', 'Model training'],
      icon: Brain,
      variant: 'plasma' as const,
    },
  ],
};

export default function ProgramsPage() {
  const [activeTab, setActiveTab] = useState<GradeLevel>('Foundation');

  return (
    <>
      <main className="pt-32 pb-24" id="main-content">
        {/* Hero */}
        <section className="px-4 sm:px-6 mb-24 flex flex-col items-center justify-center min-h-[50vh] text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span className="label text-ink-3 block mb-6" variants={fadeInUp}>
              OUR PROGRAMS
            </motion.span>
            <motion.h1 className="display-xl text-ink-1 mb-8 max-w-4xl mx-auto" variants={fadeInUp}>
              Every kit. Every class. <span className="text-signal">Every skill.</span>
            </motion.h1>
            <motion.p className="body-lg text-ink-2 max-w-2xl mx-auto" variants={fadeInUp}>
              Age-appropriate robotics, coding, and AI kits — designed so every student learns by building, safely.
            </motion.p>
          </motion.div>
        </section>

        {/* Tabs */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-xl text-sm font-bold transition-colors duration-300 w-full sm:w-auto ${
                  activeTab === tab.id
                    ? 'text-void'
                    : 'bg-depth-3 text-ink-3 hover:text-ink-1 hover:bg-depth-4'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-signal rounded-xl"
                    transition={SPRING_BOUNCY}
                  />
                )}
                <span className="relative z-10 flex flex-col sm:block">
                  {tab.label} <span className="font-normal opacity-80 sm:ml-2">({tab.class})</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Content */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {programs[activeTab].map((kit, i) => {
                const Icon = kit.icon;
                return (
                  <motion.div
                    key={kit.title}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, ...SPRING_BOUNCY }}
                    className="bg-depth-3 border border-wire rounded-2xl p-8 hover:border-wire-lit hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-3 rounded-xl bg-${kit.variant}/10 text-${kit.variant}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant="default">{kit.age}</Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold font-display text-ink-1 mb-3">{kit.title}</h3>
                    <p className="body-md text-ink-2 mb-6 flex-1">{kit.desc}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {kit.skills.map(skill => (
                        <span key={skill} className="px-2.5 py-1 rounded bg-depth-4 text-xs font-mono text-ink-3 border border-[rgba(255,255,255,0.04)]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        <SectionDivider />

        {/* CTA */}
        <section className="px-4 sm:px-6 max-w-4xl mx-auto py-16 text-center">
          <h2 className="display-lg text-ink-1 mb-6">Want to see these kits in action?</h2>
          <p className="body-lg text-ink-2 mb-10">We&apos;ll set up a free demo session at your school.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/contact" className="w-full sm:w-auto px-8 py-3 bg-signal text-void font-bold rounded-lg hover:bg-signal-dim transition-colors">
              Book a Demo
            </a>
            <a href="#" className="w-full sm:w-auto px-8 py-3 bg-depth-3 text-ink-1 border border-wire font-medium rounded-lg hover:bg-depth-4 transition-colors">
              Download Curriculum PDF
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
