window.ENS_DATA=window.ENS_DATA||{};
/* ===== NIVEL 1: Fundamentos ===== */
ENS_DATA.questionBank=(ENS_DATA.questionBank||[]).concat([
{id:'qb001',level:1,topic:'Marco normativo',lesson:'l2',comp:'tecnica',diff:1,type:'single',q:'¿Qué norma regula actualmente el Esquema Nacional de Seguridad?',o:['El Real Decreto 3/2010, que sigue vigente sin cambios','El Real Decreto 311/2022','El Reglamento (UE) 2016/679 (RGPD)','La norma ISO/IEC 27001'],a:1,e:'El ENS se regula en el Real Decreto 311/2022 (BOE-A-2022-7191), que sustituyó al anterior Real Decreto 3/2010.'},
{id:'qb002',level:1,topic:'Dimensiones',lesson:'l5',comp:'tecnica',diff:1,type:'single',q:'¿Qué dimensión de seguridad se ve afectada cuando un documento del expediente de un usuario es modificado sin autorización?',o:['Confidencialidad','Disponibilidad','Integridad','Trazabilidad'],a:2,e:'La integridad es la propiedad de que la información no se altera de forma no autorizada. La confidencialidad se refiere a accesos indebidos y la disponibilidad a poder usarla cuando se necesita.'},
{id:'qb003',level:1,topic:'Seguridad como proceso integral',lesson:'l4',comp:'tecnica',diff:1,type:'single',q:'Según el principio de seguridad como proceso integral (art. 6), la seguridad de un sistema:',o:['Abarca elementos técnicos, humanos, materiales y organizativos relacionados con el sistema','Es responsabilidad exclusiva del área de TI','Se limita a instalar productos de seguridad certificados','Se resuelve una vez con un proyecto y después se archiva'],a:0,e:'El art. 6 plantea la seguridad como un proceso que incluye personas, procedimientos, instalaciones y tecnología, no solo herramientas.'},
{id:'qb004',level:1,topic:'ENS e ISO/IEC 27001',lesson:'l8',comp:'tecnica',diff:1,type:'single',q:'NEXUS DIGITAL dispone de un certificado ISO/IEC 27001. ¿Qué puede afirmarse respecto al ENS?',o:['Que equivale automáticamente a la conformidad con el ENS','Que sustituye la obligación de categorizar el sistema','Que permite omitir las medidas del Anexo II','Que son marcos distintos: el certificado ISO no acredita por sí solo la conformidad con el ENS'],a:3,e:'ISO/IEC 27001 y el ENS tienen puntos de conexión pero son marcos diferentes; la conformidad con el ENS se determina con sus propios procedimientos (art. 38).'},
{id:'qb005',level:1,topic:'Estructura del RD 311/2022',lesson:'l2',comp:'tecnica',diff:1,type:'single',q:'¿Qué contiene el Anexo II del RD 311/2022?',o:['Las categorías de seguridad de los sistemas','Las medidas de seguridad','El glosario de términos','El procedimiento para auditar la seguridad'],a:1,e:'El Anexo I recoge las categorías, el Anexo II las medidas de seguridad, el Anexo III la auditoría y el Anexo IV el glosario.'},
{id:'qb006',level:1,topic:'Dimensiones',lesson:'l5',comp:'tecnica',diff:2,type:'single',q:'Se necesita poder demostrar qué usuario concreto aprobó una resolución en NEXUS-GD y que no puede atribuirse a otra persona. ¿Qué dimensión se está protegiendo principalmente?',o:['Trazabilidad','Confidencialidad','Disponibilidad','Integridad'],a:0,e:'La trazabilidad permite imputar las actuaciones de forma exclusiva a una entidad. La autenticidad garantiza que la identidad es la declarada y suele apoyar a la trazabilidad.'},
{id:'qb007',level:1,topic:'Principios básicos',lesson:'l4',comp:'tecnica',diff:2,type:'multi',q:'Selecciona los elementos que forman parte del principio de prevención, detección, respuesta y conservación (art. 8).',o:['Prevención','Detección','Sanción','Conservación','Externalización'],a:[0,1,3],e:'El art. 8 agrupa prevención, detección, respuesta y conservación. La sanción y la externalización no son parte de ese principio.'},
{id:'qb008',level:1,topic:'Categorías',lesson:'l6',comp:'tecnica',diff:2,type:'single',q:'Un sistema tiene sus dimensiones valoradas así: confidencialidad BAJO, integridad MEDIO, trazabilidad BAJO, autenticidad BAJO y disponibilidad ALTO. Según el Anexo I, ¿qué categoría le corresponde?',o:['BÁSICA','MEDIA','ALTA','Depende del número de usuarios'],a:2,e:'La categoría se determina por el nivel más alto de las dimensiones: con una dimensión en ALTO, el sistema es de categoría ALTA.'},
{id:'qb009',level:1,topic:'Roles y responsabilidades',lesson:'l7',comp:'tecnica',diff:2,type:'single',q:'En el caso NEXUS-GD, ¿quién establece los requisitos de seguridad de la información de servicios sociales tratada por el sistema?',o:['El Responsable del Sistema (Joaquín Santos)','El Responsable de Seguridad (Elena Prieto)','La Dirección de NEXUS (Íñigo Valverde)','El Responsable de la Información (Marta Ibáñez, IPSS)'],a:3,e:'El Responsable de la Información determina los requisitos de la información tratada; el Responsable del Servicio los del servicio (art. 11).'},
{id:'qb010',level:1,topic:'Diferenciación de responsabilidades',lesson:'l7',comp:'tecnica',diff:2,type:'single',q:'¿Cuál es la función característica del Responsable de la Seguridad según la diferenciación de responsabilidades (art. 11)?',o:['Aprobar el presupuesto del servicio','Determinar las decisiones para satisfacer los requisitos de seguridad de la información y de los servicios','Administrar a diario los servidores y las copias','Definir los plazos de atención al ciudadano'],a:1,e:'El Responsable de la Seguridad concreta las decisiones para cumplir los requisitos fijados por los responsables de información y servicio; la operación técnica corresponde al Responsable del Sistema.'},
{id:'qb011',level:1,topic:'Ámbito de aplicación',lesson:'l3',comp:'coherencia',diff:2,type:'single',q:'NEXUS DIGITAL es una empresa privada que presta el servicio NEXUS-GD al IPSS, entidad pública. ¿Cómo encaja con el ámbito del ENS (art. 2)?',o:['El ENS no le afecta por ser una empresa privada','El ENS se aplica a los sistemas que prestan el servicio a la entidad pública, y la exigencia llega al proveedor mediante la contratación','El ENS solo aplica a los empleados del IPSS','El ENS aplica a todos los sistemas de NEXUS, con independencia de los clientes a los que sirvan'],a:1,e:'El ámbito alcanza a los sistemas del sector público y a los de entidades privadas que les prestan servicios en lo relativo a esos servicios (art. 2). El alcance debe definirse de forma razonada.'},
{id:'qb012',level:1,topic:'Medidas compensatorias',lesson:'l9',comp:'tecnica',diff:3,type:'multi',q:'Una medida del Anexo II no puede aplicarse tal cual y se propone una medida compensatoria (art. 28.3). Selecciona las afirmaciones correctas.',o:['Debe justificarse documentalmente que protege igual o mejor el riesgo','Basta con que el equipo técnico la considere más cómoda','Debe quedar documentada y aprobada, no aplicarse de modo informal','Permite dejar de cumplir los principios básicos','Sigue exigiendo satisfacer los principios básicos y los requisitos mínimos'],a:[0,2,4],e:'Las medidas compensatorias son una excepción justificada, documentada y aprobada; no eximen de los principios básicos ni de los requisitos mínimos.'},
{id:'qb013',level:1,topic:'Responsabilidades y decisiones',lesson:'l7',comp:'decisiones',diff:1,type:'single',q:'Un administrador de NEXUS propone aceptar un riesgo residual sobre expedientes de servicios sociales «porque seguro no pasa nada». ¿Qué es lo correcto?',o:['Aceptarlo, porque es quien mejor conoce el sistema','Ignorarlo hasta que ocurra un incidente','Elevar la decisión a quien corresponda como responsable de la información o servicio afectado, con asesoramiento del Responsable de Seguridad, y documentarla','Cerrarlo sin registro para no generar burocracia'],a:2,e:'La aceptación de riesgos es una decisión de responsabilidad, no técnica, y debe quedar trazada.'},
{id:'qb014',level:1,topic:'Evidencias de funcionamiento',lesson:'l1',comp:'evidencias',diff:2,type:'single',q:'Lucía Mora afirma que «las copias funcionan» porque el panel está en verde. ¿Qué evidencia adicional demostraría que las copias sirven para recuperar NEXUS-GD?',o:['Una captura más reciente del mismo panel','El número de copias almacenadas','Un registro de una restauración de prueba con resultado verificado y fecha','La opinión del proveedor de que el servicio es fiable'],a:2,e:'Un panel verde solo indica que el trabajo terminó. La capacidad de recuperación se demuestra restaurando y comprobando el resultado.'},
{id:'qb015',level:1,topic:'Límites de la afirmación',lesson:'l1',comp:'incertidumbre',diff:3,type:'single',q:'Marta Ibáñez pregunta si NEXUS-GD «cumple el ENS». Solo existe una autoevaluación de NEXUS que revisó unas pocas medidas, sin pruebas independientes. ¿Qué respuesta es más rigurosa?',o:['Sí, porque la autoevaluación no encontró problemas','No, porque nunca se puede cumplir el ENS','Sí, porque hay un certificado ISO/IEC 27001','No puede afirmarse conformidad: la autoevaluación cubre solo parte de las medidas y no hay verificación; conviene indicar el alcance revisado y planificar una verificación'],a:3,e:'Sin evidencias ni verificación suficientes no se puede declarar conformidad. Lo honesto es describir qué se ha revisado y qué no.'},
{id:'qb016',level:1,topic:'Eficacia de medidas',lesson:'l9',comp:'eficacia',diff:2,type:'single',q:'NEXUS tiene una política de contraseñas aprobada y publicada. ¿Qué mostraría que la medida es eficaz en la práctica?',o:['Comprobar la configuración real del IdP y muestras de cuentas que la cumplen','Que la política tenga fecha de este año','Que todos los empleados hayan firmado haberla leído','Que figure en el plan de adecuación'],a:0,e:'Una medida documentada no equivale a una medida operativa. La eficacia se comprueba con configuración, muestras y resultados.'},
{id:'qb017',level:1,topic:'Proporcionalidad',lesson:'l6',comp:'proporcionalidad',diff:2,type:'single',q:'El IPSS tiene un portal informativo público y NEXUS-GD con expedientes de servicios sociales. ¿Deben aplicarse exactamente las mismas medidas con el mismo rigor?',o:['Sí, el ENS exige igual rigor a todos','Solo si ambos están en la misma red','No: las medidas y su rigor se adecúan a la categoría y a los riesgos de cada sistema, dentro de lo que exige el ENS','No: el portal público queda fuera del ENS siempre'],a:2,e:'La categoría y el análisis de riesgos modulan la selección y la intensidad de las medidas del Anexo II.'},
{id:'qb018',level:1,topic:'Coherencia de categorización',lesson:'l6',comp:'coherencia',diff:2,type:'single',q:'Un informe de NEXUS declara el sistema de categoría MEDIA y, en la misma tabla, valora la disponibilidad como ALTO. ¿Qué ocurre?',o:['Es correcto, la categoría la fija la dimensión más frecuente','Es correcto, la disponibilidad no influye en la categoría','Es correcto si lo aprueba la Dirección','Es incoherente: con una dimensión en ALTO la categoría sería ALTA, y hay que revisar la valoración o la categoría'],a:3,e:'La categoría resulta del nivel más alto de las dimensiones (Anexo I). Dos datos del mismo informe no pueden contradecirse.'},
{id:'qb019',level:1,topic:'Coherencia de inventario',lesson:'l9',comp:'coherencia',diff:3,type:'single',q:'El expediente de NEXUS recoge 6 cuentas de soporte externo, pero el IdP IdentiaCloud muestra 9 cuentas con ese rol. ¿Cuál es la primera actuación razonable?',o:['Conciliar ambas fuentes, identificar las 3 cuentas de diferencia y registrar la causa antes de concluir nada','Borrar el inventario y usar solo el IdP','Asumir que las 3 son legítimas','Eliminar 3 cuentas al azar'],a:0,e:'Una discrepancia entre fuentes exige conciliación y trazabilidad antes de decidir; no se asume ni se borra sin analizar.'},
{id:'qb020',level:1,topic:'Medida compensatoria en la práctica',lesson:'l9',comp:'decisiones',diff:3,type:'single',q:'Una aplicación heredada de NEXUS no admite autenticación multifactor. ¿Qué decisión es la más defendible?',o:['Dejarla sin cambios y no registrarlo','Proponer una medida compensatoria justificada (p. ej., acceso solo por VPN y registro reforzado), documentarla, aprobarla y revisarla periódicamente','Declarar que la medida se cumple','Aplazar la decisión sin fecha'],a:1,e:'El art. 28.3 admite medidas compensatorias si se justifica y documenta que protegen igual o mejor. Además requiere seguimiento.'},
{id:'qb021',level:1,topic:'Indicadores de eficacia',lesson:'l9',comp:'eficacia',diff:3,type:'single',q:'El informe de seguridad de NEXUS usa como indicador «número de políticas aprobadas: 12». ¿Qué limitación tiene como medida de eficacia?',o:['Ninguna, más políticas implica más seguridad','Que debería ser un número impar','Mide actividad documental, no si las medidas funcionan; deberían añadirse indicadores de resultado (p. ej., incidentes, tiempos de parcheo)','Que solo vale para sistemas de categoría BÁSICA'],a:2,e:'Un indicador de actividad no demuestra resultados. Conviene complementar con indicadores de eficacia (cf. CCN-STIC-815, verificar edición vigente).'}
]);
ENS_DATA.openItems=(ENS_DATA.openItems||[]).concat([
{id:'oi01',level:1,prompt:'Redacta la respuesta que daría NEXUS a Marta Ibáñez: ¿basta el certificado ISO/IEC 27001 para afirmar la conformidad con el ENS? Indica qué falta y qué propones.',
context:'Marta Ibáñez (Resp. Información, IPSS) recibe de NEXUS DIGITAL un certificado ISO/IEC 27001 vigente y pregunta si con él puede darse por resuelta la exigencia del ENS en el servicio NEXUS-GD. El certificado cubre las operaciones del centro de datos y la gestión de la infraestructura de NEXUS, pero su alcance no menciona de forma expresa la aplicación nexus-gd.example ni el IdP IdentiaCloud. Elena Prieto (Resp. Seguridad) indica que no se ha comparado el catálogo de medidas del ENS con el sistema de gestión actual. Raúl Cano quiere responder hoy con un sí rápido para no retrasar la renovación del contrato.',
comp:['tecnica','evidencias','coherencia','incertidumbre','decisiones'],
rubric:[
{id:'r1',comp:'tecnica',label:'Distingue marcos: ISO/IEC 27001 y ENS no son equivalentes',weight:2,any:[['iso'],['no equival','no sustituye','distinto','no basta','no es suficiente','no implica']],tip:'Explica que son marcos distintos y que uno no sustituye al otro.'},
{id:'r2',comp:'evidencias',label:'Compara el alcance del certificado con el del sistema',weight:3,any:[['alcance'],['no cubre','no incluye','fuera','no coincide','no menciona','excluye']],tip:'Contrasta el alcance del certificado con el sistema NEXUS-GD y sus componentes.'},
{id:'r3',comp:'coherencia',label:'Propone contrastar las medidas del Anexo II con lo existente',weight:2,any:[['anexo ii','medidas','categoria'],['comparar','contrastar','correspond','brecha','analisis de diferencias','adecuacion']],tip:'Propón una comparación entre las medidas del Anexo II y los controles actuales.'},
{id:'r4',comp:'incertidumbre',label:'Reconoce que no puede afirmarse la conformidad todavía',weight:3,any:[['no puedo','no se puede','no es posible','no procede','todavia no','aun no'],['afirmar','declarar','concluir','asegurar'],['conform','cumpl']],tip:'Indica de forma expresa el límite: aún no puede afirmarse conformidad.'},
{id:'r5',comp:'decisiones',label:'Plantea una actuación concreta con responsables',weight:2,any:[['plan de adecuacion','auditoria','evaluacion','verificacion'],['elena','raul','marta','responsable','direccion']],tip:'Propón una acción (verificación o plan de adecuación) y quién la lidera.'}
],
model:'No puede afirmarse todavía la conformidad con el ENS solo con ese certificado. ISO/IEC 27001 y el ENS son marcos distintos: uno no sustituye al otro y la conformidad con el ENS se determina con sus propios procedimientos. Además, el alcance del certificado no menciona nexus-gd.example ni IdentiaCloud, por lo que no cubre el sistema completo. Propongo comparar las medidas del Anexo II según la categoría del sistema con los controles del sistema de gestión actual, para detectar brechas y reutilizar evidencias válidas. Elena Prieto lidera esa comparación y, con la Dirección, se acordará un plan de adecuación y una verificación posterior antes de declarar nada ante el IPSS. Responderemos a Marta con este estado y los plazos previstos.',minScore:0.6},
{id:'oi02',level:1,prompt:'Analiza la petición de Raúl Cano desde la diferenciación de responsabilidades y el proceso integral de seguridad, y propone cómo resolverla.',
context:'Raúl Cano (Resp. Servicio, NEXUS) pide a Joaquín Santos (Resp. Sistemas) que desactive el registro de actividad de la base PostgreSQL de NEXUS-GD porque las consultas pesadas se ralentizan un 12 % en horas punta. Joaquín lo ejecuta ese mismo día sin avisar a Elena Prieto (Resp. Seguridad) ni dejar constancia. Tres semanas después, el IPSS solicita aclarar quién consultó un expediente concreto y no hay datos para responder. El registro estaba activo desde el alta del sistema y la información tratada es de servicios sociales, de alta sensibilidad.',
comp:['tecnica','decisiones','proporcionalidad','eficacia','coherencia'],
rubric:[
{id:'r1',comp:'tecnica',label:'Aplica la diferenciación de responsabilidades (art. 11)',weight:2,any:[['art. 11','articulo 11','diferenciacion'],['responsab','roles','funciones']],tip:'Cita la diferenciación de responsabilidades y los roles implicados.'},
{id:'r2',comp:'tecnica',label:'Vincula el registro con trazabilidad e investigación',weight:2,any:[['registro','log'],['trazab','atribuir','imputar','investig','quien consulto']],tip:'Explica qué se pierde sin registro: poder atribuir acciones e investigar.'},
{id:'r3',comp:'decisiones',label:'Señala que la decisión debía pasar por el Responsable de Seguridad',weight:3,any:[['elena','responsable de seguridad','resp. seguridad'],['consult','aprob','valid','decid','autoriz']],tip:'La decisión no era solo de Servicio o Sistemas: debía consultarse y aprobarse con Seguridad.'},
{id:'r4',comp:'proporcionalidad',label:'Propone alternativas al apagado total',weight:2,any:[['ajustar','reducir','filtrar','optimizar','alternativa','selectiv'],['nivel','sentencias','eventos','retencion','consultas pesadas','registro']],tip:'Busca opciones proporcionadas: registrar de forma selectiva en lugar de apagar.'},
{id:'r5',comp:'eficacia',label:'Pide medir el impacto con datos antes de decidir',weight:2,any:[['medir','datos','prueba','mediciones'],['impacto','latencia','carga','coste']],tip:'Sustenta la decisión con mediciones, no con percepciones.'},
{id:'r6',comp:'coherencia',label:'Exige registrar el riesgo y la decisión',weight:2,any:[['riesgo'],['aceptar','aceptacion','registrar','documentar','dejar constancia']],tip:'Cualquier cambio debe dejar constancia y valorar el riesgo.'}
],
model:'La petición se tomó sin respetar la diferenciación de responsabilidades del art. 11: el Responsable del Servicio planteó el problema, pero la decisión debía consultarse y aprobarse con Elena Prieto, Responsable de Seguridad, y no ejecutarse solo desde Sistemas. Sin registro se pierde trazabilidad: el IPSS no puede saber quién consultó el expediente y NEXUS no puede investigar. Habría que restaurar el registro y valorar alternativas proporcionadas, como ajustar el nivel de eventos registrados o filtrar las consultas pesadas, midiendo con datos el impacto real antes de cambiar nada. Cualquier cambio debe documentar el riesgo y su aceptación por quien corresponda. La seguridad es un proceso integral, no una medida aislada.',minScore:0.6}
]);

