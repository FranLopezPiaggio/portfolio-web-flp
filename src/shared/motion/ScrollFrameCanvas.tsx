'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';

interface ScrollFrameCanvasProps {
  frameCount: number;
  framePrefix?: string;
  frameExtension?: string;
  padLength?: number;
  className?: string;
}

export function ScrollFrameCanvas({
  frameCount,
  framePrefix = '/frames/frame_',
  frameExtension = '.webp',
  padLength = 4,
  className = '',
}: ScrollFrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const getFrameSrc = useCallback(
    (index: number) => {
      const padded = String(index + 1).padStart(padLength, '0');
      return `${framePrefix}${padded}${frameExtension}`;
    },
    [framePrefix, frameExtension, padLength]
  );

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    imagesRef.current = new Array(frameCount).fill(null);
    let cancelled = false;

    const loadFrame = (index: number, onFirstLoad?: () => void) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(index);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[index] = img;
        onFirstLoad?.();
        if (index === currentFrameRef.current) drawFrame(index);
      };
    };

    loadFrame(0, () => drawFrame(0));

    let batch = 0;
    let timer = 0;
    const preloadNextBatch = () => {
      if (cancelled || shouldReduceMotion) return;
      const start = 1 + batch * 8;
      for (let i = start; i < Math.min(start + 8, frameCount); i++) loadFrame(i);
      batch += 1;
      if (1 + batch * 8 < frameCount) timer = window.setTimeout(preloadNextBatch, 120);
    };
    if (!shouldReduceMotion) timer = window.setTimeout(preloadNextBatch, 120);

    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [frameCount, getFrameSrc, drawFrame, shouldReduceMotion]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion) return;

    const targetIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * (frameCount - 1)))
    );
    if (targetIndex === currentFrameRef.current) return;
    currentFrameRef.current = targetIndex;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => drawFrame(targetIndex));
  });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
