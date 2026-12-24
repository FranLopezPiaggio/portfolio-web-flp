# language: es
Característica: Portfolio completo
  Antecedentes:
    Dado estoy en el portfolio

  Escenario: Mostrar el archivo de proyectos
    Entonces se muestra 4 proyecto
    Y el proyecto "Enve Solutions" está visible

  Escenario: Abrir el detalle desde el portfolio
    Cuando hago clic en el proyecto "Origen Mates"
    Entonces el diálogo de "Origen Mates" está visible
    Y el diálogo ocupa el 80% del viewport
    Cuando presiono "Escape"
    Entonces el diálogo del proyecto no está visible

  Escenario: Volver al diagnóstico desde la navegación del portfolio
    Cuando hago clic en el enlace "Diagnóstico" de la navegación principal
    Entonces la sección "diagnostico" está en el viewport

  Escenario: Cerrar el portfolio con una conversación
    Entonces hay un enlace "Conversemos" a "mailto:francolp.dev@gmail.com"

  Escenario: Mantener el portfolio dentro de los viewports
    Dado un viewport de 320 por 740
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 768 por 1024
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 1440 por 900
    Entonces la página no tiene scroll horizontal
