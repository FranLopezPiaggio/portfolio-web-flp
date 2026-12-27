# LECCIONES — portfolio-flp

## 2026-11-27 · F0/F1 migración Vite → Next · lección

**Qué pasó:** `next build` reescribió `tsconfig.json` solo (`strict: false`, `.next/dev/types/**/*.ts`) y Turbopack avisó que ignoraba el lockfile por resolver la raíz fuera del repo. Además, mapear `next/font` a los mismos nombres de los tokens de `@theme` habría creado una autorreferencia (`--font-display: var(--font-display)`).

**Por qué:** Next 16 gestiona su propio tsconfig y la raíz de Turbopack; y en Tailwind v4 los `@theme` son la definición de la utility, no un alias libre.

**Regla nueva:**
- Dejar que Next reconfigure `tsconfig.json` y commitear el resultado; no revertir sus cambios.
- Variables de `next/font` con sufijo `-loaded` y `@theme` apuntando a ellas (nunca el mismo nombre).
- `turbopack.root: process.cwd()` en projects migrados desde Vite para evitar el warning del lockfile.

## 2026-11-27 · F2/F3 extracción de módulos · lección

**Qué pasó:** Al partir `App.tsx` en módulos, `tsc` falló por un barrel de `methodology` que aún no existía y por un handler interno de `Navbar` que seguía tipado como `string` mientras la prop ya usaba `SectionId`.

**Por qué:** Los imports por alias `@/modules/<dominio>` requieren el `index.ts` antes de cambiar los consumers, y estrechar el tipo de una prop no propaga automáticamente a las funciones locales que la consumen.

**Regla nueva:**
- Crear el `index.ts` del módulo en la misma tarea en que se cambian sus imports externos.
- Al estrechar un tipo en una interfaz de props, revisar también los handlers internos del componente.

## 2026-11-27 · F5 formulario con Zod · lección

**Qué pasó:** Se reemplazó la validación manual del formulario por `contactSchema.safeParse(form)` conservando los tres mensajes originales en español y el `aria-invalid` por campo.

**Por qué:** En Zod 4, `.trim()` se aplica antes que `.min()`/`.regex()`, y `issue.path[0]` permite mapear cada issue al campo sin tocar la UI.

**Regla nueva:**
- Los esquemas Zod viven en el módulo (`validation.ts`), no dentro del componente; el componente solo consume `validateContact`.
- Al migrar validación manual, comparar los mensajes de error uno a uno para no cambiar la UX.

## 2026-11-27 · F6 Gherkin con playwright-bdd · lección

**Qué pasó:** `playwright-bdd@9` ya no exporta `Given/When/Then` ni `defineBDDConfig`: usa `createBdd()` y `defineBddConfig`, con CLI `bddgen`. Los placeholders `{string}` llegan como argumentos posicionales después de los fixtures, no dentro de ellos. Además Playwright 1.65 necesita chromium 1255 y el caché tenía 1243.

**Por qué:** La librería cambió su API mayor y los browsers de Playwright versionan junto al paquete; los ejemplos anteriores a v9 inducen a error.

**Regla nueva:**
- Verificar los exports reales en `node_modules/<pkg>/dist/index.d.ts` antes de escribir steps con una versión mayor nueva.
- Steps cucumber-style: `async ({ page }, arg: string) => ...`.
- Correr `npx playwright install chromium` tras actualizar `@playwright/test`; CI siempre con `npx playwright install --with-deps chromium`.

## 2026-11-27 · Scroll motion / parallax · lección

**Qué pasó:** Se aplicó la guía `.agents/gu_a_de_implementaci_n_scroll_motion_para_agentes_ai.md`: `MotionProvider`, `SlideIn`, `ParallaxSection` y `GlobalParallaxBackground` en `shared/motion/`; el Navbar dejó el `addEventListener('scroll')` + `useState` por `useMotionValueEvent` sobre `useScroll`; el background pasó a `next/image` y `body` a `overflow-x: clip`.

