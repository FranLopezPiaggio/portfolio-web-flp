import type { LocalizedText } from '@/shared/i18n';

export interface CapabilityItem {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: {
      es: 'Plataformas Web y SaaS',
      en: 'Web Platforms and SaaS',
      pt: 'Plataformas Web e SaaS',
    },
    description: {
      es: 'Aplicaciones web rápidas y multi-tenant pensadas para alta concurrencia y operación continua.',
      en: 'Fast multi-tenant web applications built for high concurrency and continuous operation.',
      pt: 'Aplicações web rápidas e multi-tenant feitas para alta concorrência e operação contínua.',
    },
  },
  {
    number: '02.',
    title: {
      es: 'Arquitectura Cloud',
      en: 'Cloud Architecture',
      pt: 'Arquitetura Cloud',
    },
    description: {
      es: 'Sistemas distribuidos, infraestructura como código y despliegues sin cortes de servicio.',
      en: 'Distributed systems, infrastructure as code and zero-downtime deployments.',
      pt: 'Sistemas distribuídos, infraestrutura como código e deploys sem interrupção.',
    },
  },
  {
    number: '03.',
    title: {
      es: 'Integración y Legado',
      en: 'Integration and Legacy',
      pt: 'Integração e Legado',
    },
    description: {
      es: 'Modernización progresiva de sistemas antiguos y conexión segura con ERPs y bancos.',
      en: 'Progressive modernization of legacy systems and secure integration with ERPs and banks.',
      pt: 'Modernização progressiva de sistemas antigos e integração segura com ERPs e bancos.',
    },
  },
  {
    number: '04.',
    title: {
      es: 'Ingeniería de Producto',
      en: 'Product Engineering',
      pt: 'Engenharia de Produto',
    },
    description: {
      es: 'Interfaces claras para flujos complejos respaldadas por sistemas de componentes reutilizables.',
      en: 'Clear interfaces for complex workflows backed by reusable component systems.',
      pt: 'Interfaces claras para fluxos complexos, apoiadas por sistemas de componentes reutilizáveis.',
    },
  },
];
