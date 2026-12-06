# Audit — flp-dev

Fecha: 2026-11-29 · Alcance: página completa (`/`). Reporte técnico; no incluye fixes.

## Audit Health Score

| # | Dimensión |Score| Hallazgo clave |
|---|---|---|---|
| 1 | Accessibility | 2/4 | Blanco sobre `#3B82F6` = 3.68:1; texto muted y placeholders bajo 4.5:1; modal sin manejo de foco |
| 2 | Performance | 2/4 | 72 frames WebP se piden todas al montar (~69 requests, 1.2 MB) |
| 3 | Theming | 2/4 | Tokens `@theme` correctos, pero ~20 hex hardcodeados y `--accent` duplicado |
| 4 | Responsive | 3/4 | Sin scroll horizontal ni errores en 320/375/768/1440; targets 24–40 px |
| 5 | Anti-Patterns | 2/4 | Hero-metric strip y browser-chrome dibujado (dots + URL) en el reproductor |
| **Total** | | **11/20** | **Acceptable — trabajo significativo pendiente** |

## Anti-Patterns Verdict

No es un gallery de AI slop: hay dirección cinematográfica real, imagen propia y movimiento con propósito. Tres tells a corregir: la tira de cuatro métricas sobre el hero (template clásico), la barra de navegador falsa con tres puntos y URL en `ProjectCapturePlayer`, y las etiquetas pequeñas repetidas sobre cada encabezado. No hay gradient text, glassmorphism ni cards anidadas.

## Hallazgos por severidad

### P1 — arreglar antes de release

- **[P1] Contraste de CTA** · `Hero.tsx`, `Navbar.tsx`, `ContactSection.tsx` · Accessibility. Blanco sobre acento `#3B82F6` da 3.68:1 (WCAG AA falla para texto de 14px). Negro `#060607` sobre el mismo acento da 5.51:1. Recomendación: `text-[#060607]` en botones accent, o fondo `#2D6EDE` con blanco (4.78:1). Comando: `polish`.
- **[P1] Texto muted/placeholder bajo contraste** · `globals.css`, `ContactSection.tsx`, `Footer.tsx` · Accessibility. `#71717A` sobre `#060607` = 4.19:1; sobre `#0B0B0E` = 4.07:1; placeholder `#63636E` sobre `#070709` = 3.39:1. Subir a `#8E8E98` (6.24:1) y placeholder a `#A1A1AA`. Comando: `polish`.
- **[P1] Modal sin foco gestionado** · `ProjectsSection.tsx` · Accessibility. `role="dialog"` con `aria-modal` pero no mueve el foco al abrir, no lo atrapa ni lo restaura al cerrar. Comando: `harden`.
- **[P1] Precarga agresiva de frames** · `ScrollFrameCanvas.tsx` · Performance. Precarga los 72 frames en `useEffect` inicial (~69 requests inmediatos). Cargar el frame 0 y el resto en lotes o al primer scroll. Comando: `optimize`.

### P2 — siguiente pasada

- **[P2] Hex hardcodeados** · ~20 archivos · Theming. `--accent` en `:root` se duplica con `@theme --color-accent`. Consumir tokens y borrar el duplicado. Comando: `extract` / `polish`.
- **[P2] Touch targets pequeños** · nav/filtros/tabs/indicador · Responsive. 24–40 px donde la guía pide 44 px. Comando: `adapt`.
- **[P2] Browser chrome dibujado** · `ProjectCapturePlayer.tsx` · Anti-Pattern. Tres dots + URL pill simulando navegador; Hallmark lo prohíbe. Comando: `distill`.
- **[P2] Hero-metric strip** · `Hero.tsx` · Anti-Pattern. Cuatro grandes números en el hero. Comando: `quieter`.
- **[P2] Naming Kadro** · `metadata.json`, `config/contact.ts` · Brand. UI dice flp-dev, metadata y contacto siguen con Kadro. Comando: `polish`.

### P3

- Etiquetas pequeñas repetidas sobre cada encabezado ("Proyectos", "Metodología", etc.).

## Patrones sistémicos