**Por qué:** Los wrappers cliente permiten animar sin convertir `page.tsx`/`layout.tsx` en client, y las MotionValue evitan re-renders por scroll; `overflow-x: hidden` rompe `sticky`.

**Regla nueva:**
- Animación en wrappers pequeños con `children`; el contenido de negocio sigue siendo Server Component.
- Estado derivado del scroll vía `useMotionValueEvent(scrollY, 'change', ...)`, con guard para no re-renderizar si no cruzó el umbral.
- Todo contenedor de elementos animados lleva `overflow-x-clip`; verificar con un escenario Gherkin que `window.scrollX` siga en 0 a 375px y 1440px.

## 2026-11-28 · Fondo por frames (enfoque B) · lección

**Qué pasó:** Se adoptó `ScrollFrameCanvas` con 72 frames WebP generados desde un JPG estático mediante `zoompan`; `page.tsx` volvió a ser Server Component pasando las secciones como `children` de un `AppShell` client; `FluidBackground` quedó como overlays estáticos.

**Por qué:** La spec pide elegir un solo enfoque de fondo y prohíbe `<video>` con `currentTime`; el ffmpeg local no trae `libwebp`, así que la conversión se hizo con Pillow. Los frames como `children` del shell permiten mantener RSC para el contenido de negocio.

**Regla nueva:**
- Antes de generar frames, chequear `ffmpeg -encoders | grep webp`; si falta, exportar PNG y convertir con Pillow (`quality=78, method=5`).
- Verificar que el frame 1 y el último difieren (`ImageChops.difference(...).getbbox()`) para confirmar que el zoompan funcionó.
- Un shell cliente con `children` mantiene `page.tsx` como Server Component; los hooks de navegación viven solo en el shell.

## 2026-11-28 · Parallax con imagen vertical · lección

**Qué pasó:** Se reemplazaron los frames por un pan vertical sobre `dunebwbg.jpg` (736×1308): banda 16:9 de 736×414 desplazada de y=0 a y=894 y escalada a 1280×720. El scrim se cambió a blanco-gris arriba / negro abajo y se quitó el `opacity-70` del canvas.

**Por qué:** Una imagen vertical en un canvas fijo `object-fit: cover` deja franjas vacías; recortar una banda ancha preserva la proporción y el recorrido claro→oscuro se lee como cámara que baja. El scrim anterior apagaba el cielo claro.

**Regla nueva:**
- Para fuentes verticales, generar frames recortando una banda 16:9 y desplazarla; no estirar la imagen al viewport.
- Si el nav cambia (items/labels), actualizar los escenarios Gherkin que referencian esos nombres antes de culpar al código de animación.
- Los e2e con background pesado pueden flakear bajo 4 workers: dar timeout amplio a aserciones de modal.

## 2026-11-28 · Background invisible por z-index negativo · error

**Qué pasó:** Los frames se generaban y el canvas dibujaba pixeles (92,92,92 → 57,57,57), pero la página se veía negra (6,6,7). Causa: `<body>` tenía `bg-[#060607]` opaco y los layers iban en `-z-20`/`-z-10`; el background del body se pinta después de los stacking contexts negativos y los tapa.

**Por qué:** `z-index` negativo no garantiza visibilidad: el background de un ancestro in-flow se pinta por encima de esos children. Los tests DOM/e2e pasaban porque el canvas existía y cargaba los frames; solo fallaba la composición visual.

**Regla nueva:**
- Para fondos fijos, usar `z-0`/`z-[1]` en canvas y scrim, y `relative z-10` en `main` y `footer`; no depender de `-z-*`.
- Verificar backgrounds con evidencia de pixeles: `getImageData()` del canvas **y** `getComputedStyle`/screenshot de la página. Si el canvas pinta pero la página no, es un problema de stacking, no de assets.

