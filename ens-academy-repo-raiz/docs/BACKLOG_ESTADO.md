# Estado del backlog 0.8.0 (honesto)
Leyenda: ✔ implementado y probado (E2E Chromium) · ◐ parcial · ✖ pendiente.
Esta versión NO cumple todas las condiciones de aceptación del backlog. No debe considerarse «0.8.0 terminada».

| Bloque | Estado | Detalle |
|---|---|---|
| BASE-01..07 | ✔ | Inventario hecho; datos 0.7.0 migrados sin pérdida (probado), copia previa en localStorage; regresión E2E. |
| EDU-01..06 | ✔ | Visor de diapositivas para las 28 lecciones. Lecciones l1–l11 y l20 con contenido ampliado (10–11 diapositivas, objetivos, referencias normativas, ejemplo NEXUS, errores frecuentes, ejercicio, solución razonada, 3 preguntas con dificultad). Las otras 16 se muestran como diapositivas generadas desde el texto de 0.7.0 (sin ampliar). |
| EDU-07 | ✔ | Banco ampliado a 151 preguntas y evaluación final de competencias. |
| EDU-08 | ✖ | Sin pruebas finales por nivel (hay cuestionario filtrable por nivel). |
| EDU-09 | ✔ | Repaso de errores y recomendaciones de estudio por nivel. |
| EDU-10 | ◐ | Respuestas e intentos guardados; sin análisis de progreso formativo por competencia. |
| ENS-01..04, 07..12 | ✔ | Inventario, dependencias, valoración, reglas con explicación, 5 estados, justificación de n.a., compensatorias, riesgos–medidas, responsables/plazos, historial. |
| ENS-05 | ✔ | 73 medidas disponibles en la tabla de selección. |
| ENS-06 | ✔ | 73 medidas con ficha; las 49 adicionales op.exp.10–mp.s.4 incluyen requisito, aplicación, evidencias y pruebas con referencia BOE. |
| NEX-01..04, 06, 10 | ✔ | |
| NEX-05, 07, 08, 09 | ◐ | Riesgos vinculados (sin método de análisis completo); evidencias y hallazgos del expediente sin vínculo fuerte con medidas. |
| Labs técnicos | Retirados en 1.4.1 | Sustituidos por 4 casos técnicos nuevos en CTF 2.0 (CTF-06 a CTF-09). |
| CTF-01 | ✔ | Investigación guiada. |
| CTF-02..05 | ✔ | Investigaciones con 7 evidencias relevantes cada una; verificado que desbloquean con razonamiento correcto y no sin investigar. |
| AUD-01,02,04,05,07..10 | ✔ | |
| AUD-03, AUD-06 | ✔ | La auditoría incorpora selección razonada de medidas y clasificación de evidencia por suficiencia. |
| EVA-02, 04, 06, 07 | ✔ | |
| EVA-01, 05 | ✔ | Banco de 151 preguntas y evaluación final de seis competencias. |
| EVA-03 | ◐ | Dificultad solo en las preguntas de las lecciones ampliadas. |
| EVA-08 | ✖ | Sin evaluación final de competencias. |
| UI-04, 06, 07 | ✔/◐ | Panel NEXUS; menú con scroll; modo claro por inversión de color (limitación). |
| UI-08, 09 | ◐ | Probado a 820 px; skip-link y foco visible, sin auditoría de accesibilidad. |
| UI-01..03, 05, 10 | ✔ | Panel Hoy rediseñado con mapa de niveles y gráficos de indicadores. |
| QA-01..10, 13 | ✔ | 63 comprobaciones E2E + 17 estáticas + 16 de motores. |
| QA-11 | ◐ | Chromium sí; Microsoft Edge no probado. |
| QA-12 | ◐ | Apertura por file:// en Chromium verificada; doble clic real en escritorio no verificado. |

## Rigor normativo
Artículos del RD 311/2022 citados contra el índice del BOE consolidado (última modificación 06/11/2024). No se ha contrastado el texto de cada medida: la ficha detallada queda pendiente y así se muestra en la aplicación.

## Menú simplificado
La «Simulación auditora» es ahora la pestaña «Práctica rápida» de «Auditoría completa» y el «Corrector de razonamiento» es una pestaña de «Evaluación y repaso». La auditoría muestra el estado de las medidas de acceso del Motor ENS y, al terminar, pasa los hallazgos al expediente.
