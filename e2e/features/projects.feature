# language: es
Característica: Proyectos destacados
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Filtrar los proyectos por industria
    Cuando selecciono la categoría "Fintech"
    Entonces se muestra 1 proyecto
    Y no se muestra el proyecto "VíaNorte Orquestador"

  Escenario: Mostrar el cuarto proyecto y filtrar por Salud
    Entonces se muestra 4 proyecto
    Cuando selecciono la categoría "Salud"
    Entonces se muestra 1 proyecto
    Y el proyecto "Altia Health Core" está visible

  Escenario: Abrir y cerrar el detalle de un proyecto
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Y el scroll de fondo está bloqueado
    Cuando presiono "Escape"
    Entonces el diálogo del proyecto no está visible
    Y el scroll de fondo está restaurado
    Y el foco vuelve a "Ver detalle" del proyecto "Meridian Treasury"

  Escenario: Contener el foco dentro del detalle
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Y el diálogo terminó su entrada
    Y el botón para cerrar el detalle tiene el foco
    Cuando el foco queda fuera del diálogo
    Y presiono "Tab"
    Entonces el botón para cerrar el detalle tiene el foco
    Cuando el foco queda fuera del diálogo
    Y presiono "Shift+Tab"
    Entonces el botón para cerrar el detalle tiene el foco

  Escenario: Cerrar el detalle con un clic exterior
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Cuando hago clic fuera del diálogo
    Entonces el diálogo del proyecto no está visible

  Escenario: Dimensionar el detalle al 80% del viewport en desktop
    Dado un viewport desktop
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Y el diálogo ocupa el 80% del viewport

  Escenario: Usar el detalle de proyecto en móvil
    Dado un viewport móvil
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Y la página no tiene scroll horizontal

  Escenario: Mantener el detalle dentro de los viewports de refinamiento
    Dado un viewport de 320 por 740
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Y el diálogo no desborda el viewport
    Dado un viewport de 768 por 1024
    Entonces el diálogo no desborda el viewport
    Dado un viewport de 1024 por 768
    Entonces el diálogo no desborda el viewport
