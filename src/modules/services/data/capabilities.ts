export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  span: 'wide' | 'narrow';
}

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
