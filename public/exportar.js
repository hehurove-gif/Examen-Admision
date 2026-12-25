/* Exportación en Markdown: datos estructurados y, aparte, el prompt para la IA. No incluye el nombre del usuario. */
const MODES={
 auditoria:['Auditoría completa','Analízalos: 1) resuelve cada pregunta fallada o sin responder y avísame si la respuesta marcada como correcta está mal; 2) explica mi error probable; si hay error_cause, es la causa que yo marqué, así que adapta la explicación a ella (nada: enseña el tema desde cero; formula: da la fórmula, qué es cada letra, cómo recordarla y un ejemplo; concepto: contrasta lo que confundí; calculo: señala el paso donde se suele fallar; lectura: indica la palabra clave; duda: explica cómo descartar entre las dos; adivine: trátala como tema no dominado; tiempo: enseña un atajo; mala: revisa si la clave es correcta), y considera time_spent_sec; 3) agrupa mis puntos débiles y dime en qué orden estudiarlos; 4) hazme 5 preguntas nuevas, más difíciles, sobre lo más débil, sin darme las respuestas hasta que conteste. Las marcadas como duda son temas que no domino aunque haya acertado: explícamelos desde cero.'],
 dudas:['Explicar solo dudas','Las preguntas listadas son las que marqué como duda. Explícame cada tema desde cero (toma en cuenta error_cause si aparece), resuelve la pregunta paso a paso y avísame si la respuesta marcada como correcta está mal. Al final hazme una pregunta de comprobación por tema, sin darme la respuesta hasta que conteste.'],
 repaso:['Generar examen de repaso','Con las preguntas que fallé o marqué como duda, hazme un examen nuevo de 10 preguntas de opción múltiple (4 opciones), priorizando los subtemas con menos aciertos, los que más veces he fallado y los de error_cause nada, formula o concepto. No repitas las preguntas originales ni me des las respuestas hasta que conteste todas.']
};
const INTRO='Soy aspirante al IPN (área de Ingeniería y Ciencias Físico Matemáticas; mi meta es ESCOM). Estos son resultados de un simulador de práctica con preguntas no oficiales, que pueden tener errores. Las opciones con [descartada] son las que eliminé porque creí que eran incorrectas: parte de lo que ya sabía, no desde cero; explica por qué las que quedaban en duda no son correctas y, si descarté la correcta, corrige esa idea primero. ';
/* [botón, qué significa en el reporte para la IA] */
const CAUSES={
 nada:['No sé nada del tema','no conozco el tema: hay que explicarlo desde cero'],
 formula:['No me sabía la fórmula','no sabía o no recordé la fórmula'],
 concepto:['Confundí el concepto','conozco el tema, pero confundí un concepto'],
 calculo:['Cálculo, signo o unidades','sabía el método y fallé en la operación, el signo o las unidades'],
 lectura:['Leí mal','leí mal la pregunta o las opciones'],
 duda:['Dudé entre dos','dudé entre dos opciones y elegí la incorrecta'],
 adivine:['Adiviné','contesté al azar'],
 tiempo:['Me faltó tiempo','no alcancé a resolverla'],
 mala:['Mala pregunta','creo que la pregunta o su clave están mal']
};
const causeText=c=>CAUSES[c]?CAUSES[c][1]:null;
const SLOW=115; // segundos: 1.5 veces el ritmo del examen completo
const PREFIX={'Matemáticas':'MAT','Comprensión lectora':'LEC','Competencia escrita':'ESC','Física':'FIS','Química':'QUI','Biología':'BIO','Historia y entorno':'HIS','Inglés':'ING'};
/* Cambia solo cuando cambia alguna pregunta fija, opción o respuesta */
let bankHash;
const bankVersion=()=>bankHash||(bankHash=hid(Q.map(q=>[q.m,q.t,q.c,...q.o].join('|')).join('\n')));
const questionId=x=>(PREFIX[x.m]||'GEN')+'-'+hid([x.m,x.t,x.p||'',x.c??''].join('|'));
const statusOf=x=>x.ok?'correct':x.resp==null?'unanswered':'incorrect';
const quote=t=>String(t).replace(/\n/g,'\n> ');

