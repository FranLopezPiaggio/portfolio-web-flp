# language: es
Característica: Navegación por secciones
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Presentar el Hero con el copy comercial
    Entonces el Hero muestra "Tu negocio ya sabe vender."
    Y el Hero muestra "Hagamos que tu web, tus sistemas y tus canales lo acompañen."
    Y el botón "Decime qué necesitás" del hero está visible

  Escenario: Cambiar el idioma del Hero y la navegación
    Cuando selecciono el idioma "EN"
    Entonces el Hero muestra "Your business already knows how to sell."
    Y la navegación principal muestra el enlace "About me"
    Cuando selecciono el idioma "PT"
    Entonces el Hero muestra "Seu negócio já sabe vender."
    Y la navegación principal muestra el enlace "Quem sou"
    Cuando selecciono el idioma "ES"
    Entonces el Hero muestra "Tu negocio ya sabe vender."
    Y la navegación principal muestra el enlace "Diagnóstico"

  Escenario: Navegar al diagnóstico desde el Hero
    Cuando hago clic en el botón "Decime qué necesitás" del hero
    Entonces la sección "diagnostico" está en el viewport

  Escenario: Navegar a la muestra desde el Hero
    Cuando hago clic en el botón "Ver muestra con mi IG / Web" del hero
    Entonces la sección "muestra-ig" está en el viewport

  Escenario: Mantener el selector de idioma visible en móvil
    Dado un viewport móvil
    Entonces el selector de idioma está visible
    Y la página no tiene scroll horizontal

  Escenario: Presentar Visión y Misión en Nosotros
    Entonces la sección "nosotros" presenta los temas "Visión" y "Misión"

  Escenario: Abrir el blog desde el pie de página
    Cuando hago clic en el enlace "Blog" del pie de página
    Entonces veo el título "Notas de ingeniería"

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
