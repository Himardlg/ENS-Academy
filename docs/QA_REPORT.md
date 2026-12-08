# Informe de calidad — ENS Academy 0.8.0 (2026-11-17)
| Prueba | Resultado |
|---|---|
| Estáticas (tests/test_static.py) | 17/17 |
| Motores en Chromium (tests/test_engines.py): anti-relleno, longitud neutra, regla Anexo I | 16/16 |
| E2E Chromium por file:// (tests/e2e_playwright.py): migración desde 0.7.0, 19 pantallas no vacías, NEXUS, motor con recálculo, labs, CTF 2.0, auditoría, evaluación, persistencia, exportar/importar (incluido archivo inválido), tema, teclado, 820 px, sin errores de consola | 63/63 |
| Contenido (tests/test_content.py): 5 CTF desbloquean solo con razonamiento, visor de diapositivas, teclado, repaso espaciado | 29/29 |
| Render Node (tests/test_render_node.js) | OK |
## No verificado
Microsoft Edge; doble clic real en un escritorio; lectores de pantalla; contenido normativo de cada medida frente al BOE.
## Defectos hallados y corregidos durante la prueba
Menú lateral inaccesible en pantallas bajas; lecciones completadas sin vía de repaso.


## 1.4.1
Se retiran los Labs técnicos y su motor. CTF 2.0 pasa a 9 casos (CTF-06 a CTF-09 nuevos): cada uno se valida con respuesta modelo (desbloquea), sin investigar (no desbloquea) y decisión crítica (bloquea). E2E en Chromium: 92 comprobaciones.
