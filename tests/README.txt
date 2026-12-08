ENS ACADEMY 0.8.0 — PRUEBAS

1) Pruebas estáticas (Python y Node; sin dependencias externas)
   python tests/test_static.py

2) Renderizado de las vistas con DOM mínimo (Node; sin dependencias externas)
   node tests/test_render_node.js

3) Pruebas E2E reales con Chromium (requieren Playwright)
   pip install playwright
   playwright install chromium
   python tests/e2e_playwright.py

La prueba E2E levanta un servidor HTTP local solo durante la prueba. La aplicación
normal sigue siendo portable y se abre con doble clic en index.html.

Nota 1.4.0: las pruebas marcan el inicio como ya visto (sessionStorage 'ens-start-seen') salvo el bloque
«Inicio» de e2e_playwright.py, que lo prueba expresamente.