## 2026-11-28 · Acento y CTA Hablemos · lección

**Qué pasó:** Se expuso `--color-accent` en `@theme` de Tailwind v4 (`bg-accent`, `outline-accent`) y se reemplazaron los hex hardcodeados solo en CTA y focus; se quitó `Contacto` de `NAV_ITEMS` y se sumó un `<a>` flotante a `wa.me` con el SVG local.

**Por qué:** En Tailwind v4, una variable CSS en `:root` no genera utilities; tienen que declararse bajo `@theme`. El SVG trae sus propios colores verde/blanco, así que va con `unoptimized` sobre un círculo oscuro con borde accent, no sobre fondo azul (chocaría).

**Regla nueva:**
- Tokens de color en `@theme` con prefijo `--color-*`; los hex sueltos quedan solo donde el diseño lo pide.
- SVG local con `next/image`: `unoptimized` + contenedor acorde a sus colores propios.
- Al sacar un item de `NAV_ITEMS`, revisar indicador lateral, footer y escenarios Gherkin que lo referencian.

## 2026-11-28 · Frames desde video MP4 · lección

**Qué pasó:** Se reemplazaron los frames por 72 WebP muestreados de un MP4 de 10 s (24 fps, 240 frames) con `fps=7.2` y `-an`, convertidos de PNG con Pillow. El video quedó fuera del repo vía `.gitignore`.

**Por qué:** La spec prohíbe `<video>` con `currentTime` por tirones en Safari/mobile; muestrear parejo todo el clip conserva la narrativa (cielo → objeto → remolinos) con el mismo presupuesto de frames. El audio no aporta al fondo.

**Regla nueva:**
- Para video → frames: `-an -vf fps=<frames/duracion> -frames:v N`, sin `currentTime` en el cliente.
- Con ffmpeg sin `libwebp`, exportar PNG y convertir con Pillow; verificar que el primero y el último difieran.
- Versionar solo los frames consumidos; el MP4 fuente se ignora.

## 2026-11-29 · Hallmark + Impeccable · lección

**Qué pasó:** Hallmark fijó `design.md` (custom `#3B82F6`, atmosférico) antes de `impeccable teach`; Impeccable reportó `NO_PRODUCT_MD` y bloqueó hasta crear `PRODUCT.md`. El audit dio 11/20 y el polish corrigió CTA, muted, foco del modal y precarga de frames.

**Por qué:** En macOS `design.md` y `DESIGN.md` son el mismo archivo: no pueden coexistir en root. Impeccable necesita PRODUCT.md previo y Stitch DESIGN.md; Hallmark necesita su design.md como dirección canónica.

**Regla nueva:**
- Secuencia: Hallmark → `impeccable teach/init` → `audit` → `polish`. Nunca polish antes de audit.
- En FS case-insensitive, poner `DESIGN.md` de Stitch en `docs/` y dejar `design.md` en root con puntero cruzado.
- Blanco sobre `#3B82F6` falla AA (3.68:1); CTA con `#2563EB`/`#1D4ED8` da 5.17/6.7:1.








## 2026-12-06 · parallax-video-background · lección

**Qué pasó:** Se reemplazó la secuencia de 72 frames webp por un único MP4 muteado en loop palíndromo (20 s, 1,9 MB, sin pista AAC) con parallax por `transform`. El primer intento con `-z-10` habría quedado invisible: el `bg-[#060607]` de `body` pinta después que los descendientes con z-index negativo.

**Por qué:** Para un fondo ambiental con parallax, el scrubbing de frames no aporta efecto extra y cuesta ~150–265 MB de RAM decodificada + 72 requests; el video usa decoder de hardware y un solo `translateY` en GPU. El source no loopea solo (diff media 21,6/255 entre primer y último frame), por eso ida+y vuelta.

