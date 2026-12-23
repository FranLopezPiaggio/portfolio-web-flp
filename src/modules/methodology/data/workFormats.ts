import type { LocalizedText } from '@/shared/i18n';

export interface WorkFormatItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const WORK_FORMATS: WorkFormatItem[] = [
  {
    id: 'pagos',
    question: {
      es: '¿Cómo se estructuran los pagos?',
      en: 'How are payments structured?',
      pt: 'Como os pagamentos são estruturados?',
    },
    answer: {
      es: 'Los proyectos de alcance cerrado se facturan por hitos, con entregables y criterios de aceptación definidos antes de iniciar. Para acompañamiento continuo ofrecemos retainers mensuales con capacidad y alcance acordados. Cada propuesta detalla importes, calendario de facturación y vencimientos; cualquier trabajo fuera de alcance requiere aprobación previa.',
      en: 'Fixed-scope projects are billed by milestone, with deliverables and acceptance criteria defined up front. For ongoing work we offer monthly retainers with agreed capacity and scope. Every proposal details fees, billing schedule and due dates; any out-of-scope work requires prior approval.',
      pt: 'Projetos de escopo fechado são faturados por marcos, com entregáveis e critérios de aceitação definidos antes de começar. Para acompanhamento contínuo, oferecemos retainers mensais com capacidade e escopo acordados. Cada proposta detalha valores, calendário de faturamento e vencimentos; qualquer trabalho fora do escopo exige aprovação prévia.',
    },
  },
  {
    id: 'entrega',
    question: {
      es: '¿Qué incluye la entrega?',
      en: 'What is included in the handoff?',
      pt: 'O que está incluído na entrega?',
    },
    answer: {
      es: 'La entrega incluye acceso al código y su historial, la configuración de infraestructura cuando corresponda y documentación para instalar, operar y evolucionar el sistema. El handoff contempla una revisión técnica con el equipo del cliente y la transferencia segura de accesos; nunca se incorporan secretos al repositorio ni a la documentación.',
      en: 'Handoff includes access to the code and its history, infrastructure configuration where applicable, and documentation to install, operate and evolve the system. It also covers a technical review with your team and secure transfer of credentials; secrets are never added to the repository or documentation.',
      pt: 'A entrega inclui acesso ao código e seu histórico, configuração de infraestrutura quando aplicável e documentação para instalar, operar e evoluir o sistema. O handoff contempla uma revisão técnica com a equipe do cliente e transferência segura de acessos; segredos nunca são incluídos no repositório nem na documentação.',
    },
  },
  {
    id: 'plazos',
    question: {
      es: '¿Cuánto lleva un proyecto y cómo se comunica el avance?',
      en: 'How long does a project take and how is progress communicated?',
      pt: 'Quanto tempo leva um projeto e como o progresso é comunicado?',
    },
    answer: {
      es: 'Como referencia, un proyecto integral sigue el recorrido de 14 semanas descrito en la metodología: descubrimiento, arquitectura, desarrollo iterativo y despliegue. La estimación final depende del alcance y las integraciones. El desarrollo se organiza en entregas quincenales, con revisión de avances funcionales y una persona responsable por etapa; el trabajo posterior al lanzamiento se prioriza en ciclos mensuales.',
      en: 'As a reference, a full project follows the 14-week path described in the methodology: discovery, architecture, iterative development and launch. The final estimate depends on scope and integrations. Development is organized into biweekly releases with functional progress reviews and one accountable owner per stage; post-launch work is prioritized in monthly cycles.',
      pt: 'Como referência, um projeto completo segue o percurso de 14 semanas descrito na metodologia: descoberta, arquitetura, desenvolvimento iterativo e lançamento. A estimativa final depende do escopo e das integrações. O desenvolvimento é organizado em entregas quinzenais, com revisão de avanços funcionais e uma pessoa responsável por etapa; o trabalho pós-lançamento é priorizado em ciclos mensais.',
    },
  },
];
