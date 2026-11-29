<!-- Hallmark · pre-emit critique: P4 H4 E5 S4 R4 V4 · genre: atmospheric · macrostructure: Photographic · theme: custom (vibe: precise, reserved, cinematic) · nav: N9 · footer: Ft5 -->

# Design — flp-dev

Locked design system. Future Hallmark runs read this file first; pages defer to it. Amend intentionally; the file is the rule. Actual implementation is mid-transition: the large hero stays until an explicit redesign is approved, so `polish` aligns tokens and details without changing macrostructure.

## System

- Genre · atmospheric
- Macrostructure · Photographic (single dominant image per fold, text as annotation)
- Theme · custom (vibe: "precise, reserved, cinematic")
- Axes · dark (L < 30%) / geometric-grotesk-sans / cool-blue accent
- Anchor · `#3B82F6` = `oklch(62.3% 0.188 260)`

## Tokens (canonical · `tokens.css` is the source of truth)

`src/app/globals.css` is the source of truth until `tokens.css` is added.

```css
:root {
  --color-paper:      oklch(12.3% 0.003 286);  /* #060607 */
  --color-paper-2:    oklch(16.0% 0.006 286);  /* #0D0D10 */
  --color-paper-3:    oklch(18.4% 0.008 286);  /* #121216 */
  --color-ink:        oklch(96.8% 0.003 286);  /* #F4F4F6 */
  --color-ink-2:      oklch(71.2% 0.013 286);  /* #A1A1AA */
  --color-ink-3:      oklch(55.2% 0.014 286);  /* #71717A */
  --color-rule:       oklch(100% 0 0 / 0.085);
  --color-accent:     oklch(62.3% 0.188 260);  /* #3B82F6 */
  --color-accent-hover: oklch(56.0% 0.184 261);/* #2D6EDE */
  --color-cta:        oklch(52.5% 0.196 262);  /* #2563EB · AA 5.17:1 con blanco */
  --color-cta-hover:  oklch(44.5% 0.186 263);  /* #1D4ED8 · AA 6.7:1 con blanco */
  --color-accent-ink: oklch(100% 0 0);
  --color-focus:      var(--color-accent);

  --font-display: "Plus Jakarta Sans", sans-serif;
  --font-body:    "DM Sans", sans-serif;
  --font-mono:    "JetBrains Mono", monospace;

  /* 4-pt scale: --space-3xs … --space-4xl. 1.25 ratio: --text-xs … --text-display. */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast: 180ms;  --dur-base: 240ms;  --dur-slow: 320ms;
  --radius-card: 12px;  --radius-input: 8px;  --radius-pill: 999px;
}
```

## CTA voice

- Primary · `--color-cta` fill (deeper than the brand accent for AA contrast) · 8px radius · `16px 24px` · verb + object ("Hablemos", "Agendar reunión")
- Secondary · ghost text + arrow · same radius · never a second filled button in the same fold
- Accent ≤10% of surface; it is the decision, not the decoration.

## Motion stance

- 1–2 reveal primitives only: `SlideIn` (`x` + `opacity`) and the scroll-scrubbed frame sequence.
- No layout-property animation. No bounce or elastic. `ease-out-quart/quint`.
- Reduced-motion fallback · ≤150 ms opacity crossfade; frame canvas pins to frame 0.

## Exports

Tailwind v4 `@theme` in `src/app/globals.css` (`--color-accent`, `--color-accent-hover`). Ask for "extend design.md with Tailwind exports" to add the full token map.

## Notes

- Identity preserved: shipped `next/font` faces and `#3B82F6` stay. They sit on Impeccable's reflex-reject list, but identity-preservation wins; treat any swap as an explicit departure, not a polish task.
- Naming is unified on "flp-dev" (metadata and contact copy); "Kadro" survives only as an anti-reference.
- No invented metrics, no gradient text, no re-drawn browser chrome in the project capture player.
