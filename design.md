<!-- Hallmark · pre-emit critique: P4 H4 E4 S4 R4 V4 · genre: atmospheric · macrostructure: Workbench (diagnostic decision-tree variant) · theme: custom (vibe: precise, reserved, cinematic) · nav: N1a (2 destinations + locale, justified) · footer: Ft5 Statement -->

# Design — flp-dev

Locked design system. Future Hallmark runs read this file first; pages defer to it. The film-frame background was retired on 2026-12-06 and replaced the same day by a single muted looping video with scroll parallax: palette, type and structure still carry the atmosphere. As of 2026-12-22 the home leads with a commercial Hero and an interactive business-need diagnostic (`#diagnostico`) instead of a static work grid; the original work plates remain as selectable cases inside the tree and in `/portfolio`.

## System

- Genre · atmospheric (dark canvas, restrained motion)
- Macrostructure · Workbench (diagnostic decision tree first, capabilities as a numbered index, methodology as a rail, statement footer)
- Theme · custom (vibe: "precise, reserved, cinematic")
- Axes · dark (L < 30%) / geometric-grotesk-sans / cool-blue accent
- Anchor · `#3B82F6` = `oklch(62.3% 0.188 260)`
- Nav · N1a (wordmark + 2 destinations: Diagnóstico / Quién soy + `ES | EN | PT`) · Footer · Ft5 Statement + white logo
- i18n · `Locale = 'es' | 'en' | 'pt'`, React context + `localStorage`, `<html lang>` (`pt-BR`); whole site translated, no `/[locale]` routes
- One action · resolver el dolor de negocio elegido → WhatsApp, presupuesto o muestra conceptual

## Tokens (canonical · `src/app/globals.css`)

```css
:root {
  --canvas:            #060607;
  --surface:           #0B0B0E;
  --surface-2:         #101014;
  --surface-input:     #070709;

  --ink:               #F4F4F6;
  --ink-2:             #D4D4D8;
  --ink-3:             #A1A1AA;
  --ink-4:             #8E8E98;

  --rule:              rgba(255, 255, 255, 0.085);
  --rule-strong:       rgba(255, 255, 255, 0.16);

  --accent:            #3B82F6;
  --accent-hover:      #2D6EDE;
  --accent-soft:       #93C5FD;
  --accent-ink:        #060607;
  --cta:               #2563EB;  /* AA 5.17:1 con blanco */
  --cta-hover:         #1D4ED8;  /* AA 6.7:1 con blanco */

  --font-display: var(--font-display-loaded), sans-serif;
  --font-sans:    var(--font-sans-loaded), sans-serif;
  --font-mono:    var(--font-mono-loaded), monospace;
}
```

`next/font` injects the `*-loaded` variables; `@theme inline` maps the same names to Tailwind utilities (`bg-canvas`, `text-ink-3`, `border-rule`, `bg-cta`). Components consume tokens; no raw hex.

## Typography

Three committed faces: Plus Jakarta Sans (display), DM Sans (body), JetBrains Mono (labels, numbers, technical metadata). Display is roman only. Hero H1 statement `clamp(2.4rem, 5.5vw, 4.75rem)` at `-0.035em` (display XL, only the home Hero); secondary H1 ≤ `3.5rem`; footer headline `h2` ≤ `2.25rem`; section H2 `3xl/4xl`; body 15–16px with 45–75 characters per line. Mono is reserved for indices, data, status badges and field labels — **one decorative eyebrow per page** (the Hero); never above every section.

## Layout

- One 1200px container, 4-pt spacing, hairline rules (`--rule`) instead of floating shadows.

## Depth & texture (cartelera)

