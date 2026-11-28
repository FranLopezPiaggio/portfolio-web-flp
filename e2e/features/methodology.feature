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
