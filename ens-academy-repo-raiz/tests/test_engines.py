"""Prueba de motores en Chromium (file://): anti-relleno, rúbricas y categoría."""
import pathlib, sys
from playwright.sync_api import sync_playwright
URL=(pathlib.Path(__file__).resolve().parent.parent/'index.html').as_uri(); bad=[]
def chk(n,c):
    print(('OK  ' if c else 'FAIL')+n); 
    if not c: bad.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.add_init_script("try{sessionStorage.setItem('ens-start-seen','1')}catch(e){}"); pg.goto(URL); pg.evaluate("localStorage.clear()"); pg.reload()
    r=pg.evaluate("""()=>{const I=ENSExtInternals,out={};
     out.stuff=[I.evalCriteria('criterio evidencia riesgo decision responsable plazo verificar',[{id:'a',label:'x',any:[['criterio'],['evidencia']]}]).stuffing,I.evalCriteria('El criterio aplicado es la baja de accesos al terminar el contrato. La evidencia solicitada son los registros de autenticación y los tickets de baja.',[{id:'a',label:'x',any:[['criterio'],['evidencia']]}]).rows[0].ok];
     const long='El criterio aplicado es la baja de accesos al terminar el contrato. La evidencia solicitada son los registros de autenticación y los tickets de baja.';
     const a=I.evalCriteria(long,[{id:'a',label:'x',any:[['criterio'],['evidencia']]}]).frac,bb=I.evalCriteria(long+' Relleno adicional sin contenido nuevo para alargar el texto. Más relleno aquí también.',[{id:'a',label:'x',any:[['criterio'],['evidencia']]}]).frac;out.lenNeutral=a===bb;
     out.cat=[I.catFromDims({C:1,I:1}),I.catFromDims({C:2,I:1}),I.catFromDims({C:3}),I.catFromDims({})];
     return out}""")
    chk("anti-relleno: lista de palabras sueltas se detecta",r['stuff'][0] is True)
    chk("criterios AND: frase razonada cumple",r['stuff'][1] is True); chk("la longitud no aumenta la puntuación",r['lenNeutral'])
    chk("categoría Anexo I (mayor nivel)",r['cat']==['BÁSICA','MEDIA','ALTA','PENDIENTE'])
    b.close()
print(len(bad),'fallos'); sys.exit(1 if bad else 0)
