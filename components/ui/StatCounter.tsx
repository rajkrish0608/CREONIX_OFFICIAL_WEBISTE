'use client';

import { useRef, useEffect } from 'react';
import {
  useInView,
  useMotionValue,
  useTransform,
  animate,
  motion,
} from 'motion/react';

interface StatCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export default function StatCounter({
  target,
  suffix = '',
  prefix = '',
  duration = 2,
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest).toLocaleString()
  );

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, target, {
      duration,
      ease: 'easeOut',
    });

    return () => controls.stop();
  }, [isInView, motionValue, target, duration]);

  return (
    <span ref={ref} className="inline-flex items-baseline font-display">
      {prefix && (
        <span className="text-ink-2 text-4xl md:text-5xl lg:text-6xl font-bold">
          {prefix}
        </span>
      )}
      <motion.span className="text-ink-1 text-5xl md:text-6xl lg:text-7xl font-bold tabular-nums tracking-tight">
        {rounded}
      </motion.span>
      {suffix && (
        <span className="text-ink-2 text-3xl md:text-4xl lg:text-5xl font-bold ml-1">
          {suffix}
        </span>
      )}
    </span>
  );
}
