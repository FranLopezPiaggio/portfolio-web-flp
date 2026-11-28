# language: es
Característica: Proyectos destacados
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Filtrar los proyectos por industria
    Cuando selecciono la categoría "Fintech"
    Entonces se muestra 1 proyecto
    Y no se muestra el proyecto "VíaNorte Orquestador"

  Escenario: Abrir y cerrar el detalle de un proyecto
    Cuando hago clic en "Ver detalle" del proyecto "Meridian Treasury"
    Entonces el diálogo de "Meridian Treasury" está visible
    Cuando presiono "Escape"
    Entonces el diálogo del proyecto no está visible

  Escenario: Alternar entre captura y secuencia
    Cuando selecciono "Secuencia" en el proyecto "Meridian Treasury"
    Entonces la pestaña "Secuencia" está seleccionada en "Meridian Treasury"
