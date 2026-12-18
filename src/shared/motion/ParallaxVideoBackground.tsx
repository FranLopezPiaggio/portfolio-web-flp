'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

const VIDEO_SRC = '/dune-bw-bg.mp4';
const POSTER_SRC = '/images/dune-bw-bg-poster.webp';

export function ParallaxVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const autoplay = shouldReduceMotion === false;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldReduceMotion !== false) {
      if (shouldReduceMotion === true) video.pause();
      return;
    }

    video.muted = true;

    const syncPlayback = () => {
      if (document.hidden) {
        video.pause();
      } else {
        void video.play().catch(() => {});
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <motion.div
        style={autoplay ? { y, scale: 1.15 } : undefined}
        className="absolute inset-0 will-change-transform"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay={autoplay}
          muted
          loop
          playsInline
          preload={autoplay ? 'auto' : 'none'}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
        />
      </motion.div>
      <div className="absolute inset-0 bg-canvas/88" />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/70 via-transparent to-canvas/80" />
    </div>
  );
}
