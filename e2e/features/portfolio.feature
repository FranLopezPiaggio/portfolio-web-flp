# language: es
Característica: Portfolio completo
  Antecedentes:
    Dado estoy en el portfolio

  Escenario: Mostrar el archivo de proyectos
    Entonces se muestra 4 proyecto
    Y el proyecto "Altia Health Core" está visible

  Escenario: Filtrar el archivo por industria
    Cuando selecciono la categoría "Salud"
    Entonces se muestra 1 proyecto
    Y no se muestra el proyecto "VíaNorte Orquestador"
    Cuando selecciono la categoría "Todos"
    Entonces se muestra 4 proyecto

  Escenario: Abrir el detalle desde el portfolio
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Y el diálogo ocupa el 80% del viewport
    Cuando presiono "Escape"
    Entonces el diálogo del proyecto no está visible

  Escenario: Volver a una sección desde la navegación del portfolio
    Cuando hago clic en el enlace "Trabajo" de la navegación principal
    Entonces la sección "proyectos" está en el viewport

  Escenario: Cerrar el portfolio con una conversación
    Entonces hay un enlace "Conversemos" a "mailto:hola@flp-dev.dev"

  Escenario: Mantener el portfolio dentro de los viewports
    Dado un viewport de 320 por 740
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 768 por 1024
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 1440 por 900
    Entonces la página no tiene scroll horizontal