/* meta: líneas estructuradas del reporte; sin ellas es el texto de una sola pregunta para Gemini */
function item(n,x,meta){
 const out=['### '+n+'. '+x.m+' · '+label(x.m,x.g)+(LEVEL[x.lv]?' · '+LEVEL[x.lv]:'')];
 if(meta)out.push(...meta);
 if(x.p)out.push('Texto base:','> '+quote(x.p));
 out.push('> '+quote(x.t));
 if(x.o)out.push(...x.o.map((o,k)=>'- '+'ABCD'[k]+') '+o+(x.no?.includes(o)?' [descartada]':'')));
 out.push('**Mi respuesta:** '+(x.resp??'sin responder'),'**Correcta según el simulador:** '+(x.c??'no registrada'));
 if(!meta&&x.d)out.push('**Marcada como duda:** sí');
 if(x.e)out.push('**Explicación del simulador:** '+x.e);
 return out.join('\n');
}
/* Fallos (sin contar las no respondidas) por pregunta y por subtema, hasta la fecha del examen */
function failures(until){
 const q=new Map(),s=new Map(),add=(m,k)=>m.set(k,(m.get(k)||0)+1);
 H.log.forEach(l=>{if(until&&l.at>until)return;l.r.forEach(a=>{if(a.ok||a.resp==null)return;add(q,a.k);add(s,a.m+'|'+code(a.m,a.g))})});
 return {q,s};
}
function metaLines(x,f){
 const out=['- question_id: '+questionId(x),'- status: '+statusOf(x),'- flagged_doubt: '+!!x.d,'- time_spent_sec: '+(x.s??'null')+(x.s>SLOW?' # lento':''),'- error_cause: '+(x.why?x.why+' # '+causeText(x.why):'null'),'- reported: '+!!x.rep,'- discarded_options: '+(x.no?.length||0),'- times_failed: '+(f.q.get(x.k)||0),'- subtopic_times_failed: '+(f.s.get(x.m+'|'+code(x.m,x.g))||0)];
 if(x.seen)out.push('- times_seen: '+x.seen);
 return out;
}
function summary(rows){
 const by={};rows.forEach(a=>{const k=a.m+' | '+label(a.m,a.g),b=by[k]||(by[k]=[0,0]);b[0]+=a.ok;b[1]++});
 return ['| Materia | Subtema | Aciertos | De | % |','|---|---|---|---|---|',...Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[ok,v]])=>'| '+k+' | '+ok+' | '+v+' | '+Math.round(100*ok/v)+' |')];
}
/* Fecha local con su desfase: 2026-12-25T03:42:05-06:00 */
function isoLocal(at){
 const d=new Date(at),p=n=>String(Math.trunc(Math.abs(n))).padStart(2,'0'),off=-d.getTimezoneOffset();
 return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())+(off<0?'-':'+')+p(off/60)+':'+p(off%60);
}
const frontmatter=o=>['---',...Object.entries(o).map(([k,v])=>k+': '+(typeof v==='string'?JSON.stringify(v):v)),'---'];
/* mode=null: solo datos, con todas las preguntas. Con modo: prompt y solo las preguntas que ese modo necesita */
function document_(mode,head,title,rows,table,f){
 const pick={auditoria:x=>!x.ok||x.d,dudas:x=>x.d,repaso:x=>!x.ok||x.d}[mode];
 const list=pick?rows.filter(pick):rows;
 return [...frontmatter(head),'',...(mode?[INTRO+MODES[mode][1],'']:[]),'## '+title,'',...summary(table),'','## Preguntas ('+list.length+(mode?' de '+rows.length:'')+')','',...list.map((x,i)=>item(i+1,x,metaLines(x,f))+'\n')].join('\n');
}
const versionOf=rows=>{const v=[...new Set(rows.map(a=>a.bv||'desconocida'))];return v.length>1?'varias':v[0]};
function attemptReport(l,mode){
 const rows=l.r.map(restore),score=rows.filter(x=>x.ok).length;
 const head={exam_id:'sim-'+isoLocal(l.at).slice(0,19).replace(/[-:]/g,'').replace('T','-'),date:isoLocal(l.at),mode:l.name,score,total:rows.length,exam_questions:l.total,accuracy:Number((score/rows.length).toFixed(2)),bank_version:versionOf(l.r)};
 return document_(mode,head,'Examen: '+l.name,rows,rows,failures(l.at));
}
/* Varios exámenes en uno: cada pregunta una vez (su último intento) y el dominio acumulado de todos los intentos */
function merged(logs,mode){
 const sorted=[...logs].sort((a,b)=>a.at<b.at?-1:1),all=sorted.flatMap(l=>l.r),last=new Map();
 all.forEach(a=>{const id=a.k+'|'+a.c,p=last.get(id);last.delete(id);last.set(id,{a,seen:(p?.seen||0)+1,d:a.d,why:a.why||p?.why,rep:a.rep||p?.rep})});
 const rows=[...last.values()].reverse().map(({a,seen,why,rep})=>({...restore(a),seen,why,rep}));
 const score=all.filter(a=>a.ok).length;
 const head={exam_id:'consolidado',exams:sorted.length,from:isoLocal(sorted[0].at),to:isoLocal(sorted.at(-1).at),unique_questions:rows.length,score,total:all.length,accuracy:Number((score/all.length).toFixed(2)),bank_version:versionOf(all)};
 return document_(mode,head,'Consolidado de '+sorted.length+(sorted.length===1?' examen':' exámenes'),rows,all.map(restore),failures(sorted.at(-1).at));
}
function saveMd(text,name){
 const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/markdown'}));a.download=name+'.md';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
/* make(modo): sin modo devuelve solo los datos */
function exporter(title,make,file){
 const box=el('div',null,'card'),msg=el('p','Descarga solo los datos, o copia el reporte con instrucciones para tu IA.'),row=el('div',null,'row'),ai=el('div');
 let mode='auditoria';
 const gemini=()=>ai.replaceChildren(aiBox('Explicar aquí con Gemini',()=>make(mode),true));
 const pick=select('Qué pedirle a la IA',mode,Object.entries(MODES).map(([k,v])=>[k,v[0]]),v=>{mode=v;gemini()});
 row.append(el('button','Descargar datos (.md)',null,()=>saveMd(make(null),file+'-'+new Date().toLocaleDateString('en-CA'))),el('button','Copiar con prompt para IA',null,async()=>{try{await navigator.clipboard.writeText(make(mode));msg.textContent='Copiado. Pégalo en tu IA.'}catch(e){msg.textContent='No se pudo copiar: usa «Descargar».'}}));
 box.append(el('strong',title),msg,pick,row,ai);gemini();return box;
}
