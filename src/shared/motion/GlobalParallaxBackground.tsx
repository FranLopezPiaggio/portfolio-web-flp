'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import type { ParallaxItem } from './ParallaxSection';

function GlobalLayer({
  item,
  scrollYProgress,
}: {
  item: ParallaxItem;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const y = useTransform(scrollYProgress, [0, 1], item.yRange ?? ['0%', '-30%']);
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

export function GlobalParallaxBackground({ items }: { items: ParallaxItem[] }) {
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {items.map((item) => (
        <GlobalLayer key={item.id} item={item} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
}
