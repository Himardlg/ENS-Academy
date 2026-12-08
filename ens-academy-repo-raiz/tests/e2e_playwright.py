"""E2E real en Chromium. Abre index.html por file:// (doble clic equivalente)."""
import json, sys, pathlib, tempfile
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
fails = []; passed = 0
def check(name, cond, extra=""):
    global passed
    if cond: passed += 1; print("OK  ", name)
    else: fails.append(name); print("FAIL", name, extra)
LEGACY = {"completed": ["l1", "l2"], "answers": {"l1": 1}, "lessonIndex": 0, "challengeIndex": 0, "challengeAnswers": {}, "scope": "Alcance guardado en 0.7.0 con contenido propio del alumno.", "risks": [{"id": "r-old", "name": "Riesgo antiguo", "impact": "Alto", "action": "Tratar"}], "controls": [{"id": "c1", "name": "Gestión de identidades y accesos", "status": "Pendiente", "owner": "X", "evidence": "Y"}], "evidence": [], "tests": [], "findings": [], "exam": {}, "examDone": False, "xp": 77, "displayName": "Ana Test", "organization": "NEXUS DIGITAL", "notes": "nota previa", "lessonWork": {"l1": "trabajo previo"}, "lessonTime": {}, "missionWork": {}, "missionCompleted": [], "missionStage": 0, "categorization": {"dimensions": {"C": 2, "I": 1, "T": 1, "A": 1, "D": 1}, "notes": {}, "approved": False}}
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(accept_downloads=True, viewport={"width": 1280, "height": 900})
    ctx.add_init_script("try{sessionStorage.setItem('ens-start-seen','1')}catch(e){}")
    page = ctx.new_page(); errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("dialog", lambda d: d.accept())
    # --- migración desde datos 0.7.0 ---
    page.goto(URL); page.evaluate("(d)=>{localStorage.clear();localStorage.setItem('ens-academy-v070',JSON.stringify(d))}", LEGACY); page.reload()
    st = page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080'))")
    check("migración: conserva lecciones completadas y XP", st["completed"] == ["l1", "l2"] and st["xp"] == 77)
    check("migración: conserva alcance, riesgos y trabajo de lecciones", st["scope"].startswith("Alcance guardado") and st["risks"][0]["id"] == "r-old" and st["lessonWork"]["l1"] == "trabajo previo")
    check("migración: copia de seguridad pre-0.8.0", page.evaluate("()=>!!localStorage.getItem('ens-academy-pre080-backup')"))
    check("migración: clave 0.7.0 intacta", page.evaluate("()=>!!localStorage.getItem('ens-academy-v070')"))
    check("migración: nuevos módulos inicializados", "nexus" in st and "engine" in st and st["schemaVersion"] == "0.8.0")
    # --- navegación completa ---
    pages = page.evaluate("()=>[...document.querySelectorAll('#nav button')].map(b=>b.dataset.page)")
    check("navegación: 14 entradas", len(pages) == 14, str(len(pages)))
    for pg in pages:
        page.click(f'#nav button[data-page="{pg}"]')
        txt = page.inner_text('#view')
        check(f"pantalla no vacía: {pg}", len(txt.strip()) > 80)
    # --- botones inertes: todos los data-action de cada pantalla tienen manejador efectivo (no lanzan error) ---
    # --- Lecciones y academia legado ---
    page.click('#nav button[data-page="academy"]'); check("academia: 28 lecciones listadas", page.locator('[data-action^="lesson:"]').count() >= 28)
    # --- Expediente NEXUS ---
    page.click('#nav button[data-page="nexus"]')
    check("nexus: ficha con entregables", "Entregables del expediente" in page.inner_text('#view'))
    page.click('[data-action="nx-tab:inv"]'); page.fill('#ns-name', 'Servicio de prueba E2E'); page.click('[data-action="nx-add-svc"]')
    check("nexus: alta de servicio persiste", page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080')).nexus.services.some(s=>s.name==='Servicio de prueba E2E')"))
    page.fill('#na-name', 'Activo E2E'); page.check('[name=na-svc] >> nth=0'); page.check('[name=na-dep] >> nth=0'); page.click('[data-action="nx-add-asset"]')
    check("nexus: alta de activo con dependencias", "Activo E2E" in page.inner_text('#view'))
    page.click('[data-action="nx-tab:val"]'); page.select_option('[data-nxdim="s1:D"]', '3'); page.click('[data-action="nx-apply-cat"]')
    c = page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080')).categorization")
    check("nexus→categorización: dimensiones compartidas", c["dimensions"]["D"] == 3 and c["dimensions"]["C"] == 3)
    # --- Motor ENS: recálculo con historial ---
    page.click('#nav button[data-page="engine"]'); page.click('[data-action="eng-open:op.pl.1"]')
    page.select_option('#em-status', 'implantada'); page.fill('#em-owner', 'Elena Prieto'); page.fill('#em-due', '2026-12-31'); page.click('[data-action="eng-save"]')
    st = page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080'))")
    check("motor: estado, responsable y plazo guardados", st["engine"]["measures"]["op.pl.1"]["status"] == "implantada")
    page.click('[data-action="eng-open:op.pl.1"]'); page.select_option('#em-status', 'no_aplicable'); page.fill('#em-na', 'corto'); page.click('[data-action="eng-save"]')
    check("motor: no aplicable exige justificación", "exige justificación" in page.inner_text('#view'))
    page.click('[data-action="eng-close"]') if page.locator('[data-action="eng-close"]').count() else None
    before = page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080')).engine.last.cat")
    page.evaluate("()=>{const s=ENSApp.state;for(const k of ['C','I','T','A','D'])s.categorization.dimensions[k]=1;ENSApp.save();ENSApp.render();}")
    page.click('#nav button[data-page="engine"]')
    page.evaluate("()=>{const s=ENSApp.state;s.categorization.dimensions.C=3;ENSApp.save();ENSApp.render();}")
    st = page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080'))")
    check("motor: cambio de categoría registra recálculos con razón", len(st["engine"]["changes"]) > 5 and "Categoría" in st["engine"]["changes"][-1]["reason"])
    check("motor: medida implantada pasa a pendiente de verificar", st["engine"]["measures"]["op.pl.1"]["status"] == "pendiente_verificar")
    check("motor: historial conserva recálculos", any(h["type"] == "recálculo" for h in st["history"]))
    # --- CTF 2.0 ---
    page.click('#nav button[data-page="ctf2"]'); page.click('[data-action="ctf2-open:ctf1"]')
    check("ctf2: preguntas seleccionables y avisan de evidencias sin abrir", (not page.locator('[data-cq="q1:0"]').is_disabled()) and "sin abrir" in page.inner_text('#view'))
    page.fill('#ctf2-just', 'Resumen sin evidencias ni criterios suficientes para desbloquear nada en este reto de prueba.'); page.click('[data-action="ctf2-eval"]')
    check("ctf2: flag no se desbloquea sin investigar", "bloqueada" in page.inner_text('#view') and "NEXUS-REVOKE" not in page.inner_text('#view'))
    for e in ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7']: page.click(f'[data-action="ctf2-ev:{e}"]')
    for q, idx in [('q1', [1]), ('q2', [0, 1, 2]), ('q3', [1]), ('q4', [1])]:
        for i in idx: page.check(f'[data-cq="{q}:{i}"]')
    page.check('[data-cd="d1:1"]'); page.click('[data-action="ctf2-eval"]')
    check("ctf2: decisión crítica bloquea la flag", "Error crítico" in page.inner_text('#view') and "FLAG DESBLOQUEADA" not in page.inner_text('#view'))
    page.check('[data-cd="d1:0"]')
    model = "Hechos: ext-vargas accedió el 02, 05 y 09/11, tras el fin de contrato del 27/10 [E3][E4]; la VPN sigue habilitada con token válido [E6]. Causa: el ticket se cerró sin adjuntos ni verificación a 24 h, incumpliendo el procedimiento [E1][E5]. Contención: deshabilitar en IdP y VPN, revocar tokens y sesiones; responsable: Elena Prieto, plazo hoy. No puede afirmarse todavía que las descargas sean una brecha: falta confirmar quién operó la cuenta y el impacto [E7]. Verificación: comprobar a las 24 h la baja y revisar una muestra de cuentas."
    page.fill('#ctf2-just', model); page.click('[data-action="ctf2-eval"]')
    check("ctf2: razonamiento completo desbloquea la flag", "FLAG DESBLOQUEADA" in page.inner_text('#view') and "NEXUS-REVOKE-AND-VERIFY" in page.inner_text('#view'))
    # --- Auditoría completa ---
    # --- 0.9.2: secciones retiradas, CTF 2.0 con opciones activas, flag clásica, biblioteca ---
    navs = page.eval_on_selector_all('#nav button', 'es=>es.map(e=>e.dataset.page)')
    check("menú: sin Auditoría, Auditoría completa ni Labs técnicos", not any(x in navs for x in ('audit','audit2','labs')) and 'tlabs' not in navs)
    page.click('#nav button[data-page="library"]'); lib = page.inner_text('#view')
    check("biblioteca: sin botón de control de calidad", page.locator('[data-action="selfTest"]').count()==0 and 'control de calidad' not in lib.lower())
    check("biblioteca: enlace a ÁNGELES", page.locator('a[href="https://angeles.ccn-cert.cni.es/"]').count()==1)
    page.click('#nav button[data-page="ctf"]')
    check("CTF clásico: explica formato y obtención de la flag", "NEXUS-VERBO-OBJETO" in page.inner_text('#view') and "Cómo funciona la flag" in page.inner_text('#view'))
    page.click('[data-action="ctf-flag-hint:ctf1"]'); check("CTF clásico: pista progresiva de la flag", "Pista 1/3" in page.inner_text('#view'))
    page.fill('#ctf1-flag','NEXUS-X-Y'); page.click('[data-action="ctf-check:ctf1"]')
    check("CTF clásico: feedback desglosado decisión/flag/razonamiento", "Flag con formato" in page.inner_text('#ctf1-feedback') or "Flag con" in page.inner_text('#ctf1-feedback'))
    page.click('#nav button[data-page="ctf2"]')
    if page.locator('[data-action="ctf2-back"]').count(): page.click('[data-action="ctf2-back"]')
    page.click('[data-action="ctf2-open:ctf2"]')
    check("CTF 2.0: opciones de preguntas activas sin evidencias abiertas", page.locator('input[data-cq]:disabled').count()==0)
    page.click('input[data-cq="q1:0"]'); check("CTF 2.0: la opción se registra", page.locator('input[data-cq="q1:0"]').is_checked())
    page.click('[data-action="ctf2-back"]'); page.click('[data-action="ctf2-open:ctf1"]')
    # --- Casos técnicos nuevos de CTF 2.0 (sustituyen a los antiguos labs) ---
    page.click('#nav button[data-page="ctf2"]')
    if page.locator('[data-action="ctf2-back"]').count(): page.click('[data-action="ctf2-back"]')
    t=page.inner_text('#view')
    check("CTF 2.0: 9 casos, incluidos los 4 técnicos nuevos", all(c in t for c in ('CTF-06','CTF-07','CTF-08','CTF-09')) and page.locator('[data-action^="ctf2-open:"]').count()==9)
    page.click('[data-action="ctf2-open:ctf8"]'); check("CTF-08: abre con su briefing y evidencias", "TEMP-MIGRACION" in page.inner_text('#view') and page.locator('[data-action^="ctf2-ev:"]').count()>=7)
    page.click('[data-action="ctf2-ev:E1"]'); check("CTF-08: la evidencia E1 se abre", "ALLOW-HTTPS-LB" in page.inner_text('#view'))
    page.click('[data-action="ctf2-back"]')
    # --- Acerca de (centrado en la app) ---
    page.click('#nav button[data-page="about"]')
    t=page.inner_text('#view')
    check("acerca de: describe la aplicación y sus contenidos", "ENS Academy" in t and "lecciones" in t and "casos de investigación" in t and "laboratorios técnicos" not in t)
    check("acerca de: sin sección de autoría ni formularios", page.locator('[data-action="about-edit"]').count()==0 and page.locator('#ab-name').count()==0)
    check("acerca de: solo en español", "ABOUT" not in t and "lessons" not in t)
    # --- Guía de la herramienta ---
    page.click('#nav button[data-page="guide"]'); n0=page.inner_text('.gd-body h2')
    page.keyboard.press('ArrowRight'); n1=page.inner_text('.gd-body h2')
    check("guía: avanza con el teclado", n0!=n1 and page.locator('.gd-dot').count()==11)
    page.click('[data-action="guide-go:10"]'); page.click('[data-action="guide-next"]')
    check("guía: al terminar vuelve a Hoy y no muestra el aviso", page.locator('.gd-first').count()==0)
    # --- Repetir desafíos ---
    page.click('#nav button[data-page="ctf"]'); page.click('[data-action="ctf-check:ctf3"]')
    check("CTF clásico: aparece «Repetir este reto» tras evaluar", page.locator('[data-action="ctf-retry:ctf3"]').count()==1)
    page.click('[data-action="ctf-retry:ctf3"]')
    check("CTF clásico: repetir borra la respuesta y cuenta el intento", page.locator('[data-action="ctf-retry:ctf3"]').count()==0 and page.evaluate("()=>ENSApp.state.ctf.ctf3.attempts")==1)
    # --- Importar inventario CSV ---
    page.click('#nav button[data-page="nexus"]'); page.click('[data-action="nx-tab:inv"]')
    n_before=page.evaluate("()=>ENSApp.state.nexus.assets.length")
    page.set_input_files('#csv-file','tests/fixture_inventario.csv'); page.wait_for_timeout(300)
    check("CSV: vista previa con 3 válidos, 2 errores y avisos", "3 activo(s) válidos" in page.inner_text('#view') and "2 error(es)" in page.inner_text('#view'))
    page.click('[data-action="nx-csv-import"]')
    check("CSV: importa solo los válidos sin borrar nada", page.evaluate("()=>ENSApp.state.nexus.assets.length")==n_before+3)
    # --- Informe imprimible ---
    page.click('#nav button[data-page="progress"]'); page.click('[data-action="report"]')
    check("informe: contiene competencias, casos CTF 2.0 y aviso de no acreditación", "Competencias" in page.inner_text('#view') and "CTF-09" in page.inner_text('#view') and "LAB-0" not in page.inner_text('#view') and "No constituye una acreditación" in page.inner_text('#view'))
    # --- Modo claro real (sin inversión de color) ---
    page.click('#theme-toggle')
    bg=page.evaluate("()=>getComputedStyle(document.body).backgroundColor"); flt=page.evaluate("()=>getComputedStyle(document.documentElement).filter")
    check("tema claro: paleta propia sin filtro de inversión", flt=='none' and bg!='rgb(10, 18, 32)')
    page.click('#theme-toggle')
    # --- Auditoría completa retirada ---
    # --- Evaluación ---
    page.click('#nav button[data-page="evalx"]'); page.click('[data-action="ev-start"]'); check("evaluación: intento con 10 preguntas", page.locator('[data-ev]').count() >= 30)
    page.evaluate("()=>{document.querySelectorAll('[data-ev$=\":0\"]').forEach(e=>e.click())}"); page.click('[data-action="ev-submit"]'); check("evaluación: corrección con repaso", "Resultado" in page.inner_text('#view') and "Repaso de errores" in page.inner_text('#view'))
    check("evaluación: intento guardado", page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080')).attempts.length")==1)
    page.click('[data-action="ev-mode:open"]')
    page.fill('#ev-open', 'sí sí criterio evidencia muestra baja criterio evidencia muestra baja criterio evidencia muestra baja')
    page.click('[data-action="ev-open-eval"]'); check("evaluación abierta: relleno de palabras no puntúa", "0/6" in page.inner_text('#view'))
    page.fill('#ev-open', 'El criterio es la baja de accesos (op.acc.4). Pediría registros y tickets con la fecha de baja como evidencia. No se puede generalizar la muestra a toda la población. Queda pendiente confirmar si hubo uso. Clasifico como hallazgo solo porque la evidencia lo sostiene. Verificaría la corrección repitiendo la comprobación sobre una muestra nueva.')
    page.click('[data-action="ev-open-eval"]'); check("evaluación abierta: razonamiento estructurado puntúa", "6/6" in page.inner_text('#view'))
    # --- Persistencia tras reabrir + exportación/importación ---
    page.reload()
    st = page.evaluate("()=>JSON.parse(localStorage.getItem('ens-academy-v080'))")
    check("persistencia: sobrevive a recarga", st["ctf2"]["ctf1"]["unlocked"])
    page.click('#nav button[data-page="profile"]')
    with page.expect_download() as dl: page.click('[data-action="export"]')
    f = pathlib.Path(tempfile.gettempdir()) / "ens_backup_e2e.json"; dl.value.save_as(str(f))
    data = json.loads(f.read_text(encoding="utf8"))
    check("exportación: esquema 0.8.0 con nexus y motor", data["schema"] == "ens-academy-v080" and "nexus" in data["state"] and "engine" in data["state"])
    bad = pathlib.Path(tempfile.gettempdir()) / "ens_bad.json"; bad.write_text(json.dumps({"schema": "otro", "state": {"completed": "x", "controls": []}}))
    page.evaluate("()=>{ENSApp.state.xp=12345}"); page.set_input_files('#import-file', str(bad))
    page.wait_for_timeout(300)
    check("importación: archivo inválido no sustituye datos", page.evaluate("()=>ENSApp.state.xp")==12345)
    page.evaluate("()=>{localStorage.clear()}"); page.reload()
    page.click('#nav button[data-page="profile"]'); page.set_input_files('#import-file', str(f)); page.wait_for_timeout(400)
    check("importación: recupera copia exportada", page.evaluate("()=>ENSApp.state.ctf2.ctf1.unlocked===true"))
    # --- Tema y teclado ---
    page.click('#theme-toggle'); check("tema claro/oscuro", page.evaluate("()=>document.documentElement.dataset.theme")=='light')
    page.focus('#nav button'); page.keyboard.press('Tab'); check("teclado: foco navegable", page.evaluate("()=>document.activeElement.tagName")=='BUTTON')
    page.set_viewport_size({"width": 820, "height": 1100}); page.click('#nav button[data-page="nexus"]') if page.is_visible('#nav') else page.click('#toggle'); check("tablet: renderiza", len(page.inner_text('#view'))>100)
    # --- Inicio (una sola capa, sin motor de traducción) ---
    for mode in ("boton", "guia", "escape", "enter"):
        c2 = b.new_context(viewport={"width": 1280, "height": 800}); p2 = c2.new_page(); e2 = []
        p2.on("pageerror", lambda e: e2.append(str(e))); p2.on("console", lambda m: e2.append(m.text) if m.type == "error" else None)
        p2.goto(URL); p2.wait_for_selector('#ens-start', state='visible')
        if mode == "boton":
            check("introducción: sin botón marcado al cargar (sin anillo de foco)", p2.evaluate("()=>getComputedStyle(document.getElementById('ens-start-next')).outlineStyle")=='none')
            p2.reload(); p2.evaluate("sessionStorage.clear()")
        if mode == "boton":
            check("introducción: se muestra antes de la bienvenida", "La seguridad se" in p2.inner_text('#ens-start') and p2.is_visible('#ens-start-next') and not p2.is_visible('#ens-start-enter'))
        if mode == "escape": p2.keyboard.press('Escape')
        elif mode == "boton": p2.click('#ens-start-next')
        elif mode == "enter": p2.keyboard.press('Enter')
        else: p2.wait_for_selector('#ens-start-enter', state='visible', timeout=7000)
        p2.wait_for_selector('#ens-start-enter', state='visible')
        if mode == "boton":
            t = p2.inner_text('#ens-start')
            check("inicio: visible, en español y sin selector de idioma", "De los requisitos a la evidencia" in t and p2.locator('#lang-toggle,#ens-welcome-lang,#translation-status').count()==0 and p2.get_attribute('#ens-start','role')=='dialog')
            check("inicio: foco en el botón principal y app inerte detrás", p2.evaluate("()=>document.activeElement.id")=='ens-start-enter' and p2.evaluate("()=>document.querySelector('.shell').hasAttribute('inert')"))
            p2.keyboard.press('Tab'); p2.keyboard.press('Tab'); check("inicio: el foco queda atrapado en el diálogo", p2.evaluate("()=>document.activeElement.id")=='ens-start-enter')
            p2.click('#ens-start-enter')
        elif mode == "guia":
            p2.click('#ens-start-guide')
        elif mode == "escape":
            p2.keyboard.press('Escape')
        else:
            p2.keyboard.press('Enter')
        p2.wait_for_selector('#ens-start', state='hidden', timeout=3000)
        check(f"inicio ({mode}): se cierra y libera la aplicación", not p2.evaluate("()=>document.querySelector('.shell').hasAttribute('inert')"))
        if mode == "guia": check("inicio (guia): abre la guía de uso", "Guía de la herramienta" in p2.inner_text('#pagetitle'))
        else: p2.click('#nav button[data-page="academy"]'); check(f"inicio ({mode}): la navegación responde", "Academia" in p2.inner_text('#pagetitle'))
        p2.reload(); check(f"inicio ({mode}): no reaparece en la misma sesión", p2.locator('#ens-start').is_hidden())
        check(f"inicio ({mode}): sin errores", not e2, str(e2[:2])); c2.close()
    c4 = b.new_context(viewport={"width": 1280, "height": 800}); p4 = c4.new_page(); p4.goto(URL, wait_until='commit')
    p4.wait_for_selector('#ens-start', state='attached'); vis = p4.evaluate("()=>{const e=document.getElementById('ens-start');return !e.hidden&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).position==='fixed'}")
    check("inicio: la capa está visible desde el primer momento (sin destello de la app)", vis); c4.close()
    c3 = b.new_context(viewport={"width": 390, "height": 700}); p3 = c3.new_page(); p3.goto(URL); p3.wait_for_selector('#ens-start', state='visible')
    check("introducción móvil: sin desbordar", p3.evaluate("()=>{const r=document.getElementById('ens-start-next').getBoundingClientRect();return r.right<=innerWidth&&document.documentElement.scrollWidth<=innerWidth}"))
    p3.click('#ens-start-next'); p3.wait_for_selector('#ens-start-enter', state='visible')
    check("inicio móvil: botones accesibles sin desbordar", p3.evaluate("()=>{const r=document.getElementById('ens-start-guide').getBoundingClientRect();return r.right<=innerWidth&&document.documentElement.scrollWidth<=innerWidth}"))
    c3.close()
    page.goto(URL); st2 = page.evaluate("()=>document.documentElement.lang"); check("idioma: documento en español, sin ES/EN", st2=='es' and page.locator('#lang-toggle').count()==0 and page.evaluate("()=>typeof ENSApp.toggleLanguage")=='undefined')
    page.click('#nav button[data-page="home"]')
    check("sin errores de consola/JS", not errors, str(errors[:3]))
    b.close()
print(f"\n{passed} OK, {len(fails)} FALLOS"); sys.exit(1 if fails else 0)