**Regla nueva:**
- Fondo fijo detrás del contenido: `z-0` en la capa y `z-10` en `main`/`footer`; nunca `-z-10` mientras `body` tenga background opaco.
- Re-encode de fondos: `-an`, `+faststart`, `noise=alls=3:allf=t+u` para evitar banding en degradados oscuros, y poster webp del primer frame.
- ffmpeg de este entorno no tiene `libwebp`: exportar PNG y convertir con `sharp` (está en node_modules).

## 2026-12-06 · website refinement etapa 1 · error

**Qué pasó:** Un escenario E2E nuevo comprobó que el video conservaba `autoplay` y `preload="auto"` con `prefers-reduced-motion: reduce`. La versión instalada de Motion inicializa `useReducedMotion` con `useState(prefersReducedMotion.current)` y no vuelve a renderizar al cambiar la media query; tras SSR el valor queda en `null` y `!shouldReduceMotion` habilita la reproducción.

**Por qué:** La documentación describe una suscripción activa, pero el código instalado conserva una instantánea. Además, desactivar `autoplay` después de reproducir no pausa el video por sí solo.

**Regla nueva:**
- Resolver la preferencia con la suscripción nativa compartida de `src/shared/motion/useReducedMotion.ts`; habilitar autoplay solo cuando el valor sea exactamente `false` y pausar explícitamente al cambiar a `true`.
- Verificar la implementación de la versión instalada y mantener E2E para `reduce` y `no-preference`; no confiar solo en el contrato documentado del hook.

## ACtualizacion 18 Dic

## Animación & Scroll
- **No duplicar motores de scroll:** si `framer-motion` maneja el parallax y el `layoutId` del modal, no inicializar `ScrollTrigger` sobre los mismos elementos.
- **Sticky vs Hidden:** `overflow-hidden` en un ancestro rompe `position: sticky`. Para prevenir scroll horizontal en secciones con parallax, usar `overflow-x-clip`.

## UX de Proyectos
- **Nunca disparar modales en hover:** rompe el flujo de lectura, genera flickering y no existe en mobile. Hover = micro-feedback visual; Click = modal/página de venta.
- **Separación de audiencias:** el modal de la landing vende (problema + tipo + solución + CTA). Los detalles de stack, tradeoffs y arquitectura van en páginas tipo blog.

## Performance en Next.js
- **CLS cero:** toda card del grid debe declarar `aspect-[16/10]` o `aspect-[4/3]` antes de que cargue la imagen.
- **Modal limpio:** siempre restaurar `document.body.style.overflow` en el cleanup de `useEffect` al cerrar o desmontar el modal.

## 2026-12-18 · Grid real + modal de venta · lección

**Qué pasó:** El modal de proyecto (`fixed inset-0 z-[100]`) abría bien, pero un click en el backdrop no cerraba y `elementFromPoint(4,4)` devolvía el navbar. El overlay vivía dentro de `main` (`relative z-10`), así que su `z-[100]` solo valía dentro del stacking context de `main` y el navbar (`z-50`, hermano de `main`) pintaba encima.

**Por qué:** Un `z-index` alto no atraviesa stacking contexts de ancestros: solo ordena hermanos dentro del mismo contexto.

**Regla nueva:**
- Overlays de viewport completo (`fixed inset-0`) se montan con `createPortal(..., document.body)`; confiar en `z-*` solo dentro de un mismo stacking context.
- Al capturar screenshots de un sitio en `next dev`, remover el indicador (`nextjs-portal`) vía JS antes del screenshot para no ensuciar el asset.

## 2026-12-22 · TASK-001 cimiento i18n + BrandLogo · error

**Qué pasó:** `eslint` falló con `react-hooks/set-state-in-effect` al leer `localStorage` y hacer `setState` dentro de un `useEffect` en `I18nProvider`. Además, los SVG de `public/svgs/` tenían `viewBox="0 0 1080 1350"` con el wordmark ocupando solo `362 649 352 76`, por lo que renderizaban diminutos en la navbar.

