// Motion animation presets — Obsidian Chrome design system

export const SPRING_TIGHT = { type: 'spring' as const, stiffness: 500, damping: 35, mass: 0.8 };
export const SPRING_BOUNCY = { type: 'spring' as const, stiffness: 300, damping: 20, mass: 1.0 };
export const SPRING_SLOW = { type: 'spring' as const, stiffness: 180, damping: 28, mass: 1.2 };
export const SPRING_ELASTIC = { type: 'spring' as const, stiffness: 400, damping: 15, mass: 0.6 };

export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;
export const EASE_CINEMATIC = [0.4, 0, 0.2, 1] as const;

export const PAGE_TRANSITION_DURATION = 0.5;
export const STAGGER_CHILDREN = 0.06;
export const STAGGER_FAST = 0.03;

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * STAGGER_CHILDREN,
      ...SPRING_BOUNCY,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: {
      delay: i * STAGGER_CHILDREN,
      duration: 0.6,
      ease: EASE_PREMIUM as unknown as number[],
    },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: SPRING_BOUNCY,
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: SPRING_SLOW,
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: SPRING_SLOW,
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER_CHILDREN,
      delayChildren: 0.1,
    },
  },
};
