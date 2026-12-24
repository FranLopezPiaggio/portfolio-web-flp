# language: es
Característica: Contacto directo
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Correo de contacto
    Entonces el enlace de correo apunta a mailto:francolp.dev@gmail.com

  Escenario: Contacto por WhatsApp
    Entonces el enlace de WhatsApp de contacto apunta a wa.me

  Escenario: Sin formulario de contacto
    Entonces la sección de contacto no tiene formulario

  Escenario: Botón flotante de WhatsApp
    Entonces el enlace de WhatsApp apunta a wa.me
