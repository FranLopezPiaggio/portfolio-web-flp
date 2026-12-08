# language: es
Característica: Blog de ingeniería
  Antecedentes:
    Dado estoy en el blog

  Escenario: Mostrar el índice editorial
    Entonces veo el título "Notas de ingeniería"
    Y se muestra 1 artículo
    Y el enlace "Arquitectura evolutiva sin reescrituras innecesarias" está visible

  Escenario: Leer un artículo completo
    Cuando hago clic en el enlace del artículo "Arquitectura evolutiva sin reescrituras innecesarias"
    Entonces veo el título "Arquitectura evolutiva sin reescrituras innecesarias"
    Y el artículo muestra el autor "Equipo flp-dev"
    Y el artículo muestra el tiempo de lectura
    Cuando hago clic en el enlace "Todas las notas"
    Entonces veo el título "Notas de ingeniería"

  Escenario: Mantener el blog dentro de los viewports
    Dado un viewport de 320 por 740
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 768 por 1024
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 1440 por 900
    Entonces la página no tiene scroll horizontal
    Cuando hago clic en el enlace del artículo "Arquitectura evolutiva sin reescrituras innecesarias"
    Entonces la página no tiene scroll horizontal
