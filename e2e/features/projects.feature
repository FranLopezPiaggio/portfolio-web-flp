# language: es
Característica: Flujo interactivo de diagnóstico
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Arrancar con la rama vender y casos visibles
    Entonces el diagnóstico muestra "E-commerce y catálogos pensados para cerrar."
    Y el proyecto del diagnóstico "Origen Mates" está visible

  Escenario: Cambiar de rama y actualizar el contexto de WhatsApp
    Cuando elijo la rama "Necesito ordenarme"
    Entonces el diagnóstico muestra "Sistemas a medida y automatizaciones."
    Y el caso "Panel de turnos y clientes" tiene la etiqueta "Prototipo funcional"
    Y el enlace de WhatsApp incluye "Necesito ordenarme > Llevo turnos, pedidos o stock en planillas y chats"

  Escenario: Abrir y cerrar el detalle comercial de un caso
    Cuando abro el caso "Origen Mates"
    Entonces el diálogo del caso muestra "El problema"
    Y el diálogo del caso muestra "Qué construimos"
    Y el diálogo del caso muestra "Impacto / Qué cambió"
    Cuando presiono "Escape"
    Entonces el diálogo del caso no está visible

  Escenario: Ver todos los casos desde el diagnóstico
    Cuando hago clic en el enlace "Ver todos los casos" de la sección "diagnostico"
    Entonces veo el título "Sistemas construidos para operar y escalar"

  Escenario: Abrir la consulta libre desde la salida mixta
    Cuando hago clic en el botón "Es otra cosa / Tengo un mix" de la sección "diagnostico"
    Entonces el diálogo del caso muestra "Pedir presupuesto / Enviar consulta"
    Cuando presiono "Escape"
    Entonces el diálogo del caso no está visible

  Escenario: Validar y confirmar la muestra conceptual
    Cuando envío la muestra con "@mitienda" y "whatsapp 1111"
    Entonces veo la confirmación de muestra

  Escenario: Cambiar el diagnóstico de idioma
    Cuando selecciono el idioma "EN"
    Entonces el diagnóstico muestra "What do you need to solve today?"
    Cuando selecciono el idioma "PT"
    Entonces el diagnóstico muestra "O que você precisa resolver hoje?"
    Cuando selecciono el idioma "ES"
    Entonces el diagnóstico muestra "¿Qué necesitás resolver hoy?"

  Escenario: Mantener el diagnóstico dentro del viewport en móvil
    Dado un viewport móvil
    Entonces la página no tiene scroll horizontal
