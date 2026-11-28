export interface HeroMetric {
  value: string;
  label: string;
}

export const HERO_METRICS: HeroMetric[] = [
  { value: '99,98%', label: 'Disponibilidad en producción' },
  { value: '42+', label: 'Plataformas desplegadas' },
  { value: '< 85 ms', label: 'Latencia p95 en APIs' },
  { value: '3,4x', label: 'Ahorro en tiempo operativo' },
];
