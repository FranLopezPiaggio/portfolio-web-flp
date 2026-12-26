# Tasks

## TASK-001: tarea de ejemplo
# difficulty: T1
# risk: low
- [ ] describir la tarea

# tasks.md — Iteración Portfolio Agencia (Scroll + Grid 2x2 + Modal de Venta)

## TASK-001 [T1] — Schema y dataset tipado de proyectos destacados
- **Objetivo:** Crear la fuente única de datos para los 4 proyectos del grid 2x2, orientada 100% a venta (sin detalles técnicos extensos).
- **Scope permitido:**
  - `src/data/projects.ts` (nuevo o actualizar)
  - `src/types/project.ts` (opcional si no vive en `projects.ts`)
- **Requisitos:**
  - Definir interfaz `ProjectItem`:
    - `id: string`
    - `slug: string`
    - `title: string`
    - `type: string` (ej. "E-commerce & Checkout WhatsApp", "Plataforma & Admin")
    - `image: string`
    - `imageAlt: string`
    - `problemSolved: string` (máx. 2 líneas, orientado a dolor de negocio)
    - `valueSummary: string` (qué se logró / impacto concreto)
    - `liveUrl?: string`
    - `blogSlug?: string` (opcional, para enlazar a futuro post técnico)
  - Cargar los 4 casos reales: **Origen Mates**, **Troyanas Web**, **AMPerformance** y **Munay**.
- **Criterio de aceptación:**
  - Tipos estrictos sin `any`.
  - `npx tsc --noEmit` pasa sin errores.

## TASK-002 [T2] — Primitivas de Motion y Parallax sutil de scroll
- **Objetivo:** Implementar wrappers ligeros `'use client'` con física estilo Emil Kowalski para darle fluidez al scroll sin romper Server Components.
- **Scope permitido:**
  - `src/components/motion/MotionProvider.tsx`
  - `src/components/motion/ParallaxFrame.tsx`
  - `src/app/layout.tsx` (solo para montar `MotionProvider`)
- **Requisitos:**
  - `MotionProvider`: envuelve children en `<MotionConfig reducedMotion="user">`.
  - `ParallaxFrame`: usa `useScroll` + `useTransform` sobre un ref contenedor (`overflow-hidden`) para desplazar suavemente en eje `y` (`-12px` a `12px` o `-4%` a `4%`) sin animar layout.
  - Exportar constantes de física compartidas (`SPRING_SNAPPY`, `EASE_OUT_EXPO`).
- **Criterio de aceptación:**
  - Solo anima `transform`/`opacity`.
  - No causa horizontal overflow ni errores de hidratación en SSR.
  - `npm run build` pasa sin warnings de hooks o client boundary.

## TASK-003 [T2] — Grid 2x2 de Proyectos con hover mínimo
- **Objetivo:** Construir la sección de proyectos en grid 2x2 (`grid-cols-1 md:grid-cols-2`) con micro-interacción contenida en hover.
- **Scope permitido:**
  - `src/components/projects/ProjectsGrid.tsx`
  - `src/components/projects/ProjectCard.tsx`
  - `src/app/page.tsx` (solo montaje de la sección)
- **Requisitos:**
  - Cada card muestra la imagen en contenedor `aspect-[16/10]` con `object-cover` y metadata mínima (título + tipo).
  - En `hover`: escala suave de la imagen (`1.03`), transición `SPRING_SNAPPY` y aparición sutil del indicador `"Ver caso"` (sin abrir modal ni alterar dimensiones de la grilla).
  - Cada card usa `layoutId={`project-card-${project.id}`}` en su contenedor/imagen para conectar con la expansión del modal.
  - Al hacer `click` (o presionar `Enter`/`Space`), selecciona el proyecto y abre el modal.
- **Criterio de aceptación:**
  - Layout exacto 2x2 en desktop (`md+`) y 1 columna en mobile.
  - Hover no dispara saltos de layout (CLS = 0).
  - `npx tsc --noEmit && npm run lint` pasan sin errores.

## TASK-004 [T3] — Modal de Proyecto (80% Viewport) orientado a venta
- **Objetivo:** Implementar el modal expandido al hacer click con distribución split: imagen grande + side div comercial.
- **Scope permitido:**
  - `src/components/projects/ProjectModal.tsx`
  - `src/components/projects/ProjectsGrid.tsx` (estado `selectedProject` + `AnimatePresence`)
- **Requisitos:**
  - Backdrop translúcido con cierre al hacer click afuera o presionar tecla `Escape`.
  - Bloquear scroll del `body` mientras esté abierto y restaurarlo al cerrar (incluyendo cleanup en unmount).
  - **Dimensiones:** `~80vw` y hasta `80vh` en desktop (`lg:w-[80vw] lg:max-w-6xl lg:h-[80vh]`), adaptable en mobile con scroll interno.
  - **Layout Split:**
    - **Columna izquierda (~60–65%):** Imagen grande protagonista del proyecto (`object-cover` o `object-contain` según proporción, sin deformar).
    - **Columna derecha / Side div (~35–40%):**
      1. `type` (etiqueta sobria).
      2. `title` (encabezado principal).
      3. `problemSolved` (bloque claro: *"Problema resuelto"*).
      4. `valueSummary` (impacto / enfoque comercial).
      5. **CTA principal:** Botón para consultar/agendar por un proyecto similar (ej. WhatsApp / contacto).
      6. **Enlace secundario (opcional):** `"Ver sitio"` si `liveUrl` existe (y dejar preparado el slot condicional para `"Leer caso técnico"` cuando exista `blogSlug`).
  - Transición fluida de apertura/cierre usando `AnimatePresence` + `layoutId`.
