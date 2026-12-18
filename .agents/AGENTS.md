# AGENTS.md — Portfolio & Agency Landing

## Stack & Arquitectura
- **Framework:** Next.js (App Router) + TypeScript strict + Tailwind CSS.
- **Animación (Única fuente de verdad):** `framer-motion` (Motion). NO mezclar con GSAP ScrollTrigger en las mismas secciones de scroll para evitar conflictos de render y listeners duplicados.
- **Rendering:** Server Components por defecto. Usar `'use client'` únicamente en wrappers hoja de interacción/animación (parallax, grid interactivo, modal).
- **Accesibilidad & Performance:**
  - Envolver la app o el layout con `<MotionConfig reducedMotion="user">`.
  - Animar exclusivamente propiedades de compositor GPU: `transform`, `opacity`, `clip-path`. Prohibido animar `width`, `height`, `top`, `left` o `filter: blur()`.
  - `overflow-x-clip` en secciones con parallax (nunca `overflow-hidden` si rompe `position: sticky`).
  - Imágenes en grid con `aspect-[16/10]` fijo para evitar CLS. `priority` solo en el Hero; `loading="lazy"` en el resto.

## Filosofía de Motion (Estilo Emil Kowalski)
- **Física realista:** Springs amortiguados (`stiffness: 280, damping: 30, mass: 0.8`) o curvas `expo-out` (`[0.22, 1, 0.36, 1]`).
- **Hover:** Micro-interacción contenida (escala `1.02–1.03` en imagen, leve traslación de badge). Cero saltos de layout, cero modales en hover.
- **Click → Modal:** Transición de elemento compartido (`layoutId`) hacia un modal al ~80% del viewport en desktop (`95vw`/`90vh` en mobile).

## Reglas de Diseño (Anti-Slop)
- Estética editorial y minimalista. Rechazar gradientes neón/violetas genéricos, sombras difusas excesivas y tarjetas saturadas de badges.
- Copywriting orientado a conversión/agencia: directo, orientado al problema de negocio y resultado. Prohibido lorem ipsum o texto relleno de LLM.
- Respetar el foco de venta del modal de proyecto: **sin** bloques de código ni arquitectura técnica extensa (eso va en futuras páginas tipo blog).

## Comandos de Verificación
Antes de marcar cualquier tarea como completada, ejecutar y asegurar exit code 0:
- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`

