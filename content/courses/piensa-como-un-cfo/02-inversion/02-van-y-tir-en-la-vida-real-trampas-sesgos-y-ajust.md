---
title: 'VAN y TIR en la vida real: Trampas, sesgos y ajustes de riesgo'
summary: 'VAN y TIR en la vida real: Trampas, sesgos y ajustes de riesgo'
durationMinutes: 20
order: 2
---

# Módulo 2.2: VAN y TIR en la vida real: Trampas, sesgos y ajustes de riesgo

En el módulo anterior vimos que el CFO es el "asignador racional de capital". Ahora veremos exactamente qué herramientas utiliza para rankear y elegir esos proyectos.

Cuando los directores de otros departamentos te presenten sus propuestas de inversión, vendrán armados con hojas de cálculo deslumbrantes. Como CFO, tu trabajo no es creer en esas hojas de cálculo, sino estresarlas. Para ello, dependes de dos métricas fundamentales: el VAN y la TIR.

## 1. VAN (Valor Actual Neto): El Rey Indiscutible

El Valor Actual Neto (VAN o NPV por sus siglas en inglés) es la métrica suprema de la creación de valor. Se basa en un principio inquebrantable: **El valor del dinero en el tiempo**. Un dólar hoy vale más que un dólar mañana, porque el dólar de hoy puede invertirse.

El VAN calcula cuánto valor económico *extra* (en dinero de hoy) generará un proyecto después de haber recuperado la inversión inicial y después de haber pagado el costo de capital (WACC).

**La regla de decisión del CFO:**
* **VAN > 0:** El proyecto genera rendimientos por encima del WACC. Se acepta.
* **VAN < 0:** El proyecto destruye valor. Se rechaza.
* **VAN = 0:** El proyecto solo paga exactamente lo que cuesta financiarse. Es indiferente económicamente.

## 2. TIR (Tasa Interna de Retorno): Popular pero Peligrosa

La TIR es la tasa de rendimiento porcentual anual que se espera que genere un proyecto. Es el "rendimiento de la inversión". Es increíblemente popular entre los CEOs y las juntas directivas porque a los humanos nos encanta hablar en porcentajes. Es más fácil digerir "Este proyecto rinde un 25%" que "Este proyecto tiene un VAN de $1.4 millones".

**La regla de decisión teórica:**
* **TIR > WACC:** Se acepta.
* **TIR < WACC:** Se rechaza.

**¿Por qué es peligrosa la TIR?**
El CFO sabe que la TIR tiene un defecto matemático fatal: asume que todos los flujos de efectivo intermedios que genere el proyecto se van a poder reinvertir a esa misma y maravillosa tasa TIR. Si un proyecto tiene una TIR del 40%, asume que podrás seguir invirtiendo el dinero que ganes al 40%, lo cual en la vida real es casi imposible de sostener. Por eso, **ante proyectos excluyentes (solo puedes elegir uno), el CFO siempre, siempre obedece al VAN absoluto, no a la TIR porcentual.**

## 3. Trampas, Sesgos y la Realidad del CFO

El verdadero trabajo del Director Financiero no es leer el resultado final del software, sino cuestionar los datos que alimentan el modelo. Como reza el dicho: *"Basura entra, basura sale"* (Garbage in, garbage out).

Aquí están los sesgos y ajustes que el CFO debe aplicar:

### A. El sesgo del "Palo de Hockey" (Optimismo Injustificado)
Los equipos comerciales siempre proyectan ventas que se ven planas el primer año y luego se disparan exponencialmente hacia arriba (como un palo de hockey). El CFO moderno, apoyado en ciencia de datos y analítica predictiva, debe ajustar estos flujos de efectivo a escenarios conservadores. Si el VAN del proyecto se vuelve negativo con solo bajar las ventas proyectadas un 10%, el proyecto es demasiado frágil.

### B. Ajuste de WACC por riesgo de proyecto
Un error de novato es usar el mismo WACC (Costo de capital de la empresa) para evaluar todos los proyectos. Si el WACC corporativo es del 10%, y estás evaluando abrir una mina en un país con alta inestabilidad geopolítica, no puedes descontar esos flujos al 10%. El CFO impone un "WACC ajustado por riesgo" (ej. 18%) a ese proyecto específico para compensar la alta probabilidad de fracaso.

### C. La falacia del Costo Hundido
Imagina que aprobas un proyecto de $5 millones. Ya gastaste $4 millones y descubres que el mercado cambió y el proyecto ya no será rentable (su VAN futuro es fuertemente negativo). El director del proyecto te dirá: *"¡No podemos cancelarlo, ya invertimos $4 millones, hay que terminarlo!"*.
El Mindset del CFO es frío: Esos $4 millones ya se perdieron, son un "costo hundido". La única pregunta válida es: ¿Invertir el último millón generará valor futuro? Si no, se cancela hoy. Un CFO nunca lanza dinero bueno para intentar salvar dinero malo.

## 📝 Quiz Rápido de Comprensión (Módulo 2.1)

Instrucciones: Evalúa tu comprensión del módulo seleccionando la respuesta correcta.

```quiz
- id: p1
  prompt: Tienes que elegir entre dos proyectos mutuamente excluyentes (solo tienes dinero para uno). El Proyecto A tiene un VAN de $2 millones y una TIR del 15%. El Proyecto B tiene un VAN de $1 millón y una TIR del 25%. ¿Qué proyecto elige el CFO y por qué?
  choices:
  - El Proyecto B, porque su porcentaje de rendimiento (25%) es mucho mayor.
  - El Proyecto A, porque el VAN mide la creación de riqueza absoluta en dinero real y siempre es el indicador superior para la toma de decisiones.
  - Ninguno, porque ambos tienen tasas muy bajas.
  - Se suman ambos y se divide el capital a la mitad.
  answer: 1
  explanation: La opción correcta es la que sostiene el criterio del módulo.
- id: p2
  prompt: ¿A qué se refiere la "falacia del costo hundido" en la toma de decisiones directivas?
  choices:
  - A la obligación contable de depreciar los barcos que se hunden.
  - A la tendencia de reducir costos de manera agresiva en los proyectos.
  - Al error de continuar invirtiendo en un proyecto destinado al fracaso solo porque ya se ha gastado mucho dinero en él, en lugar de evaluar únicamente la rentabilidad de las inversiones futuras.
  - Al proceso de hundir deliberadamente las proyecciones de ventas para ser conservadores.
  answer: 2
  explanation: La opción correcta es la que sostiene el criterio del módulo.
- id: p3
  prompt: Si el equipo comercial presenta un proyecto para lanzar un producto totalmente disruptivo en un mercado emergente desconocido, ¿qué debería hacer el CFO con la tasa de descuento (WACC) para calcular el VAN?
  choices:
  - Usar una tasa de descuento de 0% porque es un proyecto nuevo y no tiene historia.
  - Utilizar exactamente el mismo WACC corporativo que usan para su negocio tradicional y estable.
  - Aplicar un "WACC ajustado por riesgo" (una tasa más alta) para penalizar los flujos de efectivo proyectados y compensar la altísima incertidumbre y riesgo del nuevo mercado.
  - Ignorar el WACC y solo mirar la TIR.
  answer: 2
  explanation: La opción correcta es la que sostiene el criterio del módulo.
```
