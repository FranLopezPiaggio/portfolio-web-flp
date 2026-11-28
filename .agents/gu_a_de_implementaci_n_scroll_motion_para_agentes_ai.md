# Especificación de Implementación: Animaciones con Scroll y Parallax (Next.js + Tailwind CSS)

> **Contexto para el Agente AI:** Este documento define la arquitectura, reglas estrictas y componentes base para implementar animaciones de aparición lateral con scroll (*slide-in*) y fondos con objetos/imágenes en movimiento (*parallax*) en este proyecto Next.js (App Router) con Tailwind CSS. Sigue todas las restricciones al pie de la letra.

---

## 1. Objetivo

Implementar dos comportamientos visuales fluidos y optimizados para producción:
1. **Aparición lateral con scroll (`SlideIn`):** Componentes que entran suavemente desde la izquierda o la derecha al entrar en el viewport.
2. **Fondo animado con scroll (`Parallax`):** Imágenes, formas u objetos decorativos que se desplazan a distintas velocidades (profundidad) sincronizados con el scroll del usuario, tanto a nivel de sección como global.

---

## 2. Stack y Dependencias

* **Framework:** Next.js (App Router) + TypeScript
* **Estilos:** Tailwind CSS
* **Librería de animación:** `motion` (importar siempre desde `'motion/react'`, **no** usar el paquete legacy `'framer-motion'`).

### Instalación
Verificar si `motion` existe en `package.json`. Si no está instalado, ejecutar el gestor de paquetes correspondiente al proyecto (`npm`, `pnpm`, `yarn` o `bun`):

```bash
npm install motion
```

---

## 3. Reglas Estrictas de Arquitectura y Rendimiento

El agente **DEBE** cumplir las siguientes reglas sin excepción:

1. **Preservar Server Components (RSC):**
   * **NUNCA** agregar `'use client'` a archivos `page.tsx`, `layout.tsx` o componentes de negocio solo para animarlos.
   * Crear wrappers pequeños de cliente dentro de `components/motion/` que reciban `children: React.ReactNode`.
2. **Solo propiedades aceleradas por GPU:**
   * Animar exclusivamente `x`, `y`, `scale`, `rotate` y `opacity`.
   * **PROHIBIDO** animar `top`, `left`, `right`, `bottom`, `width`, `height` o `margin`.
3. **Cero re-renders durante el scroll:**
   * Usar `useScroll` + `useTransform` (`MotionValue`) para vincular animaciones al scroll.
   * **PROHIBIDO** usar `window.addEventListener('scroll', ...)` combinado con `useState`.
4. **Prevención de scroll horizontal:**
   * Todo contenedor padre de elementos con `SlideIn` o `Parallax` debe usar la clase de Tailwind `overflow-x-clip`.
   * **EVITAR** `overflow-x-hidden` en contenedores principales porque rompe `position: sticky`.
5. **Accesibilidad obligatoria:**
   * Envolver la aplicación en `<MotionConfig reducedMotion="user">`.
   * Todos los elementos decorativos de fondo deben incluir `pointer-events-none`, `select-none`, `aria-hidden="true"` y `alt=""` en `<Image />`.
6. **Imágenes optimizadas:**
   * Usar `next/image` para imágenes de fondo y agregar `will-change-transform` solo en las capas animadas.

---

## 4. Plan de Implementación Paso a Paso

### Paso 1: Provider Global de Accesibilidad
Crear `components/motion/MotionProvider.tsx`:

```tsx
'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
```

Integrar `<MotionProvider>` dentro de `app/layout.tsx` envolviendo `{children}` (manteniendo `app/layout.tsx` como Server Component).

---

### Paso 2: Componente `SlideIn` (Aparición Lateral)
Crear `components/motion/SlideIn.tsx`:

```tsx
'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface SlideInProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  distance?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export function SlideIn({
  children,
  direction = 'left',
  distance = 60,
  delay = 0,
  duration = 0.6,
  once = true,
  className,
}: SlideInProps) {
  const initialX = direction === 'left' ? -distance : distance;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

### Paso 3: Fondo Parallax por Sección (`ParallaxSection`)
Crear `components/motion/ParallaxSection.tsx` para secciones con objetos o imágenes que se mueven con el scroll local de la sección:

```tsx
'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';

export interface ParallaxItem {
  id: string;
  src: string;
  /** Clases de posicionamiento y tamaño en Tailwind, ej: "-left-16 top-10 h-72 w-72 opacity-30" */
  className: string;
  /** Rango de desplazamiento vertical [inicio, fin], ej: ["-15%", "20%"] */
  yRange?: [string, string];
  /** Rango de rotación opcional en grados [inicio, fin], ej: [-10, 15] */
  rotateRange?: [number, number];
}

