# language: es
Característica: Formulario de contacto
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Errores con el formulario vacío
    Cuando envío el formulario de contacto
    Entonces veo el error "Ingrese su nombre."
    Y veo el error "Ingrese un correo válido."
    Y veo el error "Cuéntenos brevemente qué necesita construir."

  Escenario: Correo corporativo inválido
    Cuando completo el formulario con "Martín Álvarez", "correo-invalido" y un desafío válido
    Y envío el formulario de contacto
    Entonces veo el error "Ingrese un correo válido."

  Escenario: Envío válido
    Cuando completo el formulario con "Martín Álvarez", "martin@empresa.com" y un desafío válido
    Y envío el formulario de contacto
    Entonces veo "Mensaje recibido"

  Escenario: Botón flotante de WhatsApp
    Entonces el enlace de WhatsApp apunta a wa.me

  Escenario: Enviar otra consulta
    Cuando completo el formulario con "Martín Álvarez", "martin@empresa.com" y un desafío válido
    Y envío el formulario de contacto
    Y hago clic en "Enviar otra consulta"
    Entonces el campo "Nombre" está vacío
