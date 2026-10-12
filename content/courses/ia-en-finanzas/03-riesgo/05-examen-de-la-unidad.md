---
title: Examen de la unidad
summary: Examen de la unidad
durationMinutes: 25
order: 5
---

# Examen de la unidad: Riesgo, contabilidad y automatización

**Instrucciones:**
Este examen integra credit scoring alternativo, prevención de fraudes y lavado de dinero, el cierre contable con RPA y la auditoría en las Big 4. El mínimo para aprobar es 70%. Cada pregunta dura 45 segundos y el intento se cierra si sales de la página tres veces.

```quiz
- id: p1
  prompt: >-
    En un comité de riesgos se propone dejar las matrices de regresión lineal, basadas
    solo en historiales formales, y usar Machine Learning (árboles de decisión y bosques
    aleatorios) con datos no tradicionales: flujos de facturación y pasarelas de pago.
    ¿Cuál es el beneficio directivo de ese cambio?
  choices:
    - Eliminar la supervisión regulatoria y la auditoría interna.
    - >-
      Ganar precisión, bajar falsos positivos al leer relaciones no lineales y abrir
      crédito a empresas viables que no están bancarizadas.
    - Calificar el crédito con la intuición del comité, porque el modelo no lee facturas.
    - Asegurar que ninguna solicitud sea rechazada y que el impago desaparezca.
  answer: 1
- id: p2
  prompt: >-
    Una red de lavado mueve dinero por muchas cuentas y en montos partidos. Las reglas
    fijas disparan alertas de más y no muestran quién está conectado con quién. ¿Qué
    combinación responde a ese problema?
  choices:
    - >-
      Modelos que aprenden el comportamiento legítimo, con menos falsos positivos, y
      bases de datos de grafos para ver la red de cuentas.
    - Más reglas estáticas, escritas a mano, una por cada cliente.
    - Revisar las transacciones solo al cierre del año.
    - Apagar las alertas para que el área de cumplimiento no se sature.
  answer: 0
- id: p3
  prompt: >-
    El cierre contable sigue tardando porque las facturas llegan en formatos distintos y
    la conciliación es manual. ¿Qué hace la diferencia entre un robot de RPA y la
    automatización inteligente?
  choices:
    - El RPA ya interpreta contratos ambiguos y decide el criterio contable.
    - La inteligencia artificial sustituye al ERP y borra el historial.
    - >-
      El RPA ejecuta la tarea repetida; el reconocimiento de documentos y el Machine
      Learning leen lo no estructurado y concilian.
    - "Conviene conservar la captura manual: la automatización alarga el cierre."
  answer: 2
- id: p4
  prompt: >-
    Una Big 4 deja el muestreo y revisa los asientos de diario completos de un cliente.
    ¿Qué cambia en el trabajo de auditoría?
  choices:
    - El auditor deja de usar juicio y firma lo que imprime el modelo.
    - >-
      Se puede auditar el 100% de las transacciones y detectar anomalías que el muestreo
      no veía; el auditor interpreta las alertas.
    - Desaparecen las plataformas de análisis y se vuelve al papel.
    - El muestreo de siempre es más completo que revisar todos los asientos.
  answer: 1
- id: p5
  prompt: >-
    El modelo de crédito niega un financiamiento y el cliente pide la razón. La red
    neuronal no ofrece una explicación clara. ¿Qué tensión tiene que resolver la
    dirección?
  choices:
    - "Ninguna: la precisión del modelo dispensa de explicar la negativa."
    - Publicar los datos de entrenamiento de todos los clientes.
    - Apagar el modelo y volver solo a la puntuación en papel, sin datos alternativos.
    - >-
      La obligación de explicar la negativa frente a la opacidad del modelo, y por eso
      importa la inteligencia artificial explicable.
  answer: 3
```
