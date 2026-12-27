'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SPRING_SNAPPY } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface SharedProjectCardProps {
  layoutId: string;
  title: string;
  kicker: string;
  ctaLabel: string;
  description?: string;
  image?: { src: string; alt: string; sizes: string; objectPosition?: 'top' | 'center' };
  wide?: boolean;
  onOpen: (trigger: HTMLButtonElement) => void;
}

export function ProjectCard({
  layoutId,
  title,
  kicker,
  ctaLabel,
  description,
  image,
  wide = false,
  onOpen,
}: SharedProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mediaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <motion.article
      initial="rest"
      animate="rest"
      whileHover={prefersReducedMotion ? 'rest' : 'hover'}
      className={wide ? 'md:col-span-2' : ''}
    >
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        className={`group w-full overflow-hidden rounded-lg border border-rule bg-surface/70 text-left transition-colors hover:border-rule-strong active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          wide ? 'grid gap-6 p-5 md:grid-cols-2 md:items-center' : 'flex flex-col'
        }`}
      >
        <div ref={mediaRef} className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
          <motion.div layoutId={layoutId} transition={{ layout: SPRING_SNAPPY }} className="absolute inset-0">
            <motion.div
              variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
              transition={SPRING_SNAPPY}
              className="absolute inset-0"
            >
              {image ? (
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: mediaY }}
                  className="absolute inset-[-7%]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={image.sizes}
                    loading="lazy"
                    className={`object-cover ${image.objectPosition === 'top' ? 'object-top' : 'object-center'}`}
                  />
                </motion.div>
              ) : (
                <div className="flex h-full items-center justify-center p-6">
                  <p className="font-display text-xl font-semibold tracking-tight text-ink-2 sm:text-2xl">
                    {title}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>

        <div className={`flex flex-1 flex-col gap-3 ${wide ? '' : 'p-5'}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-4">{kicker}</p>
              <h3
                className={`mt-2 font-semibold tracking-tight text-ink ${
                  wide ? 'text-2xl sm:text-3xl' : 'text-lg'
                }`}
              >
                {title}
              </h3>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-4 transition-colors group-hover:text-ink" />
          </div>
          {description && (
            <p className={`leading-relaxed text-ink-3 ${wide ? 'max-w-md text-[15px]' : 'text-sm'}`}>
              {description}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-1.5 text-xs text-ink-4 transition-colors group-hover:text-ink">
            {ctaLabel}
          </span>
        </div>
      </button>
    </motion.article>
  );
}
