'use client';

import { useEffect, useRef, useState } from 'react';

interface Point {
  x: number;
  y: number;
}

export default function SplashCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef<Point>({ x: -100, y: -100 });
  const ringPos = useRef<Point>({ x: -100, y: -100 });
  const currentRingRadius = useRef(16);
  const trail = useRef<Point[]>([]);
  const isHovering = useRef(false);
  const isPressed = useRef(false);
  const rafId = useRef<number>(0);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean | null>(null);

  const LERP = 0.15;
  const DOT_RADIUS = 3; // 6px diameter
  const RING_RADIUS = 16; // 32px diameter
  const RING_HOVER_RADIUS = 28; // 56px diameter
  const TRAIL_LENGTH = 8;

  useEffect(() => {
    // Detect touch device
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Hide default cursor
    document.documentElement.style.cursor = 'none';
    const styleEl = document.createElement('style');
    styleEl.textContent = '*, *::before, *::after { cursor: none !important; }';
    document.head.appendChild(styleEl);

    const isInteractive = (el: EventTarget | null): boolean => {
      if (!el || !(el instanceof HTMLElement)) return false;
      const tag = el.tagName.toLowerCase();
      if (['a', 'button', 'input', 'textarea', 'select', 'label'].includes(tag)) return true;
      const role = el.getAttribute('role');
      if (role && ['button', 'link', 'menuitem', 'tab', 'checkbox', 'radio', 'switch'].includes(role)) return true;
      if (el.closest('a, button, [role="button"], [role="link"]')) return true;
      try {
        return window.getComputedStyle(el).cursor === 'pointer';
      } catch {
        return false;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      trail.current.unshift({ x: e.clientX, y: e.clientY });
      if (trail.current.length > TRAIL_LENGTH) {
        trail.current.pop();
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      isHovering.current = isInteractive(e.target);
    };

    const onMouseOut = () => {
      isHovering.current = false;
    };

    const onMouseDown = () => {
      isPressed.current = true;
    };

    const onMouseUp = () => {
      isPressed.current = false;
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver, true);
    document.addEventListener('mouseout', onMouseOut, true);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1));
      ctx.globalCompositeOperation = 'screen';

      // Interpolate ring position with spring-like lerp
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, LERP);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, LERP);

      // Smoothly interpolate ring radius
      const targetRadius = isHovering.current ? RING_HOVER_RADIUS : RING_RADIUS;
      currentRingRadius.current = lerp(currentRingRadius.current, targetRadius, 0.12);

      // Draw trail with decreasing size and opacity
      for (let i = trail.current.length - 1; i >= 0; i--) {
        const pt = trail.current[i];
        const progress = (i + 1) / TRAIL_LENGTH;
        const trailOpacity = (1 - progress) * 0.3;
        const trailSize = DOT_RADIUS * (1 - progress * 0.6);

        if (trailOpacity > 0.005 && trailSize > 0.2) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, trailSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(232, 255, 71, ${trailOpacity})`;
          ctx.fill();
        }
      }

      // Inner dot
      const dotScale = isPressed.current ? 0.6 : 1;
      ctx.beginPath();
      ctx.arc(
        mousePos.current.x,
        mousePos.current.y,
        DOT_RADIUS * dotScale,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = 'rgba(232, 255, 71, 0.8)';
      ctx.fill();

      // Outer ring
      const ringScale = isPressed.current ? 1.4 : 1;
      const finalRadius = currentRingRadius.current * ringScale;

      ctx.beginPath();
      ctx.arc(
        ringPos.current.x,
        ringPos.current.y,
        finalRadius,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = 'rgba(232, 255, 71, 0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver, true);
      document.removeEventListener('mouseout', onMouseOut, true);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.documentElement.style.cursor = '';
      styleEl.remove();
    };
  }, []);

  // Don't render anything until we know if it's touch, and hide on touch devices
  if (isTouchDevice === null || isTouchDevice) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
