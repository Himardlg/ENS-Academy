/* ENS Academy 0.9.0 - 16 lecciones ampliadas l12-l19 y l21-l28. */
window.ENS_DATA=window.ENS_DATA||{};ENS_DATA.lessonsExt=ENS_DATA.lessonsExt||{};Object.assign(ENS_DATA.lessonsExt,{
  "l12": {
    "objectives": [
      "Explicar los conceptos clave de alcance, dependencias y cadena de suministro en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Alcance, dependencias y cadena de suministro",
        "b": [
          "Construcción de límites, flujos, interfaces y responsabilidades externas.",
          "Duración estimada: 16 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, arts. 12-13 y Anexo II; op.ext.3/op.ext.4."
      },
      {
        "k": "concepto",
        "t": "Del servicio al sistema",
        "b": [
          "El alcance se construye desde el servicio y la información que soporta, no desde una lista improvisada de servidores.",
          "Dibuja procesos, usuarios, entradas y salidas, componentes, redes, identidades, ubicaciones y dependencias.",
          "Un componente compartido puede quedar dentro del alcance por su capacidad de afectar al servicio aunque no esté dedicado."
        ],
        "n": "El alcance se construye desde el servicio y la información que soporta, no desde una lista improvisada de servidores. Dibuja procesos, usuarios, entradas y salidas, componentes, redes, identidades, ubicaciones y dependencias. Un componente compartido puede quedar dentro del alcance por su capacidad de afectar al servicio aunque no esté dedicado."
      },
      {
        "k": "concepto",
        "t": "Terceros y servicios cloud",
        "b": [
          "Registra proveedor, servicio contratado, localización y jurisdicción cuando sea relevante, subencargados, interfaces, responsabilidades, medidas contractuales, notificación de incidentes, continuidad, devolución y borrado de información.",
          "No confundas certificaciones del proveedor con evidencia suficiente sobre el servicio concreto contratado."
        ],
        "n": "Registra proveedor, servicio contratado, localización y jurisdicción cuando sea relevante, subencargados, interfaces, responsabilidades, medidas contractuales, notificación de incidentes, continuidad, devolución y borrado de información. No confundas certificaciones del proveedor con evidencia suficiente sobre el servicio concreto contratado."
      },
      {
        "k": "ejemplo",
        "t": "Exclusiones defendibles",
        "b": [
          "Toda exclusión debe tener límite claro, justificación, responsable que la aprueba y análisis de dependencias.",
          "Si una red corporativa, IdP o plataforma de backup puede comprometer el servicio, no se excluye solo porque la gestione otra unidad.",
          "Mantén un diagrama versionado y revisa cambios."
        ],
        "n": "Toda exclusión debe tener límite claro, justificación, responsable que la aprueba y análisis de dependencias. Si una red corporativa, IdP o plataforma de backup puede comprometer el servicio, no se excluye solo porque la gestione otra unidad. Mantén un diagrama versionado y revisa cambios."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, arts. 12-13 y Anexo II; op.ext.3/op.ext.4."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué debe hacerse con un servicio compartido que puede afectar a NEXUS?",
        "o": [
          "Excluirlo automáticamente por pertenecer a otro proveedor.",
          "Analizar su dependencia, interfaces y capacidad de afectar al servicio; asignar responsabilidades y evidencias.",
          "Incluir solo su coste en el inventario."
        ],
        "a": 1,
        "e": "La delimitación considera dependencias y responsabilidades reales, no solo propiedad o ubicación.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para alcance, dependencias y cadena de suministro?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de alcance, dependencias y cadena de suministro no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, arts. 12-13 y Anexo II; op.ext.3/op.ext.4",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l13": {
    "objectives": [
      "Explicar los conceptos clave de inventario, clasificación y flujos de información en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Inventario, clasificación y flujos de información",
        "b": [
          "Trazabilidad de activos, propietarios y tratamiento de información.",
          "Duración estimada: 15 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo II: op.exp.1; principios de trazabilidad y mínimo privilegio."
      },
      {
        "k": "concepto",
        "t": "Inventario útil",
        "b": [
          "Un inventario debe permitir relacionar activos con servicios, responsables, ubicación, criticidad, propietario, proveedor, ciclo de vida y dependencias.",
          "Incluye información, software, hardware, comunicaciones, instalaciones, personal y servicios externos.",
          "Define campos obligatorios, fuente de verdad y proceso de actualización."
        ],
        "n": "Un inventario debe permitir relacionar activos con servicios, responsables, ubicación, criticidad, propietario, proveedor, ciclo de vida y dependencias. Incluye información, software, hardware, comunicaciones, instalaciones, personal y servicios externos. Define campos obligatorios, fuente de verdad y proceso de actualización."
      },
      {
        "k": "concepto",
        "t": "Flujos y clasificación",
        "b": [
          "Documenta de dónde procede la información, quién la consulta o modifica, dónde se almacena, cómo se transmite, cuánto se conserva y cómo se elimina.",
          "La clasificación debe atender a sensibilidad, requisitos del negocio y obligaciones aplicables; no inventes etiquetas normativas si la organización no las ha definido."
        ],
        "n": "Documenta de dónde procede la información, quién la consulta o modifica, dónde se almacena, cómo se transmite, cuánto se conserva y cómo se elimina. La clasificación debe atender a sensibilidad, requisitos del negocio y obligaciones aplicables; no inventes etiquetas normativas si la organización no las ha definido."
      },
      {
        "k": "ejemplo",
        "t": "Calidad y mantenimiento",
        "b": [
          "Contrasta inventario con descubrimiento técnico, CMDB, contratos, diagramas, cuentas cloud y entrevistas.",
          "Usa muestras para identificar activos huérfanos.",
          "Asigna propietario y fecha de revisión.",
          "Un inventario inicial sin control de cambios pierde valor rápidamente."
        ],
        "n": "Contrasta inventario con descubrimiento técnico, CMDB, contratos, diagramas, cuentas cloud y entrevistas. Usa muestras para identificar activos huérfanos. Asigna propietario y fecha de revisión. Un inventario inicial sin control de cambios pierde valor rápidamente."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo II: op.exp.1; principios de trazabilidad y mínimo privilegio."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál es una señal clara de que el inventario no es fiable?",
        "o": [
          "Cada activo tiene propietario y fecha de revisión.",
          "Existen componentes productivos detectados en cloud que no aparecen en el inventario ni tienen responsable.",
          "Los flujos se revisan tras cambios relevantes."
        ],
        "a": 1,
        "e": "Los activos no registrados rompen la trazabilidad del alcance, el riesgo y las medidas.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para inventario, clasificación y flujos de información?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de inventario, clasificación y flujos de información no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo II: op.exp.1; principios de trazabilidad y mínimo privilegio",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l14": {
    "objectives": [
      "Explicar los conceptos clave de metodología de análisis de riesgos en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Metodología de análisis de riesgos",
        "b": [
          "Contexto, criterios, escenarios, probabilidad, impacto y aceptación.",
          "Duración estimada: 17 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, arts. 6, 7 y 8; Anexo I."
      },
      {
        "k": "concepto",
        "t": "Definir el método antes de puntuar",
        "b": [
          "Establece escalas, criterios de impacto, probabilidad, apetito de riesgo, umbrales y autoridad de aceptación antes de analizar.",
          "La escala debe ser coherente con los objetivos del servicio y las consecuencias para las partes interesadas.",
          "No mezcles una puntuación cualitativa con precisión matemática ficticia."
        ],
        "n": "Establece escalas, criterios de impacto, probabilidad, apetito de riesgo, umbrales y autoridad de aceptación antes de analizar. La escala debe ser coherente con los objetivos del servicio y las consecuencias para las partes interesadas. No mezcles una puntuación cualitativa con precisión matemática ficticia."
      },
      {
        "k": "concepto",
        "t": "Construir escenarios completos",
        "b": [
          "Un escenario relaciona activo o proceso, amenaza, vulnerabilidad o condición, evento, consecuencia y dimensión afectada.",
          "Por ejemplo: credenciales de soporte comprometidas, ausencia de MFA y acceso remoto no restringido podrían permitir consulta o alteración de expedientes.",
          "Identifica controles existentes y sus limitaciones."
        ],
        "n": "Un escenario relaciona activo o proceso, amenaza, vulnerabilidad o condición, evento, consecuencia y dimensión afectada. Por ejemplo: credenciales de soporte comprometidas, ausencia de MFA y acceso remoto no restringido podrían permitir consulta o alteración de expedientes. Identifica controles existentes y sus limitaciones."
      },
      {
        "k": "ejemplo",
        "t": "Riesgo inherente y residual",
        "b": [
          "Valora el escenario sin controles y después con controles realmente implantados y eficaces.",
          "No reduzcas el riesgo residual por controles que solo están planificados.",
          "Registra supuestos, fuentes, incertidumbre, propietario y fecha.",
          "La valoración final necesita revisión y aprobación."
        ],
        "n": "Valora el escenario sin controles y después con controles realmente implantados y eficaces. No reduzcas el riesgo residual por controles que solo están planificados. Registra supuestos, fuentes, incertidumbre, propietario y fecha. La valoración final necesita revisión y aprobación."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, arts. 6, 7 y 8; Anexo I."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Cuándo puedes reducir la valoración del riesgo residual por un control?",
        "o": [
          "Cuando está presupuestado.",
          "Cuando existe evidencia de implantación y eficacia suficiente para el escenario.",
          "Cuando aparece mencionado en una política."
        ],
        "a": 1,
        "e": "La reducción debe basarse en controles existentes y verificados, no en intenciones o documentos aislados.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para metodología de análisis de riesgos?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de metodología de análisis de riesgos no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, arts. 6, 7 y 8; Anexo I",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l15": {
    "objectives": [
      "Explicar los conceptos clave de tratamiento, aceptación y seguimiento en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Tratamiento, aceptación y seguimiento",
        "b": [
          "Planes de tratamiento accionables y decisiones de riesgo.",
          "Duración estimada: 16 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, arts. 27-28; gestión de riesgos y declaración de aplicabilidad."
      },
      {
        "k": "concepto",
        "t": "Opciones de tratamiento",
        "b": [
          "Evitar, modificar/reducir, compartir/transferir o aceptar son opciones que deben evaluarse según el contexto.",
          "Transferir una actividad a un proveedor no elimina automáticamente la responsabilidad ni el riesgo para el servicio.",
          "Para cada opción documenta por qué es adecuada."
        ],
        "n": "Evitar, modificar/reducir, compartir/transferir o aceptar son opciones que deben evaluarse según el contexto. Transferir una actividad a un proveedor no elimina automáticamente la responsabilidad ni el riesgo para el servicio. Para cada opción documenta por qué es adecuada."
      },
      {
        "k": "concepto",
        "t": "Plan accionable",
        "b": [
          "Cada tratamiento necesita acción concreta, propietario, fecha objetivo, recursos, dependencia, prioridad, riesgo que reduce y evidencia de cierre.",
          "Define un criterio de aceptación medible: por ejemplo, porcentaje de cuentas revisadas y ausencia de accesos residuales no justificados."
        ],
        "n": "Cada tratamiento necesita acción concreta, propietario, fecha objetivo, recursos, dependencia, prioridad, riesgo que reduce y evidencia de cierre. Define un criterio de aceptación medible: por ejemplo, porcentaje de cuentas revisadas y ausencia de accesos residuales no justificados."
      },
      {
        "k": "ejemplo",
        "t": "Aceptación y revisión",
        "b": [
          "La aceptación debe realizarla una autoridad con competencia y dentro de los criterios establecidos.",
          "Registra duración, condiciones, riesgo residual, medidas compensatorias y fecha de revisión.",
          "Reabre la decisión si cambia el servicio, se produce un incidente o aparece nueva información."
        ],
        "n": "La aceptación debe realizarla una autoridad con competencia y dentro de los criterios establecidos. Registra duración, condiciones, riesgo residual, medidas compensatorias y fecha de revisión. Reabre la decisión si cambia el servicio, se produce un incidente o aparece nueva información."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, arts. 27-28; gestión de riesgos y declaración de aplicabilidad."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué convierte una aceptación de riesgo en una decisión gobernada?",
        "o": [
          "La firma de cualquier técnico.",
          "Aprobación por autoridad competente, justificación, riesgo residual, condiciones y revisión.",
          "Eliminar el riesgo del registro."
        ],
        "a": 1,
        "e": "La aceptación no borra el riesgo: documenta una decisión autorizada y revisable.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para tratamiento, aceptación y seguimiento?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de tratamiento, aceptación y seguimiento no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, arts. 27-28; gestión de riesgos y declaración de aplicabilidad",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l16": {
    "objectives": [
      "Explicar los conceptos clave de continuidad, incidentes y resiliencia en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Continuidad, incidentes y resiliencia",
        "b": [
          "Preparación, respuesta, recuperación y aprendizaje.",
          "Duración estimada: 16 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, art. 10 y Anexo II: op.exp.7; op.cont.1-4."
      },
      {
        "k": "concepto",
        "t": "Continuidad orientada al servicio",
        "b": [
          "Identifica procesos críticos, dependencias y objetivos de recuperación aprobados.",
          "RTO y RPO deben derivarse del análisis de impacto y necesidades del servicio, no elegirse por conveniencia técnica.",
          "Incluye personas, proveedores, comunicaciones, instalaciones y datos."
        ],
        "n": "Identifica procesos críticos, dependencias y objetivos de recuperación aprobados. RTO y RPO deben derivarse del análisis de impacto y necesidades del servicio, no elegirse por conveniencia técnica. Incluye personas, proveedores, comunicaciones, instalaciones y datos."
      },
      {
        "k": "concepto",
        "t": "Incidentes y escalado",
        "b": [
          "Define detección, clasificación, registro, contención, erradicación, recuperación y comunicación.",
          "Aclara quién declara un incidente, quién coordina, qué canales se usan y qué obligaciones de notificación pueden aplicar.",
          "Conserva cronología y decisiones."
        ],
        "n": "Define detección, clasificación, registro, contención, erradicación, recuperación y comunicación. Aclara quién declara un incidente, quién coordina, qué canales se usan y qué obligaciones de notificación pueden aplicar. Conserva cronología y decisiones."
      },
      {
        "k": "ejemplo",
        "t": "Pruebas y mejora",
        "b": [
          "Un plan no demuestra capacidad de recuperación.",
          "Realiza ejercicios de mesa, pruebas técnicas controladas y restauraciones representativas.",
          "Registra alcance, muestra, resultado, tiempos reales, desviaciones y acciones correctivas.",
          "Repite pruebas después de cambios importantes."
        ],
        "n": "Un plan no demuestra capacidad de recuperación. Realiza ejercicios de mesa, pruebas técnicas controladas y restauraciones representativas. Registra alcance, muestra, resultado, tiempos reales, desviaciones y acciones correctivas. Repite pruebas después de cambios importantes."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, art. 10 y Anexo II: op.exp.7; op.cont.1-4."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué evidencia es más sólida para demostrar capacidad de recuperación?",
        "o": [
          "Un plan aprobado sin pruebas.",
          "Una captura que muestra que el backup está activado.",
          "Una restauración controlada con alcance, tiempos, integridad comprobada y resultado documentado."
        ],
        "a": 2,
        "e": "La restauración probada demuestra una capacidad operativa que la mera configuración no acredita.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para continuidad, incidentes y resiliencia?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de continuidad, incidentes y resiliencia no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, art. 10 y Anexo II: op.exp.7; op.cont.1-4",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l17": {
    "objectives": [
      "Explicar los conceptos clave de categorización por dimensiones en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Categorización por dimensiones",
        "b": [
          "Valoración razonada de C, I, T, A y D.",
          "Duración estimada: 18 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo I, dimensiones C/I/T/A/D."
      },
      {
        "k": "concepto",
        "t": "Separar sistema, información y servicio",
        "b": [
          "Antes de asignar niveles, identifica qué información se maneja y qué servicios se prestan, sus usuarios, obligaciones, impactos y dependencias.",
          "Una misma plataforma puede soportar servicios con impactos distintos; analiza la unidad de categorización conforme a la norma y documenta el alcance."
        ],
        "n": "Antes de asignar niveles, identifica qué información se maneja y qué servicios se prestan, sus usuarios, obligaciones, impactos y dependencias. Una misma plataforma puede soportar servicios con impactos distintos; analiza la unidad de categorización conforme a la norma y documenta el alcance."
      },
      {
        "k": "concepto",
        "t": "Valorar cada dimensión",
        "b": [
          "Evalúa confidencialidad, integridad, trazabilidad, autenticidad y disponibilidad por separado.",
          "Describe consecuencias plausibles y magnitud para personas, organización, servicio público, activos y cumplimiento.",
          "No copies el mismo nivel a todas las dimensiones sin análisis."
        ],
        "n": "Evalúa confidencialidad, integridad, trazabilidad, autenticidad y disponibilidad por separado. Describe consecuencias plausibles y magnitud para personas, organización, servicio público, activos y cumplimiento. No copies el mismo nivel a todas las dimensiones sin análisis."
      },
      {
        "k": "ejemplo",
        "t": "Justificación y aprobación",
        "b": [
          "Relaciona cada nivel con hechos, fuentes, escenarios y responsables que validan el impacto.",
          "Registra desacuerdos y datos pendientes.",
          "La categoría resultante se obtiene aplicando las reglas del Anexo I del RD 311/2022 al sistema definido; el selector de esta herramienta es una ayuda didáctica, no una resolución normativa automática."
        ],
        "n": "Relaciona cada nivel con hechos, fuentes, escenarios y responsables que validan el impacto. Registra desacuerdos y datos pendientes. La categoría resultante se obtiene aplicando las reglas del Anexo I del RD 311/2022 al sistema definido; el selector de esta herramienta es una ayuda didáctica, no una resolución normativa automática."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo I, dimensiones C/I/T/A/D."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué justificación es profesionalmente defendible?",
        "o": [
          "Todas las dimensiones son altas porque el servicio es importante.",
          "La disponibilidad se valora como media por el impacto de una interrupción de un día en la tramitación, validado por el propietario del servicio.",
          "La categoría se copia de otro sistema parecido."
        ],
        "a": 1,
        "e": "Una valoración defendible explica escenario, consecuencia, evidencia y validación del responsable.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para categorización por dimensiones?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de categorización por dimensiones no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo I, dimensiones C/I/T/A/D",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l18": {
    "objectives": [
      "Explicar los conceptos clave de anexo i: determinación de categoría en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Anexo I: determinación de categoría",
        "b": [
          "Aplicación del resultado de dimensiones y comprobaciones normativas.",
          "Duración estimada: 17 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo I, apartado 4: determinación de categoría."
      },
      {
        "k": "concepto",
        "t": "Regla de determinación",
        "b": [
          "La categorización debe seguir el procedimiento y las reglas del Anexo I del RD 311/2022.",
          "La aplicación práctica exige comprobar el texto oficial vigente, el ámbito exacto, las reglas de agregación y cualquier supuesto particular que resulte aplicable."
        ],
        "n": "La categorización debe seguir el procedimiento y las reglas del Anexo I del RD 311/2022. La aplicación práctica exige comprobar el texto oficial vigente, el ámbito exacto, las reglas de agregación y cualquier supuesto particular que resulte aplicable."
      },
      {
        "k": "concepto",
        "t": "No confundir nivel y categoría",
        "b": [
          "Los niveles de impacto se asignan a dimensiones.",
          "La categoría del sistema es una determinación posterior.",
          "No es una media aritmética ni una etiqueta de madurez.",
          "El resultado se documenta con las valoraciones, razonamientos, alcance y aprobación."
        ],
        "n": "Los niveles de impacto se asignan a dimensiones. La categoría del sistema es una determinación posterior. No es una media aritmética ni una etiqueta de madurez. El resultado se documenta con las valoraciones, razonamientos, alcance y aprobación."
      },
      {
        "k": "ejemplo",
        "t": "Control de cambios",
        "b": [
          "Revisa la categorización si cambian servicios, información, usuarios, interconexiones, proveedores, amenazas o consecuencias.",
          "Conserva versiones anteriores y motivo del cambio para mantener trazabilidad."
        ],
        "n": "Revisa la categorización si cambian servicios, información, usuarios, interconexiones, proveedores, amenazas o consecuencias. Conserva versiones anteriores y motivo del cambio para mantener trazabilidad."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo I, apartado 4: determinación de categoría."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué debe evitarse al determinar la categoría?",
        "o": [
          "Aplicar el procedimiento del Anexo I.",
          "Calcular una media numérica de los niveles sin base normativa.",
          "Conservar la aprobación y fecha."
        ],
        "a": 1,
        "e": "La categoría se determina por el procedimiento normativo, no mediante una media inventada.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para anexo i: determinación de categoría?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de anexo i: determinación de categoría no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo I, apartado 4: determinación de categoría",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l19": {
    "objectives": [
      "Explicar los conceptos clave de selección de medidas y declaración de aplicabilidad en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Selección de medidas y declaración de aplicabilidad",
        "b": [
          "Relación entre categoría, dimensiones, medidas y riesgos.",
          "Duración estimada: 19 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, art. 28 y Anexo II, selección de medidas."
      },
      {
        "k": "concepto",
        "t": "Leer el Anexo II completo y en contexto",
        "b": [
          "El Anexo II organiza medidas de seguridad y sus condiciones de aplicación.",
          "La selección debe considerar categoría, dimensiones afectadas, alcance, requisitos específicos y posibles refuerzos.",
          "No es correcto convertir una lista genérica de controles en una declaración de aplicabilidad sin verificar el texto oficial."
        ],
        "n": "El Anexo II organiza medidas de seguridad y sus condiciones de aplicación. La selección debe considerar categoría, dimensiones afectadas, alcance, requisitos específicos y posibles refuerzos. No es correcto convertir una lista genérica de controles en una declaración de aplicabilidad sin verificar el texto oficial."
      },
      {
        "k": "concepto",
        "t": "Trazabilidad de selección",
        "b": [
          "Para cada medida registra referencia exacta, aplicabilidad, justificación, estado, responsable, evidencia, riesgo asociado y decisión de exclusión cuando proceda.",
          "Diferencia medida exigible, medida reforzada, medida no aplicable y mejora voluntaria según el marco y la guía de aplicación vigente."
        ],
        "n": "Para cada medida registra referencia exacta, aplicabilidad, justificación, estado, responsable, evidencia, riesgo asociado y decisión de exclusión cuando proceda. Diferencia medida exigible, medida reforzada, medida no aplicable y mejora voluntaria según el marco y la guía de aplicación vigente."
      },
      {
        "k": "ejemplo",
        "t": "Evitar equivalencias superficiales",
        "b": [
          "Una política, producto o certificado puede contribuir a una medida, pero no prueba por sí solo todos sus requisitos.",
          "Analiza alcance, configuración, operación, excepciones y eficacia.",
          "Usa la herramienta como matriz de trabajo y contrasta cada requisito con el Anexo II oficial y guías CCN-STIC aplicables."
        ],
        "n": "Una política, producto o certificado puede contribuir a una medida, pero no prueba por sí solo todos sus requisitos. Analiza alcance, configuración, operación, excepciones y eficacia. Usa la herramienta como matriz de trabajo y contrasta cada requisito con el Anexo II oficial y guías CCN-STIC aplicables."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, art. 28 y Anexo II, selección de medidas."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué demuestra una declaración de aplicabilidad sólida?",
        "o": [
          "Una lista de controles copiada de una plantilla.",
          "Una decisión trazable por medida, con referencia, aplicabilidad, justificación, estado, responsable y evidencia.",
          "Que se compró una herramienta GRC."
        ],
        "a": 1,
        "e": "La trazabilidad permite explicar por qué una medida aplica, cómo se cumple y con qué se verifica.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para selección de medidas y declaración de aplicabilidad?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de selección de medidas y declaración de aplicabilidad no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, art. 28 y Anexo II, selección de medidas",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l21": {
    "objectives": [
      "Explicar los conceptos clave de identidades, accesos y privilegios en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Identidades, accesos y privilegios",
        "b": [
          "Ciclo de vida de cuentas, mínimo privilegio y revisiones.",
          "Duración estimada: 17 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo II: op.acc.1-6."
      },
      {
        "k": "concepto",
        "t": "Ciclo de vida de identidad",
        "b": [
          "Cada alta, cambio y baja debe vincularse a una solicitud autorizada, identidad única, propietario y fecha.",
          "Integra procesos de RR.",
          "HH., proveedor y soporte.",
          "Las cuentas huérfanas, compartidas o sin propietario son señales de riesgo."
        ],
        "n": "Cada alta, cambio y baja debe vincularse a una solicitud autorizada, identidad única, propietario y fecha. Integra procesos de RR. HH., proveedor y soporte. Las cuentas huérfanas, compartidas o sin propietario son señales de riesgo."
      },
      {
        "k": "concepto",
        "t": "Mínimo privilegio y privilegios",
        "b": [
          "Asigna permisos por función y necesidad.",
          "Separa cuentas ordinarias y administrativas, protege credenciales privilegiadas, registra sesiones y limita accesos de emergencia.",
          "Las excepciones deben ser temporales, justificadas y revisadas."
        ],
        "n": "Asigna permisos por función y necesidad. Separa cuentas ordinarias y administrativas, protege credenciales privilegiadas, registra sesiones y limita accesos de emergencia. Las excepciones deben ser temporales, justificadas y revisadas."
      },
      {
        "k": "ejemplo",
        "t": "Revisión efectiva",
        "b": [
          "Define frecuencia basada en riesgo y cambios, responsables de confirmar permisos, muestra, tratamiento de discrepancias y evidencia de retirada.",
          "Comprueba técnicamente que los permisos revocados dejan de funcionar.",
          "Una hoja firmada sin contraste técnico puede ser insuficiente."
        ],
        "n": "Define frecuencia basada en riesgo y cambios, responsables de confirmar permisos, muestra, tratamiento de discrepancias y evidencia de retirada. Comprueba técnicamente que los permisos revocados dejan de funcionar. Una hoja firmada sin contraste técnico puede ser insuficiente."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo II: op.acc.1-6."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué prueba aporta mayor confianza en una baja de usuario?",
        "o": [
          "La solicitud de baja archivada.",
          "La exportación de usuarios sin fecha.",
          "La baja aprobada y la comprobación posterior de que la cuenta ya no autentica ni conserva sesiones o tokens válidos."
        ],
        "a": 2,
        "e": "La verificación técnica confirma que el acceso realmente quedó revocado.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para identidades, accesos y privilegios?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de identidades, accesos y privilegios no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo II: op.acc.1-6",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l22": {
    "objectives": [
      "Explicar los conceptos clave de registro, monitorización y gestión de vulnerabilidades en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Registro, monitorización y gestión de vulnerabilidades",
        "b": [
          "Detección, correlación, priorización y respuesta.",
          "Duración estimada: 16 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo II: op.exp.6-8 y op.mon.1-3."
      },
      {
        "k": "concepto",
        "t": "Registro útil",
        "b": [
          "Define qué eventos registrar, origen, sincronización horaria, integridad, retención, acceso y protección.",
          "Los registros deben permitir reconstruir eventos relevantes y atribuir acciones.",
          "Evita recoger datos excesivos sin propósito y controles de acceso."
        ],
        "n": "Define qué eventos registrar, origen, sincronización horaria, integridad, retención, acceso y protección. Los registros deben permitir reconstruir eventos relevantes y atribuir acciones. Evita recoger datos excesivos sin propósito y controles de acceso."
      },
      {
        "k": "concepto",
        "t": "Monitorización",
        "b": [
          "Establece casos de uso, umbrales, responsables, cobertura y escalado.",
          "Una consola en verde no demuestra que las alertas sean adecuadas ni que alguien las revise.",
          "Prueba alertas con eventos controlados y conserva resultados."
        ],
        "n": "Establece casos de uso, umbrales, responsables, cobertura y escalado. Una consola en verde no demuestra que las alertas sean adecuadas ni que alguien las revise. Prueba alertas con eventos controlados y conserva resultados."
      },
      {
        "k": "ejemplo",
        "t": "Vulnerabilidades y remediación",
        "b": [
          "Mantén inventario, fuentes de detección, priorización por exposición e impacto, plazos, excepciones y verificación del parche.",
          "Registra falsos positivos con justificación.",
          "Un escaneo puntual no equivale a un proceso de gestión de vulnerabilidades."
        ],
        "n": "Mantén inventario, fuentes de detección, priorización por exposición e impacto, plazos, excepciones y verificación del parche. Registra falsos positivos con justificación. Un escaneo puntual no equivale a un proceso de gestión de vulnerabilidades."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo II: op.exp.6-8 y op.mon.1-3."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Cómo verificas que la monitorización funciona?",
        "o": [
          "Preguntando si existe un SIEM.",
          "Generando un evento controlado, comprobando su recepción, alerta, escalado y registro de tratamiento.",
          "Revisando el color del panel."
        ],
        "a": 1,
        "e": "Una prueba de extremo a extremo demuestra que el evento se detecta y se gestiona.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para registro, monitorización y gestión de vulnerabilidades?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de registro, monitorización y gestión de vulnerabilidades no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo II: op.exp.6-8 y op.mon.1-3",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l23": {
    "objectives": [
      "Explicar los conceptos clave de diseño del programa de auditoría en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Diseño del programa de auditoría",
        "b": [
          "Objetivos, alcance, criterios, riesgos y muestreo.",
          "Duración estimada: 17 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, art. 31 y Anexo III."
      },
      {
        "k": "concepto",
        "t": "Independencia y objetivos",
        "b": [
          "Define objetivo, alcance, periodo, sistemas, ubicaciones, criterios y limitaciones.",
          "Gestiona conflictos de interés y competencias del equipo.",
          "La auditoría debe evaluar con objetividad y no convertirse en una autojustificación del área auditada."
        ],
        "n": "Define objetivo, alcance, periodo, sistemas, ubicaciones, criterios y limitaciones. Gestiona conflictos de interés y competencias del equipo. La auditoría debe evaluar con objetividad y no convertirse en una autojustificación del área auditada."
      },
      {
        "k": "concepto",
        "t": "Programa basado en riesgo",
        "b": [
          "Prioriza procesos y medidas por categoría, criticidad, cambios, incidentes, resultados previos y exposición.",
          "Para cada prueba define afirmación, población, muestra, procedimiento, evidencia esperada y criterio de evaluación."
        ],
        "n": "Prioriza procesos y medidas por categoría, criticidad, cambios, incidentes, resultados previos y exposición. Para cada prueba define afirmación, población, muestra, procedimiento, evidencia esperada y criterio de evaluación."
      },
      {
        "k": "ejemplo",
        "t": "Muestreo y límites",
        "b": [
          "Documenta población, método, tamaño, selección y limitaciones.",
          "Una muestra pequeña puede identificar indicios, pero no permite extrapolar automáticamente a toda la población.",
          "Aumenta muestra cuando aparecen excepciones y explica el alcance de la conclusión."
        ],
        "n": "Documenta población, método, tamaño, selección y limitaciones. Una muestra pequeña puede identificar indicios, pero no permite extrapolar automáticamente a toda la población. Aumenta muestra cuando aparecen excepciones y explica el alcance de la conclusión."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, art. 31 y Anexo III."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué debe acompañar a una conclusión basada en una muestra?",
        "o": [
          "El tamaño y método de selección, población, resultados y límites de extrapolación.",
          "Solo el número de excepciones.",
          "Una afirmación absoluta de que todo el sistema cumple."
        ],
        "a": 0,
        "e": "La conclusión debe ser proporcional al diseño de muestra y a la evidencia obtenida.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para diseño del programa de auditoría?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de diseño del programa de auditoría no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, art. 31 y Anexo III",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l24": {
    "objectives": [
      "Explicar los conceptos clave de pruebas y evaluación de evidencias en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Pruebas y evaluación de evidencias",
        "b": [
          "Inspección, entrevista, observación y reperformance.",
          "Duración estimada: 18 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo III: evidencias, pruebas y auditoría."
      },
      {
        "k": "concepto",
        "t": "Tipos de procedimientos",
        "b": [
          "La inspección documental verifica registros y aprobaciones; la observación permite ver una actividad; la entrevista obtiene explicaciones; la reperformance reproduce una comprobación.",
          "Combina procedimientos cuando sea necesario.",
          "La evidencia obtenida debe responder a un objetivo de auditoría."
        ],
        "n": "La inspección documental verifica registros y aprobaciones; la observación permite ver una actividad; la entrevista obtiene explicaciones; la reperformance reproduce una comprobación. Combina procedimientos cuando sea necesario. La evidencia obtenida debe responder a un objetivo de auditoría."
      },
      {
        "k": "concepto",
        "t": "Suficiencia y adecuación",
        "b": [
          "Valora relevancia, fiabilidad, integridad, actualidad y cobertura.",
          "Una captura aislada puede ser manipulable o no representar el periodo.",
          "Contrasta con logs, configuración, tickets, entrevistas y muestras.",
          "Registra quién entregó la evidencia, cuándo y cómo se preservó."
        ],
        "n": "Valora relevancia, fiabilidad, integridad, actualidad y cobertura. Una captura aislada puede ser manipulable o no representar el periodo. Contrasta con logs, configuración, tickets, entrevistas y muestras. Registra quién entregó la evidencia, cuándo y cómo se preservó."
      },
      {
        "k": "ejemplo",
        "t": "Conclusión prudente",
        "b": [
          "Distingue ausencia de evidencia, evidencia de ausencia y limitación de alcance.",
          "No declares que un control no existe solo porque no se entregó un documento si hay otras fuentes; tampoco declares eficacia por una política aprobada."
        ],
        "n": "Distingue ausencia de evidencia, evidencia de ausencia y limitación de alcance. No declares que un control no existe solo porque no se entregó un documento si hay otras fuentes; tampoco declares eficacia por una política aprobada."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo III: evidencias, pruebas y auditoría."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué haces si la evidencia entregada no cubre el periodo auditado?",
        "o": [
          "La aceptas sin reservas.",
          "Registras la limitación, solicitas evidencia alternativa o amplías pruebas y ajustas la conclusión.",
          "La sustituyes por una declaración verbal."
        ],
        "a": 1,
        "e": "La actualidad y cobertura de la evidencia afectan a la fuerza de la conclusión.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para pruebas y evaluación de evidencias?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de pruebas y evaluación de evidencias no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo III: evidencias, pruebas y auditoría",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l25": {
    "objectives": [
      "Explicar los conceptos clave de hallazgos, no conformidades y seguimiento en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Hallazgos, no conformidades y seguimiento",
        "b": [
          "Redacción objetiva, causa, efecto y verificación de acciones.",
          "Duración estimada: 17 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, art. 31 y Anexo III: hallazgos y acciones correctoras."
      },
      {
        "k": "concepto",
        "t": "Estructura del hallazgo",
        "b": [
          "Describe condición observada, criterio aplicable, evidencia, causa cuando pueda sustentarse, efecto o riesgo y acción recomendada.",
          "Identifica la muestra y evita adjetivos o conclusiones no probadas.",
          "Si la causa es hipótesis, indícalo como tal."
        ],
        "n": "Describe condición observada, criterio aplicable, evidencia, causa cuando pueda sustentarse, efecto o riesgo y acción recomendada. Identifica la muestra y evita adjetivos o conclusiones no probadas. Si la causa es hipótesis, indícalo como tal."
      },
      {
        "k": "concepto",
        "t": "Clasificación y comunicación",
        "b": [
          "Aplica la metodología de clasificación acordada.",
          "Separa incumplimiento de requisito, debilidad de control, oportunidad de mejora y limitación de auditoría.",
          "Permite que el auditado aporte hechos y evidencia, sin negociar la objetividad del resultado."
        ],
        "n": "Aplica la metodología de clasificación acordada. Separa incumplimiento de requisito, debilidad de control, oportunidad de mejora y limitación de auditoría. Permite que el auditado aporte hechos y evidencia, sin negociar la objetividad del resultado."
      },
      {
        "k": "ejemplo",
        "t": "Seguimiento",
        "b": [
          "La acción correctiva debe abordar la causa y definir responsable, plazo, evidencia y criterio de eficacia.",
          "El auditor verifica la implantación y, cuando corresponda, la eficacia después de un periodo adecuado.",
          "Cerrar un ticket no equivale a cerrar el hallazgo."
        ],
        "n": "La acción correctiva debe abordar la causa y definir responsable, plazo, evidencia y criterio de eficacia. El auditor verifica la implantación y, cuando corresponda, la eficacia después de un periodo adecuado. Cerrar un ticket no equivale a cerrar el hallazgo."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, art. 31 y Anexo III: hallazgos y acciones correctoras."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Cuándo debe cerrarse un hallazgo?",
        "o": [
          "Cuando el responsable dice que lo ha corregido.",
          "Cuando se verifica la acción y se obtiene evidencia suficiente de que aborda el problema y es eficaz.",
          "Cuando se cambia su prioridad."
        ],
        "a": 1,
        "e": "El cierre exige verificación independiente conforme al criterio definido.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para hallazgos, no conformidades y seguimiento?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de hallazgos, no conformidades y seguimiento no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, art. 31 y Anexo III: hallazgos y acciones correctoras",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l26": {
    "objectives": [
      "Explicar los conceptos clave de caso integral: preparar la revisión ejecutiva en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Caso integral: preparar la revisión ejecutiva",
        "b": [
          "Consolidar alcance, riesgos, categoría, medidas y decisiones.",
          "Duración estimada: 18 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, arts. 28, 31 y 40-41."
      },
      {
        "k": "concepto",
        "t": "Construir una historia coherente",
        "b": [
          "El expediente debe contar una historia trazable: qué servicio se protege, qué información trata, quién decide, qué puede ocurrir, qué impactos se valoran, qué categoría resulta y qué medidas se seleccionan.",
          "Cada conclusión debe enlazar con una fuente y un entregable."
        ],
        "n": "El expediente debe contar una historia trazable: qué servicio se protege, qué información trata, quién decide, qué puede ocurrir, qué impactos se valoran, qué categoría resulta y qué medidas se seleccionan. Cada conclusión debe enlazar con una fuente y un entregable."
      },
      {
        "k": "concepto",
        "t": "Gestionar vacíos",
        "b": [
          "Separa hechos, hipótesis y pendientes.",
          "Registra qué información falta, su impacto sobre la decisión, quién la obtiene y cuándo.",
          "No ocultes vacíos para que el expediente parezca completo.",
          "Una incertidumbre explícita es más profesional que una certeza inventada."
        ],
        "n": "Separa hechos, hipótesis y pendientes. Registra qué información falta, su impacto sobre la decisión, quién la obtiene y cuándo. No ocultes vacíos para que el expediente parezca completo. Una incertidumbre explícita es más profesional que una certeza inventada."
      },
      {
        "k": "ejemplo",
        "t": "Preparar la revisión",
        "b": [
          "Resume decisiones, riesgos residuales, desviaciones, recursos necesarios, hitos, dependencias y decisiones que requiere la dirección.",
          "Mantén anexos técnicos para que la síntesis no pierda trazabilidad."
        ],
        "n": "Resume decisiones, riesgos residuales, desviaciones, recursos necesarios, hitos, dependencias y decisiones que requiere la dirección. Mantén anexos técnicos para que la síntesis no pierda trazabilidad."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, arts. 28, 31 y 40-41."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué debe elevarse a dirección?",
        "o": [
          "Solo una puntuación de cumplimiento.",
          "Decisiones pendientes, riesgos residuales, impactos, recursos, responsables y opciones con sus consecuencias.",
          "Una lista de herramientas instaladas."
        ],
        "a": 1,
        "e": "La dirección necesita decidir sobre riesgos, recursos y prioridades, no solo ver un porcentaje.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para caso integral: preparar la revisión ejecutiva?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de caso integral: preparar la revisión ejecutiva no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, arts. 28, 31 y 40-41",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l27": {
    "objectives": [
      "Explicar los conceptos clave de defensa técnica y entrevista de auditoría en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Defensa técnica y entrevista de auditoría",
        "b": [
          "Responder con evidencia, límites y razonamiento reproducible.",
          "Duración estimada: 17 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, Anexo III: metodología, alcance, hechos y observaciones."
      },
      {
        "k": "concepto",
        "t": "Responder sin improvisar",
        "b": [
          "Ante una pregunta, aclara el alcance, identifica el criterio, muestra evidencia, explica el procedimiento de comprobación y reconoce límites.",
          "No sustituyas una respuesta verificable por una promesa de mejora futura."
        ],
        "n": "Ante una pregunta, aclara el alcance, identifica el criterio, muestra evidencia, explica el procedimiento de comprobación y reconoce límites. No sustituyas una respuesta verificable por una promesa de mejora futura."
      },
      {
        "k": "concepto",
        "t": "Trazabilidad documental",
        "b": [
          "Cada afirmación importante debe conducir a un registro, versión, responsable y fecha.",
          "Prepara índice de evidencias, control de acceso, protección de datos y disponibilidad de documentación.",
          "Verifica que la evidencia presentada corresponde al sistema auditado."
        ],
        "n": "Cada afirmación importante debe conducir a un registro, versión, responsable y fecha. Prepara índice de evidencias, control de acceso, protección de datos y disponibilidad de documentación. Verifica que la evidencia presentada corresponde al sistema auditado."
      },
      {
        "k": "ejemplo",
        "t": "Manejo de discrepancias",
        "b": [
          "Si hay desacuerdo, pide que se concrete el hecho, criterio o evidencia discutida.",
          "Registra la respuesta y evalúa nueva información.",
          "No modifiques retrospectivamente el expediente sin control de versiones."
        ],
        "n": "Si hay desacuerdo, pide que se concrete el hecho, criterio o evidencia discutida. Registra la respuesta y evalúa nueva información. No modifiques retrospectivamente el expediente sin control de versiones."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, Anexo III: metodología, alcance, hechos y observaciones."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál es la mejor respuesta ante una evidencia que no puedes localizar?",
        "o": [
          "Afirmar que existe porque debería existir.",
          "Reconocer la limitación, registrar la petición y no sostener una conclusión que dependa de esa evidencia.",
          "Cambiar el criterio de auditoría."
        ],
        "a": 1,
        "e": "Reconocer límites evita afirmaciones no sustentadas y permite completar la verificación.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para defensa técnica y entrevista de auditoría?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de defensa técnica y entrevista de auditoría no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, Anexo III: metodología, alcance, hechos y observaciones",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  },
  "l28": {
    "objectives": [
      "Explicar los conceptos clave de plan de mejora y ciclo de vida del ens en el contexto de NEXUS-GD.",
      "Identificar el requisito aplicable y distinguirlo de una buena práctica no obligatoria.",
      "Seleccionar evidencias suficientes y diseñar una comprobación reproducible.",
      "Redactar una decisión trazable, con responsable, alcance y límites."
    ],
    "slides": [
      {
        "k": "portada",
        "t": "Plan de mejora y ciclo de vida del ENS",
        "b": [
          "Mantener la adecuación tras cambios, auditorías e incidentes.",
          "Duración estimada: 16 min",
          "Caso guía: NEXUS-GD"
        ],
        "n": "Esta lección amplía el recorrido 0.7.0 con una secuencia aplicada al expediente NEXUS-GD. La referencia normativa principal es RD 311/2022, arts. 27, 31 y 39: mejora continua y actualización."
      },
      {
        "k": "concepto",
        "t": "La adecuación no termina",
        "b": [
          "El entorno cambia: servicios, proveedores, tecnología, amenazas, personal y normativa.",
          "Establece revisiones periódicas y disparadores extraordinarios.",
          "Mantén responsables, recursos y seguimiento ejecutivo."
        ],
        "n": "El entorno cambia: servicios, proveedores, tecnología, amenazas, personal y normativa. Establece revisiones periódicas y disparadores extraordinarios. Mantén responsables, recursos y seguimiento ejecutivo."
      },
      {
        "k": "concepto",
        "t": "Indicadores útiles",
        "b": [
          "Mide cobertura de activos, revisiones de acceso realizadas, restauraciones satisfactorias, vulnerabilidades fuera de plazo, incidentes, acciones vencidas y hallazgos reabiertos.",
          "Define fórmula, población, fuente, frecuencia y propietario.",
          "Evita métricas que premien cerrar sin eficacia."
        ],
        "n": "Mide cobertura de activos, revisiones de acceso realizadas, restauraciones satisfactorias, vulnerabilidades fuera de plazo, incidentes, acciones vencidas y hallazgos reabiertos. Define fórmula, población, fuente, frecuencia y propietario. Evita métricas que premien cerrar sin eficacia."
      },
      {
        "k": "ejemplo",
        "t": "Mejora basada en resultados",
        "b": [
          "Usa incidentes, pruebas, auditorías y ejercicios para actualizar riesgos, medidas y formación.",
          "Revisa si las acciones redujeron el riesgo esperado.",
          "Conserva decisiones y versiones para demostrar evolución y aprendizaje."
        ],
        "n": "Usa incidentes, pruebas, auditorías y ejercicios para actualizar riesgos, medidas y formación. Revisa si las acciones redujeron el riesgo esperado. Conserva decisiones y versiones para demostrar evolución y aprendizaje."
      },
      {
        "k": "normativa",
        "t": "Qué debe poder demostrarse",
        "b": [
          "Requisito identificado",
          "Responsable y alcance",
          "Evidencia verificable",
          "Prueba de eficacia"
        ],
        "n": "Para NEXUS-GD, no basta con afirmar que la medida existe. Debe quedar trazable la decisión, su responsable, la evidencia y la comprobación de que funciona. RD 311/2022, arts. 27, 31 y 39: mejora continua y actualización."
      },
      {
        "k": "practica",
        "t": "Actividad aplicada a NEXUS-GD",
        "b": [
          "Define una decisión concreta",
          "Selecciona evidencia suficiente",
          "Diseña una prueba de comprobación",
          "Indica qué harías si falla"
        ],
        "n": "Trabaja con un caso de NEXUS-GD y redacta una respuesta que permita a un tercero reproducir tu razonamiento. Evita confundir documentación declarativa con evidencia de eficacia."
      },
      {
        "k": "alerta",
        "t": "Errores frecuentes",
        "b": [
          "Confundir existencia con eficacia",
          "Usar una captura aislada como prueba completa",
          "No delimitar alcance o responsable",
          "Declarar conformidad por una sola evidencia"
        ],
        "n": "La auditoría y la gestión ENS exigen conclusiones proporcionales a los hechos disponibles. Si falta evidencia, decláralo como limitación y pide la comprobación adecuada."
      },
      {
        "k": "resumen",
        "t": "Cierre",
        "b": [
          "Requisito → decisión → evidencia → prueba",
          "La trazabilidad importa tanto como el control",
          "Las excepciones deben quedar justificadas"
        ],
        "n": "Completa la comprobación y guarda tu respuesta profesional en el expediente de NEXUS-GD."
      }
    ],
    "quiz": [
      {
        "q": "¿Qué caracteriza un ciclo de mejora efectivo?",
        "o": [
          "Revisar indicadores y actualizar controles a partir de resultados y cambios.",
          "Mantener el expediente congelado después de la auditoría.",
          "Cerrar acciones por fecha sin comprobar eficacia."
        ],
        "a": 0,
        "e": "La mejora continua utiliza evidencia de operación, cambios e incidentes para revisar el sistema.",
        "diff": 2
      },
      {
        "q": "En NEXUS-GD, ¿qué enfoque aporta una evidencia más sólida para plan de mejora y ciclo de vida del ens?",
        "o": [
          "Una captura de pantalla aislada sin fecha ni responsable",
          "Un documento que afirma que la medida existe",
          "Una combinación de criterio, evidencia fechada y prueba reproducible",
          "Una certificación genérica del proveedor"
        ],
        "a": 2,
        "e": "La evidencia debe permitir relacionar el requisito con un hecho verificable y, cuando corresponda, con una prueba de eficacia.",
        "diff": 2
      },
      {
        "q": "¿Qué debe hacerse si una comprobación de plan de mejora y ciclo de vida del ens no permite sostener la conclusión prevista?",
        "o": [
          "Declarar automáticamente incumplimiento global",
          "Ocultar la limitación para no bloquear el informe",
          "Registrar la limitación, pedir evidencia adicional o ejecutar la prueba adecuada y revisar la conclusión",
          "Sustituir la evidencia por la opinión del responsable"
        ],
        "a": 2,
        "e": "Una conclusión profesional debe quedar limitada por la evidencia disponible y revisarse cuando se obtengan nuevos hechos.",
        "diff": 3
      }
    ],
    "refs": [
      {
        "src": "RD 311/2022",
        "loc": "RD 311/2022, arts. 27, 31 y 39: mejora continua y actualización",
        "kind": "obligacion",
        "note": "Referencia normativa principal para la lección."
      }
    ]
  }
});