**Por qué:** La regla de React 19 prohíbe actualizaciones síncronas de estado en effects, y el arte exportado conserva un canvas vertical con mucho espacio vacío alrededor del path.

**Regla nueva:**
- Preferencia persistida del usuario (locale, tema): `useSyncExternalStore` con `getServerSnapshot` = default, `subscribe` a `storage` y `notify()` local; nunca `setState` en el effect de hidratación.
- Antes de usar un SVG exportado, medir `getBBox()` del `<g>` y recortar `viewBox` al contenido para que el tamaño renderizado sea predecible.

## 2026-12-22 · TASK-002 Hero/Navbar + i18n home · error

**Qué pasó:** El escenario E2E de cambio de idioma falló en PT: el `aria-label` pasó a `Navegação principal` y el locator con regex `/Navegación principal|Main navigation/` no lo encontró, aunque el Hero ya estaba en portugués.

**Por qué:** Al traducir también los `aria-label` y `role="group"`, los selectores accesibles cambian de idioma junto con la UI; PT usa `ç` y no coincide con el literal ES.

**Regla nueva:**
- Al internacionalizar `aria-label`, actualizar los locators E2E con regex insensible a mayúsculas que cubra las tres variantes (ES/EN/PT) en lugar de strings exactos en español.
- Con i18n por contexto cliente, las secciones estáticas que antes eran Server Components deben volverse `'use client'` hoja; los datos siguen en módulos tipados `LocalizedText` fuera de los componentes.

## 2026-12-22 · TASK-003 árbol de diagnóstico · error

**Qué pasó:** `bddgen` falló con `Multiple definitions matched scenario step` porque `diagnostic.steps.ts` definió `el caso {string} está visible`, igual que `ai.steps.ts`. Además, un escenario de la home seguía buscando `#proyectos` después de reemplazar la grilla por `#diagnostico`.

**Por qué:** `playwright-bdd` comparte un registro global de step definitions entre todos los features; dos módulos con frases genéricas colisionan aunque pertenezcan a dominios distintos.

**Regla nueva:**
- Prefijar o calificar los steps nuevos con su dominio (`el proyecto del diagnóstico ...`, `el diálogo del caso ...`) para evitar colisiones con `ai.steps.ts` y `projects.steps.ts`.
- Al reemplazar una sección de la home, revisar los features que referencian su `id`, no solo los del módulo nuevo.

## 2026-12-23 · pasada conjunta de audits (Hallmark / impeccable / taste-skill) · lección

**Qué pasó:** Los tres audits coincidieron en drift de `design.md`, densidad de eyebrows, split-headers heredados, 7 hex sueltos fuera de tokens, halo azul del botón flotante y 14–16 targets <44 px. La corrección conjunta dejó 0 literales de color fuera de `globals.css`, `overflow-x: clip` en `html` + `body`, todos los targets ≥44×44 px y contraste mínimo 5.17:1.

**Por qué:** `design.md` era la fuente de verdad de un sistema anterior (Workbench / N1b / sin formularios) y los cambios de Specs 01–03 no la actualizaron; los componentes nuevos heredaron labels mono de las secciones viejas.

**Regla nueva:**
- Toda spec que cambie estructura, nav o canales de conversión debe actualizar `design.md` y su stamp Hallmark en la misma tarea; si no, el siguiente audit marca `design-system drift` / `stamp lies` como critical.
- Preferir `transform`-only en la entrada del Hero (sin `opacity: 0`) para no retrasar la legibilidad de subtítulo y CTAs; `pt-24 pb-32` cumple el tope de padding superior y la regla de padding inferior ≥1.3× superior.

## 2026-12-23 · unslop T1-T3 (badges, grillas, dashes) · lección

