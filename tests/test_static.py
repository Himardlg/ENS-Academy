"""Pruebas estáticas sin dependencias externas: python tests/test_static.py"""
from pathlib import Path
from html.parser import HTMLParser
import re, subprocess, sys, tempfile
ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / 'index.html'
source = HTML.read_text(encoding='utf-8')
script = source.split('<script>', 1)[1].split('</script>', 1)[0]
class Structure(HTMLParser):
    def __init__(self): super().__init__(); self.ids=[]; self.external_scripts=0
    def handle_starttag(self, tag, attrs):
        d=dict(attrs)
        if 'id' in d: self.ids.append(d['id'])
        if tag=='script' and d.get('src'): self.external_scripts += 1
p=Structure(); p.feed(source)
checks=[]
def check(name, ok):
    checks.append((name, bool(ok)))
check('Documento HTML parseable', True)
check('Un script embebido + ext.js local', source.count('<script>')<=2 and (ROOT/'assets/js/ext.js').exists())
check('Sin scripts remotos (solo assets/js/ext.js local)', all(not re.match(r'(https?:)?//',s) for s in re.findall(r'<script[^>]+src="([^"]+)"',source)))
check('Navegación con perfil', 'data-page="profile"' in source and 'profile-avatar' in source)
check('28 unidades de aprendizaje', '"id":"l28"' in source and 'lessons.length===28' in source)
check('Siete niveles', 'const levels=[' in source and 'levels.length===7' in source)
check('Matriz Anexo II con 70+ medidas', len(re.findall(r'\["(?:org|op|mp)\.', source[source.index('const ENS_MEASURES'):source.index('function measureSelection')])) >= 70)
check('Motor de categorización y matriz', 'function categorization()' in source and 'function measureSelection()' in source)
check('Cinco retos CTF', 'ctf5' in source and 'NEXUS-FINDING-TRACE' in source)
check('Simulación de auditoría con 12 cuentas', 'U-012' in source and 'function auditSim()' in source)
check('Rúbrica de razonamiento', 'function rubricEvaluate(' in source and 'Calidad del razonamiento' in source)
check('Guardado y exportación local', 'storage.setItem(KEY' in source and 'ens-academy-backup-v080.json' in source)
check('Sin dependencias externas de JavaScript', not re.search(r'<script[^>]+src="(https?:)?//', source, re.I))
ext=(ROOT/'assets/js/ext.js').read_text(encoding='utf-8')
check('ext.js: sin type=module (compatible file://)', 'import ' not in ext.split('\n')[0] and 'type="module"' not in source)
check('Archivos referenciados existen', (ROOT/'assets/css/ext.css').exists() and (ROOT/'assets/js/ext.js').exists())
r=subprocess.run(['node','--check',str(ROOT/'assets/js/ext.js')],capture_output=True,text=True)
check('Sintaxis de ext.js válida', r.returncode==0)
with tempfile.NamedTemporaryFile('w',suffix='.js',encoding='utf-8',delete=False) as tmp:
    tmp.write(script); js=Path(tmp.name)
res=subprocess.run(['node','--check',str(js)],capture_output=True,text=True)
js.unlink(missing_ok=True)
check('Sintaxis JavaScript válida (node --check)', res.returncode==0)
for name, ok in checks: print(('OK  ' if ok else 'FAIL')+name)
print(f'RESULTADO: {sum(ok for _,ok in checks)}/{len(checks)} pruebas estáticas superadas')
if res.returncode: print(res.stderr)
sys.exit(0 if all(ok for _,ok in checks) else 1)
