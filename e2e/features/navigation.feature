# language: es
Característica: Navegación por secciones
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Navegar a Servicios desde el menú principal
    Cuando hago clic en el enlace "Servicios" de la navegación principal
    Entonces la sección "servicios" está en el viewport

  Escenario: Navegar a Contacto desde el hero
    Cuando hago clic en el botón "Agendar reunión" del hero
    Entonces la sección "contacto" está en el viewport

  Escenario: Navegar con el indicador lateral
    Cuando hago clic en el indicador "Ir a Servicios"
    Entonces la sección "servicios" está en el viewport

  Escenario: Navegar desde el menú móvil
    Dado un viewport móvil
    Cuando abro el menú móvil
    Y hago clic en el enlace "Servicios" de la navegación móvil
    Entonces la sección "servicios" está en el viewport

  Escenario: Navegar a Contacto con el botón Hablemos
    Cuando hago clic en el botón "Hablemos" del navbar
    Entonces la sección "contacto" está en el viewport

  Escenario: Fondo por secuencia de frames
    Entonces el canvas de frames está presente

  Escenario: Sin scroll horizontal en móvil y desktop
    Dado un viewport móvil
    Entonces la página no tiene scroll horizontal
    Dado un viewport desktop
    Entonces la página no tiene scroll horizontal
