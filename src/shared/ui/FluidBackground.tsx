'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

const BG_IMAGE_SRC = '/images/bg_fluid_kinetic_1795820508496.jpg';

interface FlowingObject {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  angle: number;
  spin: number;
  alpha: number;
  depth: number;
  isAccent: boolean;
}

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Compositor-only parallax transforms tied to scroll
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.12, 1.07]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.56, 0.34, 0.3, 0.42]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Subtle floating architectural planes/slabs drifting smoothly in dark space
    const objects: FlowingObject[] = Array.from({ length: 14 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() * 0.22 + 0.08) * (idx % 2 === 0 ? 1 : -1),
      vy: (Math.random() * 0.14 + 0.05) * (idx % 3 === 0 ? -1 : 1),
      width: 90 + Math.random() * 190,
      height: 1.2 + Math.random() * 2.2,
      angle: (Math.random() - 0.5) * 0.55,
      spin: (Math.random() - 0.5) * 0.0005,
      alpha: 0.05 + Math.random() * 0.09,
      depth: 0.35 + Math.random() * 0.9,
      isAccent: idx % 5 === 0,
    }));

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      scrollVelocity = Math.max(-28, Math.min(28, scrollVelocity * 0.65 + delta * 0.32));
      lastScrollY = currentY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = e.clientX / Math.max(width, 1);
      pointerY = e.clientY / Math.max(height, 1);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const render = () => {
      time += 0.0045;
      scrollVelocity *= 0.93;

      ctx.clearRect(0, 0, width, height);

      const parallaxX = (pointerX - 0.5) * 28;
      const parallaxY = (pointerY - 0.5) * 22;

      // Fluid continuous sine-ribbon waves suggesting smooth kinetic depth
      const waveCount = 3;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const baseY = height * (0.26 + w * 0.24) + parallaxY * (0.3 + w * 0.15);
        const amplitude = 36 + w * 18;
        const freq = 0.0016 + w * 0.00045;
        const phase = time * (1.1 + w * 0.28) + w * 2.1;

        for (let x = -40; x <= width + 40; x += 28) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amplitude +
            Math.cos(x * freq * 0.55 - phase * 0.7) * (amplitude * 0.45);
          if (x === -40) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        if (w === 1) {
          gradient.addColorStop(0, 'rgba(59, 130, 246, 0)');
          gradient.addColorStop(0.35, 'rgba(59, 130, 246, 0.14)');
          gradient.addColorStop(0.65, 'rgba(226, 232, 240, 0.12)');
          gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
        } else {
          gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
          gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.075)');
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }

        ctx.strokeStyle = gradient;
        ctx.lineWidth = w === 1 ? 1.25 : 1;
        ctx.stroke();
      }

      // Drifting sleek geometric vectors/glass shards moving fluidly across planes
      for (const obj of objects) {
        obj.x += obj.vx * obj.depth;
        obj.y += (obj.vy - scrollVelocity * 0.09) * obj.depth;
        obj.angle += obj.spin;

        const margin = obj.width + 60;
        if (obj.x > width + margin) obj.x = -margin;
        if (obj.x < -margin) obj.x = width + margin;
        if (obj.y > height + margin) obj.y = -margin;
        if (obj.y < -margin) obj.y = height + margin;

        const drawX = obj.x + parallaxX * obj.depth;
        const drawY = obj.y + parallaxY * obj.depth;

        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(obj.angle);

        const grad = ctx.createLinearGradient(-obj.width / 2, 0, obj.width / 2, 0);
        if (obj.isAccent) {
          grad.addColorStop(0, 'rgba(59, 130, 246, 0)');
          grad.addColorStop(0.5, `rgba(96, 165, 250, ${obj.alpha * 1.65})`);
          grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.5, `rgba(244, 244, 246, ${obj.alpha})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }

        ctx.fillStyle = grad;
        ctx.fillRect(-obj.width / 2, -obj.height / 2, obj.width, obj.height);

        // Delicate specular node on one end of the kinetic vector
        ctx.beginPath();
        ctx.arc(obj.width * 0.18, 0, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = obj.isAccent
          ? `rgba(147, 197, 253, ${obj.alpha * 2.2})`
          : `rgba(255, 255, 255, ${obj.alpha * 1.9})`;
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden overflow-x-clip bg-[#060607]"
    >
      {/* Generated fluid architectural artwork with scroll parallax and slow drift */}
      {!imageFailed ? (
        <motion.div
          style={
            prefersReducedMotion
              ? { opacity: 0.4 }
              : { y: imageY, scale: imageScale, opacity: imageOpacity }
          }
          className="absolute inset-x-0 top-0 h-[118vh] will-change-transform"
        >
          <Image
            src={BG_IMAGE_SRC}
            alt=""
            fill
            priority
            sizes="100vw"
            onError={() => setImageFailed(true)}
            className="object-cover object-center animate-fluid-drift"
          />
        </motion.div>
      ) : (
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 70% 35%, rgba(59, 130, 246, 0.12), transparent 65%), radial-gradient(ellipse 60% 50% at 20% 70%, rgba(255, 255, 255, 0.05), transparent 65%)',
          }}
        />
      )}

      {/* Fluid canvas motion overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />

      {/* Subtle architectural grid lines */}
      <div className="bg-architectural-grid absolute inset-0 opacity-50" />

      {/* Measured contrast scrim to preserve WCAG AAA typography legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060607]/85 via-[#060607]/62 to-[#060607]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(6,6,7,0.78)_100%)]" />
    </div>
  );
}
