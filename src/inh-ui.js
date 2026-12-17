import {inhTopics,sourceLinks,inhInterview,inhDocs,estimateSelection,technicalPoints} from './inh-data.js';

const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(a,b)=>b?Math.round(100*a/b):0;
const historyDate=v=>new Date(v).toLocaleDateString('es-CL');
const links=keys=>keys.map(k=>sourceLinks[k]).filter(Boolean).map(([name,url])=>'<li><a href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(name)+'</a></li>').join('');
const actions=(id)=>'<button data-act="inh-practice" data-topic="'+id+'">Practicar tema</button>';
const checklist=new Set();
const interviewDrafts=new Map();
let interviewIndex=0;
const stages={tech:0,title:0,courses:0,training:0,experience:0,psych:0,global:0};
const select=(key,label,opts)=>'<label class="field">'+label+'<select data-inh-stage="'+key+'">'+opts.map(([v,name])=>'<option value="'+v+'" '+(stages[key]===v?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';

export const inhHomeCard=()=>`<section class="panel inh-feature"><div><span class="eyebrow">Nuevo concurso · Instituto Nacional de Hidráulica</span><h2>Contadora Auditora · INH</h2><p class="lead">Practica los conocimientos técnicos de las bases, prepara las ocho competencias y ensaya tu entrevista ante la comisión.</p><div class="actions"><button data-act="inh">Abrir preparación INH</button></div></div><div class="inh-feature-stat"><strong>98</strong><span>preguntas originales</span><small>11 temas · simulacro · entrevista</small></div></section>`;

export function inhPage(attempts,bank,hasDraft){
 const own=attempts.filter(a=>a.category==='inh');
 const exams=own.filter(a=>a.inhExam);
 const latest=exams[0];
 const reviewed=own.flatMap(a=>a.review||[]);
 const map=new Map(bank.map(q=>[q.id,q]));
 const seen=new Set(reviewed.filter(r=>r.answer!==null).map(r=>r.id).filter(id=>map.has(id)));
 const topics=inhTopics.map(t=>{
  const pool=bank.filter(q=>q.topic===t.id),responses=reviewed.filter(r=>map.get(r.id)?.topic===t.id),answered=new Set(responses.filter(r=>r.answer!==null).map(r=>r.id)).size,accuracy=pct(responses.filter(r=>r.correct).length,responses.length);
  return `<article class="panel inh-topic"><div class="flex"><span class="pill">${pool.length} ejercicios</span><span class="muted">${answered}/${pool.length} respondidos</span></div><h3>${safe(t.title)}</h3><p class="muted">${safe(t.summary)}</p><div class="bar"><div style="width:${pct(answered,pool.length)}%"></div></div><small class="muted">${responses.length?'Acierto histórico: '+accuracy+'%':'Sin práctica registrada'}</small><div class="actions">${actions(t.id)}<button class="secondary" data-act="inh-study" data-topic="${t.id}">Estudiar y caso</button></div></article>`;
 }).join('');
 return `<section class="panel hero inh-hero"><div class="flex"><button class="ghost" data-act="home">← Panel general</button><span class="pill">Concurso INH · Grado 15 EUS</span></div><h1>Preparación Contadora Auditora</h1><p class="lead">Entrenamiento independiente según la Resolución Exenta INH N° 281. Concéntrate primero en la etapa técnica: es eliminatoria y requiere al menos 70/100 puntos.</p>
 <div class="actions"><button data-act="inh-exam">Simulacro técnico · 50 preguntas · 60 min</button><button class="secondary" data-act="inh-errors">Repetir mis errores</button><button class="secondary" data-act="inh-interview">Entrevista STAR</button>${hasDraft?'<button class="ghost" data-act="resume">Continuar prueba guardada</button>':''}</div><p class="muted">Tiempo y número de preguntas propuestos para practicar; las bases no fijan estos parámetros.</p></section>
 <div class="cards inh-metrics"><section class="panel metric"><small>Preguntas respondidas</small><strong>${seen.size}/${bank.length}</strong><div class="bar"><div style="width:${pct(seen.size,bank.length)}%"></div></div></section><section class="panel metric"><small>Último simulacro técnico</small><strong>${latest?latest.score+'%':'—'}</strong><small>${latest?technicalPoints(latest.correct,latest.total)+' de 15 puntos · '+(technicalPoints(latest.correct,latest.total)?'Supera mínimo':'Por reforzar'):'Meta de práctica: 86% o más'}</small></section><section class="panel metric"><small>Prácticas y simulacros</small><strong>${own.length}</strong><small>Historial del módulo INH</small></section></div>
 <h2 class="inh-heading">Estudia por tema</h2><div class="cards inh-topics">${topics}</div>
 <section class="panel"><h2>Etapas del concurso</h2><p>Los filtros son sucesivos. No basta con alcanzar el total si no se supera una etapa.</p><div class="inh-table"><table class="hist"><thead><tr><th>Etapa</th><th>Máximo</th><th>Mínimo</th></tr></thead><tbody>
 ${[['I · Evaluación técnica',15,10],['II · Estudios y capacitación',40,20],['III · Experiencia laboral',10,5],['IV · Evaluación psicolaboral',15,5],['V · Entrevista de comisión',20,10]].map(a=>'<tr><td>'+a[0]+'</td><td>'+a[1]+'</td><td>'+a[2]+'</td></tr>').join('')}</tbody></table></div><p><strong>100 puntos totales · 50 puntos mínimo de candidato idóneo</strong>, sujeto a los mínimos por etapa y a los requisitos establecidos.</p><div class="actions"><button data-act="inh-docs">Checklist y estimador de puntaje</button><button class="secondary" data-act="inh-interview">Practicar entrevista</button></div></section>
 <section class="panel"><h2>Mis intentos INH</h2>${own.length?'<div class="inh-table"><table class="hist"><thead><tr><th>Fecha</th><th>Práctica</th><th>Resultado</th><th></th></tr></thead><tbody>'+own.slice(0,20).map(a=>'<tr><td>'+historyDate(a.completed_at)+'</td><td>'+safe(a.mode)+'</td><td><strong>'+a.score+'%</strong></td><td><button class="secondary" data-act="review" data-id="'+safe(a.id)+'">Revisar</button></td></tr>').join('')+'</tbody></table></div>':'<p class="muted">Sin intentos todavía. Empieza por el tema que más necesites reforzar.</p>'}</section>
 <section class="panel"><h2>Fuentes oficiales de estudio</h2><p>El temario sigue las páginas 4 a 6 de las bases y la evaluación de las páginas 7 a 9. Consulta la versión vigente de cada norma; los ejercicios no son asesoría legal, tributaria ni una certificación oficial.</p><ul class="inh-sources">${links(Object.keys(sourceLinks))}</ul></section>`;
}
export function inhStudyPage(id){
 const t=inhTopics.find(t=>t.id===id);
 if(!t)return '<section class="panel"><p>Tema no disponible.</p><button data-act="inh">Volver al módulo</button></section>';
 return `<section class="panel"><button class="ghost" data-act="inh">← Temario INH</button><h1>${safe(t.title)}</h1><p class="lead">${safe(t.summary)}</p><h2>Conceptos para el repaso</h2><ul class="inh-lesson">${t.lesson.map(v=>'<li>'+safe(v)+'</li>').join('')}</ul><div class="actions">${actions(id)}</div></section><section class="panel"><h2>Caso práctico</h2><p>${safe(t.case[0])}</p><label class="field">Desarrolla tu respuesta antes de comprobarla<textarea rows="5" placeholder="Procedimiento, cálculo, evidencia y conclusión"></textarea></label><details class="inh-details"><summary>Ver solución razonada</summary><p>${safe(t.case[1])}</p></details></section><section class="panel"><h2>Normas y recursos relacionados</h2><ul class="inh-sources">${links(t.source)}</ul></section>`;
}
export function inhInterviewPage(){
 const [name,question,guidance]=inhInterview[interviewIndex],vals=interviewDrafts.get(interviewIndex)||['','','',''];
 return `<section class="panel"><div class="flex"><button class="ghost" data-act="inh">← Preparación INH</button><span class="pill">${interviewIndex+1}/${inhInterview.length}</span></div><h1>Ensayo de entrevista</h1><p class="muted">Practica con experiencias reales. No es una evaluación psicológica ni un diagnóstico.</p><div class="progress"><div style="width:${pct(interviewIndex+1,inhInterview.length)}%"></div></div><span class="eyebrow">${safe(name)}</span><h2>${safe(question)}</h2>${['Situación','Tarea','Acción','Resultado'].map((l,i)=>'<label class="field">'+l+'<textarea data-inh-star="'+i+'" rows="3" placeholder="Escribe aquí tu experiencia">'+safe(vals[i])+'</textarea></label>').join('')}<div class="actions"><button data-act="inh-star-check">Revisar estructura</button><button class="secondary" data-act="inh-interview-prev" ${interviewIndex===0?'disabled':''}>Anterior</button><button class="secondary" data-act="inh-interview-next" ${interviewIndex===inhInterview.length-1?'disabled':''}>Siguiente</button></div><p id="inh-star-feedback" role="status"></p><details class="inh-details"><summary>Orientación para autoevaluarte</summary><p>${safe(guidance)}</p><p>¿La experiencia es auténtica y relevante? ¿Queda claro tu aporte personal? ¿El resultado es concreto y verificable? ¿Qué aprendiste?</p></details><small class="muted">Las respuestas escritas se mantienen solo mientras esta pestaña esté abierta; no se envían al servidor.</small></section>`;
}
export function moveInterview(delta){interviewIndex=Math.max(0,Math.min(inhInterview.length-1,interviewIndex+delta))}
export function bindInterview(root){
 root.querySelectorAll('[data-inh-star]').forEach(el=>el.addEventListener('input',()=>{const values=interviewDrafts.get(interviewIndex)||['','','',''];values[Number(el.dataset.inhStar)]=el.value;interviewDrafts.set(interviewIndex,values)}));
}
export function interviewFeedback(root){const values=interviewDrafts.get(interviewIndex)||['','','',''];const missing=['Situación','Tarea','Acción','Resultado'].filter((_,i)=>!values[i].trim());root.querySelector('#inh-star-feedback').textContent=missing.length?'Completa: '+missing.join(', ')+'.':'Estructura STAR completa. Contrasta tu respuesta con la pauta de autoevaluación; la revisión no califica tu idoneidad.'}
export function inhDocsPage(){
 return `<section class="panel"><button class="ghost" data-act="inh">← Preparación INH</button><h1>Antecedentes y puntaje estimado</h1><p class="muted">Checklist orientativo de las bases. Marca los antecedentes preparados; no subas documentos ni datos personales a esta pantalla.</p><div class="inh-checklist">${inhDocs.map((x,i)=>'<label class="option"><input type="checkbox" data-inh-doc="'+i+'" '+(checklist.has(i)?'checked':'')+'><span>'+safe(x)+'</span></label>').join('')}</div><p id="inh-doc-count" role="status">${checklist.size}/${inhDocs.length} revisados.</p><p>La Contabilidad Gubernamental I y II es deseable; si no se poseen, las bases indican completarlas durante el período de prueba. El entrenamiento web no equivale a un certificado.</p><p class="muted">El checklist y estimador se mantienen durante la sesión de esta pestaña.</p></section>
 <section class="panel"><h2>Simulador de evaluación de las cinco etapas</h2><p>Selecciona resultados hipotéticos, no acreditados. La escala proviene de la tabla del concurso (página 9).</p><div class="inh-estimator">
 ${select('tech','I. Prueba técnica',[[0,'0–69 puntos: 0'],[10,'70–85 puntos: 10'],[15,'86–100 puntos: 15']])}
 ${select('title','II. Título',[[0,'No acreditado: 0'],[20,'Contador(a) Auditor(a): 20']])}
 ${select('courses','II. Especialización',[[0,'Sin cursos: 0'],[5,'Contabilidad gubernamental I: 5'],[10,'Contabilidad gubernamental I y II: 10']])}
 ${select('training','II. Perfeccionamiento',[[0,'Ninguno: 0'],[5,'1 a 2 certificados: 5'],[10,'Más de 2 certificados: 10']])}
 ${select('experience','III. Experiencia similar acreditada',[[0,'No acreditada: no supera etapa'],[5,'Menos de 2 años: 5'],[10,'2 años o más: 10']])}
 ${select('psych','IV. Psicolaboral',[[0,'No recomendado: 0'],[5,'Con observaciones: 5'],[15,'Recomendado: 15']])}
 ${select('global','V. Entrevista de comisión',[[0,'No recomendado: 0'],[10,'Con observaciones: 10'],[20,'Recomendado: 20']])}</div>
 <div id="inh-estimate" class="notice" role="status"></div><p class="muted">Las calificaciones psicolaboral y de comisión solo pueden ser efectuadas oficialmente por el comité. La estimación no acredita requisitos ni garantiza continuidad o selección.</p></section>`;
}
export function bindDocs(root){
 const renderEstimate=()=>{const e=estimateSelection(stages),el=root.querySelector('#inh-estimate');if(el)el.textContent=e.total+'/100 puntos hipotéticos · '+(e.admissible?'Superaría los mínimos numéricos de las etapas.':'No supera todos los mínimos numéricos o etapas.')};
 root.querySelectorAll('[data-inh-doc]').forEach(x=>x.addEventListener('change',()=>{const i=Number(x.dataset.inhDoc);if(x.checked)checklist.add(i);else checklist.delete(i);root.querySelector('#inh-doc-count').textContent=checklist.size+'/'+inhDocs.length+' revisados.'}));
 root.querySelectorAll('[data-inh-stage]').forEach(x=>x.addEventListener('change',()=>{stages[x.dataset.inhStage]=Number(x.value);renderEstimate()}));renderEstimate();
}
export function clearInhSession(){checklist.clear();interviewDrafts.clear();interviewIndex=0;Object.keys(stages).forEach(k=>stages[k]=0)}
