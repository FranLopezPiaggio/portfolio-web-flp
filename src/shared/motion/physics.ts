export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 280,
  damping: 30,
  mass: 0.8,
} as const;

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DUR = { fast: 0.18, base: 0.24, slow: 0.45 } as const;
