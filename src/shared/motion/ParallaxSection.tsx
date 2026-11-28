'use client';

import Image from 'next/image';
import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export interface ParallaxItem {
  id: string;
  src: string;
  className: string;
  yRange?: [string, string];
  rotateRange?: [number, number];
}

interface ParallaxSectionProps {
  children: ReactNode;
  items: ParallaxItem[];
  id?: string;
  className?: string;
}

function ParallaxLayer({
  item,
  scrollYProgress,
}: {
  item: ParallaxItem;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const y = useTransform(scrollYProgress, [0, 1], item.yRange ?? ['-10%', '15%']);
  const rotate = useTransform(scrollYProgress, [0, 1], item.rotateRange ?? [0, 0]);

  return (
    <motion.div
      style={{ y, rotate }}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute will-change-transform ${item.className}`}
    >
      <Image
        src={item.src}
        alt=""
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-contain"
      />
    </motion.div>
  );
}

export function ParallaxSection({
  children,
  items,
  id,
  className = '',
}: ParallaxSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={containerRef} id={id} className={`relative overflow-x-clip ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {items.map((item) => (
          <ParallaxLayer key={item.id} item={item} scrollYProgress={scrollYProgress} />
        ))}
      </div>

      <div className="relative z-10">{children}</div>
    </section>
  );
}
