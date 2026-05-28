'use client';

import { useRef, useMemo, useEffect, useState } from 'react';

interface CurvedLoopProps {
  texts: string[];
  speed?: number;
  className?: string;
}

export default function CurvedLoop({
  texts,
  speed = 28,
  className = '',
}: CurvedLoopProps) {
  const [isPaused, setIsPaused] = useState(false);
  const offsetRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const pathId = `curved-loop-path`;

  // Gentle S-curve path across full width
  const curvePath =
    'M 0,100 C 200,40 400,160 600,100 C 800,40 1000,160 1200,100';

  // Build the text string — separate items with a bullet divider
  const separator = '  ·  ';
  const fullText = useMemo(
    () => texts.join(separator) + separator,
    [texts]
  );
  // Duplicate for seamless loop
  const doubledText = fullText + fullText;

  // Animate with requestAnimationFrame for smooth pause/resume
  useEffect(() => {
    const animate = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (!isPaused) {
        // Move offset based on speed (pixels per second equivalent)
        offsetRef.current -= (speed * delta) / 1000;

        // Wrap around when we've scrolled past one full copy
        if (offsetRef.current <= -50) {
          offsetRef.current += 50;
        }
      }

      if (textPathRef.current) {
        textPathRef.current.setAttribute(
          'startOffset',
          `${offsetRef.current}%`
        );
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [isPaused, speed]);

  return (
    <div
      className={`w-full overflow-hidden ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <svg
        viewBox="0 0 1200 200"
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <path id={pathId} d={curvePath} fill="none" />
        </defs>

        <text
          fill="currentColor"
          className="text-ink-3"
          style={{
            fontSize: 'clamp(13px, 1.4vw, 16px)',
          }}
        >
          <textPath
            ref={textPathRef}
            href={`#${pathId}`}
            startOffset="0%"
          >
            {doubledText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
