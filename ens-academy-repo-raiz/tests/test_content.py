"""Contenido y diapositivas en Chromium (file://)."""
import pathlib, sys
from playwright.sync_api import sync_playwright
URL=(pathlib.Path(__file__).resolve().parent.parent/'index.html').as_uri(); bad=[]
def chk(n,c,x=''):
    print(('OK  ' if c else 'FAIL')+n,x if not c else '')
    if not c: bad.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.add_init_script("try{sessionStorage.setItem('ens-start-seen','1')}catch(e){}"); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.goto(URL); pg.evaluate("localStorage.clear()"); pg.reload()
    r=pg.evaluate("""()=>{const I=ENSExtInternals;return I.CTF2.map(c=>{
      const mk=(good)=>({opened:c.evidence.map(e=>e.id),answers:Object.fromEntries(c.questions.map(q=>[q.id,q.options.map((o,i)=>o.ok?i:-1).filter(i=>i>=0)])),decision:c.decisions[0].options.findIndex(o=>o.quality==='best'),just:good?c.modelAnswer:'',hints:0});
      const ok=I.ctfScore(c,mk(true)),no=I.ctfScore(c,{opened:[],answers:{},decision:null,just:'',hints:0});
      const crit=I.ctfScore(c,{...mk(true),decision:c.decisions[0].options.findIndex(o=>o.quality==='critical')});
      return {id:c.id,ev:c.evidence.filter(e=>e.relevant).length,unl:ok.unlocked,total:ok.total,no:no.unlocked,crit:crit.unlocked}})}""")
    chk('9 casos CTF 2.0 cargados',len(r)==9)
    for c in r:
        chk(f"{c['id']}: 5-8 evidencias relevantes ({c['ev']})",5<=c['ev']<=8)
        chk(f"{c['id']}: respuesta correcta + modelo desbloquea ({c['total']})",c['unl'],c)
        chk(f"{c['id']}: sin investigar no desbloquea",not c['no']); chk(f"{c['id']}: decisión crítica bloquea",not c['crit'])
    # diapositivas
    pg.click('#nav button[data-page="academy"]'); pg.click('[data-action="lesson:l1"]')
    t=pg.inner_text('#view'); chk('visor: lección l1 abre en diapositivas','1 / 13' in t,t[:80])
    pg.click('[data-action="sl-next"]'); chk('visor: siguiente avanza','2 / 13' in pg.inner_text('#view'))
    pg.keyboard.press('ArrowLeft'); chk('visor: flecha izquierda retrocede','1 / 13' in pg.inner_text('#view'))
    pg.click('[data-action="sl-go:10"]'); chk('visor: salto a comprobación',pg.locator('input[name^="sq-l1-0"]').count()>=3)
    pg.check('input[name="sq-l1-0"] >> nth=0'); pg.click('[data-action="sl-check:0"]')
    st=pg.evaluate("()=>ENSApp.state.leitner")
    chk('repaso espaciado: se registra la pregunta',st and 'l1:0' in st)
    pg.click('[data-action="sl-go:0"]'); pg.click('[data-action="sl-activity"]'); chk('actividad: vista clásica con ejercicio',pg.locator('#lesson-work').count()==1)
    pg.click('#sl-back button'); chk('volver a diapositivas','/ 13' in pg.inner_text('#view'))
    pg.click('#nav button[data-page="academy"]'); pg.click('[data-action="lesson:l8"]'); chk('lección sin contenido ampliado: diapositivas automáticas','1 / 5' in pg.inner_text('#view') or '/ ' in pg.inner_text('#view'))
    pg.click('#nav button[data-page="evalx"]'); pg.click('[data-action="ev-mode:rev"]'); chk('pestaña de repaso espaciado',"Repaso espaciado" in pg.inner_text('#view'))
    chk('sin errores JS',not errs,errs[:2]); b.close()
print(len(bad),'fallos'); sys.exit(1 if bad else 0)
