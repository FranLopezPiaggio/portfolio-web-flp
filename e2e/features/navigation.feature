# language: es
Característica: Navegación por secciones
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Navegar a Capacidades desde el menú principal
    Cuando hago clic en el enlace "Capacidades" de la navegación principal
    Entonces la sección "servicios" está en el viewport

  Escenario: Navegar a Nosotros desde el menú principal
    Cuando hago clic en el enlace "Nosotros" de la navegación principal
    Entonces la sección "nosotros" está en el viewport

  Escenario: Presentar Visión y Misión en Nosotros
    Entonces la sección "nosotros" presenta los temas "Visión" y "Misión"

  Escenario: Abrir el portfolio desde Trabajo
    Cuando hago clic en el enlace "Ver todo el trabajo" de la sección "proyectos"
    Entonces veo el título "Sistemas construidos para operar y escalar"

  Escenario: Abrir el blog desde el pie de página
    Cuando hago clic en el enlace "Blog" del pie de página
    Entonces veo el título "Notas de ingeniería"

  Escenario: Navegar a Contacto desde el hero
    Cuando hago clic en el botón "Agendar reunión" del hero
    Entonces la sección "contacto" está en el viewport

  Escenario: Navegar con el índice del hero
    Cuando hago clic en el índice "Trabajo" del hero
    Entonces la sección "proyectos" está en el viewport

  Escenario: Navegar desde el menú móvil
    Dado un viewport móvil
    Cuando abro el menú móvil
    Y hago clic en el enlace "Capacidades" de la navegación móvil
    Entonces la sección "servicios" está en el viewport

  Escenario: Navegar a Contacto con el botón Hablemos
    Cuando hago clic en el botón "Hablemos" del navbar
    Entonces la sección "contacto" está en el viewport

  Escenario: Sin scroll horizontal en móvil y desktop
    Dado un viewport móvil
    Entonces la página no tiene scroll horizontal
    Dado un viewport desktop
    Entonces la página no tiene scroll horizontal

  Escenario: Sin scroll horizontal en los viewports de refinamiento
    Dado un viewport de 320 por 740
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 768 por 1024
    Entonces la página no tiene scroll horizontal
    Dado un viewport de 1024 por 768
    Entonces la página no tiene scroll horizontal

  Escenario: Respetar la preferencia de movimiento reducido
    Dado el usuario prefiere movimiento reducido
    Cuando recargo la página principal
    Entonces el video de fondo está pausado y no se precarga

  Escenario: Mantener el fondo animado cuando el movimiento está permitido
    Dado el usuario permite movimiento
    Cuando recargo la página principal
    Entonces el video de fondo se reproduce

  Escenario: Actualizar el fondo al cambiar la preferencia sin recargar
    Dado el usuario permite movimiento
    Cuando recargo la página principal
    Entonces el video de fondo se reproduce
    Cuando el usuario reduce el movimiento sin recargar
    Entonces el video de fondo está pausado y no se precarga
    Cuando el usuario permite movimiento sin recargar
    Entonces el video de fondo se reproduce

  Escenario: Mostrar el Hero sin reveal desde el primer paint con movimiento reducido
    Dado el usuario prefiere movimiento reducido
    Y los scripts de la página están bloqueados
    Cuando recargo la página principal
    Entonces el contenido del Hero es visible y no tiene desplazamiento
