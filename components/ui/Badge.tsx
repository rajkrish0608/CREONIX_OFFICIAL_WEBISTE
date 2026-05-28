'use client';

import { type ReactNode } from 'react';

type BadgeVariant = 'default' | 'signal' | 'plasma' | 'aurora';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-depth-4 text-ink-3',
  signal: 'bg-[rgba(232,255,71,0.10)] text-signal',
  plasma: 'bg-[rgba(124,58,237,0.10)] text-plasma',
  aurora: 'bg-[rgba(0,217,255,0.10)] text-aurora',
};

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.08em] leading-none ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
