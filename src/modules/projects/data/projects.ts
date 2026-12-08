export type ProjectCategory = 'Todos' | 'Fintech' | 'Logística' | 'Comercio B2B' | 'Salud';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  image: string;
  imageCropClass?: string;
  summary: string;
  keyFunctionality: string;
  solvedProblem: string;
  impactMetric: string;
  stackSummary: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-treasury',
    title: 'Meridian Treasury',
    client: 'Grupo Meridian',
    category: 'Fintech',
    year: '2026',
    image: '/images/project_fintech_ledger_1795820509579.webp',
    summary:
      'Plataforma de tesorería y liquidación interbancaria en tiempo real para pagos multimoneda.',
    keyFunctionality:
      'Libro contable inmutable, conciliación automática por lotes y control de liquidez intradía.',
    solvedProblem:
      'Eliminó la conciliación manual entre tres bancos, reduciendo el cierre de 18 horas a 40 segundos.',
    impactMetric: '-96% tiempo de conciliación',
    stackSummary: 'TypeScript · Node.js · PostgreSQL · Kafka · AWS',
  },
  {
    id: 'vianorte-logistica',
    title: 'VíaNorte Orquestador',
    client: 'VíaNorte Carga',
    category: 'Logística',
    year: '2025',
    image: '/images/project_logistics_network_1795820511514.webp',
    summary:
      'Sistema de ruteo dinámico y seguimiento para coordinar más de 1.400 vehículos regionales.',
    keyFunctionality:
      'Reasignación automática ante desvíos, telemetría GPS y consola unificada de despacho.',
    solvedProblem:
      'Reemplazó planillas manuales que generaban trayectos en vacío, sumando 38% más entregas con la misma flota.',
    impactMetric: '+38% capacidad de despacho',
    stackSummary: 'React · Go · PostGIS · Redis · GCP',
  },
  {
    id: 'nucleo-b2b',
    title: 'Núcleo Mayorista B2B',
    client: 'Distribuidora Austral',
    category: 'Comercio B2B',
    year: '2026',
    image: '/images/project_b2b_commerce_1795820512040.webp',
    imageCropClass: 'scale-[1.04]',
    summary:
      'Portal mayorista con inventario sincronizado en tres centros logísticos para 3.200 comercios.',
    keyFunctionality:
      'Reserva instantánea de stock, tarifas por volumen e integración con facturación electrónica.',
    solvedProblem:
      'Evitó caídas en cierres de mes y ventas sin stock, sosteniendo picos de 900 pedidos por minuto.',
    impactMetric: '900 pedidos/min sostenidos',
    stackSummary: 'Next.js · Go · PostgreSQL · Kubernetes',
  },
  {
    id: 'altia-health-core',
    title: 'Altia Health Core',
    client: 'Red Altia Salud',
    category: 'Salud',
    year: '2026',
    image: '/images/project_healthtech_core_1795820511404.webp',
    summary:
      'Plataforma de coordinación asistencial que unifica admisión, historial clínico y turnos para una red de centros de salud.',
    keyFunctionality:
      'Historia clínica unificada, gestión de turnos y trazabilidad de autorizaciones entre sedes.',
    solvedProblem:
      'Reemplazó registros aislados por sede y tareas administrativas duplicadas, reduciendo el tiempo de admisión y los errores de identificación de pacientes.',
    impactMetric: '-42% tiempo de admisión',
    stackSummary: 'Next.js · TypeScript · Go · PostgreSQL · AWS',
  },
];
