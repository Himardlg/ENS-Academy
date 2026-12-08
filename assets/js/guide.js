// Guía de la herramienta 0.9.9 · en español.
(function(){
'use strict';
const A=window.ENSApp;if(!A)return;
const esc=A.esc,S=()=>A.state;let idx=0;
const ES=[
['Bienvenida','Qué es ENS Academy','⬡',['Un entorno para aprender el ENS construyendo y defendiendo un expediente ficticio: NEXUS DIGITAL.','Se abre con doble clic en index.html. No necesita instalación ni servidor.','Tu avance se guarda en este navegador. Nada se envía a ningún sitio.'],'Duración aproximada: 3 minutos.'],
['Menú','Cómo está organizado','☰',['Guía: empieza aquí para conocer la herramienta.','Hoy: tu siguiente paso y el mapa de niveles.','Aprender: Academia y Biblioteca ENS.','Trabajar: Expediente NEXUS, Motor ENS, Misiones y Categorización.','Practicar: Desafíos CTF y CTF 2.0.','Medir: Evaluación y repaso y Progreso.'],'En pantallas pequeñas el menú se abre con ☰.'],
['Academia','Lecciones en diapositivas','▤',['Cada lección tiene objetivos, diapositivas, práctica y una comprobación final.','Navega con ← → o con los botones.','Al completar una lección ganas XP y se programa su repaso espaciado.'],'Puedes volver a abrir cualquier lección completada.'],
['Expediente','Expediente NEXUS y Motor ENS','❖',['El expediente reúne servicios, activos, dependencias, riesgos y evidencias del caso.','El Motor ENS recalcula la categoría orientativa y las medidas aplicables cuando cambias datos.','Puedes importar inventario de activos desde CSV para practicar.'],'Los cambios del expediente se reflejan en el resto de apartados.'],
['Misiones','Misiones y categorización','◈',['Las misiones plantean situaciones y piden un informe justificado.','La categorización te hace valorar C-I-T-A-D y razonar la categoría.','El corrector valora criterios y evidencias, no la longitud.'],'Escribe el porqué y aporta evidencias.'],
['CTF','Desafíos CTF','⚑',['Cinco retos: eliges la decisión, obtienes la flag NEXUS-VERBO-OBJETO y la justificas.','Tienes tres pistas progresivas.','Puedes repetir retos sin duplicar el XP ya ganado.'],'La solución no se muestra hasta acertar la decisión.'],
['CTF 2.0','Investigación con evidencias','⌕',['Abre evidencias, responde preguntas y decide.','La flag se desbloquea con una decisión sólida y citas de evidencias.','Las preguntas puntúan solo cuando has abierto las evidencias necesarias.'],'Investiga primero; decide después.'],
['Evaluación','Evaluación y repaso','✓',['Cuestionarios por nivel con corrección explicada.','Los fallos vuelven en repasos espaciados.','El corrector de razonamiento señala criterios y evidencias que faltan.'],'No se corrige un intento si faltan respuestas.'],
['Progreso','Progreso e informe','↗',['Progreso resume lecciones, retos, evaluación y competencias.','El informe imprimible reúne ese estado y puede guardarse como PDF.','Es evidencia de aprendizaje, no una acreditación oficial.'],'Usa Imprimir → Guardar como PDF.'],
['Tus datos','Tus datos, tu ritmo','⛁',['Todo se guarda localmente.','Mi perfil permite exportar e importar una copia JSON.','Tema alterna entre modo claro y oscuro; el idioma cambia entre ES y EN.'],'Exporta una copia antes de cambiar de equipo.'],
['Ruta','Tu primera sesión','★',['1 · Abre esta guía.','2 · Haz la primera lección de Academia.','3 · Revisa Expediente NEXUS y el Motor ENS.','4 · Resuelve un caso de CTF 2.0.','5 · Prueba un desafío CTF y revisa tu Progreso.'],'La guía queda siempre disponible en el primer puesto del menú.']
];
function render(){
 const all=ES,s=ES[idx],last=idx===ES.length-1;
 return `${A.head('GUÍA','Guía de la herramienta','Un recorrido corto por lo que puedes hacer en ENS Academy.')}
<section class="gd" aria-roledescription="presentation"><div class="gd-bar" aria-hidden="true"><i style="width:${Math.round((idx+1)/all.length*100)}%"></i></div>
<div class="gd-slide"><div class="gd-ic" aria-hidden="true">${s[2]}</div><div class="gd-body"><div class="eyebrow">${idx+1} / ${all.length} · ${esc(s[0])}</div><h2>${esc(s[1])}</h2><ul>${s[3].map(p=>`<li>${esc(p)}</li>`).join('')}</ul><p class="gd-tip">💡 ${esc(s[4])}</p></div></div>
<div class="gd-nav"><div class="row">${A.btn('← Anterior','guide-prev','btn small'+(idx?'':' disabled'))}${A.btn(last?'Terminar guía':'Siguiente →','guide-next','btn primary small')}</div><div class="gd-dots" role="tablist" aria-label="Diapositivas">${all.map((x,i)=>`<button class="gd-dot${i===idx?' on':''}" data-action="guide-go:${i}" aria-label="Diapositiva ${i+1}: ${esc(x[0])}" ${i===idx?'aria-current="true"':''}></button>`).join('')}</div></div>
<p class="muted smalltxt noprint">Atajos: ← →, Inicio y Fin.</p></section>`;
}
const prev=window.ENSExt&&ENSExt.act;
if(window.ENSExt)ENSExt.act=a=>{
 if(a==='guide'){idx=0;A.go('guide');return true}
 if(a==='guide-prev'){if(idx>0)idx--;A.render();return true}
 if(a==='guide-next'){if(idx<ES.length-1)idx++;else{S().guideSeen=true;A.save();A.go('home');return true}A.render();return true}
 if(a==='guide-dismiss'){S().guideSeen=true;A.save();A.render();return true}
 if(a.startsWith('guide-go:')){idx=Math.max(0,Math.min(ES.length-1,Number(a.split(':')[1])||0));A.render();return true}
 return prev?prev(a):false};
document.addEventListener('keydown',e=>{if(A.page!=='guide'||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
 if(e.key==='ArrowRight'&&idx<ES.length-1){idx++;A.render()}else if(e.key==='ArrowLeft'&&idx>0){idx--;A.render()}else if(e.key==='Home'){idx=0;A.render()}else if(e.key==='End'){idx=ES.length-1;A.render()}});
const home=A.pages.home;
A.pages.home=function(){const b=S().guideSeen?'':`<section class="card gd-first" role="region" aria-label="Primera vez"><div><b>¿Primera vez aquí?</b><p class="muted smalltxt">Hay una guía de 11 diapositivas que explica cada apartado.</p></div><div class="row">${A.btn('Ver la guía','guide','btn primary small')}${A.btn('No mostrar más','guide-dismiss','btn small')}</div></section>`;return b+home.apply(this,arguments)};
A.pages.guide=render;A.titles.guide='Guía de la herramienta';
})();