**Qué pasó:** Los badges `Caso real` / `Ver caso` estaban superpuestos a las capturas reales y el selector de diagnóstico usaba dos grillas de cajas con borde (4 + 3). Además quedaban em/en dashes en `decisionTree.ts`, `steps.ts` y los `title` de metadata de rutas secundarias. Un cambio externo en paralelo actualizó el email a `francolp.dev@gmail.com` y dejó un locator viejo en `contact.steps.ts`.

**Por qué:** Superponer chips a fotos y convertir cada elección en tiles con borde son los dos *tells* visuales más repetidos en portfolios generados; los guiones largos en copy y títulos del browser delatan el mismo patrón en texto.

**Regla nueva:**
- Etiquetas de honestidad (`Caso real`, `Prototipo funcional`) van **fuera** de la imagen, como caption junto al título; las opciones interactivas se resuelven con rail tipográfico + hairlines y `layoutId`, no con grillas de cajas.
- La regla de "cero em/en dash" alcanza también los `title` de `metadata` en todas las rutas, no solo el copy visible; usar ` | ` en títulos y `-` en rangos.
- Si aparecen cambios externos en el working tree, verificar que sus features E2E y locators queden consistentes antes de declarar gates verdes.

## 2026-12-23 · unslop T4-T7 (punto medio, buzzword, secundarias, ritmo) · lección

**Qué pasó:** Quedaban tiras de ubicación con dos `·` por línea (`Buenos Aires · Madrid · Remoto`), índices `01 · tipo`, un *streamline operations* en la traducción EN, metadata vieja de "soluciones escalables", eyebrows y split-headers en `/portfolio`, `/blog` y `/ai-integrations`, y un `ScrollSection` con padding idéntico para todas las secciones.

**Por qué:** Los cambios de scope parcial dejan islas del sistema anterior; la repetición exacta de padding y divisores produce el ritmo mecánico que delata un template.

**Regla nueva:**
- Máximo un `·` por línea y ninguna tira decorativa de ciudades; la base real va sola (`Buenos Aires / Remoto`).
- Al podar eyebrows o split-headers en la home, hacer el mismo pase en las rutas secundarias en la misma tarea para no convivir dos lenguajes visuales.
- `ScrollSection` expone `rhythm: default | tight | airy` y `divider?: boolean`; la home alterna `tight (sin rule)` → `default` → `airy` → `default` → `tight`.

## 2026-12-24 · ub-mode P1 unificar focus trap · lección

**Qué pasó:** `crapper --no-coverage` marcó `ProjectModal` con CC 21 (el pico del proyecto), mientras `CaseModal` e `InquiryModal` usaban `useModalFocus` (CC 12). `ProjectModal` tenía el mismo efecto de Escape/Tab/body-overflow/restauración de foco copiado inline; al pasar al hook con `returnFocusTo?`, su CC bajó a 9 y el total de ambos bajó de 33 a 23. `dryer` no detectó esta duplicación porque compara funciones completas, no bloques dentro de un `useEffect`.

**Por qué:** Una decisión (el comportamiento de foco y teclado de los modales) estaba en dos lugares; los umbrales de `dryer` sobre funciones enteras no ven duplicados locales dentro de componentes grandes. Con `CRAP = CC²(1-cov)³ + CC`, toda función con CC ≥ 10 no puede llegar a CRAP < 10 ni con 100 % de cobertura.

**Regla nueva:**
- Todo modal nuevo consume `useModalFocus`; si necesita devolver el foco a un trigger concreto, pasa `returnFocusTo` en vez de reimplementar el efecto.
- Para auditar duplicación, cruzar `dryer` con los CC altos de `crapper`: los bloques repetidos dentro de componentes grandes no aparecen en `dry.edn`.
- Antes de pedir más tests para bajar CRAP, reducir CC por debajo de 10.

## 2026-12-24 · Neon + Better Auth · lección

