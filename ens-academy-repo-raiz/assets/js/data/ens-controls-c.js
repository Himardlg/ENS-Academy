/* ENS Academy 0.9.0 - 49 fichas adicionales contrastadas (op.exp.10 a mp.s.4). */
window.ENS_DATA=window.ENS_DATA||{};
ENS_DATA.controls=(ENS_DATA.controls||[]).concat([
  {
    "code": "op.exp.10",
    "name": "Protección de claves criptográficas",
    "group": "Explotación",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Proteger las claves criptográficas usadas por el sistema, gestionando su generación, almacenamiento, uso, custodia, renovación y retirada para evitar su compromiso.",
    "purpose": "Proteger las claves criptográficas usadas por el sistema.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Control de ciclo de vida de claves",
      "inventario de claves",
      "almacenes protegidos",
      "registros de generación/rotación/revocación."
    ],
    "tests": [
      "Revisar el inventario de claves y comprobar una muestra de generación, custodia, rotación y revocación",
      "verificar que no aparecen en código o configuraciones expuestas."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de claves criptográficas mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.exp.10",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.ext.1",
    "name": "Contratación y acuerdos de nivel de servicio",
    "group": "Recursos externos",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Formalizar antes del uso de recursos externos los acuerdos que definan servicio, nivel mínimo, responsabilidades y consecuencias por incumplimiento.",
    "purpose": "Formalizar antes del uso de recursos externos los acuerdos que definan servicio.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Contratos/SLA vigentes",
      "matriz de servicios externos",
      "responsables y niveles de servicio",
      "cláusulas de seguridad."
    ],
    "tests": [
      "Comprobar que cada proveedor crítico tiene acuerdo previo y que contiene nivel mínimo, responsabilidades y consecuencias."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará contratación y acuerdos de nivel de servicio mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.ext.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.ext.2",
    "name": "Gestión diaria de servicios externos",
    "group": "Recursos externos",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Supervisar durante la operación el cumplimiento de los servicios externos y corregir las desviaciones, coordinando mantenimiento, incidentes y contingencias cuando corresponda.",
    "purpose": "Supervisar durante la operación el cumplimiento de los servicios externos y corregir las desviaciones.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Informes de SLA",
      "registro de desviaciones",
      "acciones correctivas",
      "actas de seguimiento",
      "procedimiento de coordinación."
    ],
    "tests": [
      "Revisar varios meses de métricas y verificar que las desviaciones generan acciones",
      "simular o revisar un incidente de proveedor."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará gestión diaria de servicios externos mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.ext.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.ext.3",
    "name": "Protección de cadena de suministro",
    "group": "Recursos externos",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "n.a.",
      "aplica"
    ],
    "requirement": "Analizar el impacto y riesgo de incidentes originados en la cadena de suministro y aplicar medidas para contener sus efectos sobre el sistema.",
    "purpose": "Analizar el impacto y riesgo de incidentes originados en la cadena de suministro y aplicar medidas para contener sus efectos sobre el sistema..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA n.a., ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Análisis de riesgos de proveedores y subproveedores",
      "inventario de dependencias",
      "medidas de contención",
      "evaluaciones de impacto."
    ],
    "tests": [
      "Comprobar que proveedores críticos y subproveedores relevantes están identificados y que existen medidas de contención justificadas."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de cadena de suministro mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.ext.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.ext.4",
    "name": "Interconexión de sistemas",
    "group": "Recursos externos",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "aplica",
      "+ R1"
    ],
    "requirement": "Autorizar y documentar las interconexiones con otros sistemas, sus interfaces, requisitos de seguridad y datos intercambiados; en ALTA, coordinar responsabilidades entre dominios cuando proceda.",
    "purpose": "Autorizar y documentar las interconexiones con otros sistemas.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Registro de interconexiones",
      "autorizaciones",
      "diagramas",
      "reglas de firewall",
      "acuerdos de responsabilidades."
    ],
    "tests": [
      "Comparar registro y autorizaciones con flujos reales",
      "revisar que las reglas solo permiten interconexiones autorizadas."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará interconexión de sistemas mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.ext.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.nub.1",
    "name": "Protección de servicios en la nube",
    "group": "Servicios en la nube",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1 + R2"
    ],
    "requirement": "Aplicar las medidas de seguridad a los servicios en la nube y mantener control sobre responsabilidades, datos, configuración y operación según el modelo de servicio.",
    "purpose": "Aplicar las medidas de seguridad a los servicios en la nube y mantener control sobre responsabilidades.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1 + R2.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Contrato y SLA cloud",
      "matriz de responsabilidades",
      "configuración segura",
      "evidencias de controles y revisiones del proveedor."
    ],
    "tests": [
      "Revisar responsabilidades y configuración del servicio cloud",
      "contrastar una muestra con el contrato y las medidas aplicables."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de servicios en la nube mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.nub.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.cont.1",
    "name": "Análisis de impacto",
    "group": "Continuidad del servicio",
    "basis": "D",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Identificar y valorar el impacto que tendría la interrupción de servicios y procesos soportados por el sistema, incluyendo dependencias y objetivos de recuperación.",
    "purpose": "Identificar y valorar el impacto que tendría la interrupción de servicios y procesos soportados por el sistema.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "BIA",
      "servicios y procesos críticos",
      "RTO/RPO u objetivos equivalentes",
      "dependencias",
      "aprobaciones."
    ],
    "tests": [
      "Contrastar el análisis de impacto con servicios reales y verificar que los objetivos están aprobados y soportados por dependencias identificadas."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará análisis de impacto mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.cont.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.cont.2",
    "name": "Plan de continuidad",
    "group": "Continuidad del servicio",
    "basis": "D",
    "levels": [
      "n.a.",
      "n.a.",
      "aplica"
    ],
    "requirement": "Establecer y mantener un plan de continuidad que defina cómo mantener o recuperar el servicio ante escenarios de interrupción, con responsables y procedimientos.",
    "purpose": "Establecer y mantener un plan de continuidad que defina cómo mantener o recuperar el servicio ante escenarios de interrupción.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA n.a., ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Plan de continuidad aprobado",
      "escenarios",
      "responsables",
      "procedimientos de recuperación",
      "comunicaciones."
    ],
    "tests": [
      "Revisar el plan frente a los escenarios de impacto y comprobar que contiene responsables, procedimientos y criterios de activación."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará plan de continuidad mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.cont.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.cont.3",
    "name": "Pruebas periódicas de continuidad",
    "group": "Continuidad del servicio",
    "basis": "D",
    "levels": [
      "n.a.",
      "n.a.",
      "aplica"
    ],
    "requirement": "Realizar pruebas periódicas de los planes y mecanismos de continuidad para comprobar su eficacia y detectar mejoras.",
    "purpose": "Realizar pruebas periódicas de los planes y mecanismos de continuidad para comprobar su eficacia y detectar mejoras..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA n.a., ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Plan anual de pruebas",
      "actas",
      "resultados",
      "incidencias",
      "acciones correctivas",
      "pruebas de restauración."
    ],
    "tests": [
      "Revisar la última prueba representativa y verificar que cubrió objetivos, produjo resultados medidos y generó acciones cuando hubo desviaciones."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará pruebas periódicas de continuidad mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.cont.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.cont.4",
    "name": "Medios alternativos",
    "group": "Continuidad del servicio",
    "basis": "D",
    "levels": [
      "n.a.",
      "n.a.",
      "aplica"
    ],
    "requirement": "Disponer de medios alternativos que permitan mantener o recuperar el servicio cuando los mecanismos principales no estén disponibles.",
    "purpose": "Disponer de medios alternativos que permitan mantener o recuperar el servicio cuando los mecanismos principales no estén disponibles..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA n.a., ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Medios alternativos",
      "procedimientos de conmutación",
      "contratos de contingencia",
      "pruebas de activación."
    ],
    "tests": [
      "Comprobar una dependencia crítica y verificar que existe alternativa viable, procedimiento y evidencia de prueba."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará medios alternativos mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.cont.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.mon.1",
    "name": "Detección de intrusión",
    "group": "Monitorización del sistema",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1 + R2"
    ],
    "requirement": "Disponer de herramientas de detección o prevención de intrusiones y aplicar los refuerzos exigidos según la categoría.",
    "purpose": "Disponer de herramientas de detección o prevención de intrusiones y aplicar los refuerzos exigidos según la categoría..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1 + R2.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "IDS/IPS",
      "reglas",
      "alertas",
      "procedimientos de respuesta",
      "evidencias de actualización y operación."
    ],
    "tests": [
      "Revisar cobertura y configuración",
      "provocar o reconstruir una alerta controlada y comprobar su tratamiento."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará detección de intrusión mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.mon.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.mon.2",
    "name": "Sistema de métricas",
    "group": "Monitorización del sistema",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1 + R2",
      "+ R1 + R2"
    ],
    "requirement": "Recopilar datos que permitan conocer el grado de implantación de las medidas y, cuando corresponda, informar sobre eficacia de incidentes y eficiencia de recursos.",
    "purpose": "Recopilar datos que permitan conocer el grado de implantación de las medidas y.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1 + R2, ALTA + R1 + R2.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Cuadro de métricas",
      "indicadores",
      "informes",
      "datos de incidentes",
      "horas y presupuesto."
    ],
    "tests": [
      "Trazar varios indicadores hasta sus fuentes y comprobar que se usan para seguimiento y mejora, no solo para un panel."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará sistema de métricas mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.mon.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "op.mon.3",
    "name": "Vigilancia",
    "group": "Monitorización del sistema",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1 + R2",
      "+ R1 + R2 + R3 + R4 + R5 + R6"
    ],
    "requirement": "Disponer de recolección automática de eventos de seguridad y, según categoría, correlación, análisis de exposición, detección avanzada, análisis de comportamiento y revisiones periódicas.",
    "purpose": "Disponer de recolección automática de eventos de seguridad y.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1 + R2, ALTA + R1 + R2 + R3 + R4 + R5 + R6.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R4",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R5",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R6",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "SIEM/recolector",
      "reglas de correlación",
      "análisis de exposición",
      "detección avanzada",
      "inspecciones y pentests."
    ],
    "tests": [
      "Verificar ingestión de eventos y una alerta",
      "revisar correlación y, en ALTA, evidencias de vulnerabilidades, pentests e inspecciones."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará vigilancia mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "op",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "op.mon.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.1",
    "name": "Áreas separadas y control de acceso",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Ubicar el equipamiento del CPD, cuando sea posible, en áreas separadas y controlar el acceso a dichas áreas mediante entradas previstas.",
    "purpose": "Ubicar el equipamiento del CPD.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Plano/zonificación",
      "controles de acceso físico",
      "registros de entrada",
      "autorización de visitantes."
    ],
    "tests": [
      "Inspeccionar físicamente o mediante evidencias la segregación y contrastar una muestra de accesos con autorizaciones."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará áreas separadas y control de acceso mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.2",
    "name": "Identificación de personas",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Identificar a las personas que acceden a áreas protegidas y mantener mecanismos que permitan atribuir el acceso a una persona concreta.",
    "purpose": "Identificar a las personas que acceden a áreas protegidas y mantener mecanismos que permitan atribuir el acceso a una persona concreta..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Sistema de identificación",
      "tarjetas/credenciales",
      "registros de acceso",
      "altas/bajas."
    ],
    "tests": [
      "Comparar una muestra de accesos con la identidad y autorización de las personas",
      "comprobar bajas."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará identificación de personas mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.3",
    "name": "Acondicionamiento de locales",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Acondicionar los locales para proteger equipos e información frente a condiciones ambientales y riesgos físicos relevantes para el servicio.",
    "purpose": "Acondicionar los locales para proteger equipos e información frente a condiciones ambientales y riesgos físicos relevantes para el servicio..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Controles ambientales",
      "temperatura/humedad",
      "mantenimiento",
      "sensores",
      "alarmas."
    ],
    "tests": [
      "Revisar registros ambientales y mantenimiento",
      "comprobar que las condiciones están dentro de los criterios definidos."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará acondicionamiento de locales mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.4",
    "name": "Energía eléctrica",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "D",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Asegurar la disponibilidad de energía eléctrica necesaria y, según categoría, disponer de medidas reforzadas frente a interrupciones.",
    "purpose": "Asegurar la disponibilidad de energía eléctrica necesaria y.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "UPS/SAI",
      "grupos electrógenos",
      "mantenimiento",
      "pruebas",
      "esquema eléctrico."
    ],
    "tests": [
      "Revisar autonomía y mantenimiento",
      "comprobar una prueba reciente de continuidad eléctrica."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará energía eléctrica mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.5",
    "name": "Protección frente a incendios",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "D",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Proteger las instalaciones frente a incendios mediante medios de prevención, detección y respuesta adecuados.",
    "purpose": "Proteger las instalaciones frente a incendios mediante medios de prevención.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Sistemas de detección/extinción",
      "mantenimiento",
      "inspecciones",
      "plan de emergencia."
    ],
    "tests": [
      "Revisar certificados y mantenimiento y comprobar cobertura de las áreas críticas."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección frente a incendios mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.5",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.6",
    "name": "Protección frente a inundaciones",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "D",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Proteger las instalaciones frente al riesgo de inundación cuando la medida sea aplicable, con controles y respuesta adecuados.",
    "purpose": "Proteger las instalaciones frente al riesgo de inundación cuando la medida sea aplicable.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Evaluación de riesgo",
      "sensores/barreras",
      "ubicación de equipos",
      "procedimientos de emergencia."
    ],
    "tests": [
      "Contrastar el riesgo del emplazamiento con medidas implantadas y evidencias de prueba o mantenimiento."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección frente a inundaciones mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.6",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.if.7",
    "name": "Registro de entrada y salida de equipamiento",
    "group": "Protección de las instalaciones e infraestructuras",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Registrar entradas y salidas de equipamiento para mantener trazabilidad de los activos físicos y detectar movimientos no autorizados.",
    "purpose": "Registrar entradas y salidas de equipamiento para mantener trazabilidad de los activos físicos y detectar movimientos no autorizados..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Registro de activos y movimientos",
      "autorizaciones",
      "albaranes",
      "inventario."
    ],
    "tests": [
      "Comparar una muestra de equipos con registros de entrada/salida e inventario",
      "revisar autorizaciones."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará registro de entrada y salida de equipamiento mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.if.7",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.per.1",
    "name": "Caracterización del puesto de trabajo",
    "group": "Gestión del personal",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Caracterizar los puestos de trabajo según funciones, responsabilidades y necesidades de seguridad antes de asignarles accesos o medios.",
    "purpose": "Caracterizar los puestos de trabajo según funciones.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Perfiles de puesto",
      "matriz de roles",
      "requisitos de acceso",
      "aprobaciones."
    ],
    "tests": [
      "Comparar una muestra de puestos con permisos y responsabilidades",
      "identificar privilegios no justificados."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará caracterización del puesto de trabajo mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.per.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.per.2",
    "name": "Deberes y obligaciones",
    "group": "Gestión del personal",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Definir y comunicar los deberes y obligaciones de seguridad del personal y reforzarlos según categoría cuando corresponda.",
    "purpose": "Definir y comunicar los deberes y obligaciones de seguridad del personal y reforzarlos según categoría cuando corresponda..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Cláusulas de seguridad",
      "compromisos de confidencialidad",
      "aceptación",
      "procedimiento de incumplimientos."
    ],
    "tests": [
      "Revisar contratos/compromisos de una muestra y comprobar que las obligaciones se comunican y actualizan."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará deberes y obligaciones mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.per.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.per.3",
    "name": "Concienciación",
    "group": "Gestión del personal",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Mantener actividades de concienciación para que las personas conozcan los riesgos, políticas y comportamientos seguros que les afectan.",
    "purpose": "Mantener actividades de concienciación para que las personas conozcan los riesgos.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Plan de concienciación",
      "campañas",
      "asistencia",
      "materiales",
      "simulaciones."
    ],
    "tests": [
      "Revisar campañas recientes y comprobar cobertura y resultados, no solo existencia de materiales."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará concienciación mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.per.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.per.4",
    "name": "Formación",
    "group": "Gestión del personal",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Proporcionar formación adecuada a las funciones de seguridad de cada colectivo y mantenerla actualizada.",
    "purpose": "Proporcionar formación adecuada a las funciones de seguridad de cada colectivo y mantenerla actualizada..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Plan de formación",
      "cursos por rol",
      "asistencia",
      "evaluaciones",
      "reciclajes."
    ],
    "tests": [
      "Muestrear personas de distintos roles y comprobar formación vigente y pertinente."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará formación mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.per.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.eq.1",
    "name": "Puesto de trabajo despejado",
    "group": "Protección de los equipos",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Mantener los puestos de trabajo despejados de información y elementos que puedan facilitar accesos o divulgaciones no autorizadas.",
    "purpose": "Mantener los puestos de trabajo despejados de información y elementos que puedan facilitar accesos o divulgaciones no autorizadas..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Política de puesto despejado",
      "revisiones",
      "controles físicos",
      "campañas."
    ],
    "tests": [
      "Realizar inspección o revisión documentada de una muestra de puestos y comprobar tratamiento de excepciones."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará puesto de trabajo despejado mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.eq.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.eq.2",
    "name": "Bloqueo de puesto de trabajo",
    "group": "Protección de los equipos",
    "basis": "A",
    "levels": [
      "n.a.",
      "aplica",
      "+ R1"
    ],
    "requirement": "Bloquear o proteger el puesto cuando quede desatendido, de forma acorde al nivel de autenticación y al riesgo.",
    "purpose": "Bloquear o proteger el puesto cuando quede desatendido.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Configuración de bloqueo",
      "políticas",
      "tiempos",
      "pruebas de cumplimiento."
    ],
    "tests": [
      "Comprobar configuración en una muestra de equipos y observar o simular el bloqueo al abandonar el puesto."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará bloqueo de puesto de trabajo mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.eq.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.eq.3",
    "name": "Protección de dispositivos portátiles",
    "group": "Protección de los equipos",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "+ R1 + R2"
    ],
    "requirement": "Proteger dispositivos portátiles frente a pérdida, robo, acceso no autorizado y exposición de la información, con refuerzos según categoría.",
    "purpose": "Proteger dispositivos portátiles frente a pérdida.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA + R1 + R2.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Cifrado",
      "MDM",
      "bloqueo",
      "inventario",
      "borrado remoto",
      "gestión de incidentes."
    ],
    "tests": [
      "Revisar una muestra de portátiles y comprobar cifrado, gestión, bloqueo y capacidad de respuesta ante pérdida."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de dispositivos portátiles mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.eq.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.eq.4",
    "name": "Otros dispositivos conectados a la red",
    "group": "Protección de los equipos",
    "basis": "C",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Proteger otros dispositivos conectados a la red según sus características y riesgo, aplicando medidas de configuración y control.",
    "purpose": "Proteger otros dispositivos conectados a la red según sus características y riesgo.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Inventario IoT/periféricos",
      "configuración segura",
      "segmentación",
      "actualizaciones."
    ],
    "tests": [
      "Muestrear dispositivos conectados y comprobar identificación, configuración, segmentación y actualización."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará otros dispositivos conectados a la red mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.eq.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.com.1",
    "name": "Perímetro seguro",
    "group": "Protección de las comunicaciones",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Establecer un perímetro de comunicaciones seguro mediante controles que delimiten y protejan las conexiones del sistema.",
    "purpose": "Establecer un perímetro de comunicaciones seguro mediante controles que delimiten y protejan las conexiones del sistema..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Arquitectura de red",
      "firewalls",
      "ACL",
      "zonas",
      "reglas revisadas",
      "diagramas."
    ],
    "tests": [
      "Comparar arquitectura y reglas con flujos autorizados y probar una conexión permitida y otra bloqueada."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará perímetro seguro mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.com.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.com.2",
    "name": "Protección de la confidencialidad",
    "group": "Protección de las comunicaciones",
    "basis": "C",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1 + R2 + R3"
    ],
    "requirement": "Proteger la confidencialidad de la información en las comunicaciones mediante controles apropiados al riesgo y refuerzos exigidos.",
    "purpose": "Proteger la confidencialidad de la información en las comunicaciones mediante controles apropiados al riesgo y refuerzos exigidos..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1 + R2 + R3.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "TLS/VPN",
      "cifrado de enlaces",
      "gestión de certificados",
      "configuración criptográfica."
    ],
    "tests": [
      "Comprobar una muestra de canales sensibles y verificar cifrado, certificados y configuración segura."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de la confidencialidad mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.com.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.com.3",
    "name": "Protección de integridad y autenticidad",
    "group": "Protección de las comunicaciones",
    "basis": "I A",
    "levels": [
      "aplica",
      "+ R1 + R2",
      "+ R1 + R2 + R3 + R4"
    ],
    "requirement": "Proteger la integridad y autenticidad de la información intercambiada mediante mecanismos que permitan detectar o impedir alteraciones y suplantaciones.",
    "purpose": "Proteger la integridad y autenticidad de la información intercambiada mediante mecanismos que permitan detectar o impedir alteraciones y suplantaciones..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1 + R2, ALTA + R1 + R2 + R3 + R4.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R4",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Firmas/MAC",
      "autenticación de extremos",
      "TLS",
      "validación de certificados",
      "controles de integridad."
    ],
    "tests": [
      "Revisar una muestra de comunicaciones y verificar autenticación e integridad mediante configuración o prueba controlada."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de integridad y autenticidad mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.com.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.com.4",
    "name": "Separación de flujos en la red",
    "group": "Protección de las comunicaciones",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "+ [R1 o R2 o R3]",
      "+ [R2 o R3] + R4"
    ],
    "requirement": "Separar flujos de red según necesidades de seguridad y, en niveles superiores, aplicar los refuerzos de segregación y control previstos.",
    "purpose": "Separar flujos de red según necesidades de seguridad y.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA + [R1 o R2 o R3], ALTA + [R2 o R3] + R4.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R4",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Segmentación",
      "VLAN/VRF",
      "firewalls internos",
      "reglas entre zonas",
      "justificación de flujos."
    ],
    "tests": [
      "Revisar diagrama y reglas entre zonas y comprobar que los flujos críticos están separados y justificados."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará separación de flujos en la red mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.com.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.si.1",
    "name": "Marcado de soportes",
    "group": "Protección de soportes de información",
    "basis": "C",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Marcar los soportes para identificar su contenido, sensibilidad o tratamiento de seguridad cuando la medida resulte aplicable.",
    "purpose": "Marcar los soportes para identificar su contenido.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Etiquetas/clasificación",
      "inventario",
      "procedimiento de marcado",
      "muestras de soportes."
    ],
    "tests": [
      "Muestrear soportes físicos/removibles y comprobar que el marcado permite aplicar el tratamiento previsto."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará marcado de soportes mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.si.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.si.2",
    "name": "Criptografía en soportes",
    "group": "Protección de soportes de información",
    "basis": "C I",
    "levels": [
      "n.a.",
      "aplica",
      "+ R1 + R2"
    ],
    "requirement": "Proteger mediante criptografía la información almacenada en soportes cuando corresponda, aplicando los refuerzos previstos según categoría.",
    "purpose": "Proteger mediante criptografía la información almacenada en soportes cuando corresponda.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA + R1 + R2.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Cifrado de discos/medios",
      "gestión de claves",
      "configuración",
      "inventario de medios."
    ],
    "tests": [
      "Comprobar una muestra de soportes y verificar cifrado, gestión de claves y recuperación autorizada."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará criptografía en soportes mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.si.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.si.3",
    "name": "Custodia de soportes",
    "group": "Protección de soportes de información",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Custodiar los soportes de forma que se evite pérdida, robo, acceso no autorizado o deterioro.",
    "purpose": "Custodiar los soportes de forma que se evite pérdida.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Armarios/cajas seguras",
      "control de acceso",
      "inventario",
      "cadena de custodia."
    ],
    "tests": [
      "Revisar almacenamiento y una muestra de movimientos",
      "comprobar acceso restringido y trazabilidad."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará custodia de soportes mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.si.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.si.4",
    "name": "Transporte de soportes",
    "group": "Protección de soportes de información",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Proteger los soportes durante su transporte, manteniendo control sobre su contenido, integridad, confidencialidad y trazabilidad.",
    "purpose": "Proteger los soportes durante su transporte.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Procedimiento de transporte",
      "embalaje",
      "cifrado",
      "registro de entrega/recepción",
      "transportistas."
    ],
    "tests": [
      "Seguir una muestra de transporte desde salida hasta recepción y comprobar controles y registros."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará transporte de soportes mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.si.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.si.5",
    "name": "Borrado y destrucción",
    "group": "Protección de soportes de información",
    "basis": "C",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Borrar o destruir los soportes de forma segura cuando dejen de ser necesarios, evitando la recuperación de información.",
    "purpose": "Borrar o destruir los soportes de forma segura cuando dejen de ser necesarios.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Procedimiento de borrado/destrucción",
      "certificados",
      "herramientas",
      "inventario de bajas."
    ],
    "tests": [
      "Muestrear bajas de soportes y comprobar método, autorización y evidencia de destrucción/borrado."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará borrado y destrucción mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.si.5",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.sw.1",
    "name": "Desarrollo de aplicaciones",
    "group": "Protección de las aplicaciones",
    "basis": "CAT",
    "levels": [
      "n.a.",
      "+ R1 + R2 + R3 + R4",
      "+ R1 + R2 + R3 + R4"
    ],
    "requirement": "Aplicar seguridad al ciclo de desarrollo de aplicaciones, incorporando requisitos, revisión, pruebas y controles adecuados al riesgo.",
    "purpose": "Aplicar seguridad al ciclo de desarrollo de aplicaciones.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA + R1 + R2 + R3 + R4, ALTA + R1 + R2 + R3 + R4.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R4",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R4",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "SDLC seguro",
      "requisitos",
      "revisión de código",
      "análisis de dependencias",
      "pruebas",
      "separación de entornos."
    ],
    "tests": [
      "Revisar un cambio de aplicación de extremo a extremo y comprobar requisitos, revisión y pruebas de seguridad."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará desarrollo de aplicaciones mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.sw.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.sw.2",
    "name": "Aceptación y puesta en servicio",
    "group": "Protección de las aplicaciones",
    "basis": "CAT",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1"
    ],
    "requirement": "Controlar la aceptación y puesta en servicio de aplicaciones, verificando que cumplen requisitos antes de entrar en producción.",
    "purpose": "Controlar la aceptación y puesta en servicio de aplicaciones.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Criterios de aceptación",
      "actas",
      "pruebas",
      "aprobaciones",
      "control de despliegue",
      "reversión."
    ],
    "tests": [
      "Muestrear un despliegue reciente y comprobar pruebas, aprobación y paso controlado a producción."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará aceptación y puesta en servicio mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.sw.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.info.1",
    "name": "Datos personales",
    "group": "Protección de la información",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Aplicar las medidas necesarias para proteger los datos personales tratados por el sistema, en coordinación con las obligaciones aplicables.",
    "purpose": "Aplicar las medidas necesarias para proteger los datos personales tratados por el sistema.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Inventario de tratamientos",
      "medidas de protección",
      "roles",
      "análisis de riesgos",
      "registros de cumplimiento."
    ],
    "tests": [
      "Revisar un tratamiento y comprobar que sus datos, accesos, conservación y medidas están identificados."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará datos personales mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.info.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.info.2",
    "name": "Calificación de la información",
    "group": "Protección de la información",
    "basis": "C",
    "levels": [
      "n.a.",
      "aplica",
      "aplica"
    ],
    "requirement": "Clasificar o calificar la información según su sensibilidad y requisitos de protección para aplicar medidas proporcionales.",
    "purpose": "Clasificar o calificar la información según su sensibilidad y requisitos de protección para aplicar medidas proporcionales..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Esquema de clasificación",
      "criterios",
      "inventario",
      "etiquetas",
      "reglas de tratamiento."
    ],
    "tests": [
      "Muestrear información y comprobar que su clasificación es coherente y activa reglas de protección."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará calificación de la información mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.info.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.info.3",
    "name": "Firma electrónica",
    "group": "Protección de la información",
    "basis": "I A",
    "levels": [
      "aplica",
      "+ R1 + R2 + R3",
      "+ R1 + R2 + R3 + R4"
    ],
    "requirement": "Usar mecanismos de firma electrónica cuando proceda para aportar integridad, autenticidad y, según el caso, garantías adicionales sobre la autoría.",
    "purpose": "Usar mecanismos de firma electrónica cuando proceda para aportar integridad.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1 + R2 + R3, ALTA + R1 + R2 + R3 + R4.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R4",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Política de firma",
      "certificados",
      "perfiles",
      "validaciones",
      "registros."
    ],
    "tests": [
      "Verificar una muestra de documentos firmados y comprobar validez, cadena de confianza e integridad."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará firma electrónica mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.info.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.info.4",
    "name": "Sellos de tiempo",
    "group": "Protección de la información",
    "basis": "T",
    "levels": [
      "n.a.",
      "n.a.",
      "aplica"
    ],
    "requirement": "Usar sellos de tiempo cuando sean necesarios para acreditar la existencia o secuencia temporal de información o actuaciones.",
    "purpose": "Usar sellos de tiempo cuando sean necesarios para acreditar la existencia o secuencia temporal de información o actuaciones..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA n.a., ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Servicio de sellado",
      "políticas",
      "evidencias de sello",
      "validación."
    ],
    "tests": [
      "Comprobar una muestra de sellos de tiempo y verificar su validación y vinculación con la evidencia."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará sellos de tiempo mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.info.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.info.5",
    "name": "Limpieza de documentos",
    "group": "Protección de la información",
    "basis": "C",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Eliminar de los documentos la información que no deba permanecer cuando se difundan o reutilicen, evitando divulgaciones indebidas.",
    "purpose": "Eliminar de los documentos la información que no deba permanecer cuando se difundan o reutilicen.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Procedimiento de limpieza",
      "herramientas",
      "ejemplos",
      "controles de publicación."
    ],
    "tests": [
      "Muestrear documentos publicados y comprobar que metadatos, comentarios y datos ocultos no exponen información indebida."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará limpieza de documentos mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.info.5",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.info.6",
    "name": "Copias de seguridad",
    "group": "Protección de la información",
    "basis": "D",
    "levels": [
      "aplica",
      "+ R1",
      "+ R1 + R2"
    ],
    "requirement": "Mantener copias de seguridad de la información y servicios críticos y, según categoría, aplicar refuerzos de frecuencia, protección y pruebas.",
    "purpose": "Mantener copias de seguridad de la información y servicios críticos y.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA + R1, ALTA + R1 + R2.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Política de backup",
      "jobs",
      "repositorios",
      "retención",
      "cifrado",
      "pruebas de restauración."
    ],
    "tests": [
      "Comprobar ejecución y retención y exigir una restauración representativa con resultados medidos."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará copias de seguridad mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.info.6",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.s.1",
    "name": "Protección del correo electrónico",
    "group": "Servicios de comunicaciones",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "aplica"
    ],
    "requirement": "Proteger el correo electrónico frente a amenazas y usos indebidos mediante controles apropiados para el riesgo.",
    "purpose": "Proteger el correo electrónico frente a amenazas y usos indebidos mediante controles apropiados para el riesgo..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA aplica.",
    "reinforcements": [],
    "evidences": [
      "Antispam/antiphishing",
      "autenticación de dominio",
      "filtrado",
      "malware",
      "configuración segura."
    ],
    "tests": [
      "Revisar controles de correo y comprobar tratamiento de mensajes sospechosos y configuración de autenticación."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección del correo electrónico mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.s.1",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.s.2",
    "name": "Protección de servicios y aplicaciones web",
    "group": "Servicios de comunicaciones",
    "basis": "CAT",
    "levels": [
      "+ [R1 o R2]",
      "+ [R1 o R2]",
      "+ R2 + R3"
    ],
    "requirement": "Proteger servicios y aplicaciones web frente a amenazas, aplicando los refuerzos correspondientes según categoría.",
    "purpose": "Proteger servicios y aplicaciones web frente a amenazas.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA + [R1 o R2], MEDIA + [R1 o R2], ALTA + R2 + R3.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "MEDIA"
      },
      {
        "id": "R2",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      },
      {
        "id": "R3",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Configuración segura",
      "WAF cuando proceda",
      "TLS",
      "hardening",
      "pruebas",
      "gestión de vulnerabilidades."
    ],
    "tests": [
      "Revisar una aplicación web y comprobar configuración, exposición, vulnerabilidades y controles de protección."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de servicios y aplicaciones web mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.s.2",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.s.3",
    "name": "Protección de la navegación web",
    "group": "Servicios de comunicaciones",
    "basis": "CAT",
    "levels": [
      "aplica",
      "aplica",
      "+ R1"
    ],
    "requirement": "Proteger la navegación web de los usuarios mediante controles que reduzcan exposición a contenidos y destinos maliciosos.",
    "purpose": "Proteger la navegación web de los usuarios mediante controles que reduzcan exposición a contenidos y destinos maliciosos..",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA aplica, MEDIA aplica, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Filtrado DNS/web",
      "proxy",
      "listas",
      "aislamiento cuando proceda",
      "registros."
    ],
    "tests": [
      "Probar destinos de riesgo controlados y revisar registros y políticas de filtrado."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección de la navegación web mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.s.3",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  },
  {
    "code": "mp.s.4",
    "name": "Protección frente a denegación de servicio",
    "group": "Servicios de comunicaciones",
    "basis": "D",
    "levels": [
      "n.a.",
      "aplica",
      "+ R1"
    ],
    "requirement": "Proteger los servicios frente a ataques de denegación de servicio y, según categoría, disponer de medidas reforzadas de prevención y respuesta.",
    "purpose": "Proteger los servicios frente a ataques de denegación de servicio y.",
    "applicability": "Aplicación por categoría según la tabla del Anexo II: BÁSICA n.a., MEDIA aplica, ALTA + R1.",
    "reinforcements": [
      {
        "id": "R1",
        "summary": "Refuerzo previsto por el Anexo II; consultar el detalle normativo para su aplicación concreta.",
        "appliesAt": "ALTA"
      }
    ],
    "evidences": [
      "Protección anti-DDoS",
      "límites",
      "redundancia",
      "monitorización",
      "acuerdos con proveedor",
      "procedimiento de respuesta."
    ],
    "tests": [
      "Revisar capacidad y dependencia de terceros y, cuando sea seguro, comprobar el procedimiento mediante prueba o simulación controlada."
    ],
    "nexus": "En NEXUS-GD se documentará y comprobará protección frente a denegación de servicio mediante responsables, registros y pruebas alineadas con el riesgo y la categoría del sistema.",
    "riskTags": [
      "mp",
      "auditoria",
      "cumplimiento"
    ],
    "refs": [
      {
        "src": "RD 311/2022, Anexo II",
        "loc": "mp.s.4",
        "kind": "obligacion",
        "note": "Requisito y aplicación contrastados con el texto del Anexo II del BOE-A-2022-7191."
      }
    ],
    "compensating": "Las medidas compensatorias solo deben plantearse con justificación documentada de protección equivalente o superior y aprobación formal, conforme al art. 28.3.",
    "source": {
      "doc": "RD 311/2022, Anexo II",
      "version": "BOE-A-2022-7191 consolidado, actualización publicada 06/11/2024",
      "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191",
      "verified": true,
      "verifiedNote": "Contrastado con el Anexo II oficial del BOE; la ficha resume el requisito para uso formativo y no sustituye el texto normativo."
    }
  }
]);
