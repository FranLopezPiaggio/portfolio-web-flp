# Website Refinement — Etapa 0: contenido e información

**Estado:** cerrado para planificación e implementación.

**Alcance:** decisiones de arquitectura de información y copy base. No incluye cambios de código, rutas, dependencias ni assets.

## 1. Criterio rector

- El roadmap se adapta a `design.md` y `PRODUCT.md`.
- La UI y los contenidos nuevos se escriben en español.
- Se conservan el wordmark a la izquierda, la estructura work-first, la metodología interactiva y `motion` como única librería de animación.
- No se añade GSAP, no se fuerza texto completo en mayúsculas y no se transforman los proyectos en una grilla de cards genéricas.
- No se publican enlaces a rutas inexistentes, artículos vacíos, demos simuladas ni cifras presentadas como reales.

## 2. Navegación e información

### Navegación principal

1. `Trabajo` → `#proyectos`
2. `Capacidades` → `#servicios`
3. `Método` → `#metodologia`
4. `Nosotros` → `#nosotros` — nuevo acceso
5. `Hablemos` → `#contacto` — CTA diferenciado

El wordmark `flp-dev` continúa llevando a `#inicio`. Portfolio, Blog e Integraciones AI no se añaden a la navegación principal para evitar saturarla.

### Accesos secundarios

- `Ver todo el trabajo` aparece al final de Proyectos únicamente cuando `/portfolio` esté disponible.
- Portfolio, Blog e Integraciones AI pueden incorporarse a una navegación secundaria del footer cuando cada ruta exista.
- Integraciones AI también se enlaza desde Capacidades cuando la página esté disponible.
- Los CTAs mantienen una única conversión: iniciar una conversación por email o WhatsApp.

## 3. About: Visión y Misión

Se conserva el título actual como apertura. La grilla de principios se reemplaza por estos dos bloques para evitar repetir las mismas ideas con distinto copy.

### Visión

Que las empresas puedan crecer sin que su software se convierta en un límite. Queremos ser el socio técnico que deja sistemas claros, equipos autónomos y decisiones de arquitectura que sostienen el negocio a largo plazo.

### Misión

Diseñamos y construimos software a medida para resolver problemas concretos de operación y escala. Trabajamos en células senior, entregamos en ciclos cortos y transferimos el conocimiento necesario para que cada cliente pueda evolucionar su producto con autonomía.

## 4. FAQ: formatos de trabajo

El stepper de metodología se conserva. El FAQ se presenta como un bloque posterior, sin reemplazar ni duplicar la explicación del proceso.

### ¿Cómo se estructuran los pagos?

Los proyectos de alcance cerrado se facturan por hitos, con entregables y criterios de aceptación definidos antes de iniciar. Para acompañamiento continuo ofrecemos retainers mensuales con capacidad y alcance acordados. Cada propuesta detalla importes, calendario de facturación y vencimientos; cualquier trabajo fuera de alcance requiere aprobación previa.

### ¿Qué incluye la entrega?

La entrega incluye acceso al código y su historial, la configuración de infraestructura cuando corresponda y documentación para instalar, operar y evolucionar el sistema. El handoff contempla una revisión técnica con el equipo del cliente y la transferencia segura de accesos; nunca se incorporan secretos al repositorio ni a la documentación.

### ¿Cuánto lleva un proyecto y cómo se comunica el avance?

Como referencia, un proyecto integral sigue el recorrido de 14 semanas descrito en la metodología: descubrimiento, arquitectura, desarrollo iterativo y despliegue. La estimación final depende del alcance y las integraciones. El desarrollo se organiza en entregas quincenales, con revisión de avances funcionales y una persona responsable por etapa; el trabajo posterior al lanzamiento se prioriza en ciclos mensuales.

## 5. Cuarto proyecto destacado

Este caso es demostrativo, como los existentes. Debe conservar la etiqueta `Caso demostrativo` y el sufijo `demo` en su métrica; no presenta un cliente ni resultados reales.

