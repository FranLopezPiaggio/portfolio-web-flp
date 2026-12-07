# language: es
Característica: Metodología
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Seleccionar un paso de la metodología
    Cuando selecciono el paso "Desarrollo iterativo"
    Entonces la tarjeta muestra el paso "03."

  Escenario: Avanzar desde el último paso
    Cuando selecciono el paso "Escalamiento continuo"
    Y hago clic en "Siguiente" de la metodología
    Entonces la tarjeta muestra el paso "01."

  Escenario: Consultar los formatos de trabajo
    Cuando abro la pregunta "¿Cómo se estructuran los pagos?"
    Entonces la pregunta "¿Cómo se estructuran los pagos?" está "expandida"
    Y la respuesta de "¿Cómo se estructuran los pagos?" está visible
    Cuando abro la pregunta "¿Qué incluye la entrega?"
    Entonces la pregunta "¿Cómo se estructuran los pagos?" está "contraída"
    Y la respuesta de "¿Cómo se estructuran los pagos?" no está visible
    Y la respuesta de "¿Qué incluye la entrega?" está visible

  Escenario: Operar el FAQ con teclado
    Cuando activo con "Enter" la pregunta "¿Cuánto lleva un proyecto y cómo se comunica el avance?"
    Entonces la pregunta "¿Cuánto lleva un proyecto y cómo se comunica el avance?" está "expandida"
    Cuando activo con "Enter" la pregunta "¿Cuánto lleva un proyecto y cómo se comunica el avance?"
    Entonces la pregunta "¿Cuánto lleva un proyecto y cómo se comunica el avance?" está "contraída"
