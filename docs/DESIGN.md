---
name: flp-dev
description: Portafolio de agencia de software a medida, dirección cinematográfica y precisa.
colors:
  primary: "#3B82F6"
  primary-deep: "#2D6EDE"
  cta: "#2563EB"
  cta-deep: "#1D4ED8"
  neutral-bg: "#060607"
  surface: "#0D0D10"
  surface-elevated: "#121216"
  ink: "#F4F4F6"
  ink-muted: "#A1A1AA"
  ink-faint: "#71717A"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "clamp(2.45rem, 5.4vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0.005em"
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  sm: "8px"
  md: "12px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.cta-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
---

## Overview

Agencia de desarrollo de software a medida. Registro `brand`: el diseño es el producto. La dirección estética canónica vive en [`../design.md`](../design.md) (Hallmark, tema custom anclado en `#3B82F6`). Este documento captura los tokens del código para que las variantes se mantengan on-brand. Nota: en macOS `design.md` y `DESIGN.md` resuelven al mismo archivo, por eso este archivo vive bajo `docs/`.

## Colors

Papel `#060607`, superficies `#0D0D10` / `#121216`, tinta `#F4F4F6` con secundarios `#A1A1AA` y `#71717A`. Acento `#3B82F6` para foco y anillos; CTA usa un azul más profundo (`#2563EB`, hover `#1D4ED8`) para que el texto blanco alcance AA (5.17:1 / 6.7:1). El acento no supera el 10% de la superficie. Fondos de video en WebP con scrim superior claro e inferior oscuro.

## Typography

Tres familias, ya comprometidas en el producto: Plus Jakarta Sans (display), DM Sans (cuerpo), JetBrains Mono (etiquetas técnicas y datos). Escala ~1.25, display con `clamp()` y tracking `-0.03em`. Sin itálicas en titulares. Cuerpo 45–75 caracteres por línea.

## Elevation

Sin sombras flotantes sobre cards: jerarquía por superficie y hairlines `rgba(255,255,255,0.085)`. El botón flotante usa una sola sombra de color accent para separarse del fondo. Cards: borde 1px, radio 12px, fondo `#0B0B0E/85`.

## Components

- `button-primary`: fondo accent, texto blanco, radio 8px, etiqueta verbo + objeto ("Hablemos", "Agendar reunión").
- `button-secondary`: ghost + flecha, mismo radio; nunca un segundo botón relleno en el mismo fold.
- `input`: fondo `#070709`, borde hairline, foco `border-accent`, etiqueta siempre visible, error con `AlertCircle`.
- `nav`: edge-aligned, solo "Servicios" + CTA; indicador lateral de secciones; footer de una línea con statement.
- `whatsapp-float`: círculo 56px abajo a la derecha, ícono SVG local, `aria-label`.

## Do's and Don'ts

- Usar tokens, no hex sueltos en componentes nuevos.
- Respetar `prefers-reduced-motion`: crossfade corto y frame 0 estático.
- No cards SaaS repetidas, no gradient text, no eyebrows en cada sección, no métricas inventadas.
- No cambiar fuentes ni el acento sin una decisión explícita de departura (identity preservation).
- No confundir el naming: el producto es flp-dev, no Kadro.
