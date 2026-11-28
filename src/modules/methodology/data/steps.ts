export interface MethodologyStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  clientRole: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01.',
    title: 'Descubrimiento',
    duration: 'Semanas 1 – 2',
    summary: 'Entendemos el negocio, auditamos sistemas actuales y fijamos métricas claras.',
    deliverables: [
      'Alcance funcional y mapa de integraciones',
      'Plan de hitos con cronograma cerrado',
    ],
    clientRole: 'Dos sesiones con referentes de negocio y tecnología.',
  },
  {
    number: '02.',
    title: 'Arquitectura y prototipo',
    duration: 'Semanas 3 – 4',
    summary: 'Definimos modelo de datos, contratos de API y flujos clave antes de programar.',
    deliverables: [
      'Diseño de arquitectura cloud y seguridad',
      'Prototipo navegable validado',
    ],
    clientRole: 'Validación temprana del prototipo y la arquitectura.',
  },
  {
    number: '03.',
    title: 'Desarrollo iterativo',
    duration: 'Semanas 5 – 12',
    summary: 'Entregas funcionales cada dos semanas con pruebas automatizadas desde el inicio.',
    deliverables: [
      'Versiones quincenales en entorno de pruebas',
      'Pruebas unitarias e integración continua',
    ],
    clientRole: 'Revisión quincenal de 45 minutos sobre avances reales.',
  },
  {
    number: '04.',
    title: 'Pruebas y despliegue',
    duration: 'Semanas 13 – 14',
    summary: 'Validamos rendimiento bajo carga y pasamos a producción sin interrupciones.',
    deliverables: [
      'Pruebas de estrés y tableros de observabilidad',
      'Salida gradual con plan de reversión',
    ],
    clientRole: 'Acompañamiento en el lanzamiento y capacitación.',
  },
  {
    number: '05.',
    title: 'Escalamiento continuo',
    duration: 'Post-lanzamiento',
    summary: 'Monitoreo activo, mejoras basadas en uso real y transferencia a su equipo.',
    deliverables: [
      'Soporte con SLA y monitoreo 24/7',
      'Hoja de ruta evolutiva y documentación viva',
    ],
    clientRole: 'Seguimiento mensual de métricas y prioridades.',
  },
];
