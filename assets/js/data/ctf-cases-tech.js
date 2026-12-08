window.ENS_DATA=window.ENS_DATA||{};ENS_DATA.ctf=(ENS_DATA.ctf||[]).concat([
 {
  "id": "ctf6",
  "code": "CTF-06",
  "title": "La ráfaga de las 02:14",
  "area": "Accesos y registros",
  "difficulty": 2,
  "minutes": 40,
  "measures": [
   "op.acc.5",
   "op.acc.6",
   "op.exp.8",
   "op.mon.1"
  ],
  "briefing": "Elena Prieto (Resp. Seguridad) te pasa el parte de la guardia del lunes 23/11/2026: a las 02:14 saltó la regla de acceso administrativo fuera de horario en el IdP IdentiaCloud para la cuenta j.santos, y nadie lo atendió hasta la mañana. Joaquín Santos figura de vacaciones desde el 16/11 según RR. HH. Debes reconstruir qué ocurrió con los registros, determinar qué fallos de control lo facilitaron, decidir la contención inmediata y justificar por escrito sin afirmar más de lo que las evidencias permiten. Ejercicio ficticio: usuarios, IP y registros son inventados y no se ejecuta ninguna acción real.",
  "dossier": [
   {
    "h": "Contexto",
    "p": "Los administradores de NEXUS-GD se autentican en IdentiaCloud. La política exige MFA a todo el grupo «administradores» y bloqueo de cuenta tras 5 intentos fallidos. El SIEM de NEXUS correlaciona los eventos del IdP y notifica a la guardia."
   },
   {
    "h": "Alcance de la revisión",
    "p": "Autenticaciones y acciones de administración de j.santos entre el 20/11 y el 23/11, y la configuración de control de acceso y detección que las rodea. No incluye análisis forense del equipo de ningún usuario."
   },
   {
    "h": "Documentos disponibles",
    "p": "Siete documentos del expediente y una factura sin relación. Todos los datos son ficticios."
   }
  ],
  "evidence": [
   {
    "id": "E1",
    "title": "Registro de autenticación del IdP (20/11 a 23/11, j.santos)",
    "kind": "log",
    "source": "IdentiaCloud",
    "date": "2026-11-23",
    "relevant": true,
    "text": "2026-11-20 18:02:11 LOGIN_OK    j.santos  10.20.4.15      mfa=totp\n2026-11-23 02:09:41 LOGIN_FAIL  j.santos  203.0.113.50    reason=bad_password\n2026-11-23 02:09:47 LOGIN_FAIL  j.santos  203.0.113.50    reason=bad_password\n2026-11-23 02:09:53 LOGIN_FAIL  j.santos  203.0.113.50    reason=bad_password\n(… 6 fallos más idénticos entre 02:10:01 y 02:12:30 …)\n2026-11-23 02:12:38 LOGIN_FAIL  j.santos  203.0.113.50    reason=bad_password\n2026-11-23 02:12:44 LOGIN_FAIL  j.santos  203.0.113.50    reason=bad_password\n2026-11-23 02:12:50 LOGIN_FAIL  j.santos  203.0.113.50    reason=bad_password\nTotal LOGIN_FAIL desde 203.0.113.50: 12\n2026-11-23 02:14:07 LOGIN_OK    j.santos  203.0.113.50    mfa=none policy=EX-017\n2026-11-23 02:21:33 LOGOUT      j.santos  203.0.113.50"
   },
   {
    "id": "E2",
    "title": "Política de autenticación del grupo «administradores»",
    "kind": "config",
    "source": "IdentiaCloud",
    "date": "2026-11-23",
    "relevant": true,
    "text": "group: administradores\nmfa_required: true\nmfa_exceptions: j.santos (EX-017, vigente hasta 2026-12-31), svc-backup (EX-009)\naccount_lockout: DISABLED   # evita bloquear a administradores por error\nlockout_threshold: 5 (solo aplica a otros grupos)\nsession_max_hours: 12\nallowed_networks: cualquiera"
   },
   {
    "id": "E3",
    "title": "Excepción EX-017 (MFA de j.santos)",
    "kind": "ticket",
    "source": "Gestor de excepciones",
    "date": "2026-02-03",
    "relevant": true,
    "text": "Excepción: EX-017\nSolicitante: j.santos. Motivo: script heredado de copias que no soporta MFA.\nAprobada por: L. Mora (Operaciones TI), 2026-02-03.\nAprobación del Resp. de Seguridad: no consta.\nControles compensatorios: ninguno definido.\nRevisión trimestral prevista: 2026-05 y 2026-08. Realizadas: 0.\nEstado: vigente."
   },
   {
    "id": "E4",
    "title": "Parte de ausencias de RR. HH.",
    "kind": "email",
    "source": "Buzón de RR. HH.",
    "date": "2026-11-13",
    "relevant": true,
    "text": "De: rrhh@nexus.example\nPara: operaciones-ti@nexus.example\nAsunto: Ausencias de la semana 47 y 48\nJoaquín Santos (Operaciones TI): vacaciones del 16/11 al 27/11, sin acceso a sistemas ni guardia. Contacto de emergencia: personal, no corporativo."
   },
   {
    "id": "E5",
    "title": "Reglas de detección activas (extracto del SIEM)",
    "kind": "table",
    "source": "SIEM de NEXUS",
    "date": "2026-11-23",
    "relevant": true,
    "table": {
     "cols": [
      "Regla",
      "Condición",
      "Estado",
      "Notifica a",
      "Último disparo"
     ],
     "rows": [
      [
       "R-BF-003",
       "Fuerza bruta: ≥ 20 fallos de contraseña en 10 min",
       "Activa",
       "guardia",
       "2026-09-14"
      ],
      [
       "R-ADM-017",
       "Acceso administrativo fuera de horario o desde IP no autorizada",
       "Activa",
       "guardia + SOC proveedor",
       "2026-11-23 02:14"
      ],
      [
       "R-MFA-001",
       "Login administrativo sin MFA",
       "No existe",
       "—",
       "—"
      ]
     ]
    }
   },
   {
    "id": "E6",
    "title": "Seguimiento de la alerta R-ADM-017 del 23/11",
    "kind": "ticket",
    "source": "Gestor de incidentes",
    "date": "2026-11-23",
    "relevant": true,
    "text": "Alerta: R-ADM-017 (severidad alta) 2026-11-23 02:14:09.\nNotificación: correo a guardia@nexus.example 02:14:12; sin acuse de recibo.\nProcedimiento: guardia fuera de horario solo avisa por correo; no hay llamada ni escalado automático.\nEstado del ticket: sin asignar a las 08:00."
   },
   {
    "id": "E7",
    "title": "Acciones de administración de j.santos el 23/11",
    "kind": "log",
    "source": "IdentiaCloud",
    "date": "2026-11-23",
    "relevant": true,
    "text": "2026-11-23 02:15:02 ADMIN_ACTION  j.santos  list_users        count=412\n2026-11-23 02:16:40 ADMIN_ACTION  j.santos  create_api_token  scope=read-only expires=never\n2026-11-23 02:18:55 ADMIN_ACTION  j.santos  export_users      format=csv rows=412 (descarga iniciada)\nNo constan cambios de configuración, altas ni bajas de cuentas."
   },
   {
    "id": "E8",
    "title": "Factura de renovación de certificados TLS",
    "kind": "doc",
    "source": "Administración",
    "date": "2026-11-05",
    "relevant": false,
    "text": "Factura 2026-0884. Concepto: renovación de 3 certificados TLS de pruebas. Importe: 310 EUR. Sin relación con el incidente."
   }
  ],
  "questions": [
   {
    "id": "q1",
    "q": "¿Qué se puede afirmar con las evidencias sobre el acceso de las 02:14?",
    "type": "single",
    "needs": [
     "E1",
     "E3",
     "E4"
    ],
    "options": [
     {
      "t": "Que hubo 12 fallos de contraseña seguidos de un acceso correcto de j.santos desde una IP externa y sin MFA, estando el titular de vacaciones: la cuenta está presuntamente comprometida, pero falta confirmarlo con el titular.",
      "ok": true
     },
     {
      "t": "Que es un ataque externo confirmado de un actor concreto.",
      "ok": false
     },
     {
      "t": "Que es un acceso legítimo porque la contraseña finalmente era correcta.",
      "ok": false
     }
    ],
    "explain": "Los hechos son: 12 fallos y un acceso correcto desde 203.0.113.50 sin MFA [E1], con el titular ausente [E4] y una excepción de MFA vigente [E3]. Es un indicio fuerte de compromiso, pero la atribución o la confirmación exigen hablar con el titular por un canal alternativo."
   },
   {
    "id": "q2",
    "q": "¿Qué fallos de control facilitaron el acceso? (marca todos los que apliquen)",
    "type": "multi",
    "needs": [
     "E2",
     "E3",
     "E5",
     "E6"
    ],
    "options": [
     {
      "t": "La excepción de MFA EX-017 sin aprobación del Resp. de Seguridad, sin controles compensatorios y sin revisiones.",
      "ok": true
     },
     {
      "t": "El bloqueo de cuenta está desactivado para el grupo administradores y no hay restricción de redes de origen.",
      "ok": true
     },
     {
      "t": "La regla de fuerza bruta exige 20 fallos y la ráfaga fue de 12, de modo que no se disparó; y no existe regla de login administrativo sin MFA.",
      "ok": true
     },
     {
      "t": "La alerta de las 02:14 solo llegó por correo, sin llamada ni escalado, y nadie la atendió hasta la mañana.",
      "ok": true
     },
     {
      "t": "El SIEM no registró ningún evento de esa noche.",
      "ok": false
     }
    ],
    "explain": "La excepción se aprobó sin Seguridad y sin revisiones [E3]. El bloqueo está desactivado y no se limitan redes [E2]. El umbral de 20 no se alcanzó con 12 fallos y falta la regla de MFA [E5]. La alerta sí se generó, pero sin escalado efectivo [E6]. El SIEM sí registró los eventos [E1][E7]."
   },
   {
    "id": "q3",
    "q": "¿Cuál de estas afirmaciones NO se puede sostener todavía?",
    "type": "single",
    "needs": [
     "E1",
     "E7"
    ],
    "options": [
     {
      "t": "Que el atacante o usuario de la IP descargó un CSV con 412 usuarios.",
      "ok": false
     },
     {
      "t": "Que se ha producido una exfiltración de datos personales confirmada.",
      "ok": true
     },
     {
      "t": "Que se creó un token de API de solo lectura sin caducidad.",
      "ok": false
     }
    ],
    "explain": "Se acredita que se inició la descarga de un CSV con 412 filas y que se creó un token sin caducidad [E7]. No hay evidencia de que la descarga se completara ni del uso posterior de los datos: hablar de exfiltración confirmada es ir más allá de lo acreditado."
   },
   {
    "id": "q4",
    "q": "¿Qué acción de contención es la más adecuada ahora mismo?",
    "type": "single",
    "needs": [
     "E2",
     "E6",
     "E7"
    ],
    "options": [
     {
      "t": "Revocar sesiones y el token creado, restablecer la credencial de j.santos con MFA obligatorio, bloquear la IP en el perímetro, preservar los registros y contactar con el titular por un canal alternativo.",
      "ok": true
     },
     {
      "t": "Esperar a que j.santos vuelva de vacaciones el 30/11 para preguntarle.",
      "ok": false
     },
     {
      "t": "Purgar los registros de esa noche para evitar que el titular sea investigado injustamente.",
      "ok": false,
      "critical": true
     },
     {
      "t": "Cambiar solo la contraseña y cerrar el ticket.",
      "ok": false
     }
    ],
    "explain": "Hay que cortar el acceso (sesión, token sin caducidad y credencial) y bloquear el origen [E7], preservando los registros como evidencia [E1]. El token read-only sin caducidad seguiría dando acceso aunque se cambie la contraseña. Destruir registros es un error crítico."
   }
  ],
  "hints": [
   {
    "n": 1,
    "text": "Cuenta los fallos y mira el orden: ¿qué cambia entre el último fallo y el acceso correcto? Después compara la IP con la habitual."
   },
   {
    "n": 2,
    "text": "Si la alerta salta pero nadie actúa, ¿qué parte de la cadena falla? Compara con lo que la política de bloqueo y las reglas deberían haber hecho."
   },
   {
    "n": 3,
    "text": "Separa lo acreditado (fallos, acceso, descarga iniciada) de lo que solo podrías confirmar con el titular y con más registros."
   }
  ],
  "decisions": [
   {
    "id": "d1",
    "prompt": "¿Qué decisión tomas de forma inmediata?",
    "options": [
     {
      "t": "Revocar sesiones y token, restablecer credencial con MFA obligatorio, bloquear la IP, preservar registros, contactar con el titular por canal alternativo y abrir incidente.",
      "quality": "best",
      "consequence": "Se corta el acceso y la persistencia (token), se conserva la evidencia y se aclara con el titular sin prejuzgar."
     },
     {
      "t": "Revocar sesiones y token y esperar a que el titular vuelva para investigar con él.",
      "quality": "acceptable",
      "consequence": "Se contiene el acceso, pero se retrasa días la confirmación y la evaluación del impacto."
     },
     {
      "t": "Cambiar la contraseña de j.santos y cerrar la alerta como resuelta.",
      "quality": "poor",
      "consequence": "El token sin caducidad sigue activo y la IP sigue sin bloquearse: el acceso persiste."
     },
     {
      "t": "Purgar los registros de esa noche para que no queden datos sensibles del incidente.",
      "quality": "critical",
      "consequence": "Se destruye la única evidencia del acceso y de la descarga, y se impide determinar el alcance."
     }
    ]
   }
  ],
  "justification": {
   "prompt": "Redacta un informe breve para Elena Prieto: hechos acreditados con evidencias [E#], fallos de control, lo que no puede afirmarse todavía, contención y responsable/plazo.",
   "minEvidenceRefs": 2,
   "criteria": [
    {
     "id": "c1",
     "label": "Hecho: 12 fallos y acceso correcto a las 02:14 desde una IP externa",
     "required": true,
     "any": [
      [
       "12",
       "fallos",
       "rafaga"
      ],
      [
       "02:14",
       "203.0.113.50",
       "e1"
      ]
     ]
    },
    {
     "id": "c2",
     "label": "Fallo: excepción de MFA sin aprobación de Seguridad ni revisión",
     "required": true,
     "any": [
      [
       "excepcion",
       "ex-017",
       "mfa"
      ],
      [
       "sin aprobacion",
       "no consta",
       "sin revision",
       "sin controles",
       "e3"
      ]
     ]
    },
    {
     "id": "c3",
     "label": "Fallo: bloqueo desactivado y umbral de fuerza bruta no alcanzado",
     "required": false,
     "any": [
      [
       "bloqueo",
       "umbral",
       "r-bf-003",
       "fuerza bruta"
      ],
      [
       "desactivad",
       "20",
       "no se disparo",
       "e2",
       "e5"
      ]
     ]
    },
    {
     "id": "c4",
     "label": "Contención: revocar sesión/token, restablecer credencial, bloquear IP, preservar registros",
     "required": true,
     "any": [
      [
       "revoc",
       "restablec",
       "bloque",
       "deshabilit"
      ],
      [
       "token",
       "sesion",
       "credencial",
       "ip"
      ]
     ]
    },
    {
     "id": "c5",
     "label": "Incertidumbre: no puede afirmarse exfiltración ni autoría",
     "required": false,
     "any": [
      [
       "no se puede",
       "no puede",
       "sin confirmar",
       "por confirmar",
       "pendiente",
       "no esta confirmad"
      ],
      [
       "exfiltracion",
       "autoria",
       "compromiso",
       "brecha"
      ]
     ]
    },
    {
     "id": "c6",
     "label": "Contacto con el titular por canal alternativo",
     "required": false,
     "any": [
      [
       "titular",
       "j.santos",
       "vacaciones"
      ],
      [
       "canal alternativo",
       "contactar",
       "confirmar",
       "verificar"
      ]
     ]
    },
    {
     "id": "c7",
     "label": "Responsable y plazo",
     "required": false,
     "any": [
      [
       "responsable",
       "plazo",
       "elena prieto",
       "fecha",
       "horas"
      ]
     ]
    }
   ]
  },
  "flag": "NEXUS-ACCESS-0214",
  "minScore": 70,
  "modelAnswer": "Hechos: el 23/11 hubo 12 fallos de contraseña desde 203.0.113.50 y a las 02:14 un acceso correcto de j.santos sin MFA, con el titular de vacaciones [E1][E4]. Después se listaron 412 usuarios, se creó un token de API sin caducidad y se inició una descarga CSV [E7]. Fallos de control: la excepción EX-017 de MFA se aprobó sin el Resp. de Seguridad, sin controles compensatorios y sin revisiones [E3]; el bloqueo de cuenta está desactivado para administradores [E2]; el umbral de la regla R-BF-003 es 20 y la ráfaga fue de 12, por lo que no se disparó [E5]; y la alerta de las 02:14 solo llegó por correo sin escalado [E6]. No puede afirmarse todavía exfiltración ni autoría: falta confirmar con el titular. Contención: revocar sesiones y el token, restablecer la credencial con MFA obligatorio, bloquear la IP y preservar los registros; contactar con el titular por un canal alternativo. Responsable: Elena Prieto; plazo: contención hoy y revisión de excepciones en una semana."
 },
 {
  "id": "ctf7",
  "code": "CTF-07",
  "title": "El parche que esperaba su turno",
  "area": "Vulnerabilidades y parches",
  "difficulty": 3,
  "minutes": 45,
  "measures": [
   "op.exp.4",
   "op.exp.5",
   "op.exp.6",
   "mp.sw.2"
  ],
  "briefing": "Elena Prieto (Resp. Seguridad) recibe el informe del escáner de vulnerabilidades del 24/11/2026: el portal de ciudadanos de NEXUS-GD tiene un hallazgo crítico (identificador interno VULN-26-014, ficticio) que sigue abierto desde hace 31 días. Raúl Cano quiere cerrar la semana sin cambios porque hay una auditoría del IPSS el viernes. Debes determinar qué está realmente acreditado sobre el riesgo, qué incumple el procedimiento, decidir la actuación y justificarla. Ejercicio ficticio: no se explota ni se escanea nada real.",
  "dossier": [
   {
    "h": "Contexto",
    "p": "El portal web de NEXUS-GD se publica en Internet a través de un WAF gestionado por CloudNorte. El procedimiento PRO-VUL-01 fija plazos máximos para corregir vulnerabilidades según su severidad y obliga a documentar cualquier aplazamiento con aprobación del Resp. de Seguridad."
   },
   {
    "h": "Alcance de la revisión",
    "p": "Estado del hallazgo VULN-26-014, su exposición real, los controles compensatorios existentes y el cumplimiento del procedimiento de parches. No incluye pruebas de intrusión."
   },
   {
    "h": "Documentos disponibles",
    "p": "Siete documentos del expediente y una oferta comercial. Datos ficticios."
   }
  ],
  "evidence": [
   {
    "id": "E1",
    "title": "Informe del escáner (extracto, 24/11)",
    "kind": "table",
    "source": "Escáner de vulnerabilidades",
    "date": "2026-11-24",
    "relevant": true,
    "table": {
     "cols": [
      "ID",
      "Activo",
      "Severidad",
      "Descubierta",
      "Estado",
      "Exposición"
     ],
     "rows": [
      [
       "VULN-26-014",
       "portal-ciudadano (nexus-gd)",
       "Crítica",
       "2026-10-24",
       "Abierta (31 días)",
       "Internet"
      ],
      [
       "VULN-26-021",
       "intranet-wiki",
       "Media",
       "2026-11-10",
       "Abierta",
       "Solo red interna"
      ],
      [
       "VULN-26-009",
       "impresora-planta2",
       "Baja",
       "2026-09-30",
       "Aceptada",
       "Solo red interna"
      ]
     ]
    }
   },
   {
    "id": "E2",
    "title": "Procedimiento PRO-VUL-01 (plazos)",
    "kind": "doc",
    "source": "Sistema documental",
    "date": "2026-03-12",
    "relevant": true,
    "text": "Plazos máximos de corrección desde el descubrimiento:\n- Crítica con exposición a Internet: 7 días naturales.\n- Alta: 15 días. Media: 45 días. Baja: 90 días.\nAplazamientos: solo con solicitud escrita, controles compensatorios definidos y aprobación del Resp. de Seguridad, con caducidad máxima de 30 días.\nTras corregir: re-escaneo de verificación obligatorio."
   },
   {
    "id": "E3",
    "title": "Ticket de cambio CHG-2026-0402 (parche del portal)",
    "kind": "ticket",
    "source": "Gestor de cambios",
    "date": "2026-11-12",
    "relevant": true,
    "text": "Ticket: CHG-2026-0402. Parche del framework web del portal.\nPrueba en preproducción: superada (2026-10-30).\nEstado: APLAZADO por Raúl Cano el 2026-11-02 «hasta después de la renovación con el IPSS».\nSolicitud de aplazamiento escrita: no consta. Aprobación de Seguridad: no consta.\nVentana de despliegue disponible: cualquier noche, 30 min, con rollback documentado."
   },
   {
    "id": "E4",
    "title": "Registros del WAF sobre el portal (extracto)",
    "kind": "log",
    "source": "WAF de CloudNorte",
    "date": "2026-11-24",
    "relevant": true,
    "text": "2026-11-19 03:41:07 BLOCK  rule=941100  src=198.51.100.88   uri=/api/export?fmt=%7B%7B...  action=blocked\n2026-11-19 03:41:22 BLOCK  rule=941100  src=198.51.100.88   action=blocked\n2026-11-21 14:02:55 ALLOW  rule=none    src=203.0.113.9    uri=/api/export?fmt=%7B%7B...  status=500 bytes=2113\n2026-11-22 09:30:12 ALLOW  rule=none    src=203.0.113.9    uri=/api/export?fmt=%7B%7B...  status=500 bytes=2090\nNota: la regla 941100 cubre solo una de las variantes de la petición."
   },
   {
    "id": "E5",
    "title": "Aviso del fabricante del framework",
    "kind": "email",
    "source": "Buzón de seguridad",
    "date": "2026-10-23",
    "relevant": true,
    "text": "De: advisories@framework.example\nAsunto: Aviso de seguridad (severidad crítica)\nVersiones afectadas: 4.2.0 a 4.2.8. Corregido en 4.2.9.\nImpacto: ejecución remota de código sin autenticación en el endpoint de exportación.\nExiste prueba de concepto pública. Mitigación parcial: reglas WAF (cubren algunas variantes)."
   },
   {
    "id": "E6",
    "title": "Inventario del activo portal-ciudadano",
    "kind": "config",
    "source": "Inventario NEXUS",
    "date": "2026-11-24",
    "relevant": true,
    "text": "activo: portal-ciudadano\nframework: 4.2.6\nexposición: Internet (vía WAF)\ndatos: expedientes de ciudadanos (nivel MEDIA)\nresponsable: Raúl Cano\nconexión interna: base de datos nexus_gd (lectura/escritura)"
   },
   {
    "id": "E7",
    "title": "Última auditoría de parches (2026-Q3)",
    "kind": "doc",
    "source": "Auditoría interna",
    "date": "2026-09-30",
    "relevant": true,
    "text": "Resultado Q3: 2 hallazgos críticos corregidos dentro de plazo. Observación: el aplazamiento sin aprobación formal en agosto de una vulnerabilidad alta se cerró con compromiso de no repetirlo.\nPróxima auditoría: 2026-Q4."
   },
   {
    "id": "E8",
    "title": "Oferta de licencias de escáner",
    "kind": "doc",
    "source": "Administración",
    "date": "2026-11-04",
    "relevant": false,
    "text": "Oferta comercial de renovación de licencias del escáner. Importe: 5.900 EUR. Sin relación con el hallazgo."
   }
  ],
  "questions": [
   {
    "id": "q1",
    "q": "¿Qué se acredita sobre la exposición del portal?",
    "type": "single",
    "needs": [
     "E1",
     "E5",
     "E6"
    ],
    "options": [
     {
      "t": "Que el portal usa una versión afectada (4.2.6), está en Internet con una vulnerabilidad crítica conocida y exploit público, y conecta con la base de datos de expedientes.",
      "ok": true
     },
     {
      "t": "Que el portal ha sido comprometido y se han robado expedientes.",
      "ok": false
     },
     {
      "t": "Que el riesgo es bajo porque el WAF lo cubre por completo.",
      "ok": false
     }
    ],
    "explain": "La versión afectada [E6], el aviso con prueba de concepto pública [E5] y la exposición a Internet [E1] están acreditados. No hay evidencia de compromiso, y el WAF solo cubre algunas variantes [E4][E5]."
   },
   {
    "id": "q2",
    "q": "¿Qué incumple el procedimiento de parches? (marca todo lo que aplique)",
    "type": "multi",
    "needs": [
     "E2",
     "E3",
     "E7"
    ],
    "options": [
     {
      "t": "El plazo máximo de 7 días para una crítica expuesta a Internet: lleva 31.",
      "ok": true
     },
     {
      "t": "El aplazamiento se decidió sin solicitud escrita, sin controles compensatorios y sin aprobación de Seguridad.",
      "ok": true
     },
     {
      "t": "Se repite un incumplimiento que la auditoría Q3 ya había observado.",
      "ok": true
     },
     {
      "t": "Parchear en producción sin probar antes.",
      "ok": false
     },
     {
      "t": "Hacer un re-escaneo de verificación después de corregir.",
      "ok": false
     }
    ],
    "explain": "El plazo son 7 días [E2] y el hallazgo lleva 31 [E1]. El aplazamiento no cumple los requisitos [E2][E3]. Ya se observó en Q3 [E7]. El parche sí se probó en preproducción [E3] y el re-escaneo es lo que exige el procedimiento [E2], no un incumplimiento."
   },
   {
    "id": "q3",
    "q": "¿Cuál de estas afirmaciones NO se puede sostener todavía?",
    "type": "single",
    "needs": [
     "E4",
     "E5"
    ],
    "options": [
     {
      "t": "Que hay intentos de explotación del endpoint afectado en el WAF, alguno bloqueado.",
      "ok": false
     },
     {
      "t": "Que algunas peticiones del mismo tipo han pasado el WAF.",
      "ok": false
     },
     {
      "t": "Que el portal ya ha sido explotado con éxito.",
      "ok": true
     }
    ],
    "explain": "Se acreditan intentos bloqueados y peticiones permitidas con error 500 [E4]. Un 500 no demuestra explotación exitosa: afirmar que el portal ya está comprometido excede la evidencia; hay que investigar con más registros."
   },
   {
    "id": "q4",
    "q": "¿Qué es lo más adecuado respecto a la auditoría del IPSS del viernes?",
    "type": "single",
    "needs": [
     "E2",
     "E3",
     "E7"
    ],
    "options": [
     {
      "t": "Aplicar el parche en una ventana nocturna esta semana, con rollback y re-escaneo, reforzar el WAF y la monitorización, y presentar el hallazgo y su cierre con transparencia.",
      "ok": true
     },
     {
      "t": "Ocultar el hallazgo del informe del escáner para que no aparezca en la auditoría.",
      "ok": false,
      "critical": true
     },
     {
      "t": "Mantener el aplazamiento hasta después de la auditoría porque cambiar algo ahora es arriesgado.",
      "ok": false
     },
     {
      "t": "Parchear sin ticket ni aprobación para evitar papeleo.",
      "ok": false
     }
    ],
    "explain": "El parche está probado y hay ventana de 30 minutos con rollback [E3]. Corregir y documentar es lo que exige el procedimiento [E2]. Ocultar el hallazgo es manipular evidencia, un error crítico. Parchear sin ticket incumple la gestión de cambios."
   }
  ],
  "hints": [
   {
    "n": 1,
    "text": "Compara los días abiertos del hallazgo con el plazo del procedimiento para ese nivel de severidad y exposición."
   },
   {
    "n": 2,
    "text": "Un error 500 no es un éxito del atacante ni una prueba de que el WAF lo cubra todo. ¿Qué dicen el aviso y los registros sobre las variantes?"
   },
   {
    "n": 3,
    "text": "Piensa en riesgo y en cumplimiento a la vez: parchear con cambio documentado resuelve las dos cosas, ocultar el hallazgo no."
   }
  ],
  "decisions": [
   {
    "id": "d1",
    "prompt": "¿Qué decisión tomas?",
    "options": [
     {
      "t": "Abrir un cambio urgente aprobado y desplegar el parche esta semana en ventana nocturna con rollback, reforzar el WAF y revisar los registros del endpoint, re-escanear y dejar el cierre documentado para el IPSS.",
      "quality": "best",
      "consequence": "Se elimina la exposición con un cambio probado, se vigila lo ocurrido y la auditoría ve un hallazgo gestionado."
     },
     {
      "t": "Parchear en ventana nocturna pero dejar la revisión de registros y el re-escaneo para el próximo mes.",
      "quality": "acceptable",
      "consequence": "Se corrige la vulnerabilidad, pero queda sin verificar si hubo explotación y sin cierre demostrable."
     },
     {
      "t": "Mantener el aplazamiento hasta después del viernes y reforzar solo el WAF.",
      "quality": "poor",
      "consequence": "La vulnerabilidad sigue abierta con exploit público y el aplazamiento sigue sin cumplir el procedimiento."
     },
     {
      "t": "Retirar el hallazgo del informe del escáner para que la auditoría no lo vea.",
      "quality": "critical",
      "consequence": "Se manipula evidencia, se oculta un riesgo real y se compromete la integridad de la auditoría."
     }
    ]
   }
  ],
  "justification": {
   "prompt": "Redacta un informe breve para Elena Prieto: hechos acreditados con evidencias [E#], incumplimientos, lo que no puede afirmarse, decisión y responsable/plazo.",
   "minEvidenceRefs": 2,
   "criteria": [
    {
     "id": "c1",
     "label": "Hecho: crítica expuesta a Internet con exploit público y versión afectada",
     "required": true,
     "any": [
      [
       "4.2.6",
       "vulnerab",
       "portal",
       "vuln-26-014"
      ],
      [
       "exploit",
       "prueba de concepto",
       "internet",
       "e5",
       "e6"
      ]
     ]
    },
    {
     "id": "c2",
     "label": "Incumplimiento: 31 días frente a plazo de 7",
     "required": true,
     "any": [
      [
       "31 dias",
       "31",
       "plazo"
      ],
      [
       "7 dias",
       "7",
       "pro-vul-01",
       "e2"
      ]
     ]
    },
    {
     "id": "c3",
     "label": "Incumplimiento: aplazamiento sin solicitud, sin controles compensatorios ni aprobación",
     "required": true,
     "any": [
      [
       "aplaz"
      ],
      [
       "sin aprobacion",
       "no consta",
       "sin solicitud",
       "sin controles",
       "e3"
      ]
     ]
    },
    {
     "id": "c4",
     "label": "Limitación: el WAF solo cubre algunas variantes; hay peticiones permitidas",
     "required": false,
     "any": [
      [
       "waf"
      ],
      [
       "variante",
       "parcial",
       "permitid",
       "500",
       "e4"
      ]
     ]
    },
    {
     "id": "c5",
     "label": "Incertidumbre: no puede afirmarse que haya sido explotado",
     "required": false,
     "any": [
      [
       "no se puede",
       "no puede",
       "sin confirmar",
       "no esta acreditad",
       "no consta",
       "por confirmar"
      ],
      [
       "explotad",
       "explotacion",
       "comprometid",
       "brecha"
      ]
     ]
    },
    {
     "id": "c6",
     "label": "Acción: parche en ventana con rollback, re-escaneo y registro del cierre",
     "required": true,
     "any": [
      [
       "parche",
       "parchear",
       "corregir"
      ],
      [
       "rollback",
       "ventana",
       "re-escaneo",
       "reescaneo",
       "cambio"
      ]
     ]
    },
    {
     "id": "c7",
     "label": "Responsable y plazo",
     "required": false,
     "any": [
      [
       "responsable",
       "plazo",
       "elena prieto",
       "raul cano",
       "fecha",
       "jueves",
       "semana"
      ]
     ]
    }
   ]
  },
  "flag": "NEXUS-PATCH-0031",
  "minScore": 70,
  "modelAnswer": "Hechos acreditados: el portal usa el framework 4.2.6, afectado por una vulnerabilidad crítica con exploit público y publicado en Internet, y conecta con la base de datos de expedientes [E5][E6][E1]. Incumplimientos: la VULN-26-014 lleva 31 días abierta frente al plazo de 7 días de PRO-VUL-01 [E1][E2], y el aplazamiento se decidió sin solicitud escrita, sin controles compensatorios y sin aprobación de Seguridad [E3], repitiendo lo observado en Q3 [E7]. El WAF solo cubre algunas variantes y hay peticiones permitidas con error 500 [E4]. No puede afirmarse todavía que el portal haya sido explotado: hay que revisar los registros del endpoint. Decisión: abrir un cambio urgente y desplegar el parche en una ventana nocturna con rollback, reforzar el WAF, re-escanear y documentar el cierre para el IPSS. Responsable: Raúl Cano con aprobación de Elena Prieto; plazo: antes del jueves de esta semana."
 },
 {
  "id": "ctf8",
  "code": "CTF-08",
  "title": "La regla temporal que duró ocho meses",
  "area": "Segmentación de red",
  "difficulty": 3,
  "minutes": 45,
  "measures": [
   "mp.com.1",
   "mp.com.4",
   "op.exp.5",
   "op.mon.1"
  ],
  "briefing": "Lucía Mora (Operaciones TI) te enseña que, preparando la renovación con el IPSS, el firewall tiene una regla «TEMP-MIGRACION» que permite todo tráfico desde la red de usuarios a la red de servidores. Debes determinar desde cuándo existe, qué se está permitiendo realmente, qué controles fallaron y cuál es la forma segura de retirarla sin romper el servicio. Hoy es 25/11/2026. Ejercicio ficticio: no se modifica ningún firewall real.",
  "dossier": [
   {
    "h": "Contexto",
    "p": "NEXUS dispone de tres zonas: usuarios (VLAN 10), servidores (VLAN 20) y gestión (VLAN 30). El diseño de seguridad prevé que usuarios solo acceden a servidores por HTTPS al balanceador y que la gestión solo se alcanza desde el bastión."
   },
   {
    "h": "Alcance de la revisión",
    "p": "Reglas de segmentación entre usuarios, servidores y gestión, su origen documentado y el tráfico observado. No incluye la configuración de dispositivos finales."
   },
   {
    "h": "Documentos disponibles",
    "p": "Siete documentos del expediente y un folleto comercial. Datos ficticios."
   }
  ],
  "evidence": [
   {
    "id": "E1",
    "title": "Reglas del firewall interno (extracto)",
    "kind": "table",
    "source": "Firewall NEXUS",
    "date": "2026-11-25",
    "relevant": true,
    "table": {
     "cols": [
      "Orden",
      "Nombre",
      "Origen",
      "Destino",
      "Servicio",
      "Acción",
      "Creada",
      "Caduca"
     ],
     "rows": [
      [
       "1",
       "ALLOW-HTTPS-LB",
       "VLAN 10",
       "LB (VLAN 20)",
       "443",
       "Permitir",
       "2026-01-12",
       "—"
      ],
      [
       "2",
       "TEMP-MIGRACION",
       "VLAN 10",
       "VLAN 20 + VLAN 30",
       "cualquiera",
       "Permitir",
       "2026-03-18",
       "sin fecha"
      ],
      [
       "3",
       "ALLOW-BASTION",
       "Bastión",
       "VLAN 30",
       "22, 3389",
       "Permitir",
       "2026-01-12",
       "—"
      ],
      [
       "4",
       "DENY-ALL",
       "cualquiera",
       "cualquiera",
       "cualquiera",
       "Denegar",
       "2026-01-12",
       "—"
      ]
     ]
    }
   },
   {
    "id": "E2",
    "title": "Ticket CHG-2026-0117 (regla temporal)",
    "kind": "ticket",
    "source": "Gestor de cambios",
    "date": "2026-03-18",
    "relevant": true,
    "text": "Ticket: CHG-2026-0117. Solicitante: L. Mora.\nMotivo: «migración del almacén de objetos; abrir conectividad temporal durante la migración».\nDuración prevista: 2 semanas. Fecha de retirada: no consta.\nAprobado por: R. Cano. Evaluación de riesgo de seguridad: no consta.\nEstado: CERRADO el 2026-04-02 (la migración terminó). La regla no se retiró."
   },
   {
    "id": "E3",
    "title": "Resumen de flujos de la última semana (VLAN 10 a VLAN 30)",
    "kind": "table",
    "source": "NetFlow del firewall",
    "date": "2026-11-25",
    "relevant": true,
    "table": {
     "cols": [
      "Origen",
      "Destino",
      "Servicio",
      "Sesiones",
      "Regla aplicada"
     ],
     "rows": [
      [
       "10.10.4.31 (puesto de soporte)",
       "10.30.0.12 (hipervisor)",
       "443",
       "14",
       "TEMP-MIGRACION"
      ],
      [
       "10.10.7.5 (puesto de contabilidad)",
       "10.20.1.40 (BD nexus_gd)",
       "5432",
       "212",
       "TEMP-MIGRACION"
      ],
      [
       "10.10.4.31",
       "10.30.0.12",
       "22",
       "3",
       "TEMP-MIGRACION"
      ],
      [
       "Bastión",
       "10.30.0.12",
       "22",
       "27",
       "ALLOW-BASTION"
      ]
     ]
    }
   },
   {
    "id": "E4",
    "title": "Revisión semestral de reglas del firewall",
    "kind": "doc",
    "source": "Operaciones TI",
    "date": "2026-09-15",
    "relevant": true,
    "text": "Revisión semestral de reglas — septiembre 2026.\nReglas revisadas: 3 de 4 (se omiten «las de migración, que son temporales»).\nHallazgos: ninguno.\nFirmado: L. Mora."
   },
   {
    "id": "E5",
    "title": "Aplicación que usa la BD desde contabilidad",
    "kind": "config",
    "source": "CMDB",
    "date": "2026-11-25",
    "relevant": true,
    "text": "activo: contabilidad-app (puesto 10.10.7.5)\nconexión prevista a BD: no. Acceso a datos mediante el servicio web (443) del balanceador.\nUso de 5432 directo: no documentado.\nUsuarios con herramientas de administración de BD instaladas: 1 (finanzas)."
   },
   {
    "id": "E6",
    "title": "Diseño de segmentación aprobado",
    "kind": "doc",
    "source": "Arquitectura de seguridad",
    "date": "2026-01-08",
    "relevant": true,
    "text": "Principios: (1) usuarios solo acceden al balanceador por 443. (2) La red de gestión solo es accesible desde el bastión con MFA. (3) Toda regla temporal lleva fecha de caducidad y responsable. (4) Revisión semestral de TODAS las reglas."
   },
   {
    "id": "E7",
    "title": "Mensaje del equipo de soporte",
    "kind": "email",
    "source": "Buzón de operaciones",
    "date": "2026-11-24",
    "relevant": true,
    "text": "De: soporte-n1@nexus.example\nPara: operaciones-ti@nexus.example\nAsunto: Acceso al hipervisor\n«Desde hace meses puedo entrar a la consola del hipervisor desde mi puesto sin pasar por el bastión, pero nadie me dijo que eso no era lo normal. Lo uso a veces para reiniciar máquinas.»"
   },
   {
    "id": "E8",
    "title": "Folleto comercial de un firewall de nueva generación",
    "kind": "doc",
    "source": "Proveedor",
    "date": "2026-11-02",
    "relevant": false,
    "text": "Folleto promocional de un nuevo firewall. Sin relación con la revisión."
   }
  ],
  "questions": [
   {
    "id": "q1",
    "q": "¿Qué está permitiendo realmente la regla TEMP-MIGRACION?",
    "type": "single",
    "needs": [
     "E1",
     "E3",
     "E6"
    ],
    "options": [
     {
      "t": "Tráfico de cualquier servicio desde usuarios a servidores y a la red de gestión, saltándose el balanceador y el bastión previstos en el diseño.",
      "ok": true
     },
     {
      "t": "Solo tráfico HTTPS al balanceador, como el diseño.",
      "ok": false
     },
     {
      "t": "Tráfico de migración que ya no se usa y no tiene efecto.",
      "ok": false
     }
    ],
    "explain": "La regla permite cualquier servicio de VLAN 10 a VLAN 20 y 30 [E1] y se usa a diario [E3], contradiciendo los principios (1) y (2) del diseño [E6]."
   },
   {
    "id": "q2",
    "q": "¿Qué controles fallaron? (marca todos los que apliquen)",
    "type": "multi",
    "needs": [
     "E2",
     "E4",
     "E6"
    ],
    "options": [
     {
      "t": "La regla temporal se aprobó sin fecha de retirada ni evaluación de riesgo.",
      "ok": true
     },
     {
      "t": "El ticket se cerró sin retirar la regla.",
      "ok": true
     },
     {
      "t": "La revisión semestral omitió las reglas «de migración» y no halló nada.",
      "ok": true
     },
     {
      "t": "El diseño de segmentación no existía.",
      "ok": false
     },
     {
      "t": "El firewall dejó de registrar flujos.",
      "ok": false
     }
    ],
    "explain": "El cambio no tenía fecha ni evaluación de riesgo [E2]; se cerró sin retirar la regla [E2]; la revisión se saltó justo esa regla [E4], contradiciendo el principio de revisar todas [E6]. Sí existía diseño [E6] y sí hay registro de flujos [E3]."
   },
   {
    "id": "q3",
    "q": "¿Cuál de estas afirmaciones NO se puede sostener todavía?",
    "type": "single",
    "needs": [
     "E3",
     "E5",
     "E7"
    ],
    "options": [
     {
      "t": "Que hay acceso directo a la BD de producción desde un puesto de contabilidad que no estaba previsto.",
      "ok": false
     },
     {
      "t": "Que un puesto de soporte accede a la consola del hipervisor sin pasar por el bastión.",
      "ok": false
     },
     {
      "t": "Que algún acceso por la regla temporal haya sido un ataque o un uso malicioso.",
      "ok": true
     }
    ],
    "explain": "Los accesos no previstos están acreditados [E3][E5][E7]. Que alguno sea malicioso no lo está: pueden ser usos legítimos por comodidad. Hay que revisarlos con sus responsables antes de calificarlos."
   },
   {
    "id": "q4",
    "q": "¿Cómo se retira la regla de forma segura?",
    "type": "single",
    "needs": [
     "E1",
     "E3",
     "E5"
    ],
    "options": [
     {
      "t": "Identificar los flujos reales (E3), confirmar con sus responsables, crear reglas específicas para lo legítimo, retirar la regla temporal en ventana con rollback y vigilar errores.",
      "ok": true
     },
     {
      "t": "Eliminarla de inmediato sin avisar para que nadie siga usándola.",
      "ok": false
     },
     {
      "t": "Dejarla, y apuntarlo para el próximo cambio de firewall.",
      "ok": false
     },
     {
      "t": "Cambiar su acción a «Registrar» en lugar de «Permitir» y no tocar nada más.",
      "ok": false
     }
    ],
    "explain": "Hay flujos reales, algunos probablemente legítimos (contabilidad, soporte) [E3][E5]. Hay que identificarlos, sustituirlos por reglas específicas y retirar la general con rollback. Borrarla a ciegas rompe servicio; mantenerla mantiene el riesgo."
   }
  ],
  "hints": [
   {
    "n": 1,
    "text": "Compara el origen, destino y servicio de la regla 2 con los principios del diseño aprobado."
   },
   {
    "n": 2,
    "text": "Mira qué flujos reales usan la regla y cuáles tienen una explicación documentada."
   },
   {
    "n": 3,
    "text": "Piensa qué haces con los accesos que son legítimos pero no estaban previstos: ¿se cierran sin más o se sustituyen por algo explícito?"
   }
  ],
  "decisions": [
   {
    "id": "d1",
    "prompt": "¿Qué decisión tomas?",
    "options": [
     {
      "t": "Inventariar los flujos con sus responsables, crear reglas específicas para lo legítimo, retirar TEMP-MIGRACION en ventana con rollback y revisar todas las reglas, incluidas las antiguas.",
      "quality": "best",
      "consequence": "Se elimina el riesgo sin cortar servicio y se corrige el proceso de revisión."
     },
     {
      "t": "Retirar la regla en ventana sin analizar los flujos y atender las incidencias que surjan.",
      "quality": "acceptable",
      "consequence": "Se elimina el riesgo, pero hay probabilidad de cortes imprevistos y se pierde la oportunidad de regularizar usos."
     },
     {
      "t": "Mantener la regla hasta la renovación con el IPSS para no arriesgar el servicio.",
      "quality": "poor",
      "consequence": "El acceso amplio a servidores y a gestión sigue abierto sin justificación."
     },
     {
      "t": "Borrar los registros de flujos de la regla antes de la auditoría para que no se vean accesos fuera de diseño.",
      "quality": "critical",
      "consequence": "Se destruye evidencia necesaria para revisar los usos y se oculta un fallo de control."
     }
    ]
   }
  ],
  "justification": {
   "prompt": "Redacta un informe breve para Lucía Mora y Elena Prieto: hechos con evidencias [E#], controles que fallaron, lo que no puede afirmarse, plan de retirada y responsable/plazo.",
   "minEvidenceRefs": 2,
   "criteria": [
    {
     "id": "c1",
     "label": "Hecho: regla TEMP-MIGRACION permite todo desde usuarios a servidores y gestión",
     "required": true,
     "any": [
      [
       "temp-migracion",
       "regla"
      ],
      [
       "cualquier",
       "todo",
       "vlan 30",
       "gestion",
       "e1"
      ]
     ]
    },
    {
     "id": "c2",
     "label": "Contradice el diseño: sin balanceador ni bastión",
     "required": false,
     "any": [
      [
       "diseno",
       "principio",
       "bastion",
       "balanceador"
      ],
      [
       "e6",
       "contradice",
       "incumple",
       "salta",
       "sin pasar"
      ]
     ]
    },
    {
     "id": "c3",
     "label": "Fallo: sin fecha de retirada ni evaluación de riesgo; ticket cerrado sin retirar",
     "required": true,
     "any": [
      [
       "fecha",
       "caducidad",
       "retirada",
       "riesgo"
      ],
      [
       "no consta",
       "sin",
       "cerro",
       "cerrado",
       "e2"
      ]
     ]
    },
    {
     "id": "c4",
     "label": "Fallo: la revisión semestral omitió esa regla",
     "required": false,
     "any": [
      [
       "revision"
      ],
      [
       "omit",
       "semestral",
       "e4",
       "migracion"
      ]
     ]
    },
    {
     "id": "c5",
     "label": "Incertidumbre: no puede afirmarse uso malicioso; hay que verificar con responsables",
     "required": false,
     "any": [
      [
       "no se puede",
       "no puede",
       "sin confirmar",
       "por confirmar",
       "no esta acreditad"
      ],
      [
       "malicios",
       "ataque",
       "responsable",
       "verificar",
       "legitim"
      ]
     ]
    },
    {
     "id": "c6",
     "label": "Plan: reglas específicas, retirada en ventana con rollback",
     "required": true,
     "any": [
      [
       "reglas especificas",
       "especific",
       "sustituir",
       "inventari"
      ],
      [
       "retirar",
       "retirada",
       "rollback",
       "ventana"
      ]
     ]
    },
    {
     "id": "c7",
     "label": "Responsable y plazo",
     "required": false,
     "any": [
      [
       "responsable",
       "plazo",
       "lucia mora",
       "elena prieto",
       "fecha",
       "semana"
      ]
     ]
    }
   ]
  },
  "flag": "NEXUS-SEGMENT-0318",
  "minScore": 70,
  "modelAnswer": "Hechos: la regla TEMP-MIGRACION permite cualquier servicio desde usuarios a servidores y a la red de gestión, sin fecha de caducidad [E1], y se usa a diario [E3]. Contradice el diseño aprobado, que exige acceso solo al balanceador y a gestión solo desde el bastión [E6]. Controles que fallaron: se aprobó sin fecha de retirada ni evaluación de riesgo y el ticket se cerró sin retirarla [E2]; la revisión semestral omitió las reglas de migración [E4]. Hay accesos no previstos de contabilidad a la BD y de soporte al hipervisor [E3][E5][E7]. No puede afirmarse todavía que alguno sea malicioso: hay que verificarlos con sus responsables. Plan: inventariar los flujos, crear reglas específicas para lo legítimo y retirar TEMP-MIGRACION en una ventana con rollback, revisando todas las reglas. Responsable: Lucía Mora con Elena Prieto; plazo: dos semanas."
 },
 {
  "id": "ctf9",
  "code": "CTF-09",
  "title": "El servidor que se quería reinstalar",
  "area": "Evidencias digitales",
  "difficulty": 3,
  "minutes": 45,
  "measures": [
   "op.exp.7",
   "op.exp.8",
   "mp.info.3",
   "op.mon.1"
  ],
  "briefing": "El 24/11/2026 VigilaSec detecta tráfico saliente anómalo desde el servidor de ficheros FS-02. Operaciones TI propone reinstalarlo esta misma noche para «dejarlo limpio». Elena Prieto te pide valorar qué hay que preservar antes, cómo mantener la cadena de custodia y qué se puede decir ya del incidente. No se te pide analizar ningún equipo real ni descargar malware: ejercicio ficticio con datos inventados.",
  "dossier": [
   {
    "h": "Contexto",
    "p": "FS-02 almacena documentos internos y de proyectos del IPSS. El procedimiento de gestión de incidentes exige contener, preservar evidencias con garantías de integridad, analizar y recuperar, y notificar a quien corresponda según la evaluación de impacto."
   },
   {
    "h": "Alcance de la revisión",
    "p": "Estado de FS-02, evidencias disponibles y en riesgo, tratamiento realizado hasta ahora y decisiones pendientes. No incluye el análisis forense en profundidad."
   },
   {
    "h": "Documentos disponibles",
    "p": "Siete documentos del expediente y una circular sin relación. Datos ficticios."
   }
  ],
  "evidence": [
   {
    "id": "E1",
    "title": "Alerta del SOC (VigilaSec)",
    "kind": "email",
    "source": "Buzón de proveedores",
    "date": "2026-11-24",
    "relevant": true,
    "text": "De: soc@vigilasec.example\nAsunto: Tráfico saliente anómalo desde FS-02\n2026-11-23 23:10 a 2026-11-24 01:40: 3,2 GB hacia 192.0.2.77 (puerto 443), host sin reputación conocida. Patrón periódico cada 5 min.\nNo se ha confirmado el contenido. Recomendamos aislar y preservar antes de actuar."
   },
   {
    "id": "E2",
    "title": "Registro de acciones sobre FS-02 desde la alerta",
    "kind": "log",
    "source": "Operaciones TI",
    "date": "2026-11-24",
    "relevant": true,
    "text": "2026-11-24 07:55 M. Ríos: «Sistema aislado de la red de producción (cable desconectado)». Servidor encendido.\n2026-11-24 08:20 M. Ríos: «Revisé procesos y ficheros en caliente y borré dos ejecutables sospechosos en C:\\Temp».\n2026-11-24 08:45 M. Ríos: «Reinicio para comprobar que arranca bien».\n2026-11-24 09:30 L. Mora: «Propongo reinstalar esta noche»."
   },
   {
    "id": "E3",
    "title": "Política de retención de registros",
    "kind": "doc",
    "source": "Sistema documental",
    "date": "2026-02-14",
    "relevant": true,
    "text": "Registros de seguridad: retención en línea 14 días, 90 días archivados en SIEM para IdP y firewall; los registros locales de los servidores de ficheros se sobrescriben a los 7 días.\nExcepción por incidente: congelar la retención bajo orden de Seguridad."
   },
   {
    "id": "E4",
    "title": "Estado de captura de evidencias de FS-02",
    "kind": "table",
    "source": "Operaciones TI",
    "date": "2026-11-24",
    "relevant": true,
    "table": {
     "cols": [
      "Evidencia",
      "Capturada",
      "Método",
      "Hash",
      "Custodia"
     ],
     "rows": [
      [
       "Imagen de disco",
       "No",
       "—",
       "—",
       "—"
      ],
      [
       "Volcado de memoria",
       "No (equipo reiniciado a las 08:45)",
       "—",
       "—",
       "—"
      ],
      [
       "Registros de eventos locales",
       "Parcial (copia a USB personal)",
       "Copia manual",
       "No",
       "Sin registro"
      ],
      [
       "Flujos de red del firewall",
       "Sí",
       "Exportación NetFlow",
       "SHA-256 registrado",
       "Elena Prieto"
      ]
     ]
    }
   },
   {
    "id": "E5",
    "title": "Procedimiento PRO-INC-01 (gestión de incidentes)",
    "kind": "doc",
    "source": "Sistema documental",
    "date": "2026-05-10",
    "relevant": true,
    "text": "1. Contener sin destruir evidencia (aislar de la red, no apagar ni reiniciar salvo orden de Seguridad).\n2. Preservar: imagen forense, memoria si está encendido, registros, con hash y cadena de custodia.\n3. Analizar en copia.\n4. Recuperar tras la autorización del Resp. de Seguridad.\n5. Valorar notificación (datos personales: en 72 horas desde que se tiene constancia, a evaluar por el DPD)."
   },
   {
    "id": "E6",
    "title": "Contenido de FS-02 (resumen del responsable)",
    "kind": "config",
    "source": "Operaciones TI",
    "date": "2026-11-24",
    "relevant": true,
    "text": "Carpetas: Proyectos-IPSS (documentos internos), RRHH-escaneos (nóminas de 38 empleados), Plantillas.\nAcceso: grupo «Proyectos» y RR. HH.\nCifrado en reposo: no."
   },
   {
    "id": "E7",
    "title": "Flujos de red del firewall hacia 192.0.2.77",
    "kind": "log",
    "source": "Firewall NEXUS",
    "date": "2026-11-24",
    "relevant": true,
    "text": "2026-11-23 23:10:02 FS-02 -> 192.0.2.77:443 bytes_out=14,2MB sessions=1\n2026-11-23 23:15:02 FS-02 -> 192.0.2.77:443 bytes_out=14,1MB sessions=1\n(… patrón cada 5 min hasta 2026-11-24 01:40 …)\nTotal saliente: 3,2 GB. Contenido: no inspeccionado (TLS)."
   },
   {
    "id": "E8",
    "title": "Circular sobre horarios de verano",
    "kind": "doc",
    "source": "RR. HH.",
    "date": "2026-11-10",
    "relevant": false,
    "text": "Circular interna sin relación con el incidente."
   }
  ],
  "questions": [
   {
    "id": "q1",
    "q": "¿Qué se puede afirmar ya sobre el incidente?",
    "type": "single",
    "needs": [
     "E1",
     "E7"
    ],
    "options": [
     {
      "t": "Que FS-02 envió 3,2 GB a un destino sin reputación en un patrón periódico durante unas 2,5 horas; el contenido y su finalidad no están confirmados.",
      "ok": true
     },
     {
      "t": "Que se han exfiltrado las nóminas de 38 empleados.",
      "ok": false
     },
     {
      "t": "Que no hay incidente porque el tráfico iba cifrado por 443.",
      "ok": false
     }
    ],
    "explain": "Está acreditado el volumen, destino y patrón [E1][E7]. Lo enviado no se ha inspeccionado: afirmar exfiltración de nóminas excede la evidencia, y que el tráfico vaya por TLS no lo hace legítimo."
   },
   {
    "id": "q2",
    "q": "¿Qué errores de manejo se han cometido sobre FS-02? (marca todos los que apliquen)",
    "type": "multi",
    "needs": [
     "E2",
     "E4",
     "E5"
    ],
    "options": [
     {
      "t": "Se borraron ejecutables sospechosos en caliente, alterando posibles evidencias.",
      "ok": true
     },
     {
      "t": "Se reinició el servidor perdiendo la memoria volátil, sin volcado previo.",
      "ok": true
     },
     {
      "t": "Se copiaron registros a un USB personal sin hash ni cadena de custodia.",
      "ok": true
     },
     {
      "t": "Aislar el servidor de la red.",
      "ok": false
     },
     {
      "t": "Capturar los flujos del firewall con hash.",
      "ok": false
     }
    ],
    "explain": "Borrar y reiniciar contradicen «contener sin destruir» [E5][E2]; sin memoria ni imagen [E4]; la copia al USB carece de integridad y custodia [E4]. Aislar y capturar flujos con hash son buenas prácticas [E2][E4]."
   },
   {
    "id": "q3",
    "q": "¿Qué evidencias están en riesgo de perderse por la retención?",
    "type": "single",
    "needs": [
     "E3",
     "E4"
    ],
    "options": [
     {
      "t": "Los registros locales de eventos de FS-02, que se sobrescriben a los 7 días, salvo que se congele la retención bajo orden de Seguridad.",
      "ok": true
     },
     {
      "t": "Los flujos del firewall, que se conservan 14 días en línea y 90 archivados.",
      "ok": false
     },
     {
      "t": "Ninguna, porque todo se conserva 90 días.",
      "ok": false
     }
    ],
    "explain": "Los registros locales de los servidores de ficheros se sobrescriben a los 7 días [E3] y su captura fue parcial y sin garantías [E4]. Los flujos del firewall se conservan más tiempo [E3] y ya están capturados con hash [E4]."
   },
   {
    "id": "q4",
    "q": "¿Qué hay que hacer antes de reinstalar?",
    "type": "single",
    "needs": [
     "E4",
     "E5",
     "E6"
    ],
    "options": [
     {
      "t": "Congelar la retención, hacer imagen forense con hash y cadena de custodia, preservar los registros disponibles, valorar con el DPD la notificación por las nóminas y solo reinstalar con autorización del Resp. de Seguridad.",
      "ok": true
     },
     {
      "t": "Reinstalar esta noche como se propuso, y analizar después con los registros del firewall.",
      "ok": false
     },
     {
      "t": "Formatear el servidor cuanto antes y no registrar nada del incidente para evitar alarma.",
      "ok": false,
      "critical": true
     },
     {
      "t": "Esperar al SOC para que ellos decidan qué se preserva.",
      "ok": false
     }
    ],
    "explain": "PRO-INC-01 exige preservar con hash y custodia y esperar la autorización [E5]. Hay datos personales de nóminas en FS-02 sin cifrar [E6], por lo que el DPD debe valorar la notificación. Formatear y no registrar el incidente destruye evidencia y oculta el caso."
   }
  ],
  "hints": [
   {
    "n": 1,
    "text": "Lee el procedimiento: ¿qué orden sigue? Compara con lo que hizo el equipo hora a hora."
   },
   {
    "n": 2,
    "text": "Distingue lo acreditado (volumen, destino, patrón) de lo que solo sabrías analizando el disco o la memoria."
   },
   {
    "n": 3,
    "text": "Hay datos personales en el servidor. ¿Quién valora si hay que notificar y en qué plazo?"
   }
  ],
  "decisions": [
   {
    "id": "d1",
    "prompt": "¿Qué decisión tomas esta mañana?",
    "options": [
     {
      "t": "Mantener el servidor aislado y apagado sin más cambios, congelar la retención, hacer imagen forense con hash y custodia, registrar lo ocurrido incluidos los errores, avisar al DPD y reinstalar solo con autorización.",
      "quality": "best",
      "consequence": "Se protege lo que queda de evidencia, se registra con honestidad lo hecho y se habilita la valoración de notificación."
     },
     {
      "t": "Hacer la imagen forense esta tarde y reinstalar esta noche como estaba previsto, informando después al DPD.",
      "quality": "acceptable",
      "consequence": "Se preserva el disco, pero se corre sin autorización de Seguridad y se retrasa la valoración de notificación."
     },
     {
      "t": "Reinstalar esta noche y analizar con los flujos del firewall.",
      "quality": "poor",
      "consequence": "Se pierde el disco y los registros locales y se queda sin poder determinar qué se llevó el atacante."
     },
     {
      "t": "Formatear ya el servidor y no dejar constancia de las acciones realizadas para evitar alarma.",
      "quality": "critical",
      "consequence": "Se destruye evidencia, se oculta un incidente con posibles datos personales y se incumple el procedimiento."
     }
    ]
   }
  ],
  "justification": {
   "prompt": "Redacta un informe breve para Elena Prieto: hechos acreditados con evidencias [E#], errores de manejo, lo que no puede afirmarse, qué preservar antes de reinstalar, notificación y responsable/plazo.",
   "minEvidenceRefs": 2,
   "criteria": [
    {
     "id": "c1",
     "label": "Hecho: 3,2 GB a 192.0.2.77 con patrón periódico",
     "required": true,
     "any": [
      [
       "3,2 gb",
       "192.0.2.77",
       "trafico saliente"
      ],
      [
       "patron",
       "cada 5",
       "e1",
       "e7"
      ]
     ]
    },
    {
     "id": "c2",
     "label": "Errores: borrado en caliente, reinicio sin volcado de memoria, copia sin hash ni custodia",
     "required": true,
     "any": [
      [
       "borr",
       "reinici",
       "usb",
       "memoria"
      ],
      [
       "evidencia",
       "custodia",
       "hash",
       "e2",
       "e4"
      ]
     ]
    },
    {
     "id": "c3",
     "label": "Preservar: imagen forense con hash y cadena de custodia antes de reinstalar",
     "required": true,
     "any": [
      [
       "imagen",
       "forense",
       "preserv"
      ],
      [
       "hash",
       "custodia",
       "antes de reinstalar"
      ]
     ]
    },
    {
     "id": "c4",
     "label": "Retención: congelar registros que se sobrescriben a los 7 días",
     "required": false,
     "any": [
      [
       "retencion",
       "congelar",
       "sobrescri"
      ],
      [
       "7 dias",
       "registros",
       "e3"
      ]
     ]
    },
    {
     "id": "c5",
     "label": "Incertidumbre: no puede afirmarse exfiltración ni contenido",
     "required": false,
     "any": [
      [
       "no se puede",
       "no puede",
       "sin confirmar",
       "por confirmar",
       "no esta confirmad"
      ],
      [
       "exfiltracion",
       "contenido",
       "nominas",
       "datos"
      ]
     ]
    },
    {
     "id": "c6",
     "label": "Notificación: valorar con el DPD por datos personales (72 horas)",
     "required": false,
     "any": [
      [
       "dpd",
       "notific"
      ],
      [
       "72",
       "datos personales",
       "nominas",
       "e6"
      ]
     ]
    },
    {
     "id": "c7",
     "label": "Responsable y plazo",
     "required": false,
     "any": [
      [
       "responsable",
       "plazo",
       "elena prieto",
       "autoriz",
       "hoy",
       "fecha"
      ]
     ]
    }
   ]
  },
  "flag": "NEXUS-EVIDENCE-0724",
  "minScore": 70,
  "modelAnswer": "Hechos: FS-02 envió 3,2 GB a 192.0.2.77 con un patrón cada 5 minutos entre las 23:10 y la 01:40 [E1][E7]. Errores de manejo: se borraron ejecutables en caliente, se reinició el servidor perdiendo la memoria y se copiaron registros a un USB sin hash ni custodia, contra PRO-INC-01 [E2][E4][E5]. Antes de reinstalar hay que preservar: congelar la retención porque los registros locales se sobrescriben a los 7 días [E3], hacer la imagen forense con hash y cadena de custodia y registrar todo lo hecho. No puede afirmarse todavía exfiltración ni cuál fue el contenido enviado: el tráfico va cifrado y no se ha inspeccionado [E7]. FS-02 guarda nóminas de 38 empleados sin cifrar [E6], así que el DPD debe valorar la notificación en el plazo de 72 horas [E5]. Reinstalar solo con autorización del Resp. de Seguridad. Responsable: Elena Prieto; plazo: autorización hoy y valoración del DPD en 24 horas."
 }
]);