- 3D depth is CSS-only: stacked-paper layers (`.poster-stack`, two offset `--surface-2` sheets), soft tilt (`.poster-tilt`, ≤2.5° rotate, `@media (hover:hover)` + `prefers-reduced-motion: no-preference` only), and inset hairline highlight (`.poster-highlight`). No diffuse shadows, no WebGL.
- Textures: grain via inline SVG `feTurbulence` (`.texture-grain`, ~4%) and a 1px dot grid (`.texture-dots`). Patterns, not decorative gradients.
- Branch accents (`--branch-vender/ordenar/presencia/alcance`, consumed via `BRANCH_TOKENS` in `decisionTree.ts`): ≤10% area — 2px side stripe, selected chip, kicker text, and an 8% `color-mix` wash on the service poster. **Never** on CTA borders or backgrounds; CTAs stay `bg-cta`.
- Home order: Hero (`#inicio`) · `#diagnostico` · `#sobre-mi` (final Spec 02 position; en tránsito desde TASK-004) · `#servicios` · `#metodologia` · `#contacto` · Footer.
- Section heads stack vertically (headline above explainer); no split header with a small paragraph floating in the right column.
- Diagnostic: Level 1 (4 pain branches + `custom`) → Level 2 (3 sub-options) → service copy, outcomes, filtered project plates and 3 contextual actions + `#muestra-ig`. `layoutId` indicators, `AnimatePresence mode="wait"`, GPU-only transforms.
- Capabilities are a list, not a card grid; methodology pairs a rail with one sticky panel.

## CTA voice

- Primary · `--cta` fill, white text, 8px radius, verb + object. Accent ≤10% of surface.
- Secondary · outline or text link + arrow; never a second filled button in the same fold.
- Copy is fixed by Specs 01–03 in ES (`Decime qué necesitás`, `Hablar por WhatsApp`, `Pedir presupuesto / Enviar consulta`, `Quiero mi muestra`) with natural EN/PT equivalents; multiple contact intents coexist by spec decision.
- Configurable channel placeholders `[WHATSAPP_NUMBER]`, `[CONTACT_ENDPOINT]`, `[EMAIL]` live in `src/data/config/contact.ts` and coexist with the real channels (`5493765402968`, `francolp.dev@gmail.com`) in `ContactSection`, `WhatsAppFloat` and `ProjectModal`. `submitInquiry` never fakes delivery while `[CONTACT_ENDPOINT]` is unconfigured.

## Motion stance

- One reveal primitive: 10px `transform` stagger (`0.45s`, `[0.22, 1, 0.36, 1]`), no opacity gating on Hero text so H1 and CTAs are legible on first paint; `layoutId` for locale and diagnostic tabs.
- One ambient layer (`src/shared/motion/ParallaxVideoBackground.tsx`): `public/dune-bw-bg.mp4`, 20 s palindrome loop, 720×1280, no audio track, ~1.9 MB, with `dune-bw-bg-poster.webp` as instant paint. Fixed at `z-0` behind `main`/`footer` (`z-10`), `object-cover`, `--canvas` scrim at 88% plus a vertical gradient (70% top → 80% bottom) so ink contrast is untouched.
- Parallax is transform-only: global `scrollYProgress` → `y` from -6% to 6% with `scale: 1.15` so edges never show. No `<video>` `currentTime` scrubbing, no frame-sequence canvas, no layout-property animation. Playback pauses on hidden tabs.
- `prefers-reduced-motion` · no reveal, no parallax, no autoplay: the poster holds as a static background (`preload="none"`). Instant state changes elsewhere.

## Content honesty

- Real client cases (`Origen Mates`, `Troyanas`, `AM Performance`, `Enve Solutions`) use their actual screenshots and business-facing problem/solution/impact; conceptual cases carry the `Prototipo funcional` label and never invent metrics.
- No invented testimonials, no fabricated browser chrome, no fake URLs.
- Real conversion paths: `mailto:francolp.dev@gmail.com` and WhatsApp `5493765402968` on legacy sections; the diagnostic's new CTAs await `[WHATSAPP_NUMBER]` / `[CONTACT_ENDPOINT]` / `[EMAIL]`.

## Notes

- Identity preserved: the shipped `next/font` faces and `#3B82F6` stay. Treat any swap as an explicit departure, not a polish task.
- Naming is unified on "flp-dev"; "Kadro" survives only as an anti-reference.
- The `/frames` sequence, `/motion` shape assets and the synthetic capture player are removed; do not reintroduce them without a new design decision. The 2026-12-06 review chose one muted mp4 over 72 webp frames: ~10× less decoded memory and one request instead of 72 for the same ambient effect.