/* ENS Academy 0.9.0 - 130 preguntas adicionales: controles contrastados y lecciones ampliadas. */
window.ENS_DATA=window.ENS_DATA||{};
ENS_DATA.questionBank=(ENS_DATA.questionBank||[]).concat([
  {
    "id": "qb1001",
    "level": 3,
    "topic": "Protección de claves criptográficas",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.exp.10 — Protección de claves criptográficas?",
    "o": [
      "Proteger las claves criptográficas usadas por el sistema, gestionando su generación, almacenamiento, uso, custodia, renovación y retirada para evitar su compromiso.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger las claves criptográficas usadas por el sistema, gestionando su generación, almacenamiento, uso, custodia, renovación y retirada para evitar su compromiso."
  },
  {
    "id": "qb1002",
    "level": 4,
    "topic": "Protección de claves criptográficas",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.exp.10, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Control de ciclo de vida de claves",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1003",
    "level": 3,
    "topic": "Contratación y acuerdos de nivel de servicio",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.ext.1 — Contratación y acuerdos de nivel de servicio?",
    "o": [
      "Formalizar antes del uso de recursos externos los acuerdos que definan servicio, nivel mínimo, responsabilidades y consecuencias por incumplimiento.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Formalizar antes del uso de recursos externos los acuerdos que definan servicio, nivel mínimo, responsabilidades y consecuencias por incumplimiento."
  },
  {
    "id": "qb1004",
    "level": 4,
    "topic": "Contratación y acuerdos de nivel de servicio",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.ext.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Contratos/SLA vigentes",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1005",
    "level": 3,
    "topic": "Gestión diaria de servicios externos",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.ext.2 — Gestión diaria de servicios externos?",
    "o": [
      "Supervisar durante la operación el cumplimiento de los servicios externos y corregir las desviaciones, coordinando mantenimiento, incidentes y contingencias cuando corresponda.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Supervisar durante la operación el cumplimiento de los servicios externos y corregir las desviaciones, coordinando mantenimiento, incidentes y contingencias cuando corresponda."
  },
  {
    "id": "qb1006",
    "level": 4,
    "topic": "Gestión diaria de servicios externos",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.ext.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Informes de SLA",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1007",
    "level": 3,
    "topic": "Protección de cadena de suministro",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.ext.3 — Protección de cadena de suministro?",
    "o": [
      "Analizar el impacto y riesgo de incidentes originados en la cadena de suministro y aplicar medidas para contener sus efectos sobre el sistema.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Analizar el impacto y riesgo de incidentes originados en la cadena de suministro y aplicar medidas para contener sus efectos sobre el sistema."
  },
  {
    "id": "qb1008",
    "level": 4,
    "topic": "Protección de cadena de suministro",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.ext.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Análisis de riesgos de proveedores y subproveedores",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1009",
    "level": 3,
    "topic": "Interconexión de sistemas",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.ext.4 — Interconexión de sistemas?",
    "o": [
      "Autorizar y documentar las interconexiones con otros sistemas, sus interfaces, requisitos de seguridad y datos intercambiados; en ALTA, coordinar responsabilidades entre dominios cuando proceda.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Autorizar y documentar las interconexiones con otros sistemas, sus interfaces, requisitos de seguridad y datos intercambiados; en ALTA, coordinar responsabilidades entre dominios cuando proceda."
  },
  {
    "id": "qb1010",
    "level": 4,
    "topic": "Interconexión de sistemas",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.ext.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Registro de interconexiones",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1011",
    "level": 3,
    "topic": "Protección de servicios en la nube",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.nub.1 — Protección de servicios en la nube?",
    "o": [
      "Aplicar las medidas de seguridad a los servicios en la nube y mantener control sobre responsabilidades, datos, configuración y operación según el modelo de servicio.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Aplicar las medidas de seguridad a los servicios en la nube y mantener control sobre responsabilidades, datos, configuración y operación según el modelo de servicio."
  },
  {
    "id": "qb1012",
    "level": 4,
    "topic": "Protección de servicios en la nube",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.nub.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Contrato y SLA cloud",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1013",
    "level": 3,
    "topic": "Análisis de impacto",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.cont.1 — Análisis de impacto?",
    "o": [
      "Identificar y valorar el impacto que tendría la interrupción de servicios y procesos soportados por el sistema, incluyendo dependencias y objetivos de recuperación.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Identificar y valorar el impacto que tendría la interrupción de servicios y procesos soportados por el sistema, incluyendo dependencias y objetivos de recuperación."
  },
  {
    "id": "qb1014",
    "level": 4,
    "topic": "Análisis de impacto",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.cont.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "BIA",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1015",
    "level": 3,
    "topic": "Plan de continuidad",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.cont.2 — Plan de continuidad?",
    "o": [
      "Establecer y mantener un plan de continuidad que defina cómo mantener o recuperar el servicio ante escenarios de interrupción, con responsables y procedimientos.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Establecer y mantener un plan de continuidad que defina cómo mantener o recuperar el servicio ante escenarios de interrupción, con responsables y procedimientos."
  },
  {
    "id": "qb1016",
    "level": 4,
    "topic": "Plan de continuidad",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.cont.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Plan de continuidad aprobado",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1017",
    "level": 3,
    "topic": "Pruebas periódicas de continuidad",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.cont.3 — Pruebas periódicas de continuidad?",
    "o": [
      "Realizar pruebas periódicas de los planes y mecanismos de continuidad para comprobar su eficacia y detectar mejoras.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Realizar pruebas periódicas de los planes y mecanismos de continuidad para comprobar su eficacia y detectar mejoras."
  },
  {
    "id": "qb1018",
    "level": 4,
    "topic": "Pruebas periódicas de continuidad",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.cont.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Plan anual de pruebas",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1019",
    "level": 3,
    "topic": "Medios alternativos",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.cont.4 — Medios alternativos?",
    "o": [
      "Disponer de medios alternativos que permitan mantener o recuperar el servicio cuando los mecanismos principales no estén disponibles.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Disponer de medios alternativos que permitan mantener o recuperar el servicio cuando los mecanismos principales no estén disponibles."
  },
  {
    "id": "qb1020",
    "level": 4,
    "topic": "Medios alternativos",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.cont.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Medios alternativos",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1021",
    "level": 4,
    "topic": "Detección de intrusión",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.mon.1 — Detección de intrusión?",
    "o": [
      "Disponer de herramientas de detección o prevención de intrusiones y aplicar los refuerzos exigidos según la categoría.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Disponer de herramientas de detección o prevención de intrusiones y aplicar los refuerzos exigidos según la categoría."
  },
  {
    "id": "qb1022",
    "level": 4,
    "topic": "Detección de intrusión",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.mon.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "IDS/IPS",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1023",
    "level": 4,
    "topic": "Sistema de métricas",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.mon.2 — Sistema de métricas?",
    "o": [
      "Recopilar datos que permitan conocer el grado de implantación de las medidas y, cuando corresponda, informar sobre eficacia de incidentes y eficiencia de recursos.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Recopilar datos que permitan conocer el grado de implantación de las medidas y, cuando corresponda, informar sobre eficacia de incidentes y eficiencia de recursos."
  },
  {
    "id": "qb1024",
    "level": 4,
    "topic": "Sistema de métricas",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.mon.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Cuadro de métricas",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1025",
    "level": 4,
    "topic": "Vigilancia",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de op.mon.3 — Vigilancia?",
    "o": [
      "Disponer de recolección automática de eventos de seguridad y, según categoría, correlación, análisis de exposición, detección avanzada, análisis de comportamiento y revisiones periódicas.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Disponer de recolección automática de eventos de seguridad y, según categoría, correlación, análisis de exposición, detección avanzada, análisis de comportamiento y revisiones periódicas."
  },
  {
    "id": "qb1026",
    "level": 4,
    "topic": "Vigilancia",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de op.mon.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "SIEM/recolector",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1027",
    "level": 4,
    "topic": "Áreas separadas y control de acceso",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.1 — Áreas separadas y control de acceso?",
    "o": [
      "Ubicar el equipamiento del CPD, cuando sea posible, en áreas separadas y controlar el acceso a dichas áreas mediante entradas previstas.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Ubicar el equipamiento del CPD, cuando sea posible, en áreas separadas y controlar el acceso a dichas áreas mediante entradas previstas."
  },
  {
    "id": "qb1028",
    "level": 4,
    "topic": "Áreas separadas y control de acceso",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Plano/zonificación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1029",
    "level": 4,
    "topic": "Identificación de personas",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.2 — Identificación de personas?",
    "o": [
      "Identificar a las personas que acceden a áreas protegidas y mantener mecanismos que permitan atribuir el acceso a una persona concreta.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Identificar a las personas que acceden a áreas protegidas y mantener mecanismos que permitan atribuir el acceso a una persona concreta."
  },
  {
    "id": "qb1030",
    "level": 4,
    "topic": "Identificación de personas",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Sistema de identificación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1031",
    "level": 4,
    "topic": "Acondicionamiento de locales",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.3 — Acondicionamiento de locales?",
    "o": [
      "Acondicionar los locales para proteger equipos e información frente a condiciones ambientales y riesgos físicos relevantes para el servicio.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Acondicionar los locales para proteger equipos e información frente a condiciones ambientales y riesgos físicos relevantes para el servicio."
  },
  {
    "id": "qb1032",
    "level": 4,
    "topic": "Acondicionamiento de locales",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Controles ambientales",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1033",
    "level": 4,
    "topic": "Energía eléctrica",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.4 — Energía eléctrica?",
    "o": [
      "Asegurar la disponibilidad de energía eléctrica necesaria y, según categoría, disponer de medidas reforzadas frente a interrupciones.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Asegurar la disponibilidad de energía eléctrica necesaria y, según categoría, disponer de medidas reforzadas frente a interrupciones."
  },
  {
    "id": "qb1034",
    "level": 4,
    "topic": "Energía eléctrica",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "UPS/SAI",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1035",
    "level": 4,
    "topic": "Protección frente a incendios",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.5 — Protección frente a incendios?",
    "o": [
      "Proteger las instalaciones frente a incendios mediante medios de prevención, detección y respuesta adecuados.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger las instalaciones frente a incendios mediante medios de prevención, detección y respuesta adecuados."
  },
  {
    "id": "qb1036",
    "level": 4,
    "topic": "Protección frente a incendios",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.5, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Sistemas de detección/extinción",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1037",
    "level": 4,
    "topic": "Protección frente a inundaciones",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.6 — Protección frente a inundaciones?",
    "o": [
      "Proteger las instalaciones frente al riesgo de inundación cuando la medida sea aplicable, con controles y respuesta adecuados.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger las instalaciones frente al riesgo de inundación cuando la medida sea aplicable, con controles y respuesta adecuados."
  },
  {
    "id": "qb1038",
    "level": 4,
    "topic": "Protección frente a inundaciones",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.6, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Evaluación de riesgo",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1039",
    "level": 4,
    "topic": "Registro de entrada y salida de equipamiento",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.if.7 — Registro de entrada y salida de equipamiento?",
    "o": [
      "Registrar entradas y salidas de equipamiento para mantener trazabilidad de los activos físicos y detectar movimientos no autorizados.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Registrar entradas y salidas de equipamiento para mantener trazabilidad de los activos físicos y detectar movimientos no autorizados."
  },
  {
    "id": "qb1040",
    "level": 4,
    "topic": "Registro de entrada y salida de equipamiento",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.if.7, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Registro de activos y movimientos",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1041",
    "level": 4,
    "topic": "Caracterización del puesto de trabajo",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.per.1 — Caracterización del puesto de trabajo?",
    "o": [
      "Caracterizar los puestos de trabajo según funciones, responsabilidades y necesidades de seguridad antes de asignarles accesos o medios.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Caracterizar los puestos de trabajo según funciones, responsabilidades y necesidades de seguridad antes de asignarles accesos o medios."
  },
  {
    "id": "qb1042",
    "level": 4,
    "topic": "Caracterización del puesto de trabajo",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.per.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Perfiles de puesto",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1043",
    "level": 4,
    "topic": "Deberes y obligaciones",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.per.2 — Deberes y obligaciones?",
    "o": [
      "Definir y comunicar los deberes y obligaciones de seguridad del personal y reforzarlos según categoría cuando corresponda.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Definir y comunicar los deberes y obligaciones de seguridad del personal y reforzarlos según categoría cuando corresponda."
  },
  {
    "id": "qb1044",
    "level": 4,
    "topic": "Deberes y obligaciones",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.per.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Cláusulas de seguridad",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1045",
    "level": 4,
    "topic": "Concienciación",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.per.3 — Concienciación?",
    "o": [
      "Mantener actividades de concienciación para que las personas conozcan los riesgos, políticas y comportamientos seguros que les afectan.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Mantener actividades de concienciación para que las personas conozcan los riesgos, políticas y comportamientos seguros que les afectan."
  },
  {
    "id": "qb1046",
    "level": 4,
    "topic": "Concienciación",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.per.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Plan de concienciación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1047",
    "level": 4,
    "topic": "Formación",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.per.4 — Formación?",
    "o": [
      "Proporcionar formación adecuada a las funciones de seguridad de cada colectivo y mantenerla actualizada.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proporcionar formación adecuada a las funciones de seguridad de cada colectivo y mantenerla actualizada."
  },
  {
    "id": "qb1048",
    "level": 4,
    "topic": "Formación",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.per.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Plan de formación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1049",
    "level": 4,
    "topic": "Puesto de trabajo despejado",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.eq.1 — Puesto de trabajo despejado?",
    "o": [
      "Mantener los puestos de trabajo despejados de información y elementos que puedan facilitar accesos o divulgaciones no autorizadas.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Mantener los puestos de trabajo despejados de información y elementos que puedan facilitar accesos o divulgaciones no autorizadas."
  },
  {
    "id": "qb1050",
    "level": 4,
    "topic": "Puesto de trabajo despejado",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.eq.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Política de puesto despejado",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1051",
    "level": 4,
    "topic": "Bloqueo de puesto de trabajo",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.eq.2 — Bloqueo de puesto de trabajo?",
    "o": [
      "Bloquear o proteger el puesto cuando quede desatendido, de forma acorde al nivel de autenticación y al riesgo.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Bloquear o proteger el puesto cuando quede desatendido, de forma acorde al nivel de autenticación y al riesgo."
  },
  {
    "id": "qb1052",
    "level": 4,
    "topic": "Bloqueo de puesto de trabajo",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.eq.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Configuración de bloqueo",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1053",
    "level": 4,
    "topic": "Protección de dispositivos portátiles",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.eq.3 — Protección de dispositivos portátiles?",
    "o": [
      "Proteger dispositivos portátiles frente a pérdida, robo, acceso no autorizado y exposición de la información, con refuerzos según categoría.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger dispositivos portátiles frente a pérdida, robo, acceso no autorizado y exposición de la información, con refuerzos según categoría."
  },
  {
    "id": "qb1054",
    "level": 4,
    "topic": "Protección de dispositivos portátiles",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.eq.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Cifrado",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1055",
    "level": 4,
    "topic": "Otros dispositivos conectados a la red",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.eq.4 — Otros dispositivos conectados a la red?",
    "o": [
      "Proteger otros dispositivos conectados a la red según sus características y riesgo, aplicando medidas de configuración y control.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger otros dispositivos conectados a la red según sus características y riesgo, aplicando medidas de configuración y control."
  },
  {
    "id": "qb1056",
    "level": 4,
    "topic": "Otros dispositivos conectados a la red",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.eq.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Inventario IoT/periféricos",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1057",
    "level": 4,
    "topic": "Perímetro seguro",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.com.1 — Perímetro seguro?",
    "o": [
      "Establecer un perímetro de comunicaciones seguro mediante controles que delimiten y protejan las conexiones del sistema.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Establecer un perímetro de comunicaciones seguro mediante controles que delimiten y protejan las conexiones del sistema."
  },
  {
    "id": "qb1058",
    "level": 4,
    "topic": "Perímetro seguro",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.com.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Arquitectura de red",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1059",
    "level": 4,
    "topic": "Protección de la confidencialidad",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.com.2 — Protección de la confidencialidad?",
    "o": [
      "Proteger la confidencialidad de la información en las comunicaciones mediante controles apropiados al riesgo y refuerzos exigidos.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger la confidencialidad de la información en las comunicaciones mediante controles apropiados al riesgo y refuerzos exigidos."
  },
  {
    "id": "qb1060",
    "level": 4,
    "topic": "Protección de la confidencialidad",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.com.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "TLS/VPN",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1061",
    "level": 4,
    "topic": "Protección de integridad y autenticidad",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.com.3 — Protección de integridad y autenticidad?",
    "o": [
      "Proteger la integridad y autenticidad de la información intercambiada mediante mecanismos que permitan detectar o impedir alteraciones y suplantaciones.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger la integridad y autenticidad de la información intercambiada mediante mecanismos que permitan detectar o impedir alteraciones y suplantaciones."
  },
  {
    "id": "qb1062",
    "level": 4,
    "topic": "Protección de integridad y autenticidad",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.com.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Firmas/MAC",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1063",
    "level": 4,
    "topic": "Separación de flujos en la red",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.com.4 — Separación de flujos en la red?",
    "o": [
      "Separar flujos de red según necesidades de seguridad y, en niveles superiores, aplicar los refuerzos de segregación y control previstos.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Separar flujos de red según necesidades de seguridad y, en niveles superiores, aplicar los refuerzos de segregación y control previstos."
  },
  {
    "id": "qb1064",
    "level": 4,
    "topic": "Separación de flujos en la red",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.com.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Segmentación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1065",
    "level": 4,
    "topic": "Marcado de soportes",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.si.1 — Marcado de soportes?",
    "o": [
      "Marcar los soportes para identificar su contenido, sensibilidad o tratamiento de seguridad cuando la medida resulte aplicable.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Marcar los soportes para identificar su contenido, sensibilidad o tratamiento de seguridad cuando la medida resulte aplicable."
  },
  {
    "id": "qb1066",
    "level": 4,
    "topic": "Marcado de soportes",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.si.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Etiquetas/clasificación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1067",
    "level": 4,
    "topic": "Criptografía en soportes",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.si.2 — Criptografía en soportes?",
    "o": [
      "Proteger mediante criptografía la información almacenada en soportes cuando corresponda, aplicando los refuerzos previstos según categoría.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger mediante criptografía la información almacenada en soportes cuando corresponda, aplicando los refuerzos previstos según categoría."
  },
  {
    "id": "qb1068",
    "level": 4,
    "topic": "Criptografía en soportes",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.si.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Cifrado de discos/medios",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1069",
    "level": 4,
    "topic": "Custodia de soportes",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.si.3 — Custodia de soportes?",
    "o": [
      "Custodiar los soportes de forma que se evite pérdida, robo, acceso no autorizado o deterioro.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Custodiar los soportes de forma que se evite pérdida, robo, acceso no autorizado o deterioro."
  },
  {
    "id": "qb1070",
    "level": 4,
    "topic": "Custodia de soportes",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.si.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Armarios/cajas seguras",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1071",
    "level": 4,
    "topic": "Transporte de soportes",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.si.4 — Transporte de soportes?",
    "o": [
      "Proteger los soportes durante su transporte, manteniendo control sobre su contenido, integridad, confidencialidad y trazabilidad.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger los soportes durante su transporte, manteniendo control sobre su contenido, integridad, confidencialidad y trazabilidad."
  },
  {
    "id": "qb1072",
    "level": 4,
    "topic": "Transporte de soportes",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.si.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Procedimiento de transporte",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1073",
    "level": 4,
    "topic": "Borrado y destrucción",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.si.5 — Borrado y destrucción?",
    "o": [
      "Borrar o destruir los soportes de forma segura cuando dejen de ser necesarios, evitando la recuperación de información.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Borrar o destruir los soportes de forma segura cuando dejen de ser necesarios, evitando la recuperación de información."
  },
  {
    "id": "qb1074",
    "level": 4,
    "topic": "Borrado y destrucción",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.si.5, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Procedimiento de borrado/destrucción",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1075",
    "level": 4,
    "topic": "Desarrollo de aplicaciones",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.sw.1 — Desarrollo de aplicaciones?",
    "o": [
      "Aplicar seguridad al ciclo de desarrollo de aplicaciones, incorporando requisitos, revisión, pruebas y controles adecuados al riesgo.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Aplicar seguridad al ciclo de desarrollo de aplicaciones, incorporando requisitos, revisión, pruebas y controles adecuados al riesgo."
  },
  {
    "id": "qb1076",
    "level": 4,
    "topic": "Desarrollo de aplicaciones",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.sw.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "SDLC seguro",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1077",
    "level": 4,
    "topic": "Aceptación y puesta en servicio",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.sw.2 — Aceptación y puesta en servicio?",
    "o": [
      "Controlar la aceptación y puesta en servicio de aplicaciones, verificando que cumplen requisitos antes de entrar en producción.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Controlar la aceptación y puesta en servicio de aplicaciones, verificando que cumplen requisitos antes de entrar en producción."
  },
  {
    "id": "qb1078",
    "level": 4,
    "topic": "Aceptación y puesta en servicio",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.sw.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Criterios de aceptación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1079",
    "level": 4,
    "topic": "Datos personales",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.info.1 — Datos personales?",
    "o": [
      "Aplicar las medidas necesarias para proteger los datos personales tratados por el sistema, en coordinación con las obligaciones aplicables.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Aplicar las medidas necesarias para proteger los datos personales tratados por el sistema, en coordinación con las obligaciones aplicables."
  },
  {
    "id": "qb1080",
    "level": 4,
    "topic": "Datos personales",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.info.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Inventario de tratamientos",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1081",
    "level": 4,
    "topic": "Calificación de la información",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.info.2 — Calificación de la información?",
    "o": [
      "Clasificar o calificar la información según su sensibilidad y requisitos de protección para aplicar medidas proporcionales.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Clasificar o calificar la información según su sensibilidad y requisitos de protección para aplicar medidas proporcionales."
  },
  {
    "id": "qb1082",
    "level": 4,
    "topic": "Calificación de la información",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.info.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Esquema de clasificación",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1083",
    "level": 4,
    "topic": "Firma electrónica",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.info.3 — Firma electrónica?",
    "o": [
      "Usar mecanismos de firma electrónica cuando proceda para aportar integridad, autenticidad y, según el caso, garantías adicionales sobre la autoría.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Usar mecanismos de firma electrónica cuando proceda para aportar integridad, autenticidad y, según el caso, garantías adicionales sobre la autoría."
  },
  {
    "id": "qb1084",
    "level": 4,
    "topic": "Firma electrónica",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.info.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Política de firma",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1085",
    "level": 4,
    "topic": "Sellos de tiempo",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.info.4 — Sellos de tiempo?",
    "o": [
      "Usar sellos de tiempo cuando sean necesarios para acreditar la existencia o secuencia temporal de información o actuaciones.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Usar sellos de tiempo cuando sean necesarios para acreditar la existencia o secuencia temporal de información o actuaciones."
  },
  {
    "id": "qb1086",
    "level": 4,
    "topic": "Sellos de tiempo",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.info.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Servicio de sellado",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1087",
    "level": 4,
    "topic": "Limpieza de documentos",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.info.5 — Limpieza de documentos?",
    "o": [
      "Eliminar de los documentos la información que no deba permanecer cuando se difundan o reutilicen, evitando divulgaciones indebidas.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Eliminar de los documentos la información que no deba permanecer cuando se difundan o reutilicen, evitando divulgaciones indebidas."
  },
  {
    "id": "qb1088",
    "level": 4,
    "topic": "Limpieza de documentos",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.info.5, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Procedimiento de limpieza",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1089",
    "level": 4,
    "topic": "Copias de seguridad",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.info.6 — Copias de seguridad?",
    "o": [
      "Mantener copias de seguridad de la información y servicios críticos y, según categoría, aplicar refuerzos de frecuencia, protección y pruebas.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Mantener copias de seguridad de la información y servicios críticos y, según categoría, aplicar refuerzos de frecuencia, protección y pruebas."
  },
  {
    "id": "qb1090",
    "level": 4,
    "topic": "Copias de seguridad",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.info.6, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Política de backup",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1091",
    "level": 4,
    "topic": "Protección del correo electrónico",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.s.1 — Protección del correo electrónico?",
    "o": [
      "Proteger el correo electrónico frente a amenazas y usos indebidos mediante controles apropiados para el riesgo.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger el correo electrónico frente a amenazas y usos indebidos mediante controles apropiados para el riesgo."
  },
  {
    "id": "qb1092",
    "level": 4,
    "topic": "Protección del correo electrónico",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.s.1, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Antispam/antiphishing",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1093",
    "level": 4,
    "topic": "Protección de servicios y aplicaciones web",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.s.2 — Protección de servicios y aplicaciones web?",
    "o": [
      "Proteger servicios y aplicaciones web frente a amenazas, aplicando los refuerzos correspondientes según categoría.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger servicios y aplicaciones web frente a amenazas, aplicando los refuerzos correspondientes según categoría."
  },
  {
    "id": "qb1094",
    "level": 4,
    "topic": "Protección de servicios y aplicaciones web",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.s.2, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Configuración segura",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1095",
    "level": 4,
    "topic": "Protección de la navegación web",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.s.3 — Protección de la navegación web?",
    "o": [
      "Proteger la navegación web de los usuarios mediante controles que reduzcan exposición a contenidos y destinos maliciosos.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger la navegación web de los usuarios mediante controles que reduzcan exposición a contenidos y destinos maliciosos."
  },
  {
    "id": "qb1096",
    "level": 4,
    "topic": "Protección de la navegación web",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.s.3, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Filtrado DNS/web",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1097",
    "level": 4,
    "topic": "Protección frente a denegación de servicio",
    "lesson": null,
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la finalidad principal de mp.s.4 — Protección frente a denegación de servicio?",
    "o": [
      "Proteger los servicios frente a ataques de denegación de servicio y, según categoría, disponer de medidas reforzadas de prevención y respuesta.",
      "Eliminar la necesidad de analizar riesgos cuando existe una herramienta técnica.",
      "Convertir automáticamente cualquier sistema en categoría ALTA.",
      "Sustituir la Declaración de Aplicabilidad por un contrato con el proveedor."
    ],
    "a": 0,
    "e": "Proteger los servicios frente a ataques de denegación de servicio y, según categoría, disponer de medidas reforzadas de prevención y respuesta."
  },
  {
    "id": "qb1098",
    "level": 4,
    "topic": "Protección frente a denegación de servicio",
    "lesson": null,
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En una auditoría de mp.s.4, ¿qué opción aporta una evidencia especialmente útil?",
    "o": [
      "Protección anti-DDoS",
      "Una diapositiva comercial del fabricante sin relación con el sistema auditado.",
      "Una afirmación verbal sin fecha, responsable ni soporte.",
      "Una captura aislada cuyo origen y periodo no pueden verificarse."
    ],
    "a": 0,
    "e": "La evidencia debe estar vinculada al requisito y permitir su comprobación sobre el sistema o proceso real."
  },
  {
    "id": "qb1099",
    "level": 2,
    "topic": "Alcance, dependencias y cadena de suministro",
    "lesson": "l12",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué debe hacerse con un servicio compartido que puede afectar a NEXUS?",
    "o": [
      "Excluirlo automáticamente por pertenecer a otro proveedor.",
      "Analizar su dependencia, interfaces y capacidad de afectar al servicio; asignar responsabilidades y evidencias.",
      "Incluir solo su coste en el inventario."
    ],
    "a": 1,
    "e": "La delimitación considera dependencias y responsabilidades reales, no solo propiedad o ubicación."
  },
  {
    "id": "qb1100",
    "level": 4,
    "topic": "Alcance, dependencias y cadena de suministro",
    "lesson": "l12",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Alcance, dependencias y cadena de suministro», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1101",
    "level": 2,
    "topic": "Inventario, clasificación y flujos de información",
    "lesson": "l13",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es una señal clara de que el inventario no es fiable?",
    "o": [
      "Cada activo tiene propietario y fecha de revisión.",
      "Existen componentes productivos detectados en cloud que no aparecen en el inventario ni tienen responsable.",
      "Los flujos se revisan tras cambios relevantes."
    ],
    "a": 1,
    "e": "Los activos no registrados rompen la trazabilidad del alcance, el riesgo y las medidas."
  },
  {
    "id": "qb1102",
    "level": 4,
    "topic": "Inventario, clasificación y flujos de información",
    "lesson": "l13",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Inventario, clasificación y flujos de información», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1103",
    "level": 2,
    "topic": "Metodología de análisis de riesgos",
    "lesson": "l14",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuándo puedes reducir la valoración del riesgo residual por un control?",
    "o": [
      "Cuando está presupuestado.",
      "Cuando existe evidencia de implantación y eficacia suficiente para el escenario.",
      "Cuando aparece mencionado en una política."
    ],
    "a": 1,
    "e": "La reducción debe basarse en controles existentes y verificados, no en intenciones o documentos aislados."
  },
  {
    "id": "qb1104",
    "level": 4,
    "topic": "Metodología de análisis de riesgos",
    "lesson": "l14",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Metodología de análisis de riesgos», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1105",
    "level": 2,
    "topic": "Tratamiento, aceptación y seguimiento",
    "lesson": "l15",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué convierte una aceptación de riesgo en una decisión gobernada?",
    "o": [
      "La firma de cualquier técnico.",
      "Aprobación por autoridad competente, justificación, riesgo residual, condiciones y revisión.",
      "Eliminar el riesgo del registro."
    ],
    "a": 1,
    "e": "La aceptación no borra el riesgo: documenta una decisión autorizada y revisable."
  },
  {
    "id": "qb1106",
    "level": 4,
    "topic": "Tratamiento, aceptación y seguimiento",
    "lesson": "l15",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Tratamiento, aceptación y seguimiento», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1107",
    "level": 2,
    "topic": "Continuidad, incidentes y resiliencia",
    "lesson": "l16",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué evidencia es más sólida para demostrar capacidad de recuperación?",
    "o": [
      "Un plan aprobado sin pruebas.",
      "Una captura que muestra que el backup está activado.",
      "Una restauración controlada con alcance, tiempos, integridad comprobada y resultado documentado."
    ],
    "a": 2,
    "e": "La restauración probada demuestra una capacidad operativa que la mera configuración no acredita."
  },
  {
    "id": "qb1108",
    "level": 4,
    "topic": "Continuidad, incidentes y resiliencia",
    "lesson": "l16",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Continuidad, incidentes y resiliencia», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1109",
    "level": 2,
    "topic": "Categorización por dimensiones",
    "lesson": "l17",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué justificación es profesionalmente defendible?",
    "o": [
      "Todas las dimensiones son altas porque el servicio es importante.",
      "La disponibilidad se valora como media por el impacto de una interrupción de un día en la tramitación, validado por el propietario del servicio.",
      "La categoría se copia de otro sistema parecido."
    ],
    "a": 1,
    "e": "Una valoración defendible explica escenario, consecuencia, evidencia y validación del responsable."
  },
  {
    "id": "qb1110",
    "level": 4,
    "topic": "Categorización por dimensiones",
    "lesson": "l17",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Categorización por dimensiones», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1111",
    "level": 2,
    "topic": "Anexo I: determinación de categoría",
    "lesson": "l18",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué debe evitarse al determinar la categoría?",
    "o": [
      "Aplicar el procedimiento del Anexo I.",
      "Calcular una media numérica de los niveles sin base normativa.",
      "Conservar la aprobación y fecha."
    ],
    "a": 1,
    "e": "La categoría se determina por el procedimiento normativo, no mediante una media inventada."
  },
  {
    "id": "qb1112",
    "level": 4,
    "topic": "Anexo I: determinación de categoría",
    "lesson": "l18",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Anexo I: determinación de categoría», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1113",
    "level": 2,
    "topic": "Selección de medidas y declaración de aplicabilidad",
    "lesson": "l19",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué demuestra una declaración de aplicabilidad sólida?",
    "o": [
      "Una lista de controles copiada de una plantilla.",
      "Una decisión trazable por medida, con referencia, aplicabilidad, justificación, estado, responsable y evidencia.",
      "Que se compró una herramienta GRC."
    ],
    "a": 1,
    "e": "La trazabilidad permite explicar por qué una medida aplica, cómo se cumple y con qué se verifica."
  },
  {
    "id": "qb1114",
    "level": 4,
    "topic": "Selección de medidas y declaración de aplicabilidad",
    "lesson": "l19",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Selección de medidas y declaración de aplicabilidad», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1115",
    "level": 2,
    "topic": "Identidades, accesos y privilegios",
    "lesson": "l21",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué prueba aporta mayor confianza en una baja de usuario?",
    "o": [
      "La solicitud de baja archivada.",
      "La exportación de usuarios sin fecha.",
      "La baja aprobada y la comprobación posterior de que la cuenta ya no autentica ni conserva sesiones o tokens válidos."
    ],
    "a": 2,
    "e": "La verificación técnica confirma que el acceso realmente quedó revocado."
  },
  {
    "id": "qb1116",
    "level": 4,
    "topic": "Identidades, accesos y privilegios",
    "lesson": "l21",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Identidades, accesos y privilegios», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1117",
    "level": 2,
    "topic": "Registro, monitorización y gestión de vulnerabilidades",
    "lesson": "l22",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cómo verificas que la monitorización funciona?",
    "o": [
      "Preguntando si existe un SIEM.",
      "Generando un evento controlado, comprobando su recepción, alerta, escalado y registro de tratamiento.",
      "Revisando el color del panel."
    ],
    "a": 1,
    "e": "Una prueba de extremo a extremo demuestra que el evento se detecta y se gestiona."
  },
  {
    "id": "qb1118",
    "level": 4,
    "topic": "Registro, monitorización y gestión de vulnerabilidades",
    "lesson": "l22",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Registro, monitorización y gestión de vulnerabilidades», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1119",
    "level": 2,
    "topic": "Diseño del programa de auditoría",
    "lesson": "l23",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué debe acompañar a una conclusión basada en una muestra?",
    "o": [
      "El tamaño y método de selección, población, resultados y límites de extrapolación.",
      "Solo el número de excepciones.",
      "Una afirmación absoluta de que todo el sistema cumple."
    ],
    "a": 0,
    "e": "La conclusión debe ser proporcional al diseño de muestra y a la evidencia obtenida."
  },
  {
    "id": "qb1120",
    "level": 4,
    "topic": "Diseño del programa de auditoría",
    "lesson": "l23",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Diseño del programa de auditoría», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1121",
    "level": 2,
    "topic": "Pruebas y evaluación de evidencias",
    "lesson": "l24",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué haces si la evidencia entregada no cubre el periodo auditado?",
    "o": [
      "La aceptas sin reservas.",
      "Registras la limitación, solicitas evidencia alternativa o amplías pruebas y ajustas la conclusión.",
      "La sustituyes por una declaración verbal."
    ],
    "a": 1,
    "e": "La actualidad y cobertura de la evidencia afectan a la fuerza de la conclusión."
  },
  {
    "id": "qb1122",
    "level": 4,
    "topic": "Pruebas y evaluación de evidencias",
    "lesson": "l24",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Pruebas y evaluación de evidencias», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1123",
    "level": 2,
    "topic": "Hallazgos, no conformidades y seguimiento",
    "lesson": "l25",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuándo debe cerrarse un hallazgo?",
    "o": [
      "Cuando el responsable dice que lo ha corregido.",
      "Cuando se verifica la acción y se obtiene evidencia suficiente de que aborda el problema y es eficaz.",
      "Cuando se cambia su prioridad."
    ],
    "a": 1,
    "e": "El cierre exige verificación independiente conforme al criterio definido."
  },
  {
    "id": "qb1124",
    "level": 4,
    "topic": "Hallazgos, no conformidades y seguimiento",
    "lesson": "l25",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Hallazgos, no conformidades y seguimiento», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1125",
    "level": 2,
    "topic": "Caso integral: preparar la revisión ejecutiva",
    "lesson": "l26",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué debe elevarse a dirección?",
    "o": [
      "Solo una puntuación de cumplimiento.",
      "Decisiones pendientes, riesgos residuales, impactos, recursos, responsables y opciones con sus consecuencias.",
      "Una lista de herramientas instaladas."
    ],
    "a": 1,
    "e": "La dirección necesita decidir sobre riesgos, recursos y prioridades, no solo ver un porcentaje."
  },
  {
    "id": "qb1126",
    "level": 4,
    "topic": "Caso integral: preparar la revisión ejecutiva",
    "lesson": "l26",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Caso integral: preparar la revisión ejecutiva», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1127",
    "level": 2,
    "topic": "Defensa técnica y entrevista de auditoría",
    "lesson": "l27",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Cuál es la mejor respuesta ante una evidencia que no puedes localizar?",
    "o": [
      "Afirmar que existe porque debería existir.",
      "Reconocer la limitación, registrar la petición y no sostener una conclusión que dependa de esa evidencia.",
      "Cambiar el criterio de auditoría."
    ],
    "a": 1,
    "e": "Reconocer límites evita afirmaciones no sustentadas y permite completar la verificación."
  },
  {
    "id": "qb1128",
    "level": 4,
    "topic": "Defensa técnica y entrevista de auditoría",
    "lesson": "l27",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Defensa técnica y entrevista de auditoría», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  },
  {
    "id": "qb1129",
    "level": 2,
    "topic": "Plan de mejora y ciclo de vida del ENS",
    "lesson": "l28",
    "comp": "tecnica",
    "diff": 2,
    "type": "single",
    "q": "¿Qué caracteriza un ciclo de mejora efectivo?",
    "o": [
      "Revisar indicadores y actualizar controles a partir de resultados y cambios.",
      "Mantener el expediente congelado después de la auditoría.",
      "Cerrar acciones por fecha sin comprobar eficacia."
    ],
    "a": 0,
    "e": "La mejora continua utiliza evidencia de operación, cambios e incidentes para revisar el sistema."
  },
  {
    "id": "qb1130",
    "level": 4,
    "topic": "Plan de mejora y ciclo de vida del ENS",
    "lesson": "l28",
    "comp": "auditoria",
    "diff": 3,
    "type": "single",
    "q": "En la aplicación a NEXUS-GD de «Plan de mejora y ciclo de vida del ENS», ¿qué combinación es más defendible?",
    "o": [
      "Requisito aplicable + responsable + evidencia fechada + prueba de eficacia",
      "Captura de pantalla + opinión del operador + ausencia de incidencias",
      "Certificación de un proveedor + política genérica sin alcance",
      "Documento de diseño sin comprobación posterior"
    ],
    "a": 0,
    "e": "La trazabilidad entre requisito, decisión, responsable, evidencia y comprobación permite sostener una conclusión profesional."
  }
]);
