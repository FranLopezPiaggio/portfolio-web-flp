'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

const GLYPHS = '<>{}[]/*+=~#01flp';
const COUNT = 72;
const MOUSE_RADIUS = 110;

interface Glyph {
  x: number;
  y: number;
  vy: number;
  size: number;
  alpha: number;
  char: string;
  phase: number;
  amp: number;
}

/**
 * Campo de glifos generativo (canvas 2D) para el Hero: deriva vertical con
 * onda sinusoidal, repele del cursor y responde al scroll. Scoped al hero,
 * pausado fuera de vista, off con reduced-motion. Se dimensiona con su
 * propio parent (la sección del hero) — sin refs cruzadas entre componentes.
 */
export function GlyphField() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    if (!canvas || !section) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let lastScroll = window.scrollY;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    const glyphs: Glyph[] = [];

    const seed = () => {
      glyphs.length = 0;
      for (let i = 0; i < COUNT; i++) {
        glyphs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vy: 0.15 + Math.random() * 0.35,
          size: 9 + Math.random() * 6,
          alpha: 0.04 + Math.random() * 0.12,
          char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          phase: Math.random() * Math.PI * 2,
          amp: 8 + Math.random() * 22,
        });
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const onMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const tick = (time: number) => {
      if (visible) {
        const scroll = window.scrollY;
        const scrollBoost = Math.min(Math.abs(scroll - lastScroll) * 0.02, 2.5);
        lastScroll = scroll;

        ctx.clearRect(0, 0, width, height);
        ctx.font = '12px ui-monospace, SFMono-Regular, monospace';

        for (const g of glyphs) {
          const waveX = Math.sin(time * 0.0006 + g.phase) * g.amp;
          const baseX = g.x + waveX;

          let dx = baseX - mouse.x;
          let dy = g.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS && dist > 0.001) {
            const push = (1 - dist / MOUSE_RADIUS) * 26;
            dx = (dx / dist) * push;
            dy = (dy / dist) * push;
          } else {
            dx = 0;
            dy = 0;
          }

          g.y -= g.vy + scrollBoost;
          if (g.y < -20) {
            g.y = height + 20;
            g.x = Math.random() * width;
          }

          ctx.fillStyle = `rgba(244, 244, 246, ${g.alpha})`;
          ctx.fillText(g.char, baseX + dx, g.y + dy);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    observer.observe(section);

    const layoutObserver = new ResizeObserver(resize);
    layoutObserver.observe(section);
    resize();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    section.addEventListener('mouseleave', onMouseLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      layoutObserver.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(raf);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
