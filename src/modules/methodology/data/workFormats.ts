export interface WorkFormatItem {
  id: string;
  question: string;
  answer: string;
}

export const WORK_FORMATS: WorkFormatItem[] = [
  {
    id: 'pagos',
    question: '¿Cómo se estructuran los pagos?',
    answer:
      'Los proyectos de alcance cerrado se facturan por hitos, con entregables y criterios de aceptación definidos antes de iniciar. Para acompañamiento continuo ofrecemos retainers mensuales con capacidad y alcance acordados. Cada propuesta detalla importes, calendario de facturación y vencimientos; cualquier trabajo fuera de alcance requiere aprobación previa.',
  },
  {
    id: 'entrega',
    question: '¿Qué incluye la entrega?',
    answer:
      'La entrega incluye acceso al código y su historial, la configuración de infraestructura cuando corresponda y documentación para instalar, operar y evolucionar el sistema. El handoff contempla una revisión técnica con el equipo del cliente y la transferencia segura de accesos; nunca se incorporan secretos al repositorio ni a la documentación.',
  },
  {
    id: 'plazos',
    question: '¿Cuánto lleva un proyecto y cómo se comunica el avance?',
    answer:
      'Como referencia, un proyecto integral sigue el recorrido de 14 semanas descrito en la metodología: descubrimiento, arquitectura, desarrollo iterativo y despliegue. La estimación final depende del alcance y las integraciones. El desarrollo se organiza en entregas quincenales, con revisión de avances funcionales y una persona responsable por etapa; el trabajo posterior al lanzamiento se prioriza en ciclos mensuales.',
  },
];
