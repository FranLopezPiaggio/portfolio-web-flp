# language: es
Característica: Integraciones AI
  Antecedentes:
    Dado estoy en la página de integraciones AI

  Escenario: Presentar la propuesta y los casos de uso
    Entonces veo el título "AI integrada en flujos de trabajo"
    Y el caso "Procesamiento documental" está visible
    Y el caso "Conocimiento interno" está visible
    Y el caso "Agentes para operaciones" está visible

  Escenario: Cerrar la página con una conversación
    Entonces hay un enlace "Conversemos sobre su flujo" a "mailto:francolp.dev@gmail.com"

  Escenario: Llegar desde Capacidades
    Dado estoy en la página principal
    Cuando hago clic en el enlace "Integraciones AI" de la sección "servicios"
    Entonces veo el título "AI integrada en flujos de trabajo"

  Escenario: Mantener la página dentro de los viewports
    Dado un viewport de 320 por 740
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 768 por 1024
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 1440 por 900
    Entonces la página no tiene scroll horizontal