- **Criterio de aceptación:**
  - Abre exclusivamente con click (nunca con hover).
  - Cierra con `Escape`, botón `X` y click en backdrop.
  - Foco accesible y sin scroll fantasma del fondo cuando está abierto.
  - `npm run build` pasa en verde.

## TASK-005 [T1] — Auditoría Anti-Slop y optimización de assets
- **Objetivo:** Verificar peso de medios, límites de `'use client'` y consistencia editorial antes de cerrar la iteración.
- **Scope permitido:**
  - `public/**` (solo conversión/compresión a `.webp`/`.webm` si hay PNG/JPG pesados)
  - Componentes creados en `TASK-002` a `TASK-004` (ajustes puntuales)
- **Requisitos:**
  - Confirmar que ninguna imagen de proyecto supere ~250–300 KB (preferir `.webp`).
  - Confirmar que no existan clases Tailwind clichés de IA, gradientes gratuitos ni `use client` en el `page.tsx`.
  - Ejecutar verificación completa.
- **Criterio de aceptación:**
  - `npx tsc --noEmit && npm run lint && npm run build` en exit code 0.

# tasks.md — Iteración Diagnóstico (Color, bordes y "ventana de chat")

> Nota de alcance: respetar el Anti-Slop del AGENTS.md del proyecto — **sin** gradientes neón/violeta, **sin** sombras difusas excesivas, **sin** badges nuevos. Color vía bordes/fondos sólidos únicamente. No tocar el flow ni la física de motion existente (`SPRING_SNAPPY`, `EASE_OUT_EXPO`).

## TASK-006 [T1] — Tokens de color por rama + superficie "chat"
- **Objetivo:** Base de diseño para dar más color a la sección Diagnóstico sin romper el Anti-Slop.
- **Scope permitido:**
  - `src/app/globals.css`
  - `src/data/decisionTree.ts`
- **Requisitos:**
  - Agregar `--surface-chat` (superficie sólida, un tono entre `--surface` y `--surface-2`, sin gradiente).
  - Agregar un acento sólido por `PainBranchId` en `decisionTree.ts` (campo `accent`): vender=ámbar, ordenar=azul (reusa `--accent` actual), presencia=teal/cyan, alcance=verde (distinto del verde WhatsApp del CTA para no confundir). **Evitar violeta y cualquier neón.**
  - Sin gradientes ni `box-shadow` difuso; solo color de borde/fondo plano.
- **Worker sugerido:** `/cc` (decisión de paleta y contraste).
- **Criterio de aceptación:** `npx tsc --noEmit` pasa; contraste AA de cada acento sobre `--canvas`.

## TASK-007 [T1] — Burbujas de color en los controles del wizard (pasos 1 y 2)
- **Objetivo:** Reemplazar las tabs/lista con `border-b` por botones tipo burbuja con el color de rama de TASK-006.
- **Scope permitido:**
  - `src/modules/diagnostic/components/DiagnosticControls.tsx`
  - `src/modules/diagnostic/components/WizardChips.tsx`
- **Requisitos:**
  - Botones `rounded-xl`, borde sólido del color de la rama, fondo `--surface-chat` en estado activo/seleccionado.
  - Mantener `focus-visible:outline-accent` existente; sin sombra difusa (como mucho una sombra corta editorial, 1-2px).
- **Worker sugerido:** `/cc` (usa tokens nuevos, debe preservar accesibilidad de foco).
- **Criterio de aceptación:** `npx tsc --noEmit && npm run lint` en verde; estados idle/hover/selected/focus verificados a mano.

## TASK-008 [T1] — Panel de resultado como "ventana de chat"
- **Objetivo:** Dar al paso 3 (servicio + outcomes + CTA) un marco visual tipo ventana de chat, reforzando el CTA de WhatsApp.
- **Scope permitido:**
  - `src/modules/diagnostic/components/DiagnosticSection.tsx`
- **Requisitos:**
  - Envolver el bloque de resultado en contenedor `rounded-2xl` con borde + `bg-[--surface-chat]` (sin gradiente).
  - CTA de WhatsApp conserva `bg-cta`; sumarle borde sutil del color de la rama activa en vez de sombra/gradiente nuevo.
- **Worker sugerido:** `/cc` (jerarquía visual del CTA que "vende").
- **Criterio de aceptación:** `npm run build` en verde; CLS = 0 al transicionar entre pasos (ya usa `AnimatePresence`, no agregar animación de layout nueva).

## TASK-009 [T2] — Alinear cards y modales al nuevo sistema de color
- **Objetivo:** Que `ProjectCard`, `SampleBand` y los modales no queden desparejos frente al wizard restyleado.
- **Scope permitido:**
  - `src/modules/diagnostic/components/ProjectCard.tsx`
  - `src/modules/diagnostic/components/SampleBand.tsx`
  - `src/modules/diagnostic/components/CaseModal.tsx`
  - `src/modules/diagnostic/components/InquiryModal.tsx`
- **Requisitos:**
  - Reusar los tokens de TASK-006 (borde de color de rama donde aplique, `--surface-chat` en modales).
  - No introducir badges nuevos ni sombras difusas.
- **Worker sugerido:** `/oc` (aplicación mecánica de tokens ya decididos en TASK-006/007/008).
- **Criterio de aceptación:** `npx tsc --noEmit && npm run lint && npm run build` en exit code 0.
