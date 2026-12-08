// Informe de progreso imprimible (0.9.8). Solo lee el estado local; no envía nada.
(function(){
'use strict';
const A=window.ENSApp;if(!A)return;
const esc=A.esc,S=()=>A.state,I=()=>window.ENSExtInternals||{};
const fmt=d=>{try{return new Date(d).toLocaleDateString('es-ES',{day:'2-digit',month:'long',year:'numeric'})}catch{return ''}};
const bar=v=>`<span class="rp-bar" role="img" aria-label="${v}%"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></span> ${v}%`;
function report(){
 const s=S(),I_=I(),lessons=A.lessons||[],levels=A.levels||[],ctf2=I_.CTF2||[],prof=(I_.competencyProfile?I_.competencyProfile():[]);
 const done=lessons.filter(l=>s.completed.includes(l.id)).length;
 const ctfIds=['ctf1','ctf2','ctf3','ctf4','ctf5'],ctfDone=ctfIds.filter(id=>s.ctf&&s.ctf[id]&&(s.ctf[id].passed||s.ctf[id].wasPassed)).length;
 const c2Done=ctf2.filter(c=>(s.ctf2||{})[c.id]&&s.ctf2[c.id].unlocked).length;
 const tests=(s.attempts||[]).filter(a=>a.type==='test'),best=tests.reduce((m,a)=>Math.max(m,a.pct||0),0);
 const nx=s.nexus||{services:[],assets:[],risks:[]};
 const lvRows=levels.map((lv,i)=>{const ls=lessons.filter(l=>(l.level||1)===i+1),d=ls.filter(l=>s.completed.includes(l.id)).length;return `<tr><td>${i+1} · ${esc(lv[0])}</td><td>${d}/${ls.length}</td><td>${bar(ls.length?Math.round(d/ls.length*100):0)}</td></tr>`}).join('');
 const ctfRows=ctfIds.map((id,i)=>{const r=(s.ctf||{})[id]||{};return `<tr><td>Reto ${i+1}</td><td>${r.passed?'Superado':r.wasPassed?'Superado (repetido)':'Pendiente'}</td><td>${r.attempts||0}</td></tr>`}).join('');
 const c2Rows=ctf2.map(c=>{const r=(s.ctf2||{})[c.id]||{};return `<tr><td>${esc(c.code||c.id)}</td><td>${esc(c.title)}</td><td>${r.unlocked?'Flag desbloqueada':'Pendiente'}</td><td>${(r.attempts||[]).length||r.attempts||0}</td></tr>`}).join('');
 const tRows=tests.slice(-5).reverse().map(a=>`<tr><td>${esc(fmt(a.ts))}</td><td>${esc(String(a.level||a.mode||'Cuestionario'))}</td><td>${a.pct!==undefined?a.pct+'%':'—'}</td></tr>`).join('')||'<tr><td colspan="3">Sin cuestionarios completados.</td></tr>';
 return `<div class="rp"><div class="noprint row" style="margin-bottom:12px">${A.btn('Imprimir o guardar como PDF','report-print','btn primary')}${A.btn('← Volver a Progreso','progress','btn')}</div>
<article class="card rp-sheet"><header class="rp-head"><div><div class="eyebrow">ENS ACADEMY · INFORME DE PROGRESO</div><h1>${esc(s.displayName||'Alumno ENS')}</h1><p class="muted">${esc(s.organization||'NEXUS DIGITAL')} · Generado el ${esc(fmt(new Date()))} · Versión 0.9.8</p></div></header>
<p class="rp-note">Documento de seguimiento formativo generado a partir de la actividad registrada en este navegador. No constituye una acreditación ni certifica conformidad con el ENS.</p>
<div class="rp-kpis"><div><b>${done}/${lessons.length}</b><span>Lecciones</span></div><div><b>${s.xp||0}</b><span>XP</span></div><div><b>${ctfDone}/5</b><span>Retos CTF</span></div><div><b>${c2Done}/${ctf2.length}</b><span>Casos CTF 2.0</span></div><div><b>${tests.length?best+'%':'—'}</b><span>Mejor cuestionario</span></div></div>
<h2>Competencias (orientativo)</h2><table class="rp-t"><thead><tr><th>Competencia</th><th>Nivel</th></tr></thead><tbody>${prof.map(c=>`<tr><td><b>${esc(c.name)}</b><br><small>${esc(c.desc)}</small></td><td>${bar(c.score)}</td></tr>`).join('')}</tbody></table>
<h2>Lecciones por nivel</h2><table class="rp-t"><thead><tr><th>Nivel</th><th>Completadas</th><th>Avance</th></tr></thead><tbody>${lvRows}</tbody></table>
<h2>Desafíos CTF</h2><table class="rp-t"><thead><tr><th>Reto</th><th>Estado</th><th>Reintentos</th></tr></thead><tbody>${ctfRows}</tbody></table>
<h2>CTF 2.0 · Investigación</h2><table class="rp-t"><thead><tr><th>Caso</th><th>Título</th><th>Estado</th><th>Intentos</th></tr></thead><tbody>${c2Rows}</tbody></table>
<h2>Últimos cuestionarios</h2><table class="rp-t"><thead><tr><th>Fecha</th><th>Tipo</th><th>Resultado</th></tr></thead><tbody>${tRows}</tbody></table>
<h2>Expediente NEXUS</h2><p class="smalltxt">${(nx.services||[]).length} servicios e informaciones · ${(nx.assets||[]).length} activos · ${(s.risks||[]).length} riesgos registrados · ${(s.history||[]).length} entradas de historial.</p></article></div>`}
const prev=window.ENSExt&&ENSExt.act;
if(window.ENSExt)ENSExt.act=a=>{if(a==='report'){A.go('report');return true}if(a==='report-print'){window.print();return true}return prev?prev(a):false};
const pr=A.pages.progress;
A.pages.progress=function(){return pr.apply(this,arguments)+`<section class="card noprint"><h2>Informe imprimible</h2><p class="muted smalltxt">Reúne tu avance en una página para imprimir o guardar como PDF.</p><div class="row">${A.btn('Abrir informe de progreso','report','btn primary small')}</div></section>`};
A.pages.report=report;A.titles.report='Informe de progreso';
})();
