# Especificación de Implementación: Animaciones con Scroll, Parallax y Secuencia de Frames (Next.js + Tailwind CSS)

> **Contexto para el Agente AI:** Este documento define la arquitectura, reglas estrictas y componentes base para implementar animaciones de aparición lateral con scroll (*slide-in*) y fondos con movimiento vinculados al scroll en este proyecto Next.js (App Router) con Tailwind CSS. Sigue todas las restricciones al pie de la letra.

## 1. Objetivo y Selección de Enfoque

Implementar animaciones fluidas a 60fps en producción combinando:

1. **Aparición lateral con scroll (`SlideIn`):** Componentes de UI que entran suavemente desde la izquierda o la derecha al entrar en el viewport.
2. **Fondo con movimiento vinculado al scroll:** Elegir **uno** de los dos enfoques según el tipo de asset del proyecto:

| Enfoque | Cuándo usarlo | Rendimiento / Peso |
| :--- | :--- | :--- |
| **A. Capas Parallax (`ParallaxSection` / `GlobalParallaxBackground`)** | Texturas, ilustraciones, paisajes o formas abstractas que dan sensación de profundidad 2.5D y recorrido vertical. | Óptimo (1 a 3 archivos `.webp`). |
| **B. Secuencia de Frames en `<canvas>` (`ScrollFrameCanvas`)** | Escenas tipo "Apple": una cámara que avanza en 3D, un objeto que rota o un video corto de IA convertido en frames. | Muy fluido si se precargan 60–90 frames `.webp` (~2–5 MB totales). |
| **PROHIBIDO: `<video>` con `currentTime`** | **Nunca usar.** Genera tirones y lag al scrollear rápido o hacia atrás debido a la decodificación de keyframes en Safari y mobile. | Malo en scrubbing. |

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
3. **Cero re-renders de React durante el scroll:**
   * Usar `useScroll` + `useTransform` (`MotionValue`) o `useMotionValueEvent` para actualizar el DOM o el `<canvas>` directamente.
   * **PROHIBIDO** usar `window.addEventListener('scroll', ...)` combinado con `useState`.
4. **Prevención de scroll horizontal:**
   * Todo contenedor padre de elementos con `SlideIn` o `Parallax` debe usar la clase de Tailwind `overflow-x-clip`.
   * **EVITAR** `overflow-x-hidden` en contenedores principales porque rompe `position: sticky`.
5. **Accesibilidad obligatoria:**
   * Envolver la aplicación en `<MotionConfig reducedMotion="user">`.
   * Todos los elementos decorativos de fondo (incluyendo `<canvas>`) deben incluir `pointer-events-none`, `select-none` y `aria-hidden="true"`.
   * En `ScrollFrameCanvas`, si el usuario tiene `prefers-reduced-motion: reduce`, renderizar únicamente el primer frame de forma estática sin animar al hacer scroll.
6. **Optimización de assets:**
   * Usar formato `.webp` para imágenes y frames.
   * Agregar `will-change-transform` solo en capas parallax animadas.

---

## 4. Pipeline de Preparación de Assets (Para Enfoque B: Secuencia de Frames)

Si se parte de un video corto generado con IA (3 a 4 segundos) para el fondo en `<canvas>`, extraer entre **60 y 90 frames** en `.webp` dentro de `public/frames/` usando FFmpeg:

```bash
mkdir -p public/frames

# Extrae 24 fps, escala a 1280px de ancho manteniendo proporción y comprime a WebP calidad 78
ffmpeg -i input-background.mp4 -vf "fps=24,scale=1280:-1:flags=lanczos" -c:v libwebp -q:v 78 public/frames/frame_%04d.webp
```

* **Objetivo de peso:** Cada frame debería pesar entre `25 KB` y `60 KB`.
* **Nomenclatura esperada:** `frame_0001.webp`, `frame_0002.webp`, ..., `frame_0072.webp`.

---

## 5. Plan de Implementación Paso a Paso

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
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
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

### Paso 3A: Enfoque Parallax (`ParallaxSection` y `GlobalParallaxBackground`)

Usar este enfoque cuando el fondo está compuesto por imágenes/capas en movimiento vertical o rotación.

Crear `components/motion/ParallaxSection.tsx`:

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

### Paso 3B: Enfoque Secuencia de Frames (`ScrollFrameCanvas`)

Usar este enfoque cuando el fondo cambia cuadro a cuadro sincronizado con el scroll global de la página (sin causar re-renders de React).

