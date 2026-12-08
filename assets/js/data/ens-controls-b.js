/* ENS Academy 0.8.0 - controles ENS (indices 25-48 de ENS_MEASURES). Contenido propio resumido del Anexo II del RD 311/2022; no sustituye al texto oficial ni declara conformidad. */
window.ENS_DATA=window.ENS_DATA||{};
ENS_DATA.controls=(ENS_DATA.controls||[]).concat([
 {
  "code": "op.ext.1",
  "name": "Contratación y acuerdos de nivel de servicio",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "n.a.",
   "aplica",
   "aplica"
  ],
  "requirement": "Antes de utilizar recursos externos para prestar el servicio, debe formalizarse contractualmente un Acuerdo de Nivel de Servicio. El acuerdo describe las características del servicio prestado, fija el nivel mínimo de calidad admisible, delimita la responsabilidad del prestador y establece las consecuencias de los incumplimientos. La medida aplica a todas las dimensiones y no tiene refuerzos: lo exigible es que el acuerdo exista antes del uso del recurso y que cubra esos cuatro contenidos.",
  "purpose": "Asegurar que la dependencia de terceros queda regulada por escrito, con niveles de servicio medibles y responsabilidades claras.",
  "applicability": "No aplica en categoría BÁSICA; aplica en MEDIA y ALTA (normativo, según la tabla). Interpretación: en un sistema BÁSICO con proveedores, conviene igualmente un contrato con cláusulas de seguridad como buena práctica. El prestador de servicios cloud o de soporte debe estar cubierto antes de empezar a usarlo, no después.",
  "reinforcements": [],
  "evidences": [
   "Contratos y anexos de SLA con CloudNorte, IdentiaCloud y VigilaSec",
   "Matriz de servicios externos con nivel mínimo y penalizaciones",
   "Acta de aprobación del contrato por el Resp. Servicio",
   "Cláusulas de responsabilidad y de seguridad de la información"
  ],
  "tests": [
   "Comprobar que cada proveedor externo del inventario tiene contrato vigente anterior a su puesta en uso",
   "Verificar que el SLA fija nivel mínimo, responsabilidad del prestador y consecuencias del incumplimiento"
  ],
  "nexus": "NEXUS DIGITAL firma con CloudNorte un SLA para las copias en cloud con disponibilidad mínima mensual, tiempo de restauración y penalización por incumplimiento. Con VigilaSec (soporte 8x5) el contrato define alcance, horario y responsabilidades, y Raúl Cano mantiene un registro de los 3 proveedores críticos con su fecha de revisión.",
  "riskTags": [
   "proveedor",
   "gobierno",
   "continuidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.ext.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 19",
    "loc": "Art. 19",
    "kind": "interpretacion",
    "note": "Relación con la contratación de servicios de seguridad; el vínculo medida-artículo es criterio de interpretación."
   },
   {
    "src": "CCN-STIC-804",
    "loc": "Guía de implantación",
    "kind": "interpretacion",
    "note": "Orientación sobre la implantación de la medida CCN-STIC-804 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.ext.2",
  "name": "Gestión diaria de servicios externos",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "n.a.",
   "aplica",
   "aplica"
  ],
  "requirement": "Debe existir un procedimiento rutinario para medir el cumplimiento de las obligaciones del servicio externo, con un mecanismo para corregir las desviaciones que superen el margen acordado en el acuerdo de nivel de servicio. Además se exige un procedimiento de coordinación para el mantenimiento de los sistemas afectados por el acuerdo, que contemple la gestión de incidentes y desastres, enlazando con la medida op.exp.7. No tiene refuerzos.",
  "purpose": "Vigilar durante la operación que el proveedor cumple lo pactado y corregir las desviaciones a tiempo.",
  "applicability": "No aplica en BÁSICA; aplica en MEDIA y ALTA (normativo). Interpretación: la medición puede apoyarse en informes del proveedor, pero conviene contrastarlos con datos propios. Es complementaria a op.ext.1, que fija los niveles medidos aquí.",
  "reinforcements": [],
  "evidences": [
   "Informes mensuales de cumplimiento del SLA de cada proveedor",
   "Registro de desviaciones y acciones correctivas",
   "Procedimiento de coordinación de mantenimiento e incidentes con el proveedor",
   "Actas de reuniones de seguimiento"
  ],
  "tests": [
   "Revisar los últimos 6 meses de mediciones y comprobar que las desviaciones tienen acción correctiva",
   "Simular un incidente en el proveedor y verificar que se sigue el procedimiento de coordinación"
  ],
  "nexus": "Lucía Mora revisa cada mes el informe de disponibilidad de CloudNorte frente a su SLA y lo contrasta con la monitorización propia. Si la restauración de copias supera el margen acordado, se abre una desviación y se reclama la corrección. Con VigilaSec existe un procedimiento de coordinación de incidentes y de ventanas de mantenimiento.",
  "riskTags": [
   "proveedor",
   "incidentes",
   "continuidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.ext.2",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "CCN-STIC-815",
    "loc": "Métricas e indicadores",
    "kind": "interpretacion",
    "note": "Pueden aprovecharse indicadores de servicio CCN-STIC-815 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.ext.3",
  "name": "Protección de cadena de suministro",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "n.a.",
   "n.a.",
   "aplica"
  ],
  "requirement": "Debe analizarse el impacto que tendrían incidentes, accidentales o deliberados, originados en la cadena de suministro, estimar el riesgo resultante y aplicar medidas para contenerlo. La medida aplica a todas las dimensiones y solo es exigible en categoría ALTA. El texto describe además refuerzos sobre plan de contingencia con proveedores críticos, protección de flujos de información y lista de componentes software, pero la tabla de niveles no los asigna a ninguno.",
  "purpose": "Reducir el riesgo de que un fallo o ataque en un proveedor de proveedores comprometa el servicio.",
  "applicability": "Solo aplica en ALTA; en BÁSICA y MEDIA es n.a. (normativo). Interpretación: aunque no sea exigible, incluir la cadena de suministro en el análisis de riesgos es una práctica recomendable en sistemas con muchos terceros. El texto describe refuerzos R1 a R3, que la tabla del legado no cita, por lo que no se listan como refuerzos asignados.",
  "reinforcements": [],
  "evidences": [
   "Análisis de riesgos con la cadena de suministro identificada",
   "Inventario de proveedores y subproveedores críticos",
   "Medidas de contención aprobadas",
   "Evaluaciones de impacto por proveedor"
  ],
  "tests": [
   "Pedir el análisis de impacto de un incidente en un proveedor y verificar que estima el riesgo",
   "Comprobar que existen medidas de contención definidas para los proveedores críticos"
  ],
  "nexus": "El sistema NEXUS-GD de los datos del IPSS no se declara ALTA en este ejercicio, por lo que la medida sería n.a., pero Elena Prieto incluye igualmente en el análisis de riesgos la dependencia de IdentiaCloud y CloudNorte y de sus subproveedores, con medidas de contención como segunda copia fuera de CloudNorte.",
  "riskTags": [
   "proveedor",
   "continuidad",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.ext.3",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.ext.4",
  "name": "Interconexión de sistemas",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "n.a.",
   "aplica",
   "+ R1"
  ],
  "requirement": "Todo intercambio de información o prestación de servicios con otros sistemas requiere autorización previa, y cualquier flujo está prohibido salvo autorización expresa. Para cada interconexión hay que documentar las características de la interfaz, los requisitos de seguridad y protección de datos y la naturaleza de la información intercambiada. En categoría ALTA se añade un refuerzo de coordinación cuando identificación, autenticación y autorización se producen en dominios de seguridad distintos.",
  "purpose": "Controlar y documentar cada conexión con sistemas externos para no ampliar la superficie de ataque sin autorización.",
  "applicability": "No aplica en BÁSICA; aplica en MEDIA y con R1 en ALTA (normativo). Interpretación: las conexiones de NEXUS con IdentiaCloud, CloudNorte o la red del IPSS son interconexiones y se documentan cada una. Si autenticación y autorización residen en dominios distintos, R1 exige coordinación.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Si identificación, autenticación y autorización ocurren en dominios y responsabilidades distintos, se completan las medidas locales con mecanismos de coordinación que delimiten las responsabilidades.",
    "appliesAt": "ALTA"
   }
  ],
  "evidences": [
   "Registro de interconexiones autorizadas con interfaz y datos intercambiados",
   "Autorización formal previa de cada interconexión",
   "Reglas de cortafuegos que reflejan solo los flujos autorizados",
   "Documento de coordinación de responsabilidades (en ALTA)"
  ],
  "tests": [
   "Comparar las reglas de cortafuegos con el registro y detectar flujos no autorizados",
   "Revisar que cada interconexión tiene autorización anterior a su puesta en servicio"
  ],
  "nexus": "Cada conexión de NEXUS-GD (VPN con el IPSS, API de IdentiaCloud, replicación hacia CloudNorte) figura en un registro con la interfaz, la información intercambiada y la autorización firmada por Elena Prieto. Todo flujo no incluido queda bloqueado por defecto en el cortafuegos y se revisa cada trimestre.",
  "riskTags": [
   "red",
   "proveedor",
   "acceso"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.ext.4",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 23",
    "loc": "Art. 23",
    "kind": "interpretacion",
    "note": "Prevención ante otros sistemas interconectados; vínculo con la medida según interpretación."
   },
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.ext.4.r1",
    "kind": "obligacion",
    "note": "Refuerzo R1 de coordinación de actividades."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.nub.1",
  "name": "Protección de servicios en la nube",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "aplica",
   "+ R1",
   "+ R1 + R2"
  ],
  "requirement": "Los sistemas que prestan servicios en la nube al sector público deben cumplir las medidas según el modelo SaaS, PaaS o IaaS definidas en las guías CCN-STIC correspondientes. Cuando se utilicen servicios de terceros, los sistemas que los soportan deben ser conformes con el ENS o cumplir una guía CCN-STIC que cubra pruebas de penetración, transparencia, cifrado con gestión de claves y jurisdicción de los datos. En MEDIA se añade que los servicios estén certificados; en ALTA, que se configuren según la guía específica.",
  "purpose": "Garantizar que el uso de la nube mantiene un nivel de seguridad equivalente al de un sistema propio.",
  "applicability": "Aplica en todas las categorías (normativo): en BÁSICA la medida base, en MEDIA con R1 y en ALTA con R1 y R2. Interpretación: NEXUS, que usa un IdP SaaS y copias en cloud, debe revisar la conformidad ENS o certificación de cada proveedor. Si el servicio de la nube es de seguridad, R1 remite a op.pl.5.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Los servicios de terceros deben estar certificados con una metodología reconocida por el Organismo de Certificación del ENS; si el servicio es de seguridad, debe cumplir también op.pl.5.",
    "appliesAt": "MEDIA y ALTA"
   },
   {
    "id": "R2",
    "summary": "La configuración de los servicios en la nube debe seguir la guía CCN-STIC correspondiente, orientada al usuario y al proveedor.",
    "appliesAt": "ALTA"
   }
  ],
  "evidences": [
   "Certificados de conformidad ENS de IdentiaCloud y CloudNorte",
   "Análisis de modelo de servicio (SaaS, PaaS o IaaS) y reparto de responsabilidades",
   "Evidencias de cifrado, gestión de claves y jurisdicción de datos",
   "Guía de configuración aplicada y comprobación de configuración"
  ],
  "tests": [
   "Verificar el certificado de conformidad vigente de cada proveedor y su alcance",
   "Contrastar la configuración real del servicio con la guía aplicable"
  ],
  "nexus": "IdentiaCloud (SaaS) y CloudNorte (copias) son servicios de terceros. Elena Prieto conserva sus certificados de conformidad ENS y un cuadro de responsabilidades por modelo de servicio. Se confirma que las copias están cifradas con claves gestionadas bajo control de NEXUS y que los datos del IPSS permanecen en jurisdicción de la Unión Europea.",
  "riskTags": [
   "proveedor",
   "criptografia",
   "datos-personales"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.nub.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "CCN-STIC (guías de cloud)",
    "loc": "Guías de seguridad en la nube CCN-STIC-804 (verificar edición vigente)",
    "kind": "interpretacion",
    "note": "Aplicación del modelo de servicio."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.cont.1",
  "name": "Análisis de impacto",
  "group": "Marco operacional",
  "basis": "D",
  "levels": [
   "n.a.",
   "aplica",
   "aplica"
  ],
  "requirement": "Debe realizarse un análisis de impacto que determine los requisitos de disponibilidad de cada servicio, entendidos como el efecto de una interrupción durante un periodo dado, e identifique los elementos críticos necesarios para prestarlo. La medida solo afecta a la dimensión de disponibilidad (D) y no tiene refuerzos. Sus resultados alimentan el plan de continuidad, las pruebas y los medios alternativos de las medidas posteriores.",
  "purpose": "Conocer cuánto puede permitirse la organización estar parada y qué componentes son críticos.",
  "applicability": "Depende de la dimensión D: n.a. en nivel BAJO, aplica en MEDIO y ALTO (normativo). Interpretación: aunque no sea exigible en nivel bajo, conocer el impacto facilita decidir las copias y la recuperación. El nivel se toma de la dimensión disponibilidad del sistema, no de la categoría global.",
  "reinforcements": [],
  "evidences": [
   "Informe de análisis de impacto (BIA) por servicio",
   "Tiempos máximos tolerables de interrupción",
   "Lista de elementos críticos del servicio",
   "Aprobación del informe por la Dirección"
  ],
  "tests": [
   "Comprobar que el análisis cubre cada servicio y nombra sus elementos críticos",
   "Verificar que los plazos de recuperación se han tomado del análisis y están aprobados"
  ],
  "nexus": "Joaquín Santos elabora el análisis de impacto de NEXUS-GD: la app web y la BD PostgreSQL toleran una interrupción máxima de 4 horas, mientras que el almacenamiento de documentos tolera 8. Se identifican como críticos IdentiaCloud, la BD y el enlace VPN con el IPSS, y la Dirección de Íñigo Valverde aprueba el informe.",
  "riskTags": [
   "continuidad",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.cont.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 26",
    "loc": "Art. 26",
    "kind": "interpretacion",
    "note": "Continuidad de la actividad; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-804",
    "loc": "Guía de implantación",
    "kind": "interpretacion",
    "note": "Referencia para el análisis de impacto CCN-STIC-804 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.cont.2",
  "name": "Plan de continuidad",
  "group": "Marco operacional",
  "basis": "D",
  "levels": [
   "n.a.",
   "n.a.",
   "aplica"
  ],
  "requirement": "Debe existir un plan que recoja las acciones a ejecutar si se interrumpen los servicios con los medios habituales. El plan identifica funciones, responsabilidades y actividades; prevé la coordinación de los medios alternativos; formaliza esos medios en acuerdos con proveedores; forma a las personas afectadas; y se integra con los planes de continuidad de la organización ajenos a la seguridad. Afecta a la dimensión D y no tiene refuerzos asignados en la tabla.",
  "purpose": "Disponer de una respuesta ordenada y conocida cuando el servicio deja de funcionar.",
  "applicability": "Solo aplica en nivel ALTO de disponibilidad; BAJO y MEDIO son n.a. (normativo). Interpretación: en niveles inferiores, un plan simplificado es buena práctica. El texto describe refuerzos R1 y R2 (plan de emergencia y comprobación de integridad tras una caída) que la tabla del legado no cita, por lo que no se listan.",
  "reinforcements": [],
  "evidences": [
   "Plan de continuidad aprobado con roles y responsabilidades",
   "Acuerdos con proveedores de medios alternativos",
   "Registro de formación del personal afectado",
   "Evidencia de integración con los planes de la organización"
  ],
  "tests": [
   "Pedir el plan y comprobar que asigna funciones y actividades concretas",
   "Entrevistar a dos personas afectadas para verificar que conocen su papel"
  ],
  "nexus": "Si NEXUS-GD cae, el plan de Lucía Mora fija quién activa la restauración desde las copias de CloudNorte, quién avisa al IPSS y quién coordina con VigilaSec. Los 22 empleados reciben una sesión anual y el plan se integra con el de continuidad general de NEXUS DIGITAL.",
  "riskTags": [
   "continuidad",
   "incidentes",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.cont.2",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 26",
    "loc": "Art. 26",
    "kind": "interpretacion",
    "note": "Continuidad de la actividad; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-804",
    "loc": "Guía de implantación",
    "kind": "interpretacion",
    "note": "Referencia para el plan CCN-STIC-804 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.cont.3",
  "name": "Pruebas periódicas de continuidad",
  "group": "Marco operacional",
  "basis": "D",
  "levels": [
   "n.a.",
   "n.a.",
   "aplica"
  ],
  "requirement": "Deben realizarse pruebas periódicas para localizar y corregir errores o deficiencias del plan de continuidad, de forma que sea eficaz cuando se necesite. La medida afecta a la dimensión de disponibilidad y no tiene refuerzos. El texto exige pruebas periódicas, sin fijar aquí una frecuencia concreta, y que las deficiencias detectadas se corrijan.",
  "purpose": "Verificar con ejercicios reales que el plan de continuidad funciona y actualizarlo con lo aprendido.",
  "applicability": "Solo aplica en nivel ALTO de disponibilidad (normativo). La frecuencia concreta no la fija el texto de la medida: elegirla según el análisis de riesgos es criterio de interpretación. Un simulacro debe realizarse en un entorno controlado, sin afectar al servicio real.",
  "reinforcements": [],
  "evidences": [
   "Plan de pruebas con calendario",
   "Informes de resultados de cada prueba",
   "Registro de deficiencias y acciones correctivas",
   "Versiones actualizadas del plan tras las pruebas"
  ],
  "tests": [
   "Revisar los informes de las últimas pruebas y su periodicidad",
   "Comprobar que las deficiencias detectadas se corrigieron y el plan se actualizó"
  ],
  "nexus": "NEXUS DIGITAL realiza cada año un ejercicio de restauración de la BD y los documentos desde CloudNorte en un entorno de pruebas, midiendo el tiempo frente al objetivo de 4 horas. Lucía Mora documenta las deficiencias, por ejemplo credenciales caducadas de restauración, y se corrigen antes del siguiente ejercicio.",
  "riskTags": [
   "continuidad",
   "incidentes"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.cont.3",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.cont.4",
  "name": "Medios alternativos",
  "group": "Marco operacional",
  "basis": "D",
  "levels": [
   "n.a.",
   "n.a.",
   "aplica"
  ],
  "requirement": "Debe preverse la disponibilidad de medios alternativos para seguir prestando el servicio cuando los habituales fallen. Abarca servicios contratados a terceros, instalaciones, personal, equipamiento informático y medios de comunicación. Hay que fijar un tiempo máximo de entrada en funcionamiento y garantizar que los medios alternativos ofrecen las mismas garantías de seguridad que los originales. Afecta a la dimensión D.",
  "purpose": "Poder continuar el servicio con recursos alternativos igual de seguros cuando fallan los habituales.",
  "applicability": "Solo aplica en nivel ALTO de disponibilidad (normativo). El texto describe un refuerzo de automatización de la transición que la tabla del legado no asigna. Interpretación: los medios alternativos deben aplicar el mismo nivel de seguridad, también si están en un proveedor distinto.",
  "reinforcements": [],
  "evidences": [
   "Inventario de medios alternativos por servicio",
   "Tiempo máximo de entrada en funcionamiento aprobado",
   "Contratos o acuerdos con proveedores alternativos",
   "Evaluación de seguridad de los medios alternativos"
  ],
  "tests": [
   "Verificar que existe un medio alternativo para cada elemento crítico del análisis de impacto",
   "Comprobar que el tiempo de activación pactado coincide con las pruebas realizadas"
  ],
  "nexus": "Para NEXUS-GD se preparan alternativas: un segundo entorno de aplicación en otra región de CloudNorte, una conexión de respaldo para la VPN y personal sustituto de Joaquín Santos. Se fija un tiempo máximo de 6 horas de activación y se exige a la alternativa el mismo cifrado y control de acceso que al entorno principal.",
  "riskTags": [
   "continuidad",
   "proveedor",
   "red"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.cont.4",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.mon.1",
  "name": "Detección de intrusión",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "aplica",
   "+ R1",
   "+ R1 + R2"
  ],
  "requirement": "Debe disponerse de herramientas de detección o prevención de intrusiones. En categoría MEDIA se exige que se basen en reglas; en ALTA, además, que existan procedimientos para responder a las alertas generadas. La medida afecta a todas las dimensiones y las herramientas deben cubrir los puntos relevantes del sistema.",
  "purpose": "Detectar y frenar accesos no autorizados o comportamientos anómalos antes de que causen daño.",
  "applicability": "Aplica en todas las categorías: base en BÁSICA, con R1 en MEDIA, con R1 y R2 en ALTA (normativo). El texto describe un refuerzo R3 de acciones predeterminadas que la tabla no asigna a ningún nivel. Interpretación: la capacidad de detección de un SOC externo con soporte 8x5 no cubre las horas sin servicio; conviene valorarlo.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Las herramientas de detección o prevención de intrusiones se basan en reglas.",
    "appliesAt": "MEDIA y ALTA"
   },
   {
    "id": "R2",
    "summary": "Existen procedimientos de respuesta a las alertas generadas por las herramientas.",
    "appliesAt": "ALTA"
   }
  ],
  "evidences": [
   "Configuración de IDS/IPS con sus reglas activas",
   "Registro de alertas generadas y su tratamiento",
   "Procedimiento de respuesta a alertas (en ALTA)",
   "Informes de actualización de reglas"
  ],
  "tests": [
   "Generar un evento de prueba controlado y comprobar que se detecta y alerta",
   "Revisar que las reglas están actualizadas y las alertas tienen respuesta documentada"
  ],
  "nexus": "NEXUS DIGITAL despliega un IDS en el perímetro de la red y en la BD, con reglas actualizadas semanalmente. Las alertas llegan a VigilaSec, que las atiende en su horario 8x5, y existe un procedimiento de respuesta para las alertas fuera de horario asignado a Elena Prieto. Los datos son de simulación y de ejercicio.",
  "riskTags": [
   "incidentes",
   "red",
   "trazabilidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.mon.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 24",
    "loc": "Art. 24",
    "kind": "interpretacion",
    "note": "Registro de actividad y detección de código dañino; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-817",
    "loc": "Gestión de ciberincidentes",
    "kind": "interpretacion",
    "note": "Referencia para la respuesta a alertas CCN-STIC-817 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.mon.2",
  "name": "Sistema de métricas",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "aplica",
   "+ R1 + R2",
   "+ R1 + R2"
  ],
  "requirement": "Deben recopilarse datos que permitan conocer el grado de implantación de las medidas aplicables y elaborar el informe anual previsto en el artículo 32. En MEDIA y ALTA se añaden datos para evaluar la efectividad de la gestión de incidentes, conforme a la instrucción técnica de notificación y la guía CCN-STIC correspondiente, y datos sobre los recursos consumidos por el sistema de gestión de la seguridad, en horas y presupuesto.",
  "purpose": "Medir con datos objetivos cómo funciona la seguridad y alimentar el informe anual.",
  "applicability": "Aplica en todas las categorías (normativo); en MEDIA y ALTA con R1 y R2. Interpretación: los indicadores deben ser pocos, medibles y revisados periódicamente.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Datos para evaluar la efectividad de la gestión de incidentes, según la instrucción técnica de notificación y la guía CCN-STIC correspondiente.",
    "appliesAt": "MEDIA y ALTA"
   },
   {
    "id": "R2",
    "summary": "Datos sobre los recursos consumidos por el sistema de gestión de la seguridad, en horas y presupuesto.",
    "appliesAt": "MEDIA y ALTA"
   }
  ],
  "evidences": [
   "Cuadro de indicadores de implantación de medidas",
   "Datos de incidentes (tiempos de detección y resolución)",
   "Registro de horas y presupuesto dedicados a seguridad",
   "Informe anual de seguridad (art. 32)"
  ],
  "tests": [
   "Comprobar que los indicadores se calculan con datos reproducibles",
   "Verificar que el informe anual se apoya en estas métricas"
  ],
  "nexus": "Elena Prieto mantiene un cuadro con el porcentaje de medidas implantadas, el tiempo medio de resolución de incidentes y las horas anuales del equipo de seguridad de NEXUS DIGITAL, junto con el presupuesto. Estos datos alimentan el informe anual para la Dirección de Íñigo Valverde y para el IPSS.",
  "riskTags": [
   "gobierno",
   "incidentes",
   "trazabilidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.mon.2",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "CCN-STIC-815",
    "loc": "Métricas e indicadores",
    "kind": "interpretacion",
    "note": "Catálogo de indicadores CCN-STIC-815 (verificar edición vigente)."
   },
   {
    "src": "RD 311/2022, Art. 32",
    "loc": "Informe del estado de la seguridad",
    "kind": "obligacion",
    "note": "El informe anual que esta medida alimenta."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "op.mon.3",
  "name": "Vigilancia",
  "group": "Marco operacional",
  "basis": "CAT",
  "levels": [
   "aplica",
   "+ R1 + R2",
   "+ R1 + R2 + R3 + R4 + R5 + R6"
  ],
  "requirement": "Debe existir un sistema automático de recolección de eventos de seguridad. En MEDIA debe permitir correlacionar los eventos y disponer de soluciones que determinen la superficie de exposición ante vulnerabilidades. En ALTA se añaden detección de amenazas avanzadas, cibervigilancia de observatorios digitales, limitación y alerta sobre consultas masivas e inspecciones de seguridad periódicas con análisis de vulnerabilidades y pruebas de penetración.",
  "purpose": "Tener visibilidad continua de lo que ocurre en el sistema para detectar amenazas y vulnerabilidades a tiempo.",
  "applicability": "Aplica en todas las categorías; en MEDIA con R1 y R2 y en ALTA con R1 a R6 (normativo). El texto describe además un refuerzo R7 sobre interconexiones que la tabla no asigna. Interpretación: un SIEM gestionado por un SOC con horario limitado debe complementarse con alertas fuera de horario.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "La recolección de eventos permite correlacionarlos.",
    "appliesAt": "MEDIA y ALTA"
   },
   {
    "id": "R2",
    "summary": "Análisis dinámico: soluciones que determinan la superficie de exposición ante vulnerabilidades y deficiencias de configuración.",
    "appliesAt": "MEDIA y ALTA"
   },
   {
    "id": "R3",
    "summary": "Sistemas para detectar amenazas avanzadas y comportamientos anómalos, incluidas las amenazas persistentes avanzadas mediante anomalías significativas en el tráfico.",
    "appliesAt": "ALTA"
   },
   {
    "id": "R4",
    "summary": "Cibervigilancia mediante observatorios digitales para detectar indicadores de amenaza en contenidos digitales.",
    "appliesAt": "ALTA"
   },
   {
    "id": "R5",
    "summary": "Minería de datos: limitar las consultas controlando volumen y frecuencia y alertar en tiempo real a los administradores ante comportamientos sospechosos.",
    "appliesAt": "ALTA"
   },
   {
    "id": "R6",
    "summary": "Inspecciones de seguridad periódicas o tras incidentes: verificación de configuración, análisis de vulnerabilidades y pruebas de penetración.",
    "appliesAt": "ALTA"
   }
  ],
  "evidences": [
   "Configuración del sistema de recolección de eventos y fuentes integradas",
   "Reglas de correlación y casos de uso",
   "Informes de análisis de vulnerabilidades",
   "Registro de alertas y su tratamiento"
  ],
  "tests": [
   "Provocar un evento de prueba y seguir su recolección y correlación",
   "Revisar los últimos análisis de vulnerabilidades y las correcciones aplicadas"
  ],
  "nexus": "VigilaSec recibe los registros de la app web, la BD y IdentiaCloud en una plataforma de eventos con reglas de correlación. Joaquín Santos ejecuta un análisis de vulnerabilidades mensual sobre los activos de NEXUS-GD con direcciones 10.x y corrige los hallazgos críticos en 15 días. Los datos son de simulación.",
  "riskTags": [
   "vulnerabilidades",
   "trazabilidad",
   "incidentes"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "op.mon.3",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 10",
    "loc": "Art. 10",
    "kind": "interpretacion",
    "note": "Vigilancia continua y reevaluación periódica; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-817",
    "loc": "Gestión de ciberincidentes",
    "kind": "interpretacion",
    "note": "Tratamiento de las alertas CCN-STIC-817 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.1",
  "name": "Áreas separadas y control de acceso",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "El equipamiento del centro de proceso de datos debe instalarse, en la medida de lo posible, en áreas separadas y específicas para su función. Los accesos a esas áreas se controlan de modo que solo se pueda entrar por las entradas previstas. La medida aplica a todas las categorías y no tiene refuerzos.",
  "purpose": "Limitar el acceso físico al equipamiento a quien lo necesita y por puntos controlados.",
  "applicability": "Aplica en BÁSICA, MEDIA y ALTA (normativo). Interpretación: con servicios en la nube, la medida recae en el proveedor y NEXUS debe pedir evidencias; para equipos propios, un armario cerrado puede ser el área específica.",
  "reinforcements": [],
  "evidences": [
   "Plano o descripción de las áreas separadas",
   "Lista de entradas autorizadas",
   "Registro de accesos físicos",
   "Certificado del proveedor del centro de datos"
  ],
  "tests": [
   "Visitar el área y verificar que solo hay entradas previstas y controladas",
   "Pedir evidencia del control de accesos del centro de datos del proveedor"
  ],
  "nexus": "El equipamiento propio de NEXUS DIGITAL (cortafuegos, servidor de VPN) se ubica en una sala dedicada con acceso por tarjeta y una sola puerta. Para la BD y el almacenamiento, alojados con CloudNorte, Elena Prieto solicita cada año el certificado que acredita las áreas separadas del centro de datos del proveedor.",
  "riskTags": [
   "fisico",
   "proveedor",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 18",
    "loc": "Art. 18",
    "kind": "interpretacion",
    "note": "Protección de las instalaciones; vínculo con la medida según interpretación."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.2",
  "name": "Identificación de personas",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "El procedimiento de control de acceso debe identificar a las personas que entran en los locales donde hay equipamiento esencial del sistema, dentro del centro de proceso de datos, y registrar sus entradas y salidas. La medida aplica a todas las categorías y no tiene refuerzos.",
  "purpose": "Saber quién ha estado y cuándo donde se encuentra el equipamiento esencial.",
  "applicability": "Aplica en BÁSICA, MEDIA y ALTA (normativo). Interpretación: el registro debe permitir reconstruir accesos pasados; en entornos cloud depende del proveedor del centro de datos.",
  "reinforcements": [],
  "evidences": [
   "Registro de entradas y salidas con identificación",
   "Procedimiento de control de acceso físico",
   "Lista de personal autorizado actualizada",
   "Muestras de registros conservados"
  ],
  "tests": [
   "Seleccionar una visita reciente y comprobar su registro de entrada y salida",
   "Verificar que el registro identifica a la persona y no solo una tarjeta compartida"
  ],
  "nexus": "La sala técnica de NEXUS DIGITAL registra cada entrada con tarjeta personal y libro de visitas para externos, que deben ir acompañados. Lucía Mora revisa el registro cada mes y compara las entradas con la lista de 22 empleados y 6 cuentas de soporte externo autorizados.",
  "riskTags": [
   "fisico",
   "trazabilidad",
   "acceso"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.2",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.3",
  "name": "Acondicionamiento de locales",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "Los locales con sistemas de información y componentes esenciales deben contar con elementos adecuados para su funcionamiento eficaz. En particular, deben garantizar condiciones adecuadas de temperatura y humedad, protección frente a las amenazas identificadas en el análisis de riesgos y protección del cableado frente a incidentes fortuitos o deliberados. La medida aplica a todas las categorías y no tiene refuerzos.",
  "purpose": "Mantener unas condiciones ambientales y de cableado que no degraden ni expongan al sistema.",
  "applicability": "Aplica en BÁSICA, MEDIA y ALTA (normativo). Interpretación: los umbrales de temperatura y humedad se fijan según las recomendaciones del fabricante del equipamiento; la medida no los cuantifica.",
  "reinforcements": [],
  "evidences": [
   "Registros de temperatura y humedad de la sala",
   "Análisis de riesgos con amenazas físicas",
   "Inspección del cableado (etiquetado y protección)",
   "Mantenimiento del climatizador"
  ],
  "tests": [
   "Medir temperatura y humedad y compararlas con los límites definidos",
   "Inspeccionar el cableado para ver que está protegido y no accesible"
  ],
  "nexus": "La sala técnica de NEXUS DIGITAL cuenta con climatización y sensores que alertan a Lucía Mora si se superan los límites fijados. El cableado va en canaletas cerradas y etiquetado. El análisis de riesgos incluye las amenazas físicas de la sala, como el acceso no autorizado a los puertos de red.",
  "riskTags": [
   "fisico",
   "continuidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.3",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.4",
  "name": "Energía eléctrica",
  "group": "Medidas de protección",
  "basis": "D",
  "levels": [
   "aplica",
   "+ R1",
   "+ R1"
  ],
  "requirement": "Los locales con sistemas de información y componentes esenciales deben disponer de tomas de energía que garanticen el suministro y el funcionamiento de las luces de emergencia. En MEDIA y ALTA se añade un suministro eléctrico de emergencia que mantenga la alimentación el tiempo suficiente para cerrar ordenadamente los procesos y salvaguardar la información si falla el suministro principal. Afecta a la dimensión D.",
  "purpose": "Evitar pérdidas de servicio e información por cortes eléctricos.",
  "applicability": "Depende de D: aplica en BAJO, y con R1 en MEDIO y ALTO (normativo). El texto no fija la duración del suministro, solo que sea suficiente para un cierre ordenado; dimensionarla es una interpretación basada en el análisis de impacto.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Suministro eléctrico de emergencia que mantiene la alimentación el tiempo suficiente para cerrar ordenadamente los procesos y salvaguardar la información.",
    "appliesAt": "MEDIA y ALTA"
   }
  ],
  "evidences": [
   "Instalación de SAI y su dimensionamiento",
   "Registros de mantenimiento del SAI",
   "Pruebas de corte eléctrico",
   "Comprobación de luces de emergencia"
  ],
  "tests": [
   "Simular un corte y comprobar que el SAI mantiene el sistema hasta el cierre ordenado",
   "Revisar el mantenimiento y el estado de las baterías del SAI"
  ],
  "nexus": "La sala de NEXUS DIGITAL tiene un SAI que permite 15 minutos de autonomía, suficientes para el cierre ordenado del equipamiento propio, con luces de emergencia. Lucía Mora prueba el corte dos veces al año y registra el resultado, y revisa el estado de las baterías en cada revisión.",
  "riskTags": [
   "fisico",
   "continuidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.4",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.5",
  "name": "Protección frente a incendios",
  "group": "Medidas de protección",
  "basis": "D",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "Los locales con sistemas de información y componentes esenciales deben protegerse frente a incendios, cumpliendo como mínimo la normativa industrial aplicable. La medida afecta a la dimensión de disponibilidad, se exige en todos los niveles y no tiene refuerzos.",
  "purpose": "Reducir el riesgo de pérdida del equipamiento y del servicio por un incendio.",
  "applicability": "Aplica en los niveles BAJO, MEDIO y ALTO de disponibilidad (normativo). Interpretación: en locales de un proveedor, se pide la evidencia de cumplimiento de la normativa industrial.",
  "reinforcements": [],
  "evidences": [
   "Certificados de las instalaciones contra incendios",
   "Contrato y revisiones de mantenimiento de extintores y detección",
   "Plan de evacuación",
   "Inspecciones de la normativa industrial aplicable"
  ],
  "tests": [
   "Comprobar que los sistemas de detección y extinción están revisados y vigentes",
   "Pedir la evidencia de cumplimiento al proveedor del centro de datos"
  ],
  "nexus": "La sala técnica de NEXUS DIGITAL dispone de detectores de humo, extintores revisados anualmente por empresa autorizada y una inspección vigente conforme a la normativa industrial. Para el centro de datos de CloudNorte, Elena Prieto conserva el certificado de protección contra incendios que aporta el proveedor.",
  "riskTags": [
   "fisico",
   "continuidad",
   "proveedor"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.5",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.6",
  "name": "Protección frente a inundaciones",
  "group": "Medidas de protección",
  "basis": "D",
  "levels": [
   "n.a.",
   "aplica",
   "aplica"
  ],
  "requirement": "Los locales con sistemas de información y componentes esenciales deben protegerse frente a incidentes causados por el agua. La medida afecta a la dimensión de disponibilidad y no tiene refuerzos.",
  "purpose": "Evitar daños en el equipamiento por filtraciones o inundaciones.",
  "applicability": "Se aplica desde el nivel MEDIO de disponibilidad; en BAJO es n.a. (normativo). Interpretación: conviene valorar la ubicación de la sala (evitar sótanos o zonas bajo tuberías) como parte de la protección.",
  "reinforcements": [],
  "evidences": [
   "Análisis de riesgos con amenazas de agua",
   "Sensores de humedad o detectores de agua",
   "Evidencia de la ubicación de la sala",
   "Plan de actuación frente a filtraciones"
  ],
  "tests": [
   "Comprobar que hay detectores de agua y que alertan",
   "Revisar que los equipos no están bajo conducciones de agua ni en zonas inundables"
  ],
  "nexus": "La sala técnica de NEXUS DIGITAL está en una planta superior, sin tuberías sobre los equipos, y dispone de sensores de agua en el suelo que alertan a Lucía Mora. El equipamiento esencial va elevado del suelo y el plan prevé el corte eléctrico seguro si hay filtración.",
  "riskTags": [
   "fisico",
   "continuidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.6",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.if.7",
  "name": "Registro de entrada y salida de equipamiento",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "Debe llevarse un registro detallado de cada entrada y salida de equipamiento esencial, que incluya la identificación de la persona que autoriza el movimiento. La medida aplica a todas las categorías y no tiene refuerzos.",
  "purpose": "Controlar el movimiento del equipamiento para evitar pérdidas, sustituciones o salidas no autorizadas.",
  "applicability": "Aplica en BÁSICA, MEDIA y ALTA (normativo). Interpretación: el equipamiento esencial incluye servidores, cortafuegos y soportes que contengan datos del IPSS; los soportes de copia conviene tratarlos igual.",
  "reinforcements": [],
  "evidences": [
   "Registro de entradas y salidas de equipos",
   "Autorizaciones firmadas de cada movimiento",
   "Inventario de equipamiento esencial",
   "Conciliación periódica del inventario con el registro"
  ],
  "tests": [
   "Elegir un movimiento reciente y verificar el registro y la autorización",
   "Comprobar un equipo del inventario y su rastro de movimientos"
  ],
  "nexus": "Cualquier entrada o salida de servidores, cortafuegos o discos de la sala de NEXUS DIGITAL se anota en el registro, con el equipo, fecha, motivo y la persona que lo autoriza, que es Lucía Mora o Joaquín Santos. Elena Prieto concilia el registro con el inventario cada trimestre.",
  "riskTags": [
   "fisico",
   "trazabilidad",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.if.7",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.per.1",
  "name": "Caracterización del puesto de trabajo",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "n.a.",
   "aplica",
   "aplica"
  ],
  "requirement": "Para cada puesto relacionado con información o servicios deben definirse sus responsabilidades de seguridad, basadas en el análisis de riesgos. También se fijan los requisitos que debe cumplir quien ocupe el puesto, en particular de confidencialidad, que se tienen en cuenta en la selección mediante verificación de antecedentes, formación y referencias, respetando el ordenamiento jurídico y los derechos fundamentales. El texto describe además un refuerzo de habilitación personal para administradores.",
  "purpose": "Asignar responsabilidades de seguridad a cada puesto y elegir a las personas adecuadas.",
  "applicability": "No aplica en BÁSICA; aplica en MEDIA y ALTA (normativo). El texto describe un refuerzo de habilitación personal de seguridad para administradores que la tabla del legado no cita, por lo que no se lista. Interpretación: la verificación de antecedentes debe ser proporcionada y respetar los derechos de las personas.",
  "reinforcements": [],
  "evidences": [
   "Fichas de puesto con responsabilidades de seguridad",
   "Requisitos de selección por puesto",
   "Evidencia de verificación de antecedentes o referencias",
   "Acuerdos de confidencialidad firmados"
  ],
  "tests": [
   "Revisar fichas de puesto de administradores y comprobar sus responsabilidades",
   "Verificar en una incorporación reciente que se aplicaron los requisitos de selección"
  ],
  "nexus": "NEXUS DIGITAL define fichas de puesto para administradores de sistemas, soporte externo y desarrolladores, con responsabilidades de seguridad derivadas del análisis de riesgos. En las 6 cuentas de soporte externo se exigen referencias y compromiso de confidencialidad antes de dar acceso a datos de servicios sociales.",
  "riskTags": [
   "personal",
   "datos-personales",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.per.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 15",
    "loc": "Art. 15",
    "kind": "interpretacion",
    "note": "Gestión de personal; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-801",
    "loc": "Responsables y funciones",
    "kind": "interpretacion",
    "note": "Referencia para roles y funciones CCN-STIC-801 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.per.2",
  "name": "Deberes y obligaciones",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "+ R1",
   "+ R1"
  ],
  "requirement": "Cada persona que trabaje en el sistema debe ser informada de los deberes y responsabilidades de seguridad de su puesto: las medidas disciplinarias aplicables, las obligaciones durante el desempeño y tras el cese o traslado, y el deber de confidencialidad aun después de terminar la asignación. Si el personal procede de un tercero, se definen los deberes de cada parte y un procedimiento para resolver incidentes por incumplimiento. En MEDIA y ALTA se obtiene confirmación expresa de que los usuarios conocen y aceptan las instrucciones.",
  "purpose": "Que cada persona conozca y acepte sus obligaciones de seguridad.",
  "applicability": "Aplica en todas las categorías; en MEDIA y ALTA con R1 (normativo). Interpretación: la confirmación expresa debe poder demostrarse, por ejemplo con una firma o aceptación registrada en el momento de la incorporación y tras cambios relevantes.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Confirmación expresa de que los usuarios conocen y aceptan las instrucciones de seguridad obligatorias y los procedimientos para aplicarlas.",
    "appliesAt": "MEDIA y ALTA"
   }
  ],
  "evidences": [
   "Documento de deberes y obligaciones entregado",
   "Aceptaciones firmadas o registradas",
   "Cláusulas con terceros sobre deberes y resolución de incidentes",
   "Procedimiento de cese o traslado"
  ],
  "tests": [
   "Comprobar que una muestra de personas tiene aceptación vigente",
   "Verificar el procedimiento de cese y la retirada de accesos"
  ],
  "nexus": "Todo el personal de NEXUS DIGITAL y los 6 externos de soporte firman al incorporarse un documento de deberes de seguridad, que incluye medidas disciplinarias y confidencialidad posterior al cese. Elena Prieto conserva las aceptaciones y se renuevan si las instrucciones cambian de forma relevante.",
  "riskTags": [
   "personal",
   "gobierno",
   "datos-personales"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.per.2",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 15",
    "loc": "Art. 15",
    "kind": "interpretacion",
    "note": "Gestión de personal; vínculo con la medida según interpretación."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.per.3",
  "name": "Concienciación",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "Deben realizarse acciones periódicas para concienciar al personal sobre su papel en la seguridad. En particular se recuerda la normativa sobre el buen uso de equipos y sistemas y las técnicas habituales de ingeniería social, cómo identificar incidentes, actividades o comportamientos sospechosos que deban reportarse, y el procedimiento para informar de incidentes, reales o falsas alarmas. La medida aplica a todas las categorías y no tiene refuerzos.",
  "purpose": "Que el personal sea una primera línea de detección y actúe correctamente ante un incidente.",
  "applicability": "Aplica en BÁSICA, MEDIA y ALTA (normativo). El texto exige acciones periódicas, sin fijar la frecuencia; elegirla es una interpretación. Interpretación: las simulaciones de phishing deben ser ejercicios controlados y no operaciones reales.",
  "reinforcements": [],
  "evidences": [
   "Plan anual de concienciación",
   "Materiales y registros de asistencia",
   "Resultados de ejercicios de simulación",
   "Procedimiento de comunicación de incidentes publicado"
  ],
  "tests": [
   "Entrevistar a varias personas y comprobar que saben cómo reportar un incidente",
   "Revisar que las acciones se han hecho con la periodicidad prevista"
  ],
  "nexus": "Elena Prieto organiza dos acciones de concienciación al año para los empleados de NEXUS DIGITAL y los usuarios del IPSS, con ingeniería social y uso de equipos, y una simulación de correo fraudulento marcado como ejercicio. La guía rápida para reportar incidentes se publica en la intranet.",
  "riskTags": [
   "personal",
   "incidentes"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.per.3",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 15",
    "loc": "Art. 15",
    "kind": "interpretacion",
    "note": "Gestión de personal; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-817",
    "loc": "Gestión de ciberincidentes",
    "kind": "interpretacion",
    "note": "Comunicación de incidentes CCN-STIC-817 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.per.4",
  "name": "Formación",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "aplica",
   "aplica"
  ],
  "requirement": "El personal debe recibir formación periódica en seguridad de la información necesaria para su función, especialmente en configuración de sistemas, detección y reacción ante incidentes y gestión de la información en cualquier soporte (almacenamiento, transferencia, copias, distribución y destrucción). Además debe evaluarse la eficacia de la formación impartida. La medida aplica a todas las categorías y no tiene refuerzos.",
  "purpose": "Que cada persona tenga la competencia técnica necesaria para su papel en la seguridad.",
  "applicability": "Aplica en BÁSICA, MEDIA y ALTA (normativo). Interpretación: la evaluación de la eficacia puede hacerse con pruebas de conocimiento o ejercicios prácticos. Se distingue de mp.per.3, que es concienciación general.",
  "reinforcements": [],
  "evidences": [
   "Plan de formación por perfil",
   "Registros de asistencia y contenidos",
   "Resultados de evaluación de la eficacia",
   "Matriz de competencias de administradores"
  ],
  "tests": [
   "Revisar que los administradores recibieron formación en configuración e incidentes",
   "Comprobar que se evaluó la eficacia y se actuó sobre los resultados"
  ],
  "nexus": "Joaquín Santos y su equipo reciben formación anual sobre configuración segura de PostgreSQL y de la nube, y Lucía Mora sobre gestión y destrucción de copias. Todos hacen una prueba posterior. Si el resultado es inferior al umbral, se repite la formación y Elena Prieto lo registra.",
  "riskTags": [
   "personal",
   "gobierno"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.per.4",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   },
   {
    "src": "RD 311/2022, Art. 15",
    "loc": "Art. 15",
    "kind": "interpretacion",
    "note": "Gestión de personal; vínculo con la medida según interpretación."
   },
   {
    "src": "CCN-STIC-801",
    "loc": "Responsables y funciones",
    "kind": "interpretacion",
    "note": "Perfiles y competencias CCN-STIC-801 (verificar edición vigente)."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 },
 {
  "code": "mp.eq.1",
  "name": "Puesto de trabajo despejado",
  "group": "Medidas de protección",
  "basis": "CAT",
  "levels": [
   "aplica",
   "+ R1",
   "+ R1"
  ],
  "requirement": "Los puestos de trabajo deben estar despejados, sin más material que el necesario en cada momento. En MEDIA y ALTA se añade que, cuando sea factible, el material usado se guarde en un lugar cerrado. La medida aplica a todas las dimensiones.",
  "purpose": "Evitar que información o soportes queden expuestos en los puestos de trabajo.",
  "applicability": "Aplica en todas las categorías; en MEDIA y ALTA con R1 (normativo). Interpretación: el teletrabajo requiere adaptar la política al entorno del domicilio; el criterio de factibilidad debe justificarse.",
  "reinforcements": [
   {
    "id": "R1",
    "summary": "Cuando sea factible, el material usado se guarda en un lugar cerrado.",
    "appliesAt": "MEDIA y ALTA"
   }
  ],
  "evidences": [
   "Política de puesto de trabajo despejado",
   "Inspecciones o rondas de verificación",
   "Existencia de armarios o cajones con llave",
   "Registro de incumplimientos y acciones"
  ],
  "tests": [
   "Recorrer los puestos fuera de horario y comprobar que no queda información a la vista",
   "Verificar que hay mobiliario cerrado disponible para el material usado"
  ],
  "nexus": "NEXUS DIGITAL aplica una política de puesto despejado con armarios con llave para los 22 empleados. Elena Prieto hace una ronda trimestral de verificación y registra los incumplimientos. Para el teletrabajo se pide guardar documentos de servicios sociales en lugar cerrado y no dejarlos a la vista.",
  "riskTags": [
   "personal",
   "fisico",
   "confidencialidad"
  ],
  "refs": [
   {
    "src": "RD 311/2022, Anexo II",
    "loc": "mp.eq.1",
    "kind": "obligacion",
    "note": "Texto de la medida y de sus refuerzos según la tabla de niveles."
   }
  ],
  "compensating": "Podrían valorarse medidas compensatorias (art. 28.3) solo con análisis de riesgos que demuestre protección equivalente; deben documentarse y no pueden sustituir sin más a un requisito exigido.",
  "source": {
   "doc": "RD 311/2022, Anexo II",
   "version": "BOE-A-2022-7191 consolidado (última modificación 06/11/2024, según la consulta)",
   "url": "https://www.boe.es/buscar/pdf/2022/BOE-A-2022-7191-consolidado.pdf",
   "verified": true,
   "verifiedNote": "Contrastado con el texto consolidado del Anexo II (extracción del PDF del BOE-A-2022-7191); requisito y refuerzos resumidos de ese texto. Niveles copiados del legado."
  }
 }
]);
