import type { LocalizedText } from '@/shared/i18n';

export interface MethodologyStep {
  number: string;
  title: LocalizedText;
  duration: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
  clientRole: LocalizedText;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01.',
    title: {
      es: 'Descubrimiento',
      en: 'Discovery',
      pt: 'Descoberta',
    },
    duration: {
      es: 'Semanas 1 – 2',
      en: 'Weeks 1 – 2',
      pt: 'Semanas 1 – 2',
    },
    summary: {
      es: 'Entendemos el negocio, auditamos sistemas actuales y fijamos métricas claras.',
      en: 'We understand the business, audit existing systems and set clear metrics.',
      pt: 'Entendemos o negócio, auditamos os sistemas atuais e definimos métricas claras.',
    },
    deliverables: [
      {
        es: 'Alcance funcional y mapa de integraciones',
        en: 'Functional scope and integration map',
        pt: 'Escopo funcional e mapa de integrações',
      },
      {
        es: 'Plan de hitos con cronograma cerrado',
        en: 'Milestone plan with a fixed schedule',
        pt: 'Plano de marcos com cronograma fechado',
      },
    ],
    clientRole: {
      es: 'Dos sesiones con referentes de negocio y tecnología.',
      en: 'Two sessions with business and technology leads.',
      pt: 'Duas reuniões com responsáveis de negócio e tecnologia.',
    },
  },
  {
    number: '02.',
    title: {
      es: 'Arquitectura y prototipo',
      en: 'Architecture and prototype',
      pt: 'Arquitetura e protótipo',
    },
    duration: {
      es: 'Semanas 3 – 4',
      en: 'Weeks 3 – 4',
      pt: 'Semanas 3 – 4',
    },
    summary: {
      es: 'Definimos modelo de datos, contratos de API y flujos clave antes de programar.',
      en: 'We define the data model, API contracts and key flows before writing code.',
      pt: 'Definimos o modelo de dados, contratos de API e fluxos principais antes de programar.',
    },
    deliverables: [
      {
        es: 'Diseño de arquitectura cloud y seguridad',
        en: 'Cloud and security architecture design',
        pt: 'Projeto de arquitetura cloud e segurança',
      },
      {
        es: 'Prototipo navegable validado',
        en: 'Validated clickable prototype',
        pt: 'Protótipo navegável validado',
      },
    ],
    clientRole: {
      es: 'Validación temprana del prototipo y la arquitectura.',
      en: 'Early validation of the prototype and architecture.',
      pt: 'Validação antecipada do protótipo e da arquitetura.',
    },
  },
  {
    number: '03.',
    title: {
      es: 'Desarrollo iterativo',
      en: 'Iterative development',
      pt: 'Desenvolvimento iterativo',
    },
    duration: {
      es: 'Semanas 5 – 12',
      en: 'Weeks 5 – 12',
      pt: 'Semanas 5 – 12',
    },
    summary: {
      es: 'Entregas funcionales cada dos semanas con pruebas automatizadas desde el inicio.',
      en: 'Working releases every two weeks with automated tests from day one.',
      pt: 'Entregas funcionais a cada duas semanas com testes automatizados desde o início.',
    },
    deliverables: [
      {
        es: 'Versiones quincenales en entorno de pruebas',
        en: 'Biweekly builds in the staging environment',
        pt: 'Versões quinzenais em ambiente de testes',
      },
      {
        es: 'Pruebas unitarias e integración continua',
        en: 'Unit tests and continuous integration',
        pt: 'Testes unitários e integração contínua',
      },
    ],
    clientRole: {
      es: 'Revisión quincenal de 45 minutos sobre avances reales.',
      en: 'Biweekly 45-minute review of real progress.',
      pt: 'Revisão quinzenal de 45 minutos sobre o progresso real.',
    },
  },
  {
    number: '04.',
    title: {
      es: 'Pruebas y despliegue',
      en: 'Testing and launch',
      pt: 'Testes e deploy',
    },
    duration: {
      es: 'Semanas 13 – 14',
      en: 'Weeks 13 – 14',
      pt: 'Semanas 13 – 14',
    },
    summary: {
      es: 'Validamos rendimiento bajo carga y pasamos a producción sin interrupciones.',
      en: 'We validate performance under load and go live without interruptions.',
      pt: 'Validamos o desempenho sob carga e entramos em produção sem interrupções.',
    },
    deliverables: [
      {
        es: 'Pruebas de estrés y tableros de observabilidad',
        en: 'Load tests and observability dashboards',
        pt: 'Testes de carga e painéis de observabilidade',
      },
      {
        es: 'Salida gradual con plan de reversión',
        en: 'Phased rollout with a rollback plan',
        pt: 'Lançamento gradual com plano de reversão',
      },
    ],
    clientRole: {
      es: 'Acompañamiento en el lanzamiento y capacitación.',
      en: 'Support during launch and team training.',
      pt: 'Acompanhamento no lançamento e treinamento.',
    },
  },
  {
    number: '05.',
    title: {
      es: 'Escalamiento continuo',
      en: 'Ongoing scaling',
      pt: 'Escala contínua',
    },
    duration: {
      es: 'Post-lanzamiento',
      en: 'Post-launch',
      pt: 'Pós-lançamento',
    },
    summary: {
      es: 'Monitoreo activo, mejoras basadas en uso real y transferencia a su equipo.',
      en: 'Active monitoring, improvements based on real usage and knowledge transfer to your team.',
      pt: 'Monitoramento ativo, melhorias baseadas no uso real e transferência para sua equipe.',
    },
    deliverables: [
      {
        es: 'Soporte con SLA y monitoreo 24/7',
        en: 'SLA-backed support and 24/7 monitoring',
        pt: 'Suporte com SLA e monitoramento 24/7',
      },
      {
        es: 'Hoja de ruta evolutiva y documentación viva',
        en: 'Evolution roadmap and living documentation',
        pt: 'Roteiro evolutivo e documentação viva',
      },
    ],
    clientRole: {
      es: 'Seguimiento mensual de métricas y prioridades.',
      en: 'Monthly review of metrics and priorities.',
      pt: 'Acompanhamento mensal de métricas e prioridades.',
    },
  },
];
