# language: es
Característica: Flujo interactivo de diagnóstico
  Antecedentes:
    Dado estoy en la página principal

  Escenario: Arrancar el wizard en el paso de ramas
    Entonces el diagnóstico muestra "Necesito vender más"
    Y el diagnóstico muestra "Es otra cosa / Tengo un mix"
    Y el diagnóstico no muestra "E-commerce y catálogos pensados para cerrar."

  Escenario: Recorrer el flujo por pasos hasta los casos
    Cuando elijo la rama "Necesito vender más"
    Y elijo la sub-opción "Me consultan mucho, pero se me pierden pedidos"
    Entonces el diagnóstico muestra "E-commerce y catálogos pensados para cerrar."
    Y el proyecto del diagnóstico "Origen Mates" está visible

  Escenario: Actualizar el contexto de WhatsApp al completar el flujo
    Cuando elijo la rama "Necesito ordenarme"
    Y elijo la sub-opción "Llevo turnos, pedidos o stock en planillas y chats"
    Entonces el diagnóstico muestra "Sistemas a medida y automatizaciones."
    Y el caso "Panel de turnos y clientes" tiene la etiqueta "Prototipo funcional"
    Y el enlace de WhatsApp incluye "Necesito ordenarme > Llevo turnos, pedidos o stock en planillas y chats"

  Escenario: Cerrar el flujo con la banda de CTA final
    Cuando elijo la rama "Necesito vender más"
    Y elijo la sub-opción "Quiero vender 24/7 con tienda online propia"
    Entonces el diagnóstico muestra "¿Empezamos por tu caso?"
    Y el enlace de WhatsApp incluye "Necesito vender más > Quiero vender 24/7 con tienda online propia"

  Escenario: Volver del cierre a las sub-opciones
    Cuando elijo la rama "Necesito vender más"
    Y elijo la sub-opción "Me consultan mucho, pero se me pierden pedidos"
    Y hago clic en el botón "Volver" de la sección "diagnostico"
    Entonces el diagnóstico muestra "Elegí el escenario que más se parece al tuyo:"

  Escenario: Volver al paso de ramas desde la sub-opción
    Cuando elijo la rama "Necesito vender más"
    Y hago clic en el botón "Volver" de la sección "diagnostico"
    Entonces el diagnóstico muestra "Es otra cosa / Tengo un mix"

  Escenario: Abrir y cerrar el detalle comercial de un caso
    Cuando elijo la rama "Necesito vender más"
    Y elijo la sub-opción "Me consultan mucho, pero se me pierden pedidos"
    Y abro el caso "Origen Mates"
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
