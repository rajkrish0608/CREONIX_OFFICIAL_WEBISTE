'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { label: 'Programs', href: '/programs' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

export default function FlowingMenu() {
  const { scrollY } = useScroll();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const navRef = useRef<HTMLElement>(null);
  const [blobStyle, setBlobStyle] = useState({ left: 0, width: 0 });
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll state
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (v) => {
      setIsScrolled(v > 48);
    });
    return unsubscribe;
  }, [scrollY]);

  // Background opacity driven by scroll
  const bgOpacity = useTransform(scrollY, [0, 48], [0, 0.8]); // eslint-disable-line @typescript-eslint/no-unused-vars

  // Update blob position when hovered link changes
  const updateBlob = useCallback((index: number | null) => {
    setHoveredIndex(index);
    if (index !== null && linkRefs.current[index] && navRef.current) {
      const linkEl = linkRefs.current[index]!;
      const navRect = navRef.current.getBoundingClientRect();
      const linkRect = linkEl.getBoundingClientRect();
      setBlobStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    }
  }, []);

  // Magnetic effect refs
  const [magnetOffsets, setMagnetOffsets] = useState<{ x: number; y: number }[]>(
    NAV_LINKS.map(() => ({ x: 0, y: 0 }))
  );

  const handleLinkMouseMove = useCallback(
    (e: React.MouseEvent, index: number) => {
      const el = linkRefs.current[index];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.1; // 4px max drift
      const dy = (e.clientY - cy) * 0.1;
      const clamped = {
        x: Math.max(-4, Math.min(4, dx)),
        y: Math.max(-4, Math.min(4, dy)),
      };
      setMagnetOffsets((prev) => {
        const next = [...prev];
        next[index] = clamped;
        return next;
      });
    },
    []
  );

  const handleLinkMouseLeave = useCallback((index: number) => {
    updateBlob(null);
    setMagnetOffsets((prev) => {
      const next = [...prev];
      next[index] = { x: 0, y: 0 };
      return next;
    });
  }, [updateBlob]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-10 h-16 transition-colors duration-300"
        style={{
          backgroundColor: isScrolled
            ? 'rgba(12, 12, 15, 0.8)'
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled
            ? '1px solid rgba(255,255,255,0.06)'
            : '1px solid transparent',
        }}
      >
        {/* Logo */}
        <a
          href="/"
          className="font-display font-bold text-lg tracking-tight text-ink-1 hover:text-signal transition-colors duration-200"
        >
          CREONIX
        </a>

        {/* Center Nav — Desktop */}
        <div className="hidden md:flex items-center gap-1 relative">
          {/* Sliding blob */}
          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                className="absolute rounded-lg h-[32px] bg-depth-4"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  left: blobStyle.left,
                  width: blobStyle.width,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 30,
                }}
                style={{ top: '50%', translateY: '-50%' }}
              />
            )}
          </AnimatePresence>

          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              href={link.href}
              className="relative z-10 px-4 py-1.5 text-sm font-body text-ink-2 hover:text-ink-1 transition-colors duration-150"
              onMouseEnter={() => updateBlob(i)}
              onMouseMove={(e) => handleLinkMouseMove(e, i)}
              onMouseLeave={() => handleLinkMouseLeave(i)}
              animate={{
                x: magnetOffsets[i].x,
                y: magnetOffsets[i].y,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* CTA — Desktop */}
        <div className="hidden md:block">
          <motion.a
            href="/contact"
            className="inline-flex items-center px-5 py-2 rounded-lg text-sm font-body font-semibold text-void bg-signal hover:bg-signal-dim transition-colors duration-200"
            animate={{
              boxShadow: [
                '0 0 0px rgba(232,255,71,0)',
                '0 0 20px rgba(232,255,71,0.3)',
                '0 0 0px rgba(232,255,71,0)',
              ],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Enroll Now
          </motion.a>
        </div>

        {/* Hamburger — Mobile */}
        <button
          className="flex md:hidden flex-col items-center justify-center w-10 h-10 relative z-[110]"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="block w-5 h-0.5 bg-ink-1 absolute"
            animate={
              mobileOpen
                ? { rotate: 45, y: 0 }
                : { rotate: 0, y: -4 }
            }
            transition={{ duration: 0.25 }}
          />
          <motion.span
            className="block w-5 h-0.5 bg-ink-1 absolute"
            animate={
              mobileOpen
                ? { rotate: -45, y: 0 }
                : { rotate: 0, y: 4 }
            }
            transition={{ duration: 0.25 }}
          />
        </button>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              backgroundColor: 'rgba(6, 6, 8, 0.95)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-3xl font-display font-bold text-ink-1 hover:text-signal transition-colors"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.35,
                  ease: 'easeOut',
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="/contact"
              className="mt-4 inline-flex items-center px-8 py-3 rounded-lg text-base font-body font-semibold text-void bg-signal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{
                delay: NAV_LINKS.length * 0.06,
                duration: 0.35,
                ease: 'easeOut',
              }}
              onClick={() => setMobileOpen(false)}
            >
              Enroll Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