interface ParallaxSectionProps {
  children: ReactNode;
  items: ParallaxItem[];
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
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    item.rotateRange ?? [0, 0]
  );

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
  className = '',
}: ParallaxSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={containerRef}
      className={`relative overflow-x-clip ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {items.map((item) => (
          <ParallaxLayer
            key={item.id}
            item={item}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      <div className="relative z-10">{children}</div>
    </section>
  );
}
```

---

### Paso 4 (Opcional): Fondo Parallax Global (`GlobalParallaxBackground`)
Si el proyecto requiere que los objetos de fondo acompañen **toda la página** en lugar de limitarse a una sección, crear `components/motion/GlobalParallaxBackground.tsx` usando `useScroll()` sin `target` y montarlo con `fixed inset-0 -z-10`:

```tsx
'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import type { ParallaxItem } from './ParallaxSection';

interface GlobalParallaxBackgroundProps {
  items: ParallaxItem[];
}

function GlobalLayer({
  item,
  scrollYProgress,
}: {
  item: ParallaxItem;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const y = useTransform(scrollYProgress, [0, 1], item.yRange ?? ['0%', '-30%']);
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    item.rotateRange ?? [0, 0]
  );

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

export function GlobalParallaxBackground({ items }: GlobalParallaxBackgroundProps) {
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {items.map((item) => (
        <GlobalLayer
          key={item.id}
          item={item}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}
```

---

## 5. Ejemplo de Uso en un Server Component

```tsx
// app/page.tsx (Server Component — SIN 'use client')
import { SlideIn } from '@/components/motion/SlideIn';
import { ParallaxSection, type ParallaxItem } from '@/components/motion/ParallaxSection';

const sectionAssets: ParallaxItem[] = [
  {
    id: 'shape-left',
    src: '/images/bg-shape-1.webp',
    className: '-left-20 top-12 h-72 w-72 opacity-30',
    yRange: ['-15%', '20%'],
    rotateRange: [-8, 12],
  },
  {
    id: 'shape-right',
    src: '/images/bg-shape-2.webp',
    className: '-right-16 bottom-8 h-96 w-96 opacity-25',
    yRange: ['20%', '-25%'],
    rotateRange: [10, -10],
  },
];

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <ParallaxSection items={sectionAssets} className="py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          <SlideIn direction="left">
            <article className="rounded-2xl border bg-white/80 p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold">Bloque desde la izquierda</h2>
              <p className="mt-2 text-neutral-600">
                Contenido renderizado en el servidor.
              </p>
            </article>
          </SlideIn>

          <SlideIn direction="right" delay={0.15}>
            <article className="rounded-2xl border bg-white/80 p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold">Bloque desde la derecha</h2>
              <p className="mt-2 text-neutral-600">
                Entra con un ligero desfase para dar ritmo visual.
              </p>
            </article>
          </SlideIn>
        </div>
      </ParallaxSection>
    </main>
  );
}
```

---

## 6. Instrucciones de Integración para el Agente

Antes de editar las páginas existentes del proyecto:
1. Inspeccionar la estructura actual (`src/components` vs `components`, alias `@/` en `tsconfig.json`).
2. Identificar los assets visuales disponibles en `public/` para el fondo parallax (o crear placeholders SVG limpios en `public/motion/` si aún no existen imágenes).
3. Aplicar `SlideIn` de forma moderada (alternando `left` y `right` en secciones clave, sin animar el *Hero* por encima del fold para no penalizar el LCP).
4. Asegurar que los elementos de fondo no reduzcan el contraste ni la legibilidad del texto principal.

---

## 7. Checklist de Verificación (Definition of Done)

El agente debe validar todos estos puntos antes de finalizar la tarea:

- [ ] `motion` está instalado y todas las importaciones usan `'motion/react'`.
- [ ] `<MotionProvider>` envuelve la app en `app/layout.tsx` sin convertir el layout en `'use client'`.
- [ ] Ninguna página (`page.tsx`) fue convertida a `'use client'` innecesariamente.
- [ ] El proyecto compila sin errores de TypeScript (`npx tsc --noEmit`) ni de build (`npm run build`).
- [ ] No aparece barra de scroll horizontal en mobile (`375px`) ni desktop (`1440px`).
- [ ] No hay errores de hidratación en consola.
- [ ] Los elementos del fondo tienen `pointer-events-none` y no bloquean clicks ni selección de texto.
- [ ] El contenido inicial *above-the-fold* (Hero) no depende de `whileInView` con `opacity: 0` para evitar afectar el LCP.