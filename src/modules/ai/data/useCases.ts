export interface AiUseCase {
  number: string;
  title: string;
  description: string;
  points: string[];
}

export const AI_USE_CASES: AiUseCase[] = [
  {
    number: '01.',
    title: 'Procesamiento documental',
    description:
      'Extracción, clasificación y validación de información en documentos operativos.',
    points: [
      'Reglas de negocio para detectar inconsistencias antes de aceptar un registro.',
      'Revisión humana cuando la confianza del resultado no alcanza el umbral acordado.',
    ],
  },
  {
    number: '02.',
    title: 'Conocimiento interno',
    description:
      'Asistentes que responden sobre documentación y sistemas autorizados por el equipo.',
    points: [
      'Acceso filtrado por los permisos del usuario, no por un índice global.',
      'Referencias a las fuentes utilizadas y salida clara cuando no existe evidencia suficiente.',
    ],
  },
  {
    number: '03.',
    title: 'Agentes para operaciones',
    description:
      'Clasificación de solicitudes, preparación de acciones y coordinación entre herramientas internas.',
    points: [
      'Aprobación humana para operaciones sensibles antes de ejecutar cambios.',
      'Registro de acciones y fallback manual definido por flujo.',
    ],
  },
];