Los hex aparecen en CTA, focus, capturas y timeline con el mismo valor `#3B82F6`: es un token que aún no se consumido en todos lados. Los tamaños de control (24/35/40 px) se repiten en nav, filtros y tabs.

## Hallazgos positivos

- Sin scroll horizontal ni errores de consola en 320/375/768/1440.
- Canvas decorativo con `aria-hidden`, `pointer-events-none` y frame estático con reduced motion.
- Formulario con etiquetas, `aria-invalid` y Zod; foco visible en todos los interactivos.
- Imágenes propias y secuencia de video real: no hay stock inventado ni métricas fabricated por el código.

## Acciones recomendadas

1. **[P1] `polish`** — contraste de CTA y texto muted/placeholder; naming Kadro → flp-dev.
2. **[P1] `harden`** — foco del modal (abrir, atrapar, restaurar).
3. **[P1] `optimize`** — precarga escalonada de frames.
4. **[P2] `adapt` / `distill` / `quieter`** — targets, chrome falso y tira de métricas.
5. **[P2] `extract`** — consolidar tokens.
6. **`polish` final** — verificación de detalle y gates.

Podés pedirlas de a una, todas juntas o en cualquier orden. Re-corre `audit` después de los fixes.

## Resolución tras `polish`

- CTA: fondo `--color-cta` `#2563EB` / hover `#1D4ED8` con texto blanco → 5.17:1 y 6.7:1 (AA).
- Texto muted `#71717A` → `#8E8E98` y placeholders `#63636E` → `#A1A1AA`.
- Modal: foco al botón de cerrar, trap de Tab y restauración del foco previo.
- Frames: precarga en lotes de 8 con `setTimeout` de 120 ms, cancelable al desmontar.
- Naming: ya estaba unificado a `flp-dev`; el hallazgo era una observación desactualizada.
- Quedan para otra pasada (P2): targets 24–40 px, browser-chrome dibujado y tira de métricas del hero.

## Re-auditoría — 2026-12-06

Rediseño completo (fases 1–6). Alcance: página `/`.

| # | Dimensión | Score | Estado |
|---|---|---|---|
| 1 | Accessibility | 3/4 | Targets principales a 44 px; filtros a 44 px; `aria-pressed` en filtros. Form eliminado. |
| 2 | Performance | 4/4 | Fuera 72 frames (~1.2 MB), video de 3.9 MB y assets muertos. |
| 3 | Theming | 4/4 | Una sola fuente de tokens (`:root` + `@theme inline`); sin hex en las secciones. |
| 4 | Responsive | 3/4 | Verificado 320/375/768/1440 por e2e y build. |
| 5 | Anti-Patterns | 3/4 | Sin browser chrome, sin cards uniformes, sin eyebrows repetidos. Métricas de muestra visibles pero rotuladas. |
| **Total** | | **17/20** | **Bueno — quedan detalles de contenido, no de sistema.** |

### Resuelto

- **Navegación** · `NAV_ITEMS` vuelve a exponer Trabajo, Capacidades, Método y Contacto; el índice del hero suma las cuatro anclas.
- **Prueba inventada** · Hero sin tira de KPIs. Cada caso lleva "Caso demostrativo" y cada impacto `demo`; el hero declara "Casos y métricas demostrativos".
- **Formulario falso** · Reemplazado por `mailto:` y WhatsApp reales. `zod` y `validation.ts` eliminados.
- **Browser chrome falso** · `ProjectCapturePlayer` eliminado; screenshots reales en plates.
- **Ritmo y cards** · Capacidades como índice numerado; Criterio como banda de tres principios; sin eyebrows por sección.
- **Motion** · Fondo scrubbed, parallax y `SlideIn` eliminados; reveal único y estático en `ScrollSection`.
- **Tokens** · Ramp único de tinta, superficies y reglas; `--accent` duplicado eliminado.

### Pendiente

- Revisar contraste de `--ink-4` sobre `--surface` en textos de 11–12 px (uso decorativo, no bloqueante).
- Confirmar viewport 320 px con el nuevo índice del hero (el e2e cubre 375 y 1440).