Crear `components/motion/ScrollFrameCanvas.tsx`:

```tsx
'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';

interface ScrollFrameCanvasProps {
  /** Cantidad total de frames generados (ej: 72) */
  frameCount: number;
  /** Prefijo de ruta en /public (ej: "/frames/frame_") */
  framePrefix?: string;
  /** Extensión de archivo (ej: ".webp") */
  frameExtension?: string;
  /** Cantidad de dígitos con ceros a la izquierda (ej: 4 -> 0001) */
  padLength?: number;
  /** Clase opcional para superponer opacidad o filtros */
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
  const currentFrameRef = useRef<number>(0);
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

  // Dibuja la imagen simulando CSS object-fit: cover con soporte DPR/Retina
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

  // Precarga progresiva: primero frame 0 para pintar inmediato, luego el resto
  useEffect(() => {
    imagesRef.current = new Array(frameCount).fill(null);

    const loadFrame = (index: number, onFirstLoad?: () => void) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(index);
      img.onload = () => {
        imagesRef.current[index] = img;
        if (onFirstLoad) onFirstLoad();
        if (index === currentFrameRef.current) {
          drawFrame(index);
        }
      };
    };

    loadFrame(0, () => drawFrame(0));

    if (!shouldReduceMotion) {
      for (let i = 1; i < frameCount; i++) {
        loadFrame(i);
      }
    }

    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [frameCount, getFrameSrc, drawFrame, shouldReduceMotion]);

  // Vincula el progreso del scroll al índice de frame sin disparar re-renders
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
      className={`pointer-events-none select-none fixed inset-0 -z-10 h-full w-full ${className}`}
    />
  );
}
```

---

## 6. Ejemplo de Uso Combinado (Server Component)

```tsx
// app/page.tsx (Server Component — SIN 'use client')
import { SlideIn } from '@/components/motion/SlideIn';
import { ScrollFrameCanvas } from '@/components/motion/ScrollFrameCanvas';

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      {/* Fondo animado por secuencia de frames sincronizado al scroll */}
      <ScrollFrameCanvas
        frameCount={72}
        framePrefix="/frames/frame_"
        frameExtension=".webp"
        className="opacity-40"
      />

      <section className="mx-auto flex min-h-screen max-w-6xl items-center px-6">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold">Hero sin whileInView (LCP rápido)</h1>
          <p className="mt-4 text-lg text-neutral-300">
            Al bajar, el fondo avanza cuadro a cuadro y las secciones entran por los costados.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-32 md:grid-cols-2">
        <SlideIn direction="left">
          <article className="rounded-2xl border border-white/10 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="text-2xl font-bold">Bloque desde la izquierda</h2>
            <p className="mt-2 text-neutral-300">Contenido renderizado en el servidor.</p>
          </article>
        </SlideIn>

        <SlideIn direction="right" delay={0.15}>
          <article className="rounded-2xl border border-white/10 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="text-2xl font-bold">Bloque desde la derecha</h2>
            <p className="mt-2 text-neutral-300">Contraste asegurado con backdrop-blur.</p>
          </article>
        </SlideIn>
      </section>
    </main>
  );
}
```

---

## 7. Checklist de Verificación (Definition of Done)

El agente debe validar todos estos puntos antes de finalizar la tarea:

* [ ] `motion` está instalado y todas las importaciones usan `'motion/react'`.
* [ ] `<MotionProvider>` envuelve la app en `app/layout.tsx` sin convertir el layout en `'use client'`.
* [ ] Ninguna página (`page.tsx`) fue convertida a `'use client'` innecesariamente.
* [ ] No se utiliza `<video>` con `currentTime` vinculado al scroll.
* [ ] Si se usa `ScrollFrameCanvas`, los frames están en `.webp`, respetan `prefers-reduced-motion` y no provocan re-renders de React.
* [ ] El proyecto compila sin errores de TypeScript (`npx tsc --noEmit`) ni de build (`npm run build`).
* [ ] No aparece barra de scroll horizontal en mobile (`375px`) ni desktop (`1440px`).
* [ ] Los elementos del fondo tienen `pointer-events-none` y suficiente contraste respecto al texto (usando overlay oscuro/claro o `backdrop-blur` en cards).
* [ ] El contenido inicial *above-the-fold* (Hero) no depende de `whileInView` con `opacity: 0` para no penalizar el LCP.