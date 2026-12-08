<div align="center">

# ENS Academy

<img src="docs/img/logo.svg" alt="Logotipo de ENS Academy" width="120">

**Plataforma portable para aprender el Esquema Nacional de Seguridad**<br>
Construye y defiende un expediente ficticio completo: del alcance a la evidencia de auditoría.<br>
Corre en el navegador · sin instalación ni servidor · tus datos no salen del dispositivo.

![Licencia](https://img.shields.io/badge/licencia-MIT-blue)
![ENS](https://img.shields.io/badge/ENS-RD%20311%2F2022-informational)
![Idioma](https://img.shields.io/badge/UI-ES-yellow)
![Datos](https://img.shields.io/badge/datos-local--first-brightgreen)
![Dependencias](https://img.shields.io/badge/dependencias-0-brightgreen)
![Versión](https://img.shields.io/badge/versi%C3%B3n-1.4.1-orange)

### ▶ [Abrir ENS Academy](https://himardlg.github.io/ENS-Academy/)

<img src="docs/img/panel.png" alt="Panel de inicio de ENS Academy" width="900">

</div>

> **Material formativo.** NEXUS DIGITAL, sus usuarios, IP, copias y logs son datos ficticios y las herramientas son simuladas. No es una herramienta oficial ni acredita conformidad con el ENS. Contrasta siempre las referencias con el texto oficial vigente (BOE y guías del CCN).

## Qué es

ENS Academy te hace trabajar como en un proyecto real: delimitas servicios, valoras activos, analizas riesgos, categorizas el sistema, seleccionas medidas y preparas evidencias. Cada decisión deja rastro en tu progreso y se explica al final; no basta con leer.

## Qué incluye

| Módulo | Contenido |
|---|---|
| **Academia** | 28 lecciones en diapositivas, en siete niveles, con objetivos, práctica y comprobación final |
| **Expediente NEXUS** | Servicios, activos, dependencias, riesgos y evidencias del caso; importación de inventario desde CSV |
| **Motor ENS** | 73 medidas del Anexo II del RD 311/2022; recalcula la categoría orientativa y las medidas aplicables y conserva el historial |
| **Misiones y Categorización** | Informes justificados y valoración C-I-T-A-D, corregidos por criterios y no por longitud |
| **Desafíos CTF y CTF 2.0** | Retos de decisión y 9 casos de investigación con evidencias, pistas y flag; los casos técnicos cubren accesos y logs, vulnerabilidades, segmentación de red y evidencias digitales |
| **Evaluación y repaso** | 191 preguntas, corrección explicada y repaso espaciado de los fallos |
| **Progreso e informe** | Seguimiento por nivel e informe imprimible |
| **Biblioteca ENS** | Material de consulta |
| **Guía de la herramienta** | Recorrido de 11 diapositivas por cada apartado |

## Capturas

<table>
<tr>
<td width="50%"><img src="docs/img/expediente.png" alt="Expediente NEXUS"><br><sub><b>Expediente NEXUS</b> · el caso que cambia cuando decides</sub></td>
<td width="50%"><img src="docs/img/motor-ens.png" alt="Motor ENS"><br><sub><b>Motor ENS</b> · medidas con trazabilidad</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/img/ctf-tecnico.png" alt="Caso técnico de CTF 2.0"><br><sub><b>Casos técnicos</b> · logs, parches, red y evidencias</sub></td>
<td width="50%"><img src="docs/img/ctf.png" alt="CTF 2.0"><br><sub><b>CTF 2.0</b> · investigación con evidencias</sub></td>
</tr>
</table>

## Cómo usarla

**En local (recomendado)**
1. Descarga el ZIP desde [Releases](../../releases) o clona el repositorio.
2. Extrae todo el contenido.
3. Abre `index.html` con doble clic en tu navegador.

**En línea**, desde el enlace de GitHub Pages de arriba.

Tu progreso se guarda **solo en el navegador**. Cada dirección (archivo local o `github.io`) tiene su propio almacenamiento: para pasar el avance de una a otra usa **Mi perfil → Exportar / Importar** (JSON).

## Privacidad y compatibilidad

- Sin dependencias externas, sin servidor y sin telemetría.
- Interfaz y contenidos solo en español.
- Probada en Chromium. Edge, Firefox y Safari no se han verificado de forma sistemática.
- Accesible por teclado; atajos ← → Inicio Fin en las diapositivas; modo claro y oscuro.

## Estructura

```
index.html        Aplicación principal
assets/           js, css e imágenes (datos en assets/js/data)
docs/             Alcance, motor ENS, estado del backlog, informe de QA e imágenes
tests/            Pruebas estáticas, de contenido, de motores y E2E
CHANGELOG.md      Historial de versiones
```

## Pruebas (opcionales)

```bash
python tests/test_static.py
node tests/test_render_node.js
pip install playwright && playwright install chromium
python tests/test_content.py
python tests/test_engines.py
python tests/e2e_playwright.py
```

Más detalle en [`tests/README.txt`](tests/README.txt).

## 👤 Autor

**Himar de León González**<br>
Consultor GRC · Ciberseguridad · Gobernanza de IA

[GitHub: @Himardlg](https://github.com/Himardlg)

## Licencia

[MIT](LICENSE). Los textos oficiales (BOE, guías del CCN) tienen sus propias condiciones y no quedan cubiertos por esta licencia.

## Versión

Consulta [`VERSION.txt`](VERSION.txt) y [`CHANGELOG.md`](CHANGELOG.md). Versión actual: **1.4.1**.
