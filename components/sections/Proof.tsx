'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useInView } from 'motion/react';
import { SPRING_BOUNCY, SPRING_TIGHT, fadeInUp, staggerContainer } from '@/lib/motion-config';
import GlassCard from '@/components/ui/GlassCard';

/* ─── Robotic Arm Card ─── */
function RoboticsCard() {
  const [hovered, setHovered] = useState(false);
  return (
    <GlassCard hover className="p-6 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-ember" />
        <span className="label">Robotics</span>
      </div>
      <div
        className="relative flex-1 flex items-center justify-center min-h-[180px]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Base */}
        <div className="absolute bottom-4 w-20 h-3 rounded-full bg-depth-5 border border-wire" />
        {/* Arm segment 1 */}
        <motion.div
          className="absolute bottom-6 left-1/2 origin-bottom"
          style={{ marginLeft: -3 }}
          animate={{ rotate: hovered ? -30 : 0 }}
          transition={SPRING_TIGHT}
        >
          <div className="w-1.5 h-16 bg-ink-3 rounded-full" />
          {/* Arm segment 2 */}
          <motion.div
            className="absolute -top-1 -left-0.5 origin-bottom"
            animate={{ rotate: hovered ? 45 : 0 }}
            transition={{ ...SPRING_TIGHT, delay: 0.05 }}
          >
            <div className="w-1 h-12 bg-signal/70 rounded-full" />
            {/* Gripper */}
            <motion.div
              className="absolute -top-2 -left-1.5"
              animate={{ scale: hovered ? 1.2 : 1 }}
              transition={SPRING_TIGHT}
            >
              <div className="w-4 h-4 rounded-full border-2 border-signal bg-depth-4" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      <div className="mt-4">
        <code className="code text-xs">
          robot.move(angle: 45, speed: &apos;fast&apos;)
        </code>
      </div>
    </GlassCard>
  );
}

/* ─── AR/VR 3D Tilt Card ─── */
function ARVRCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useTransform(mouseY, [0, 1], [8, -8]);
  const rotateY = useTransform(mouseX, [0, 1], [-8, 8]);

  const handleMouse = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    },
    [mouseX, mouseY]
  );

  const handleLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={cardRef}
      className="h-full"
      style={{ perspective: 800 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
    >
      <motion.div style={{ rotateX, rotateY }} transition={SPRING_TIGHT}>
        <GlassCard hover className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-aurora" />
            <span className="label">AR / VR</span>
          </div>
          <div className="relative flex-1 flex items-center justify-center min-h-[180px]">
            {/* VR Headset shape */}
            <div className="relative">
              <div className="w-24 h-14 rounded-xl bg-depth-5 border border-wire-lit flex items-center justify-center gap-3">
                <div className="w-6 h-6 rounded-full bg-aurora/20 border border-aurora/40 animate-glow-breathe" />
                <div className="w-6 h-6 rounded-full bg-aurora/20 border border-aurora/40 animate-glow-breathe" style={{ animationDelay: '0.5s' }} />
              </div>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-full bg-depth-5 border border-wire" />
            </div>
          </div>
          <p className="text-sm text-ink-2 mt-4">
            Virtual Reality Lab — 360° immersive worlds
          </p>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}

/* ─── Neural Network Card ─── */
function AIMLCard() {
  const nodes = [
    // Layer 1
    { x: 30, y: 30, layer: 0 },
    { x: 30, y: 70, layer: 0 },
    { x: 30, y: 110, layer: 0 },
    // Layer 2
    { x: 100, y: 40, layer: 1 },
    { x: 100, y: 90, layer: 1 },
    // Layer 3
    { x: 170, y: 65, layer: 2 },
  ];

  const connections = [
    [0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4],
    [3, 5], [4, 5],
  ];

  return (
    <GlassCard hover className="p-6 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-plasma" />
        <span className="label">AI & ML</span>
      </div>
      <div className="relative flex-1 flex items-center justify-center min-h-[180px]">
        <svg width="200" height="140" viewBox="0 0 200 140">
          {/* Connections */}
          {connections.map(([from, to], i) => (
            <motion.line
              key={`l-${i}`}
              x1={nodes[from].x}
              y1={nodes[from].y}
              x2={nodes[to].x}
              y2={nodes[to].y}
              stroke="rgba(124,58,237,0.3)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.3 + i * 0.08 }}
            />
          ))}
          {/* Nodes */}
          {nodes.map((node, i) => (
            <motion.circle
              key={`n-${i}`}
              cx={node.x}
              cy={node.y}
              r="8"
              fill={node.layer === 2 ? '#e8ff47' : '#7c3aed'}
              fillOpacity={0.6}
              stroke={node.layer === 2 ? '#e8ff47' : '#7c3aed'}
              strokeWidth="1.5"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.9, 0.5],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      </div>
      <div className="mt-4">
        <code className="code text-xs">model.train(data, epochs=10)</code>
      </div>
    </GlassCard>
  );
}

/* ─── Coding Terminal Card ─── */
function CodingCard() {
  const fullCode = `for i in range(10):\n    print('Hello, World!')`;
  const [displayedCode, setDisplayedCode] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      setDisplayedCode(fullCode.slice(0, idx));
      if (idx >= fullCode.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [isInView, fullCode]);

  return (
    <div ref={ref}>
      <GlassCard hover className="p-6 h-full flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-signal" />
          <span className="label">Coding</span>
        </div>
        <div className="flex-1 min-h-[180px]">
          <div className="bg-depth-3 rounded-lg border border-wire p-4 h-full">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
              <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
              <span className="w-2 h-2 rounded-full bg-[#28c840]" />
            </div>
            <pre className="font-mono text-sm text-aurora leading-relaxed">
              <span className="text-ink-3">$ python main.py</span>
              {'\n'}
              <span>{displayedCode}</span>
              <motion.span
                className="inline-block w-2 h-4 bg-signal ml-0.5 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            </pre>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Main Proof Section ─── */
export default function Proof() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const tabs = ['Robotics', 'AR/VR', 'AI & ML', 'Coding'];
  const cards = [<RoboticsCard key="r" />, <ARVRCard key="a" />, <AIMLCard key="ai" />, <CodingCard key="c" />];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
      >
        {/* Title */}
        <motion.h2
          className="display-xl text-center mb-4"
          variants={fadeInUp}
          custom={0}
        >
          Don&apos;t tell them.{' '}
          <span className="text-signal">Show them.</span>
        </motion.h2>
        <motion.p
          className="body-md text-center max-w-xl mx-auto mb-12 md:mb-16"
          variants={fadeInUp}
          custom={1}
        >
          Interactive curriculum that puts technology in students&apos; hands from day one.
        </motion.p>

        {/* Desktop grid (all 4 visible) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              custom={i + 2}
            >
              {card}
            </motion.div>
          ))}
        </div>

        {/* Mobile tab switcher */}
        <div className="md:hidden">
          <div className="flex justify-center gap-2 mb-6">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  activeTab === i
                    ? 'bg-signal text-void'
                    : 'bg-depth-4 text-ink-3 hover:text-ink-2'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_BOUNCY}
          >
            {cards[activeTab]}
          </motion.div>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {tabs.map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full"
              animate={{
                backgroundColor: activeTab === i ? '#e8ff47' : '#27272a',
                scale: activeTab === i ? 1.2 : 1,
              }}
              transition={SPRING_TIGHT}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
