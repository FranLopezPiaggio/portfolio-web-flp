export interface NavItem {
  id: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  span: 'wide' | 'narrow';
}

export type ProjectCategory = 'Todos' | 'Fintech' | 'Logística' | 'Comercio B2B';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  image: string;
  imageCropClass?: string;
  frameUrl: string;
  summary: string;
  keyFunctionality: string;
  solvedProblem: string;
  impactMetric: string;
  stackSummary: string;
  captureType: 'fintech' | 'logistics' | 'health' | 'commerce';
}

export interface MethodologyStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  clientRole: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'metodologia', label: 'Metodología' },
  { id: 'contacto', label: 'Contacto' },
];

export const HERO_METRICS: HeroMetric[] = [
  { value: '99,98%', label: 'Disponibilidad en producción' },
  { value: '42+', label: 'Plataformas desplegadas' },
  { value: '< 85 ms', label: 'Latencia p95 en APIs' },
  { value: '3,4x', label: 'Ahorro en tiempo operativo' },
];

export const AGENCY_PRINCIPLES = [
  {
    title: 'Ingeniería senior directa',
    detail: 'Quienes diseñan la arquitectura son quienes escriben y despliegan el código.',
  },
  {
    title: 'Foco en el negocio',
    detail: 'Priorizamos claridad técnica y resultados medibles sobre tendencias pasajeras.',
  },
  {
    title: 'Escalabilidad real',
    detail: 'Cada sistema nace preparado para multiplicar usuarios y datos sin reescribirse.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Plataformas Web y SaaS',
    description:
      'Aplicaciones web rápidas y multi-tenant pensadas para alta concurrencia y operación continua.',
    span: 'wide',
  },
  {
    number: '02.',
    title: 'Arquitectura Cloud',
    description:
      'Sistemas distribuidos, infraestructura como código y despliegues sin cortes de servicio.',
    span: 'narrow',
  },
  {
    number: '03.',
    title: 'Integración y Legado',
    description:
      'Modernización progresiva de sistemas antiguos y conexión segura con ERPs y bancos.',
    span: 'narrow',
  },
  {
    number: '04.',
    title: 'Ingeniería de Producto',
    description:
      'Interfaces claras para flujos complejos respaldadas por sistemas de componentes reutilizables.',
    span: 'wide',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-treasury',
    title: 'Meridian Treasury',
    client: 'Grupo Meridian',
    category: 'Fintech',
    year: '2026',
    image: '/src/assets/images/project_fintech_ledger_1795820509579.jpg',
    frameUrl: 'treasury.meridian.internal/liquidaciones',
    summary:
      'Plataforma de tesorería y liquidación interbancaria en tiempo real para pagos multimoneda.',
    keyFunctionality:
      'Libro contable inmutable, conciliación automática por lotes y control de liquidez intradía.',
    solvedProblem:
      'Eliminó la conciliación manual entre tres bancos, reduciendo el cierre de 18 horas a 40 segundos.',
    impactMetric: '-96% tiempo de conciliación',
    stackSummary: 'TypeScript · Node.js · PostgreSQL · Kafka · AWS',
    captureType: 'fintech',
  },
  {
    id: 'vianorte-logistica',
    title: 'VíaNorte Orquestador',
    client: 'VíaNorte Carga',
    category: 'Logística',
    year: '2025',
    image: '/src/assets/images/project_logistics_network_1795820511514.jpg',
    frameUrl: 'ops.vianorte.com/despacho',
    summary:
      'Sistema de ruteo dinámico y seguimiento para coordinar más de 1.400 vehículos regionales.',
    keyFunctionality:
      'Reasignación automática ante desvíos, telemetría GPS y consola unificada de despacho.',
    solvedProblem:
      'Reemplazó planillas manuales que generaban trayectos en vacío, sumando 38% más entregas con la misma flota.',
    impactMetric: '+38% capacidad de despacho',
    stackSummary: 'React · Go · PostGIS · Redis · GCP',
    captureType: 'logistics',
  },
  {
    id: 'nucleo-b2b',
    title: 'Núcleo Mayorista B2B',
    client: 'Distribuidora Austral',
    category: 'Comercio B2B',
    year: '2026',
    image: '/src/assets/images/project_b2b_commerce_1795820512040.jpg',
    imageCropClass: 'scale-[1.04]',
    frameUrl: 'b2b.australdistribucion.com/inventario',
    summary:
      'Portal mayorista con inventario sincronizado en tres centros logísticos para 3.200 comercios.',
    keyFunctionality:
      'Reserva instantánea de stock, tarifas por volumen e integración con facturación electrónica.',
    solvedProblem:
      'Evitó caídas en cierres de mes y ventas sin stock, sosteniendo picos de 900 pedidos por minuto.',
    impactMetric: '900 pedidos/min sostenidos',
    stackSummary: 'Next.js · Go · PostgreSQL · Kubernetes',
    captureType: 'commerce',
  },
];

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
