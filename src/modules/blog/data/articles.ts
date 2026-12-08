export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; id: string; text: string }
  | { type: 'list'; items: string[] };

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
  blocks: ArticleBlock[];
}

export const BLOG_AUTHOR = 'Equipo flp-dev';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'arquitectura-evolutiva-sin-reescrituras-innecesarias',
    title: 'Arquitectura evolutiva sin reescrituras innecesarias',
    summary:
      'Cómo separar dominios, contratos e integraciones para que un sistema pueda crecer sin convertir cada cambio en una migración.',
    author: BLOG_AUTHOR,
    publishedAt: '2026-12-08',
    blocks: [
      {
        type: 'paragraph',
        text: 'Una reescritura completa suele presentarse como la salida cuando el sistema se vuelve difícil de cambiar. En muchos casos ese diagnóstico queda corto: el problema no es tener código antiguo, sino tener fronteras que no corresponden al negocio. Mientras esa confusión siga en pie, un sistema nuevo solo reubica el mismo conflicto.',
      },
      {
        type: 'paragraph',
        text: 'La arquitectura evolutiva no propone improvisar ni posponer decisiones. Propone un mapa de límites explícito y migraciones graduales, con evidencia suficiente para saber qué se está moviendo, por qué y con qué criterios de reversión. Esto es especialmente útil cuando un sistema no puede detener su operación durante un cambio estructural.',
      },
      {
        type: 'heading',
        id: 'sintoma',
        text: 'La reescritura como síntoma',
      },
      {
        type: 'paragraph',
        text: 'Cuando un cambio pequeño exige coordinar varios equipos, revisar archivos lejanos y desplegar en bloque, el costo ya no está en la cantidad de código, sino en el acoplamiento. La reescritura no resuelve esa condición si los nuevos módulos heredan los mismos supuestos que la versión anterior.',
      },
      {
        type: 'paragraph',
        text: 'Antes de decidir la salida, conviene identificar los puntos donde el negocio cambia más rápido y los procesos donde el error es más costoso. Ese contraste suele revelar que el dominio central necesita más autonomía y que el resto puede seguir consolidándose de forma incremental.',
      },
      {
        type: 'heading',
        id: 'limites',
        text: 'Primero los límites, después los procesos',
      },
      {
        type: 'paragraph',
        text: 'Los módulos deben coincidir con responsabilidades del negocio, no con divisiones cómodas de la base de código. Un límite útil define qué es estable, qué cambia con el mercado y qué se puede fallar de forma aislada. A partir de ahí es más claro decidir qué se extrae y qué permanece integrado.',
      },
      {
        type: 'list',
        items: [
          'Un módulo por responsabilidad: admisión, liquidación, inventario o facturación no son variaciones del mismo objeto.',
          'Un dueño por dato: cada sistema decide cómo se interpreta su información y expone un contrato estable.',
          'Un camino por integración: transformar una API legada en la entrada del nuevo módulo evita duplicar la fuente de verdad.',
          'Un criterio de aislamiento: si una zona puede fallar sin detener la operación principal, tiene sentido separarla antes que una zona estable.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Con esos límites definidos, los procesos pueden evolucionar internamente sin obligar a otros sistemas a redescubrir su comportamiento en cada cambio.',
      },
      {
        type: 'heading',
        id: 'contratos',
        text: 'Contratos que sobreviven al cambio',
      },
      {
        type: 'paragraph',
        text: 'Un sistema evoluciona con menos fricción cuando su frontera no depende de detalles de implementación. Los nombres de tablas, los estados internos y los formatos de cálculo pueden cambiar; los contratos externos requieren disciplina de versionado, compatibilidad y observabilidad.',
      },
      {
        type: 'list',
        items: [
          'Definir el contrato a partir del caso de uso, no de la estructura de la base de datos.',
          'Versionar cambios compatibles y declarar explícitamente cuándo se rompe la compatibilidad.',
          'Documentar estados, códigos de error, idempotencia y límites de rendimiento.',
          'Registrar la integración real: latencia, volumen, picos, dependencias y comportamiento en fallo.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Un contrato bien definido también facilita la migración: permite mantener el sistema actual como origen mientras un camino nuevo se valida con tráfico controlado.',
      },
      {
        type: 'heading',
        id: 'servicios',
        text: 'Cuándo extraer un servicio',
      },
      {
        type: 'paragraph',
        text: 'Extraer una pieza es útil cuando resuelve una restricción concreta y costoso cuando solo separa el código. Un servicio independiente agrega desploys, observabilidad, coordinación de datos y puntos de fallo. La extracción debe justificarse por operación, no por estética.',
      },
      {
        type: 'list',
        items: [
          'Es escalable solo cuando hay una razón de despliegue independiente o de carga diferente al resto.',
          'Tiene dueño claro cuando un equipo puede evolucionar el dominio sin pedir cambios constantes en el núcleo.',
          'Necesita aislamiento cuando un fallo en esa pieza puede afectar toda la operación principal.',
          'Exige frontera legal o de cumplimiento cuando el dato o el proceso requiere control y trazabilidad diferenciados.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Si ninguna de esas condiciones existe, una capa modular, contratos claros y mejor observabilidad suelen resolver el mismo problema con menos superficie de riesgo.',
      },
      {
        type: 'heading',
        id: 'migracion',
        text: 'Migrar por pasos verificables',
      },
      {
        type: 'paragraph',
        text: 'La migración gradual funciona porque divide el riesgo: se extrae una capacidad, se valida con datos reales, se compara el comportamiento con el sistema vigente y se avanza solo cuando los indicadores respaldan el cambio. Cada paso termina con una decisión verificable, no con una expectativa.',
      },
      {
        type: 'list',
        items: [
          'Definir el primer corte de dominio y los casos que deben mantenerse equivalentes.',
          'Ejecutar el sistema nuevo con tráfico sombra o una franja acotada de operación.',
          'Comparar resultados, tiempos y errores contra el sistema actual.',
          'Migrar la escritura solo cuando la validación sea reproducible.',
          'Documentar el plan de reversión antes de cambiar el tráfico principal.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Este ciclo también protege a los equipos: cada avance queda acotado y cada regresión se puede aislar sin volver a un big bang.',
      },
      {
        type: 'heading',
        id: 'metricas',
        text: 'Qué medir antes de mover una frontera',
      },
      {
        type: 'paragraph',
        text: 'La arquitectura se sostiene con evidencia operativa y de evolución. Antes de extraer un módulo, conviene saber qué indicadores se moverían y qué valor mínimo justificaría el cambio.',
      },
      {
        type: 'list',
        items: [
          'Tiempo desde el pedido de un cambio hasta su despliegue seguro.',
          'Radio de impacto de una modificación típica en ese dominio.',
          'Frecuencia y duración de las caídas asociadas a ese proceso.',
          'Dependencias de datos, integraciones críticas y picos de uso.',
          'Tiempo de incorporación de una persona nueva al dominio.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Si esos números no cambian después del movimiento, la decisión se reevalúa. El objetivo no es un diagrama más elegante, sino una operación más clara y un cambio más barato.',
      },
      {
        type: 'heading',
        id: 'cierre',
        text: 'Una decisión a la vez',
      },
      {
        type: 'paragraph',
        text: 'La alternativa a la reescritura no es dejar el sistema congelado. Es actualizar los límites con evidencia, proteger los contratos y migrar por cortes verificables. Un sistema evolutivo no promete cero cambios estructurales: reduce la incertidumbre de cada uno y mantiene la operación como condición de partida.',
      },
    ],
  },
];