**Qué pasó:** `neon init/deploy` dejó Neon Auth (Managed Better Auth) con el SDK `@neon/auth` en Next 16 (`proxy.ts`, `auth.handler()`, `createNeonAuth`). Dos trampas: (1) instanciar `createNeonAuth` a nivel de módulo hacía fallar `next build` en CI sin `.env.local` (el módulo de `proxy.ts` y `/admin` se evalúan en build); (2) el matcher catch-all recomendado por la doc protegía también `/images/*`, `/dune-bw-bg.mp4` y `/svgs/*`, redirigiendo assets a login para anónimos.

**Por qué:** El build de Next evalúa los módulos de ruta/proxy, y `createNeonAuth` valida el secreto al construirse; el middleware de Neon Auth protege todo lo que no esté en `publicRoutes` sin distinguir assets.

**Regla nueva:**
- En `src/lib/auth/server.ts` la instancia se crea perezosa (`getAuth()`); el proxy y los handlers la resuelven por request. Sin env: build OK, sitio público 200, `/admin` redirige a login; los handlers tiran error (fail closed).
- El matcher de `src/proxy.ts` excluye extensiones de archivo (`.*\\..*`) además de `_next/static`, `_next/image` y `favicon.ico`; al sumar rutas públicas, agregarlas a `publicRoutes` y a `PUBLIC_ROUTES`.

## 2026-12-26 · Cartelera depth CSS-only · lección

**Qué pasó:** TASK-020/021 convirtió el wizard del diagnóstico en cartelera con profundidad 3D solo CSS. Dos trampas: (1) `DIAGNOSTIC_COPY` termina en `satisfies Record<string, LocalizedText>` — cualquier propiedad nueva que no sea `{es,en,pt}` (arrays de pasos, por ejemplo) rompe el typecheck en la definición, no en el uso; (2) los pseudo-elementos de `.poster-stack` con `z-index:-1` pueden pintarse por detrás del fondo del ancestro si nadie crea stacking context — el wrapper necesita `isolation: isolate` (`isolate` en Tailwind).

**Por qué:** el `satisfies` valida la forma completa del objeto literal en el lugar de la definición; y sin stacking context, el `z-index` negativo se pinta por debajo del background del primer ancestro que pinte uno.

**Regla nueva:**
- Copy i18n: si una pieza de copy no es `LocalizedText` (listas, arrays), va en un export propio junto al objeto `satisfies`, nunca dentro.
- Depth CSS-only: `.poster-stack` siempre junto a `isolate`; el tilt va en `@media (hover:hover) and (prefers-reduced-motion: no-preference)`; profundidad sin sombras difusas = capas apiladas + inset hairline + texturas (grain feTurbulence, dot-grid).
- Color de rama: solo vía `BRANCH_TOKENS` (var de tokens documentados en globals.css); franja 2px + chip + kicker + wash `color-mix` al 8%; nunca en bordes de CTA.

## 2026-12-27 · Debugging canvas con refs cruzadas · lección

**Qué pasó:** TASK-015 (GlyphField) parecía "no correr": el canvas quedaba en 300×150 y el rAF no dibujaba. Debugging con markers secuenciales en `window` reveló que el efecto corría pero abortaba en `!section`: el componente tenía su **propio** `useRef` para medir la sección del Hero, un ref que nunca se adjuntaba a nada. El ref del `<section>` de Hero era otro objeto.

**Por qué:** los refs no se comparten entre componentes por cercanía en el árbol; cada `useRef` es un objeto propio. Un efecto que depende del nodo de un componente ajeno y no lo recibe por props queda silenciosamente nulo (el efecto "corre" y sale temprano).

**Regla nueva:**
- Para medir el contenedor donde se monta, usar el propio nodo (`canvas.parentElement`) o recibir la ref por props explícita; nunca declarar un ref local esperando que "conecte" con el markup del padre.
- Método de debugging que funcionó: markers incrementales en `window` (effect counter + refs callback con secuencia attach/detach) y comparar contra el nodo vivo del DOM; en dev, desconfiar de StrictMode (remounts) y validar en build de producción.
