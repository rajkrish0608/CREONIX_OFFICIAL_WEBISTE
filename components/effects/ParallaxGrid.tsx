'use client';

import { useEffect, useState, useMemo } from 'react';

interface ParallaxGridProps {
  className?: string;
  opacity?: number;
}

export default function ParallaxGrid({
  className = '',
  opacity = 0.08,
}: ParallaxGridProps) {
  const COLS = 9;
  const ROWS = 8;
  const CELL_SIZE = 80;
  const TOTAL = COLS * ROWS;

  // Set of currently active (pulsing) cell indices
  const [activeCells, setActiveCells] = useState<Set<number>>(new Set());

  // Randomly activate cells on an interval
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCells(() => {
        const next = new Set<number>();
        // Activate 3-5 random cells
        const count = 3 + Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
          next.add(Math.floor(Math.random() * TOTAL));
        }
        return next;
      });
    }, 1800);

    // Initial activation
    const initial = new Set<number>();
    for (let i = 0; i < 4; i++) {
      initial.add(Math.floor(Math.random() * TOTAL));
    }
    setActiveCells(initial);

    return () => clearInterval(interval);
  }, [TOTAL]);

  // Memoize grid cells array
  const cells = useMemo(() => Array.from({ length: TOTAL }, (_, i) => i), [TOTAL]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{
        perspective: '1000px',
        opacity,
      }}
    >
      {/* Depth fog mask */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 40%, black 70%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 40%, black 70%, transparent 100%)',
        }}
      >
        {/* Grid plane */}
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            transform: 'translate(-50%, -50%) rotateX(55deg)',
            transformStyle: 'preserve-3d',
            display: 'grid',
            gridTemplateColumns: `repeat(${COLS}, ${CELL_SIZE}px)`,
            gridTemplateRows: `repeat(${ROWS}, ${CELL_SIZE}px)`,
          }}
        >
          {cells.map((i) => {
            const isActive = activeCells.has(i);
            return (
              <div
                key={i}
                className="transition-all duration-1000 ease-in-out"
                style={{
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  backgroundColor: isActive
                    ? 'rgba(232, 255, 71, 0.12)'
                    : 'transparent',
                  boxShadow: isActive
                    ? '0 0 20px rgba(232, 255, 71, 0.08)'
                    : 'none',
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