- **ID:** `altia-health-core`
- **Título:** Altia Health Core
- **Cliente demostrativo:** Red Altia Salud
- **Categoría nueva:** Salud
- **Año:** 2026
- **Imagen existente:** `/images/project_healthtech_core_1795820511404.jpg`
- **Resumen:** Plataforma de coordinación asistencial que unifica admisión, historial clínico y turnos para una red de centros de salud.
- **Funcionalidad clave:** Historia clínica unificada, gestión de turnos y trazabilidad de autorizaciones entre sedes.
- **Problema resuelto:** Reemplazó registros aislados por sede y tareas administrativas duplicadas, reduciendo el tiempo de admisión y los errores de identificación de pacientes.
- **Métrica demostrativa:** `-42% tiempo de admisión`
- **Stack demostrativo:** Next.js · TypeScript · Go · PostgreSQL · AWS
- **Media del modal:** la imagen existente; no se añade video.

La categoría `Salud` se incorpora a los filtros sin cambiar las categorías actuales.

## 6. Blog: contenido inicial

### Modelo editorial

- Contenido local administrado por el equipo; no se incorpora un CMS para esta etapa.
- Autor visible: `Equipo flp-dev`.
- Las fechas se asignan al publicar y el tiempo de lectura se calcula a partir del artículo final; no se inventan valores.
- La ruta se publica cuando al menos un artículo completo esté revisado. Los tres temas siguientes forman el backlog editorial inicial.

### Artículos iniciales

1. **Slug:** `arquitectura-evolutiva-sin-reescrituras`
   - **Título:** Arquitectura evolutiva sin reescrituras innecesarias
   - **Resumen:** Cómo separar dominios, contratos e integraciones para que un sistema pueda crecer sin convertir cada cambio en una migración.
   - **Eje práctico:** señales de acoplamiento, límites de módulos y criterios para extraer un servicio.

2. **Slug:** `integrar-sistemas-legado-sin-frenar-la-operacion`
   - **Título:** Integrar sistemas legado sin frenar la operación
   - **Resumen:** Una estrategia incremental para conectar sistemas existentes, convivir con procesos actuales y desactivar componentes sin una salida big bang.
   - **Eje práctico:** contratos, adaptadores, observabilidad, migración gradual y plan de reversión.

3. **Slug:** `automatizacion-con-ai-y-control-humano`
   - **Título:** Automatización con AI y control humano
   - **Resumen:** Cómo elegir tareas donde un agente aporta valor y diseñar validaciones, permisos y trazabilidad antes de automatizar decisiones.
   - **Eje práctico:** casos adecuados, evaluación de resultados, revisión humana y fallback operativo.

## 7. Integraciones AI: propuesta y casos

### Propuesta de valor

Integramos AI en flujos de trabajo existentes para reducir tareas repetitivas, ordenar información y asistir decisiones, con permisos, trazabilidad y revisión humana donde el riesgo lo exige.

### Casos de uso

1. **Procesamiento documental**
   - Extracción, clasificación y validación de información de documentos.
   - Reglas de negocio para detectar inconsistencias y revisión humana cuando la confianza sea insuficiente.

2. **Conocimiento interno**
   - Asistentes que responden sobre documentación y sistemas autorizados.
   - Acceso según permisos, referencias a las fuentes utilizadas y una salida clara cuando no existe evidencia suficiente.

3. **Agentes para operaciones**
   - Clasificación de solicitudes, preparación de acciones y coordinación entre herramientas internas.
   - Aprobación humana para operaciones sensibles, registro de acciones y fallback manual.

### Alcance inicial

La página explica capacidades y casos, sin demo interactiva. Un piloto real comienza con un flujo acotado, una línea de base medible y criterios de calidad antes de ampliar la automatización.

**CTA:** `Conversemos sobre su flujo` → contacto por email o WhatsApp.

## 8. Criterios de aceptación de Etapa 0

- La navegación final no contiene destinos duplicados ni enlaces a rutas pendientes.
- Visión, Misión y las tres respuestas del FAQ tienen copy base completo.
- El cuarto proyecto reutiliza el asset disponible y queda identificado como demostrativo.
- Blog tiene modelo editorial y tres temas iniciales, sin depender de un CMS.
- Integraciones AI tiene propuesta, tres casos concretos, límites de seguridad y CTA.
- Las decisiones no contradicen `design.md` ni `PRODUCT.md` y no exigen nuevas dependencias.
