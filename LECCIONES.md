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
