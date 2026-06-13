const KMS_DATA = {
  meta: {
    title: "KMS · Calidad en Uso de Software Empresarial",
    subtitle: "Base de conocimiento sobre evaluación de calidad en uso bajo la serie ISO/IEC 25000 (SQuaRE) — dominio abierto para investigadores y profesionales",
    version: "1.0",
    updated: "2026-06-13"
  },

  groups: [
    { id: "g1", label: "Serie SQuaRE" },
    { id: "g2", label: "Marco Teórico" },
    { id: "g3", label: "Conocimiento del Dominio" },
    { id: "g4", label: "Recursos" }
  ],

  taxonomy: [
    {
      id: "cat1", group: "g1",
      label: "Calidad en Uso — Fundamentos",
      icon: "🎯",
      children: [
        { id: "cat1-1", label: "Concepto y evolución histórica" },
        { id: "cat1-2", label: "Modelos clásicos de calidad de software" },
        { id: "cat1-3", label: "Calidad del producto vs. calidad en uso" }
      ]
    },
    {
      id: "cat2", group: "g1",
      label: "Familia de normas ISO/IEC 25000",
      icon: "📋",
      children: [
        { id: "cat2-1", label: "Estructura general de la serie SQuaRE" },
        { id: "cat2-2", label: "ISO/IEC 25010:2011 — modelo original" },
        { id: "cat2-3", label: "ISO/IEC 25019:2023 — modelo vigente" },
        { id: "cat2-4", label: "ISO/IEC 25022:2016 — métricas operativas" }
      ]
    },
    {
      id: "cat3", group: "g1",
      label: "Métricas y Medición",
      icon: "📐",
      children: [
        { id: "cat3-1", label: "Métricas de eficacia" },
        { id: "cat3-2", label: "Métricas de eficiencia" },
        { id: "cat3-3", label: "Métricas de satisfacción" },
        { id: "cat3-4", label: "Normalización e interpretación" }
      ]
    },
    {
      id: "cat4", group: "g2",
      label: "Base Teórica",
      icon: "📚",
      children: [
        { id: "cat4-1", label: "Design Science Research (DSRM)" },
        { id: "cat4-2", label: "Método GQM" },
        { id: "cat4-3", label: "Software empresarial — definición y tipos" }
      ]
    },
    {
      id: "cat5", group: "g3",
      label: "Estado del Arte",
      icon: "🔬",
      children: [
        { id: "cat5-1", label: "Estudios por tipo de software" },
        { id: "cat5-2", label: "Estudios por región y sector" },
        { id: "cat5-3", label: "Brechas identificadas en la literatura" }
      ]
    },
    {
      id: "cat6", group: "g3",
      label: "Modelo Integrado de Calidad en Uso",
      icon: "⚙️",
      children: [
        { id: "cat6-1", label: "Descripción y estructura del modelo" },
        { id: "cat6-2", label: "Característica de Beneficios" },
        { id: "cat6-3", label: "Usabilidad · Accesibilidad · Idoneidad" },
        { id: "cat6-4", label: "Casos de aplicación documentados" }
      ]
    },
    {
      id: "cat7", group: "g4",
      label: "Recursos",
      icon: "📎",
      children: [
        { id: "cat7-1", label: "Glosario del dominio" },
        { id: "cat7-2", label: "Referencias bibliográficas clave" }
      ]
    }
  ],

  tags: [
    "SQuaRE","ISO-25000","ISO-25019","ISO-25022","ISO-25010",
    "calidad-en-uso","calidad-producto","métricas","eficacia","eficiencia",
    "satisfacción","beneficios","usabilidad","accesibilidad","idoneidad",
    "GQM","DSRM","software-empresarial","ERP","CRM","LMS",
    "modelo-integrado","estado-del-arte","brechas"
  ],

  articles: [
    // ── CAT 1: FUNDAMENTOS ────────────────────────────────────────
    {
      id:"a001", category:"cat1-1",
      title:"Calidad en uso: concepto, origen y evolución",
      tags:["calidad-en-uso","SQuaRE","ISO-25019","ISO-25010"],
      date:"2026-06-01",
      summary:"Trayectoria del concepto de calidad en uso desde sus primeras formulaciones hasta el modelo vigente de la ISO/IEC 25019:2023, con énfasis en el giro hacia los efectos percibidos por los stakeholders.",
      content:`La calidad en uso es el grado en que un sistema o producto satisface o excede las necesidades de los stakeholders en un contexto de uso definido, logrando objetivos beneficiosos. Esta definición, recogida en la ISO/IEC 25019:2023, representa la culminación de décadas de evolución conceptual.

**Origen del concepto**

Las primeras aproximaciones a la calidad en uso surgieron como extensión de los modelos clásicos de calidad de producto. McCall (1977) y Boehm (1978) incorporaron dimensiones orientadas al usuario —usabilidad, facilidad de uso— dentro de marcos jerárquicos centrados en atributos del producto. Sin embargo, no distinguían con precisión entre las propiedades del software y los efectos de su uso en contexto real.

El salto conceptual decisivo ocurrió con la ISO/IEC 9126 (2001), que introdujo la calidad en uso como una perspectiva independiente de la calidad del producto, definida por cuatro características: efectividad, eficiencia, satisfacción y libertad de riesgos. Esta separación reconoció que un software puede tener buenas propiedades internas y aun así fallar en contexto de uso real.

**La transición hacia ISO/IEC 25019:2023**

La ISO/IEC 25010:2011 refinó el modelo incorporando cobertura de contexto como quinta característica. La publicación de la ISO/IEC 25019:2023 representa un reencuadre más profundo: organiza la calidad en uso en torno a los *efectos* que el software genera sobre los stakeholders —beneficios, ausencia de riesgos y aceptabilidad— en lugar de hacerlo en torno a dimensiones de desempeño observable.

Este giro es significativo porque centra la evaluación en el valor que el software entrega, no solo en si el usuario completa tareas con precisión y rapidez. Refleja una comprensión más madura del rol del software en los procesos organizacionales.`
    },
    {
      id:"a002", category:"cat1-2",
      title:"Modelos clásicos de calidad de software: McCall, Boehm, FURPS y QMOOD",
      tags:["calidad-en-uso","calidad-producto","SQuaRE"],
      date:"2026-06-01",
      summary:"Revisión de los modelos fundacionales que sentaron las bases para la estandarización ISO/IEC 25000, con análisis de sus limitaciones frente a contextos modernos.",
      content:`Los modelos clásicos de calidad de software establecieron los fundamentos conceptuales y metodológicos sobre los que se construyó la estandarización posterior. Cada uno representa un avance respecto al anterior, aunque ninguno logró resolver completamente la tensión entre la calidad como propiedad del producto y la calidad como experiencia del usuario.

**McCall (1977)**
Propuso once factores de calidad agrupados en tres perspectivas de uso: revisión del producto (mantenibilidad, flexibilidad, testeabilidad), transición (portabilidad, reusabilidad, interoperabilidad) y operación (corrección, fiabilidad, eficiencia, integridad, usabilidad). Su contribución principal fue demostrar que la calidad no es un atributo único sino una familia de características evaluables por separado.

**Boehm (1978)**
Planteó un modelo jerárquico orientado a la medición cuantitativa. Incorporó características de alto nivel descomponibles en atributos primitivos medibles, anticipando la estructura de las series normativas actuales.

**FURPS — Grady y Caswell (1987)**
Modelo de gran adopción industrial que evalúa Funcionalidad, Usabilidad, Fiabilidad, Rendimiento y Soporte. Su fortaleza es la practicidad; su limitación, que no distingue entre propiedades del producto y efectos en uso.

**Dromey (1995)**
Planteó la relación entre propiedades del producto y atributos de calidad, buscando mayor rigurosidad en la trazabilidad de la medición.

**QMOOD — Bansiya y Davis (2002)**
Orientado a objetos, vincula métricas de diseño con atributos de calidad como reusabilidad y flexibilidad. Representa una especialización para entornos de desarrollo orientado a objetos.

**Limitaciones comunes**
Ninguno de estos modelos considera contextos modernos como sistemas distribuidos, arquitecturas de microservicios, inteligencia artificial o evaluación desde la perspectiva de los efectos sobre los stakeholders organizacionales, que es la orientación central de la ISO/IEC 25019:2023.`
    },
    {
      id:"a003", category:"cat1-3",
      title:"Calidad del producto vs. calidad en uso: distinción conceptual",
      tags:["calidad-en-uso","calidad-producto","ISO-25019","ISO-25010","SQuaRE"],
      date:"2026-06-01",
      summary:"Distinción fundamental entre las dos perspectivas de evaluación de la serie SQuaRE: las propiedades internas del software y los efectos de su uso en contexto real.",
      content:`La serie ISO/IEC 25000 organiza la calidad del software en perspectivas complementarias pero conceptualmente distintas. Comprender esta distinción es fundamental para diseñar evaluaciones que generen información útil para la toma de decisiones.

**Calidad del producto (ISO/IEC 25010)**
Evalúa las propiedades internas y externas del software, independientemente de su uso en contexto real. Sus características incluyen adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad (como propiedad del producto), fiabilidad, seguridad, mantenibilidad y portabilidad.

Esta perspectiva responde a preguntas como: ¿el software hace lo que debe hacer?, ¿funciona correctamente bajo carga?, ¿es fácil de mantener? Son preguntas evaluables en condiciones controladas, sin requerir usuarios reales en operación.

**Calidad en uso (ISO/IEC 25019)**
Evalúa los efectos que el uso del software genera sobre los stakeholders en contextos de uso definidos. Sus características —beneficios, ausencia de riesgos y aceptabilidad— solo son observables cuando usuarios reales interactúan con el sistema en condiciones reales de operación.

Esta perspectiva responde a preguntas como: ¿el software ayuda a los usuarios a lograr sus objetivos de negocio?, ¿genera riesgos en la operación?, ¿es aceptado como adecuado para su propósito?

**La brecha entre perspectivas**
Un software puede obtener evaluaciones favorables en calidad del producto y presentar brechas significativas en calidad en uso. Quiña-Mera et al. (2022) documentaron este fenómeno en un ERP de empresa constructora: 87% de efectividad en calidad en uso, pero con brechas en eficiencia y satisfacción no detectables mediante evaluaciones técnicas convencionales.

Esta brecha justifica la necesidad de instrumentos específicos para la evaluación de calidad en uso, como el modelo integrado que articula ISO/IEC 25019:2023 con ISO/IEC 25022:2016.`
    },

    // ── CAT 2: NORMAS ─────────────────────────────────────────────
    {
      id:"a004", category:"cat2-1",
      title:"Estructura general de la serie SQuaRE (ISO/IEC 25000)",
      tags:["SQuaRE","ISO-25000","calidad-en-uso","calidad-producto"],
      date:"2026-06-01",
      summary:"Organización interna de la familia ISO/IEC 25000, sus cinco divisiones y la relación entre las normas que la componen.",
      content:`La serie SQuaRE (Systems and Software Quality Requirements and Evaluation) es el marco normativo internacional para la especificación y evaluación de la calidad de sistemas y productos de software. La norma guía ISO/IEC 25000:2014 define su estructura, terminología común y modelos conceptuales.

**Cinco divisiones de la serie**

1. **División de gestión de calidad (ISO/IEC 2500n):** Guía general del marco, términos, definiciones y modelos de referencia. La norma ISO/IEC 25000:2014 pertenece a esta división.

2. **División de modelo de calidad (ISO/IEC 2501n):** Define los modelos de calidad del producto (ISO/IEC 25010) y calidad en uso (ISO/IEC 25019). Establece qué características evaluar.

3. **División de medición de calidad (ISO/IEC 2502n):** Proporciona las métricas para operacionalizar las características definidas en los modelos. La ISO/IEC 25022 pertenece a esta división.

4. **División de requisitos de calidad (ISO/IEC 2503n):** Guía la especificación de requisitos de calidad en proyectos de desarrollo y adquisición de software.

5. **División de evaluación de calidad (ISO/IEC 2504n):** Define procesos y técnicas para conducir evaluaciones de calidad de manera sistemática.

**Evolución normativa**
La serie SQuaRE unificó y reemplazó los lineamientos previamente establecidos en ISO/IEC 9126 (modelo de calidad) e ISO/IEC 14598 (evaluación). Su publicación representó un avance en coherencia terminológica y estructural para la comunidad de ingeniería de software.

La actualización más reciente de relevancia para la calidad en uso fue la publicación de la ISO/IEC 25019:2023, que reemplazó la parte correspondiente de la ISO/IEC 25010:2011 y reencuadró el modelo en torno a los efectos del software sobre los stakeholders.`
    },
    {
      id:"a005", category:"cat2-2",
      title:"ISO/IEC 25010:2011 — Modelo original de calidad en uso",
      tags:["ISO-25010","SQuaRE","calidad-en-uso","métricas"],
      date:"2026-06-01",
      summary:"El modelo de calidad en uso de la ISO/IEC 25010:2011 y sus cinco características: efectividad, eficiencia, satisfacción, libertad de riesgo y cobertura de contexto.",
      content:`La ISO/IEC 25010:2011 definió el modelo de calidad en uso que rigió la evaluación de software durante más de una década, hasta ser parcialmente reemplazado por la ISO/IEC 25019:2023 en lo relativo a calidad en uso.

**Las cinco características del modelo**

1. **Efectividad:** Exactitud y completitud con que los usuarios logran objetivos especificados. Es la característica más directamente observable mediante tareas de evaluación.

2. **Eficiencia:** Recursos empleados —tiempo, esfuerzo, costos— en relación con la efectividad alcanzada.

3. **Satisfacción:** Grado en que las necesidades de los usuarios se cumplen al usar el sistema. Incluye subcaracterísticas de utilidad, confianza, placer y confort.

4. **Libertad de riesgo:** Grado en que el sistema mitiga riesgos económicos, de salud, seguridad y ambientales.

5. **Cobertura de contexto:** Capacidad del sistema de ser usado con efectividad, eficiencia, satisfacción y libertad de riesgo en contextos adicionales a los originalmente especificados.

**Relación con ISO/IEC 25022:2016**
Las métricas de la ISO/IEC 25022:2016 fueron diseñadas en coherencia con este modelo. Las métricas de eficacia, eficiencia y satisfacción operacionalizan directamente las primeras tres características. Esta coherencia es precisa y sistemática.

**Vigencia actual**
Con la publicación de la ISO/IEC 25019:2023, el modelo de calidad en uso de la ISO/IEC 25010:2011 fue reemplazado. Sin embargo, la gran mayoría de los estudios empíricos publicados hasta la fecha operan bajo este marco, lo que hace necesario comprender ambos modelos para interpretar correctamente la literatura existente.`
    },
    {
      id:"a006", category:"cat2-3",
      title:"ISO/IEC 25019:2023 — Modelo vigente de calidad en uso",
      tags:["ISO-25019","SQuaRE","calidad-en-uso","beneficios","usabilidad","accesibilidad","idoneidad"],
      date:"2026-06-01",
      summary:"El modelo actualizado que reemplaza a la ISO/IEC 25010 en calidad en uso. Define tres características: beneficios, ausencia de riesgos y aceptabilidad, con foco en los efectos sobre los stakeholders.",
      content:`La ISO/IEC 25019:2023, publicada en noviembre de 2023, establece el modelo vigente de calidad en uso dentro de la serie SQuaRE. Representa un reencuadre conceptual respecto al modelo anterior de la ISO/IEC 25010:2011.

**Tres características principales**

**Beneficios**
Grado en que el uso del sistema genera efectos positivos para los stakeholders en un contexto de uso definido. Comprende tres subcaracterísticas:
- *Usabilidad:* Grado en que usuarios específicos pueden utilizar el sistema con efectividad, eficiencia y satisfacción para alcanzar objetivos en un contexto definido.
- *Accesibilidad:* Grado en que el sistema puede ser utilizado por personas con la más amplia gama de características y capacidades.
- *Idoneidad:* Grado en que el sistema proporciona la funcionalidad adecuada para satisfacer las necesidades reales de los usuarios.

**Ausencia de riesgos**
Grado en que el producto mitiga o evita riesgos económicos, de salud, seguridad o ambientales para los usuarios, la organización y terceros.

**Aceptabilidad**
Grado en que los stakeholders aceptan el sistema como adecuado para su propósito en el contexto de uso definido.

**El papel del contexto de uso**
La norma subraya que el contexto de uso —combinación de usuarios, metas, tareas, recursos y entorno— es condición indispensable para la evaluación. Las percepciones de calidad varían según las circunstancias en que el software se emplea.

**Brecha con ISO/IEC 25022:2016**
Las métricas disponibles en la ISO/IEC 25022:2016 fueron concebidas en coherencia con el modelo de la ISO/IEC 25010. La ISO/IEC 25019:2023 redefine las características desde un enfoque de efectos, generando una desalineación entre el modelo conceptual vigente y los mecanismos de medición disponibles. Esta brecha es el problema central que motiva el desarrollo de modelos integrados de evaluación.`
    },
    {
      id:"a007", category:"cat2-4",
      title:"ISO/IEC 25022:2016 — Métricas para la medición de calidad en uso",
      tags:["ISO-25022","SQuaRE","métricas","eficacia","eficiencia","satisfacción","calidad-en-uso"],
      date:"2026-06-01",
      summary:"La norma que operacionaliza las características de calidad en uso mediante métricas verificables. Cubre eficacia, eficiencia, satisfacción, libertad de riesgo y cobertura de contexto.",
      content:`La ISO/IEC 25022:2016 es la norma de la serie SQuaRE que proporciona métricas específicas para la medición de calidad en uso. Complementa el modelo de calidad al traducir características abstractas en indicadores cuantificables y verificables.

**Estructura de las métricas**
Cada métrica se define mediante: un identificador, nombre, descripción del concepto medido, función matemática de medición y método de recolección. Las métricas se organizan en cinco grupos correspondientes a las características del modelo ISO/IEC 25010.

**Cobertura de dimensiones**
- Eficacia: proporción de tareas completadas, objetivos alcanzados, errores cometidos
- Eficiencia: tiempo de tarea, eficiencia temporal, acciones innecesarias, fatiga
- Satisfacción: satisfacción general, utilidad percibida, confianza, placer
- Libertad de riesgo: mitigación de riesgos económicos, de salud y de seguridad
- Cobertura de contexto: flexibilidad y adaptabilidad en contextos no previstos

**Normalización de resultados**
El Anexo B de la norma establece directrices para normalizar los valores obtenidos, permitiendo comparabilidad entre diferentes sistemas o entre evaluaciones realizadas en distintos momentos del ciclo de vida.

**Relación con ISO/IEC 25019:2023**
Las métricas de la ISO/IEC 25022 fueron diseñadas en coherencia con la ISO/IEC 25010, no con la ISO/IEC 25019:2023. Esta desalineación no invalida su uso, pero requiere un proceso de mapeo explícito entre las características de la norma vigente y las métricas disponibles. Este mapeo es precisamente lo que un modelo integrado de evaluación debe proveer.`
    },

    // ── CAT 3: MÉTRICAS ───────────────────────────────────────────
    {
      id:"a008", category:"cat3-1",
      title:"Métricas de eficacia — ISO/IEC 25022:2016",
      tags:["ISO-25022","métricas","eficacia","usabilidad","calidad-en-uso"],
      date:"2026-06-02",
      summary:"Las cinco métricas de eficacia miden la precisión y completitud con que los usuarios logran sus objetivos al interactuar con el sistema.",
      content:`Las métricas de eficacia de la ISO/IEC 25022:2016 cuantifican la exactitud y completitud con que los usuarios alcanzan sus objetivos en un contexto de uso definido.

**Ef-1-G — Tareas completadas**
Proporción de tareas completadas correctamente sin ayuda.
Función: X = A/B (A = tareas completadas, B = tareas intentadas)
Valores cercanos a 1.0 indican alta efectividad.

**Ef-2-S — Objetivos alcanzados**
Proporción de los objetivos de la tarea que se logran correctamente sin ayuda.
Función: X = 1 − ΣAi con X ≥ 0 (Ai = valor proporcional de cada objetivo faltante)

**Ef-3-G — Errores en una tarea**
Número de errores cometidos por el usuario durante la ejecución de una tarea.
Función: X = A (A = número de errores)
Valores cercanos a 0 indican alta efectividad.

**Ef-4-G — Tareas con errores**
Proporción de tareas en las que el usuario cometió al menos un error.
Función: X = A/B (A = tareas con errores, B = total de tareas)

**Ef-5-G — Intensidad del error**
Proporción de usuarios que cometen un error durante la tarea.
Función: X = A/B (A = usuarios que cometen error, B = total de usuarios)

**Condiciones de medición**
Las métricas de eficacia requieren definir previamente las tareas a evaluar, los criterios de completitud de cada tarea y el perfil de los usuarios participantes. La observación directa o la grabación de sesiones son los métodos de recolección más comunes.

**Normalización**
Siguiendo el Anexo B de la norma, los valores se normalizan en una escala 0–1 para permitir comparabilidad entre sistemas o entre evaluaciones sucesivas del mismo sistema.`
    },
    {
      id:"a009", category:"cat3-2",
      title:"Métricas de eficiencia — ISO/IEC 25022:2016",
      tags:["ISO-25022","métricas","eficiencia","usabilidad","calidad-en-uso"],
      date:"2026-06-02",
      summary:"Las seis métricas de eficiencia cuantifican los recursos empleados en relación con los objetivos alcanzados, incluyendo tiempo, acciones y efectos de la fatiga.",
      content:`Las métricas de eficiencia de la ISO/IEC 25022:2016 miden los recursos —principalmente tiempo y esfuerzo— que los usuarios emplean para alcanzar sus objetivos con el nivel de efectividad observado.

**Ey-1-G — Tiempo de tarea**
Tiempo total para completar una tarea.
Función: X = T

**Ey-2-S — Eficiencia temporal**
Objetivos alcanzados por unidad de tiempo.
Función: X = A/T (A = objetivos alcanzados, T = tiempo total)

**Ey-3-S — Rentabilidad**
Costo total de realización por objetivo alcanzado.
Función: X = A/B (A = costo total, B = objetivos alcanzados)

**Ey-4-S — Relación de tiempo productivo**
Proporción del tiempo dedicada a acciones productivas, descontando tiempo en ayuda, recuperación de errores y búsquedas infructuosas.
Función: X = Ta/Tb (Ta = tiempo productivo, Tb = tiempo total)

**Ey-5-S — Acciones innecesarias**
Proporción de acciones realizadas que no eran necesarias para completar la tarea.
Función: X = A/B (A = acciones innecesarias, B = acciones totales)

**Ey-6-S — Consecuencias de la fatiga**
Disminución del rendimiento tras uso continuo.
Función: X = 1 − A/B (A = rendimiento actual, B = rendimiento inicial)

**Interpretación**
Un sistema eficiente permite a los usuarios alcanzar sus objetivos con el mínimo de tiempo y esfuerzo. Valores elevados en Ey-5-S (acciones innecesarias) o en Ey-6-S (fatiga) pueden indicar problemas de diseño de interacción más que limitaciones funcionales.`
    },
    {
      id:"a010", category:"cat3-3",
      title:"Métricas de satisfacción — ISO/IEC 25022:2016",
      tags:["ISO-25022","métricas","satisfacción","idoneidad","calidad-en-uso"],
      date:"2026-06-02",
      summary:"Medición de la satisfacción del usuario mediante cuestionarios estructurados. Cubre utilidad percibida, confianza, placer y satisfacción general.",
      content:`Las métricas de satisfacción de la ISO/IEC 25022:2016 operacionalizan el grado en que las necesidades, expectativas y deseos de los usuarios se cumplen al usar el sistema.

**SUs1-G — Satisfacción general**
Satisfacción general del usuario con el sistema.
Función: X = ΣAi (Ai = respuesta a cada ítem del cuestionario)
Método: cuestionario estructurado.

**Instrumento de medición recomendado**
La norma recomienda cuestionarios con escala Likert de 5 puntos para la mayoría de las dimensiones de satisfacción:
- 1 = Muy en desacuerdo
- 2 = En desacuerdo
- 3 = Neutral
- 4 = De acuerdo
- 5 = Muy de acuerdo

**Dimensiones habitualmente evaluadas**
- Utilidad percibida: el sistema ayuda a realizar el trabajo de manera efectiva
- Facilidad de uso percibida: el sistema es fácil de aprender y operar
- Confianza: el sistema funciona de manera predecible y confiable
- Satisfacción general: valoración global de la experiencia de uso

**Consideraciones de validez**
La satisfacción es una medida subjetiva, por lo que su interpretación debe complementarse con las métricas objetivas de eficacia y eficiencia. Un usuario puede reportar alta satisfacción con un sistema que presenta brechas de eficiencia, especialmente cuando no tiene referencia de sistemas alternativos.

**Evidencia empírica**
Souza-Pereira et al. (2022) obtuvieron un score QinU de 71.35% en un sistema clínico oncológico combinando métricas objetivas y subjetivas de la ISO/IEC 25022. Quiña-Mera et al. (2022) identificaron brechas en satisfacción en un ERP de empresa constructora no detectables mediante evaluaciones técnicas convencionales.`
    },
    {
      id:"a011", category:"cat3-4",
      title:"Normalización e interpretación de resultados — ISO/IEC 25022 Anexo B",
      tags:["ISO-25022","métricas","calidad-en-uso","modelo-integrado"],
      date:"2026-06-02",
      summary:"Proceso de normalización de valores métricos para garantizar comparabilidad entre sistemas y entre evaluaciones sucesivas, siguiendo las directrices del Anexo B.",
      content:`La comparabilidad de los resultados de evaluación es un requisito metodológico fundamental. El Anexo B de la ISO/IEC 25022:2016 establece las directrices para normalizar los valores obtenidos en una escala común.

**Principio de normalización**
Las métricas de la ISO/IEC 25022 tienen escalas y unidades heterogéneas: algunas son proporciones (0 a 1), otras son tiempos (segundos), otras son conteos de errores (enteros positivos). La normalización transforma estos valores a una escala común que permite:
- Comparar el desempeño entre distintos softwares evaluados con las mismas métricas
- Comparar el desempeño del mismo software en distintos momentos del tiempo
- Agregar métricas en indicadores compuestos de calidad en uso

**Proceso de normalización**
Para cada métrica se define un valor de referencia mínimo aceptable y uno óptimo. El valor normalizado expresa la posición del resultado observado en ese rango.

**Interpretación de resultados**
Una vez normalizados, los valores se contrastan con los umbrales definidos en el plan de evaluación, identificando:
- Fortalezas: dimensiones donde el sistema supera los valores de referencia
- Brechas: dimensiones donde el sistema no alcanza los umbrales mínimos aceptables
- Prioridades de mejora: brechas con mayor impacto en los objetivos de negocio

**Consideración metodológica**
Los umbrales de referencia no son universales. Dependen del tipo de software, el perfil de usuarios y el contexto de uso. Definirlos requiere conocimiento del dominio o benchmarks sectoriales como el establecido por Tsuda et al. (2019) para organizaciones japonesas.`
    },

    // ── CAT 4: BASE TEÓRICA ───────────────────────────────────────
    {
      id:"a012", category:"cat4-1",
      title:"Design Science Research Methodology (DSRM) — Peffers et al. (2007)",
      tags:["DSRM","modelo-integrado","calidad-en-uso"],
      date:"2026-06-03",
      summary:"Metodología de investigación orientada a la creación y evaluación de artefactos para resolver problemas organizacionales. Seis fases desde la identificación del problema hasta la comunicación.",
      content:`La Design Science Research Methodology (DSRM), propuesta por Peffers et al. (2007), es un enfoque de investigación orientado a la creación y evaluación de artefactos —modelos, métodos, frameworks, herramientas— que resuelven problemas organizacionales identificados.

**Fundamento epistemológico**
A diferencia de las metodologías descriptivas o explicativas, la DSRM produce conocimiento a través del diseño. El artefacto creado es simultáneamente el resultado de la investigación y el medio para demostrar que el problema identificado puede resolverse.

**Las seis fases**

1. **Identificación del problema y motivación:** Delimita el problema a resolver y justifica el valor de una solución. Requiere evidencia del problema en la práctica o la literatura.

2. **Definición de los objetivos de la solución:** Especifica qué debe lograr el artefacto, derivado del problema y del estado actual del conocimiento.

3. **Diseño y desarrollo:** Construcción del artefacto, incorporando el conocimiento teórico y empírico disponible.

4. **Demostración:** Muestra cómo el artefacto resuelve el problema en al menos una instancia concreta.

5. **Evaluación:** Analiza la utilidad, calidad o eficacia del artefacto mediante métricas u otros mecanismos de validación.

6. **Comunicación:** Presenta el problema, el artefacto, su evaluación y sus contribuciones a las audiencias pertinentes.

**Aplicabilidad en evaluación de calidad en uso**
La DSRM es particularmente apropiada para investigaciones que proponen modelos integrados de evaluación, ya que el modelo mismo es el artefacto. Su estructura garantiza coherencia entre el problema identificado, los objetivos del modelo y los mecanismos de validación.`
    },
    {
      id:"a013", category:"cat4-2",
      title:"Método GQM (Goal-Question-Metric) — Basili, Caldiera y Rombach (1994)",
      tags:["GQM","métricas","calidad-en-uso","ISO-25022","modelo-integrado"],
      date:"2026-06-03",
      summary:"Enfoque jerárquico para definir métricas alineadas con objetivos organizacionales. Tres niveles: meta (conceptual), pregunta (operacional) y métrica (cuantitativo).",
      content:`El método Goal-Question-Metric (GQM), desarrollado por Basili, Caldiera y Rombach (1994), es un enfoque para la definición y operacionalización de métricas en proyectos de software que garantiza su alineación con objetivos organizacionales.

**Premisa central**
La medición del software debe estar dirigida por objetivos. Medir sin objetivos claros produce datos sin valor interpretativo. El GQM invierte la lógica habitual: primero se define qué se quiere saber y para qué, y solo entonces se seleccionan las métricas.

**Tres niveles del modelo**

**Nivel conceptual — Meta (Goal)**
Define el objeto de medición, el propósito, el foco de calidad, el punto de vista y el entorno. Una meta bien formada especifica: medir [objeto] con el propósito de [propósito] respecto a [foco de calidad] desde el punto de vista de [perspectiva] en el contexto de [entorno].

**Nivel operacional — Pregunta (Question)**
Descompone la meta en preguntas que caracterizan la forma de evaluarla. Cada pregunta debe ser respondible con datos medibles.

**Nivel cuantitativo — Métrica (Metric)**
Define las medidas necesarias para responder cada pregunta de manera objetiva. Las métricas deben ser cuantitativas, verificables y replicables.

**GQM y la brecha ISO/IEC 25019 — ISO/IEC 25022**
El GQM es el mecanismo articulador que permite mapear las características de calidad en uso definidas en la ISO/IEC 25019:2023 —beneficios, ausencia de riesgos, aceptabilidad— con las métricas operativas de la ISO/IEC 25022:2016, que fueron diseñadas para el modelo anterior. Este mapeo explícito es la contribución metodológica central de un modelo integrado de evaluación.`
    },
    {
      id:"a014", category:"cat4-3",
      title:"Software empresarial — Definición, tipos y relevancia para la evaluación",
      tags:["software-empresarial","ERP","CRM","calidad-en-uso","métricas"],
      date:"2026-06-03",
      summary:"Caracterización del software empresarial como objeto de evaluación de calidad en uso: sus tipos, su rol en los procesos organizacionales y el impacto de sus fallas.",
      content:`El software empresarial se define como el conjunto de aplicaciones integradas que coordinan los procesos clave de negocio de una organización en un sistema unificado, con el propósito de automatizar y optimizar las operaciones y asegurar la consistencia del flujo de información (Laudon & Laudon, 2020).

**Tipos principales**

- **ERP (Enterprise Resource Planning):** Integran procesos de manufactura, finanzas, recursos humanos, cadena de suministro y otros en un sistema centralizado. Ejemplos: SAP, Oracle, Microsoft Dynamics.
- **CRM (Customer Relationship Management):** Gestionan el ciclo de vida de las relaciones con clientes, desde la captación hasta el servicio postventa.
- **LMS (Learning Management System):** Administran procesos de formación y capacitación organizacional o educativa.
- **Sistemas académicos:** Gestionan matrículas, calificaciones, asistencias y expedientes en instituciones educativas.
- **Intranets corporativas:** Centralizan la comunicación interna, gestión documental y acceso a políticas y procedimientos.

**Impacto de la baja calidad en uso**
El CISQ (2022) estima el costo de la mala calidad del software en EE.UU. en más de 2.41 billones de dólares. Tricentis (2025) reporta que el 40% de las organizaciones en Perú enfrentan pérdidas anuales de hasta 5 millones de dólares por fallas en el software.

**Por qué la calidad en uso es crítica en software empresarial**
A diferencia del software de consumo masivo, el software empresarial se usa en contextos donde las fallas tienen consecuencias operativas directas y mensurables. Sus usuarios son personas con roles específicos cuyo desempeño profesional depende de la efectividad, eficiencia y satisfacción que el sistema les provea.`
    },

    // ── CAT 5: ESTADO DEL ARTE ────────────────────────────────────
    {
      id:"a015", category:"cat5-1",
      title:"Estudios de calidad en uso por tipo de software: ERP, CRM y LMS",
      tags:["estado-del-arte","ERP","CRM","LMS","ISO-25022","calidad-en-uso","métricas"],
      date:"2026-06-04",
      summary:"Síntesis de estudios empíricos sobre evaluación de calidad en uso en distintos tipos de software empresarial, con análisis de sus aportes y limitaciones metodológicas.",
      content:`La literatura sobre evaluación de calidad en uso con métricas SQuaRE ha crecido en la última década, aunque con concentración en tipos específicos de software y contextos geográficos.

**Software ERP**
Quiña-Mera et al. (2022a) evaluaron la calidad en uso de un ERP en una empresa constructora ecuatoriana con métricas ISO/IEC 25022:2016. Resultado principal: 87% de efectividad en tareas críticas, pero con brechas identificadas en eficiencia y satisfacción no detectables mediante evaluaciones técnicas convencionales. Limitación: alcance restringido a un sector y sistema específico.

Tsuda et al. (2019) validaron un framework integral SQuaRE con organizaciones japonesas, estableciendo un benchmark industrial de referencia para el contexto asiático. Limitación: el benchmark tiene validez contextual y no es directamente transferible a otros entornos culturales.

**Software LMS**
Quiña-Mera et al. (2022b) evaluaron la calidad en uso del LMS Moodle con 83 usuarios reales en contexto educativo, confirmando la operacionalización de métricas ISO/IEC 25022 con muestras reducidas de usuarios expertos.

**Software clínico**
Souza-Pereira et al. (2022) evaluaron un sistema clínico oncológico con un modelo GQM + ISO/IEC 25022, obteniendo un score QinU de 71.35%. Aporte metodológico: demostró que la combinación GQM + ISO/IEC 25022 es viable con 5 usuarios para demostración y 18 para validación empírica.

**Software bancario**
Abu Talib et al. (2020) compararon la calidad en uso de dos softwares bancarios —código abierto y cerrado— con ISO/IEC 25010, con 10 usuarios expertos del dominio.

**Patrón común**
Todos los estudios aplican métricas ISO/IEC 25022 bajo el modelo ISO/IEC 25010. Ninguno aborda la alineación con ISO/IEC 25019:2023.`
    },
    {
      id:"a016", category:"cat5-2",
      title:"Distribución geográfica y sectorial de la investigación en calidad en uso",
      tags:["estado-del-arte","calidad-en-uso","brechas","software-empresarial"],
      date:"2026-06-04",
      summary:"Análisis de la distribución geográfica y sectorial de los estudios sobre calidad en uso con métricas SQuaRE, con énfasis en el contexto latinoamericano.",
      content:`La distribución geográfica y sectorial de la investigación en calidad en uso revela desequilibrios que tienen implicancias directas para la validez y transferibilidad de los hallazgos.

**Concentración geográfica**
La mayoría de los estudios con metodología SQuaRE provienen de contextos europeos, norteamericanos y asiáticos —particularmente Japón. Los estudios de Tsuda et al. (2019) y Nakai et al. (2017) reflejan el contexto organizacional japonés, con características culturales y de madurez tecnológica específicas.

En América Latina, la investigación es incipiente. Los estudios de Quiña-Mera et al. (2022a y 2022b) representan contribuciones desde Ecuador y constituyen actualmente las referencias más directamente aplicables al contexto latinoamericano con métricas ISO/IEC 25022.

**Concentración sectorial**
Los sectores con mayor representación en la literatura son: salud (sistemas clínicos y hospitalarios), educación (LMS y sistemas académicos) y construcción. El sector financiero y el de servicios educativos de nivel superior están subrepresentados.

**Implicancias para la investigación en Perú**
La ausencia de benchmarks regionales para software empresarial en el contexto peruano implica que los investigadores deben definir sus propios valores de referencia o justificar la adaptación de benchmarks de otros contextos. Tricentis (2025) reporta que el 40% de las organizaciones en Perú enfrentan pérdidas significativas por fallas en software, lo que señala la urgencia de investigación aplicada en este contexto.`
    },
    {
      id:"a017", category:"cat5-3",
      title:"Brechas identificadas en la literatura: el vacío de ISO/IEC 25019:2023",
      tags:["brechas","ISO-25019","ISO-25022","estado-del-arte","modelo-integrado","calidad-en-uso"],
      date:"2026-06-04",
      summary:"Análisis sistemático de las brechas en la literatura sobre calidad en uso: la principal es la ausencia de modelos que alineen ISO/IEC 25019:2023 con los mecanismos de medición disponibles.",
      content:`El análisis de la literatura sobre evaluación de calidad en uso revela un conjunto de brechas metodológicas y empíricas que delimitan el estado actual del conocimiento y orientan las prioridades de investigación.

**Brecha principal: ISO/IEC 25019:2023**
Ninguno de los estudios revisados aborda la evaluación de calidad en uso bajo el modelo de la ISO/IEC 25019:2023. Esto se explica por la reciente publicación de la norma (noviembre 2023), pero representa el vacío más significativo del estado del arte, dado que la norma redefine sustancialmente el modelo conceptual.

La desalineación resultante entre ISO/IEC 25019:2023 (define qué evaluar) e ISO/IEC 25022:2016 (operacionaliza la medición) constituye el problema de investigación central para la próxima generación de estudios en este dominio.

**Brecha empírica: software empresarial en contexto latinoamericano**
Los estudios disponibles se concentran en sectores específicos (salud, educación) y contextos geográficos (Europa, Asia). La evaluación de calidad en uso de software empresarial en organizaciones latinoamericanas —especialmente en el sector de servicios educativos— está prácticamente ausente en la literatura indexada.

**Brecha metodológica: muestras pequeñas y generalización**
La mayoría de los estudios trabajan con muestras de 5 a 20 usuarios expertos. Aunque los antecedentes confirman que esto es suficiente para la demostración y validación del modelo, la generalización de los valores obtenidos a otros contextos requiere precaución.

**Brecha normativa: benchmarks regionales**
No existen benchmarks de calidad en uso para software empresarial en el contexto latinoamericano equivalentes al establecido por Tsuda et al. (2019) para Japón. Su desarrollo es una necesidad identificada para orientar decisiones de inversión tecnológica en la región.`
    },

    // ── CAT 6: MODELO INTEGRADO ───────────────────────────────────
    {
      id:"a018", category:"cat6-1",
      title:"Modelo integrado de calidad en uso: descripción y estructura",
      tags:["modelo-integrado","ISO-25019","ISO-25022","GQM","DSRM","calidad-en-uso","software-empresarial"],
      date:"2026-06-05",
      summary:"Descripción del artefacto propuesto: un modelo que articula ISO/IEC 25019:2023 con ISO/IEC 25022:2016 mediante el método GQM para generar indicadores verificables de calidad en uso en software empresarial.",
      content:`El modelo integrado de calidad en uso es un artefacto de investigación construido bajo la DSRM con el propósito de resolver la brecha de alineación entre el modelo conceptual de calidad en uso vigente (ISO/IEC 25019:2023) y los mecanismos de medición disponibles (ISO/IEC 25022:2016).

**El problema que resuelve**
La ISO/IEC 25019:2023 define las características de calidad en uso desde los efectos sobre los stakeholders, mientras que la ISO/IEC 25022:2016 operacionaliza la medición en términos de desempeño observable del usuario. La desalineación entre ambos marcos impide una evaluación sistemática y trazable de la calidad en uso bajo el modelo normativo vigente.

**Componentes del modelo**
El modelo integra cuatro elementos:
1. ISO/IEC 25019:2023 → define las características y subcaracterísticas de calidad en uso
2. ISO/IEC 25022:2016 → provee las métricas de medición operativa
3. Método GQM → articula la relación mediante metas, preguntas y métricas
4. Contexto de uso → condición indispensable especificada para cada evaluación

**Proceso de evaluación**
El modelo opera en tres fases alineadas con la estructura GQM:
- Fase 1: Definir metas de evaluación por característica ISO/IEC 25019
- Fase 2: Formular preguntas que operacionalizan cada meta
- Fase 3: Seleccionar métricas ISO/IEC 25022 que responden cada pregunta

**Delimitación inicial**
El modelo ha sido desarrollado inicialmente para la característica de *beneficios* y sus tres subcaracterísticas (usabilidad, accesibilidad, idoneidad), por ser la característica más directamente vinculada al valor que el software entrega a los usuarios de negocio y la que cuenta con mayor cobertura en las métricas disponibles.`
    },
    {
      id:"a019", category:"cat6-2",
      title:"Característica de Beneficios — ISO/IEC 25019:2023",
      tags:["ISO-25019","beneficios","calidad-en-uso","modelo-integrado","usabilidad","accesibilidad","idoneidad"],
      date:"2026-06-05",
      summary:"La característica central del modelo integrado: los beneficios que el uso del software genera para los stakeholders, descompuestos en usabilidad, accesibilidad e idoneidad.",
      content:`La característica de *beneficios* es una de las tres características principales del modelo de calidad en uso de la ISO/IEC 25019:2023. Representa los efectos positivos que el uso del software genera para los stakeholders en un contexto de uso definido.

**Definición normativa**
Grado en que el uso del sistema o producto genera efectos positivos para los stakeholders en un contexto de uso especificado.

**Por qué esta característica es prioritaria**
Entre las tres características del modelo (beneficios, ausencia de riesgos, aceptabilidad), los beneficios son los más directamente vinculados al valor que el software entrega en los procesos de negocio. Son también los más operacionalizables con las métricas disponibles en la ISO/IEC 25022:2016.

**Tres subcaracterísticas**

*Usabilidad:* Grado en que usuarios específicos pueden utilizar el sistema con efectividad, eficiencia y satisfacción para alcanzar objetivos específicos en un contexto de uso definido. Es la subcaracterística más directamente observable mediante tareas de evaluación con usuarios reales.

*Accesibilidad:* Grado en que el sistema puede ser utilizado por personas con la más amplia gama de características y capacidades, incluyendo usuarios con discapacidades físicas, cognitivas, lingüísticas o sensoriales.

*Idoneidad:* Grado en que el sistema proporciona la funcionalidad adecuada para satisfacer las necesidades reales de los usuarios de negocio en el contexto de uso definido. Evalúa si el software hace lo que los usuarios realmente necesitan que haga, más allá de lo que técnicamente puede hacer.`
    },
    {
      id:"a020", category:"cat6-3",
      title:"Mapeo GQM: Usabilidad, Accesibilidad e Idoneidad → métricas ISO/IEC 25022",
      tags:["modelo-integrado","GQM","ISO-25019","ISO-25022","usabilidad","accesibilidad","idoneidad","métricas"],
      date:"2026-06-05",
      summary:"El mapeo explícito entre las subcaracterísticas de la característica de beneficios (ISO/IEC 25019) y las métricas operativas de la ISO/IEC 25022, articulado mediante el método GQM.",
      content:`El mapeo mediante GQM es el núcleo técnico del modelo integrado. Traduce las subcaracterísticas de beneficios definidas en la ISO/IEC 25019:2023 en métricas verificables de la ISO/IEC 25022:2016.

**Usabilidad → Eficacia y Eficiencia**

Meta GQM: Medir la usabilidad del software desde la perspectiva del usuario de negocio en el contexto de uso definido.

Preguntas:
- ¿Qué proporción de tareas críticas completan los usuarios sin asistencia? → Métrica Ef-1-G
- ¿Cuántos errores cometen los usuarios al ejecutar tareas críticas? → Métricas Ef-3-G, Ef-4-G
- ¿Cuánto tiempo requieren los usuarios para completar tareas críticas? → Métrica Ey-1-G
- ¿Qué proporción del tiempo de tarea se dedica a acciones productivas? → Métrica Ey-4-S

**Accesibilidad → Cobertura de contexto**

Meta GQM: Determinar si el sistema puede ser utilizado por usuarios con diferentes perfiles y capacidades.

Preguntas:
- ¿Existen barreras de uso para usuarios con características atípicas? → Análisis cualitativo + Ef-1-G por segmento de usuario
- ¿Varían significativamente los resultados de eficacia entre perfiles de usuario? → Comparativa Ef-1-G por perfil

**Idoneidad → Satisfacción**

Meta GQM: Evaluar si el software satisface las necesidades reales de negocio de los usuarios.

Preguntas:
- ¿En qué grado los usuarios consideran que el software cumple sus necesidades? → Métrica SUs1-G
- ¿Existen funcionalidades críticas para el negocio no soportadas por el sistema? → Análisis de tareas no completables

**Instrumento resultante**
El mapeo GQM produce un formulario de mediciones estructurado que organiza la recolección de datos por subcaracterística, garantizando la trazabilidad entre cada dato recogido y la característica de calidad en uso que informa.`
    },
    {
      id:"a021", category:"cat6-4",
      title:"Caso de aplicación: evaluación en Corporación Educativa Columbia S.A.C.",
      tags:["modelo-integrado","software-empresarial","CRM","calidad-en-uso","métricas","ERP"],
      date:"2026-06-05",
      summary:"Primera aplicación documentada del modelo integrado: evaluación de calidad en uso en tres softwares empresariales de una corporación educativa peruana.",
      content:`La Corporación Educativa Columbia S.A.C. constituye el primer caso de aplicación documentado del modelo integrado de calidad en uso ISO/IEC 25019 + 25022 + GQM.

**Perfil del caso**
- Sector: Educación superior privada, Lima, Perú
- Softwares evaluados: CRM Columbia, Columbia Intranet, Columbia Net
- Usuarios participantes: 20 usuarios expertos por software (n=60)
- Criterio de selección: muestreo intencional — softwares en operación activa con funciones críticas y usuarios expertos familiarizados con el sistema

**Softwares evaluados**

*CRM Columbia:* Sistema de gestión de relaciones con estudiantes-clientes. Función crítica: gestión del ciclo de captación, admisión y seguimiento de servicios.

*Columbia Intranet:* Plataforma corporativa de comunicación y gestión documental interna. Función crítica: acceso a políticas, procedimientos y comunicaciones institucionales.

*Columbia Net:* Sistema académico de gestión de matrículas, calificaciones y expedientes. Función crítica: operación académica de 6,000 estudiantes en cuatro sedes.

**Contexto de uso especificado**
Usuarios de negocio con al menos 6 meses de experiencia en el sistema evaluado, operando en equipos corporativos estándar en condiciones normales de funcionamiento.

**Contribución del caso**
Este caso es el primero en evaluar calidad en uso bajo el modelo ISO/IEC 25019:2023 en software empresarial del sector educativo latinoamericano. Sus resultados establecerán un punto de referencia inicial para la región y aportarán evidencia sobre la pertinencia y aplicabilidad del modelo integrado propuesto.`
    },

    // ── CAT 7: RECURSOS ───────────────────────────────────────────
    {
      id:"a022", category:"cat7-1",
      title:"Glosario del dominio — Calidad en uso y serie SQuaRE",
      tags:["SQuaRE","calidad-en-uso","ISO-25000","métricas"],
      date:"2026-06-06",
      summary:"Términos clave del dominio de calidad en uso y la serie ISO/IEC 25000, con definiciones normativas y observaciones de uso.",
      content:`**Atributo:** Propiedad inherente de una entidad que puede distinguirse cuantitativa o cualitativamente.

**Calidad en uso:** Grado en que un sistema o producto satisface o excede las necesidades de los stakeholders en un contexto de uso definido, logrando objetivos beneficiosos (ISO/IEC 25019:2023).

**Contexto de uso:** Combinación de usuarios, metas, tareas, recursos y entorno técnico, físico, social, cultural y organizacional en que se utiliza un sistema o producto.

**Efectividad:** Exactitud y completitud con que los usuarios logran los objetivos especificados al interactuar con el sistema (ISO/IEC 25022).

**Eficiencia:** Recursos empleados en relación con la exactitud y completitud con que los usuarios alcanzan sus objetivos (ISO/IEC 25022).

**Elemento de medida de calidad (QME):** Medida definida en términos de una propiedad y el método de medición para cuantificarla.

**Indicador:** Medida que proporciona una estimación o evaluación de atributos respecto a necesidades de información definidas.

**Libertad de riesgo:** Grado en que el producto mitiga o evita riesgos económicos, de salud, seguridad o ambientales.

**Medida de calidad:** Medida derivada definida como función de dos o más elementos de medida de calidad.

**Modelo de calidad:** Conjunto definido de características y relaciones que sirve de marco para especificar y evaluar la calidad.

**Satisfacción:** Grado en que las necesidades, expectativas y deseos de los usuarios se cumplen al usar un sistema o producto.

**SQuaRE:** Systems and Software Quality Requirements and Evaluation — familia de normas ISO/IEC 25000.

**Stakeholder:** Individuo u organización con interés, derecho o participación en un sistema y sus características de calidad.

**Usuario directo:** Persona que interactúa directamente con el producto o sistema en un contexto de uso específico.`
    },
    {
      id:"a023", category:"cat7-2",
      title:"Referencias bibliográficas clave del dominio",
      tags:["estado-del-arte","SQuaRE","ISO-25019","ISO-25022","GQM","DSRM","modelo-integrado"],
      date:"2026-06-06",
      summary:"Referencias fundamentales para la investigación en calidad en uso bajo la serie SQuaRE, organizadas por categoría temática.",
      content:`**Normas ISO/IEC**
- ISO/IEC 25000:2014. Systems and software quality requirements and evaluation (SQuaRE) — Guide to SQuaRE.
- ISO/IEC 25022:2016. Measurement of quality in use.
- ISO/IEC 25019:2023. Quality-in-use model.

**Metodologías**
- Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A design science research methodology for information systems research. Journal of Management Information Systems, 24(3), 45–77. https://doi.org/10.2753/MIS0742-1222240302
- Basili, V. R., Caldiera, G., & Rombach, H. D. (1994). The goal question metric approach. In Encyclopedia of software engineering. Wiley.

**Estudios empíricos fundamentales**
- Quiña-Mera, A. et al. (2022). Software quality in use: Evaluation of an ERP system in a construction company. IEEE Access, 10, 47500–47516. https://doi.org/10.1109/ACCESS.2022.3172500
- Quiña-Mera, A. et al. (2022). Quality in use evaluation of learning environments: LMS Moodle case. Education and Information Technologies, 27(4), 5053–5077. https://doi.org/10.1007/s10639-021-10800-7
- Souza-Pereira, L., Pombo, N., & Ouhbi, S. (2022). Software quality: Application of a process model for quality-in-use assessment. Journal of King Saud University, 34(7), 4626–4634. https://doi.org/10.1016/j.jksuci.2022.03.031
- Tsuda, N. et al. (2019). WSQF: Comprehensive software quality evaluation framework and benchmark. ICSE-SEIP. https://doi.org/10.1109/ICSE-SEIP.2019.00045
- Nakai, T. et al. (2017). WSQF initial framework based on ISO/IEC 25022 and 25023. IEEE QRS. https://doi.org/10.1109/QRS.2017.32
- Abu Talib, M. et al. (2020). Application of quality-in-use model to online banking software. Journal of Cases on Information Technology, 22(2). https://doi.org/10.4018/JCIT.2020040103

**Modelos clásicos**
- McCall, J. A. et al. (1977). Factors in software quality. RADC-TR-77-369.
- Boehm, B. W. et al. (1976). Quantitative evaluation of software quality. ICSE.
- Bansiya, J., & Davis, C. G. (2002). A hierarchical model for object-oriented design quality. IEEE TSE, 28(1). https://doi.org/10.1109/32.979986

**Contexto de impacto**
- CISQ. (2022). The cost of poor software quality in the U.S.: A 2022 report.
- Tricentis. (2025). Quality transformation report 2025.
- Laudon, K. C., & Laudon, J. P. (2020). Sistemas de información gerencial (14a ed.). Pearson.`
    }
  ]
};