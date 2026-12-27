const $=document.getElementById('app');
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const Q=[];for(const [m,l] of Object.entries(B))l.forEach((r,k)=>{let [t,...o]=r,p='';if(/^T\d+\|/.test(t)){const i=t.indexOf('|');p=T[t.slice(0,i)];t=t.slice(i+1)}Q.push({m,g:G[m][k],t,p,c:o[0],o,e:X[m]?.[k]||EXP[hid(m+'|'+r[0])]||'',lv:X[m]?.[k]||DIFICIL.has(hid(m+'|'+r[0]))?2:MEDIA.has(hid(m+'|'+r[0]))?1:0})});
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
/* Devuelve si se pudo guardar. Sin espacio, sacrifica la copia local del historial (la buena está en el servidor) */
const write=(k,v)=>{
 const text=JSON.stringify(v),set=()=>{try{localStorage.setItem(k,text);return true}catch(e){return false}};
 if(set())return true;
 if(!U||k===key('historial'))return false;
 try{localStorage.removeItem(key('historial'))}catch(e){}
 return set();
};
/* Temas: los del temario oficial (temario.js); cada uno usa el banco fijo y, si hay, un generador */
const COLORS={'Matemáticas':'#1d4ed8','Comprensión lectora':'#b91c1c','Competencia escrita':'#c2410c','Física':'#6d28d9','Química':'#0f766e','Biología':'#15803d','Historia y entorno':'#854d0e','Inglés':'#be185d'};
/* Reparto estimado del examen completo (no oficial) */
const QUOTA={'Matemáticas':37,'Comprensión lectora':20,'Competencia escrita':20,'Física':17,'Química':17,'Biología':9,'Historia y entorno':10,'Inglés':10};
const SUBJECTS=Object.keys(B);
const NAMES={};
for(const [m,areas] of Object.entries(TEMARIO)){
 const all=areas.flatMap(a=>a[1].map(x=>x[1]));NAMES[m]={};
 areas.forEach(([area,l])=>l.forEach(([g,n])=>NAMES[m][g]=all.filter(x=>x===n).length>1?area+': '+n:n));
}
/* Acepta claves del temario y los nombres de temas guardados antes */
const code=(m,g)=>ALIAS[m]?.[g]||g;
const label=(m,g)=>NAMES[m]?.[code(m,g)]||g;
const bankOf=(m,g)=>Q.filter(q=>q.m===m&&q.g===g);
const endless=(m,g)=>!!(GEN[m]?.[g]||HG[m]?.[g]);
const has=(m,g)=>endless(m,g)||bankOf(m,g).length>0;
/* Mezcla de cada examen: 30 % fáciles, 50 % medias, 20 % difíciles */
const SHARE=[.3,.5,.2],LEVEL=['fácil','media','difícil'];
const EASY_GEN={'Matemáticas':['2.1.3','2.3.3','7.2.4'],'Física':['1.1.1'],'Química':[]};
const MAXQ=200;
const qid=q=>q.m+'|'+q.t;
const el=(tag,text,cls,fn)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;return e};
const table=rows=>{const t=el('table');rows.forEach(r=>{const tr=el('tr');r.forEach(x=>{const td=el('td');td.append(x);tr.append(td)});t.append(tr)});return t};
/* Dificultad en escala 0–100: fácil 0, media 50, difícil 100; un grupo vale el promedio de sus preguntas */
const score=l=>l.length?Math.round(l.reduce((s,q)=>s+q.lv*50,0)/l.length):null;
function diff(d,text){const e=el('span',(text?text+' ':'')+d+'/100','diff');e.style.setProperty('--h',hue(d));return e}
const level=lv=>diff(lv*50,LEVEL[lv][0].toUpperCase()+LEVEL[lv].slice(1)+' ·');
function subject(m,rest){const e=el('span',null,'with-icon');e.append(icon(m),el('span',rest?m+' · '+rest:m));return e}
function scale(){const e=el('div',null,'scale');e.append(el('span','Dificultad: 0 fácil'),el('i'),el('span','100 difícil'));return e}
/* Estado por usuario: S = examen en curso, H = historial (la fuente es D1; aquí solo caché y pendientes) */
let U=null,S=null,H={q:{},log:[]},view='',sync='',loaded=false;
const key=k=>'simipn:'+U.id+':'+k;
let stored=true;
const save=()=>{stored=write(key('examen'),S)};
async function api(path,body,method='POST'){
 const r=await fetch(path,body?{method,headers:{'content-type':'application/json'},body:JSON.stringify(body)}:undefined);
 const d=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error(d.error||'Error '+r.status),{status:r.status});
 return d;
}
function rebuild(){
 H.log.sort((a,b)=>a.at<b.at?-1:1);H.q={};
 if(U)write(key('historial'),H.log);
 H.log.forEach(l=>l.r.forEach(a=>{const s=H.q[a.k]||(H.q[a.k]={v:0,ok:0,last:0});s.v++;s.ok+=a.ok;s.last=a.ok}));
}
function status(t){sync=t;const e=document.getElementById('sync');if(e)e.textContent=t}
const same=(a,b)=>a.uid===b.uid&&a.i===b.i;
/* Los envíos van en fila: primero los intentos y luego sus etiquetas */
let queue=Promise.resolve();
function push(){
 const user=U,pkey=key('pendientes'),mkey=key('marcas');
 return queue=queue.then(async()=>{
  try{
   let rejected='';
   for(const l of read(pkey)||[]){
    /* un examen que el servidor rechaza se queda en la cola sin detener a los demás */
    try{await api('/api/attempts',{...l,userId:user.id})}catch(e){if(!(e.status>=400&&e.status<500))throw e;rejected=e.message;continue}
    write(pkey,(read(pkey)||[]).filter(x=>x.uid!==l.uid));
   }
   for(const mark of read(mkey)||[]){
    try{await api('/api/attempts',{...mark,userId:user.id},'PATCH')}catch(e){if(e.status!==404)throw e}
    write(mkey,(read(mkey)||[]).filter(x=>JSON.stringify(x)!==JSON.stringify(mark)));
   }
   status(rejected?'Un examen no se pudo guardar en el servidor: '+rejected+' Sigue en este dispositivo.':'Registro guardado.');
  }catch(e){status('Sin conexión: los cambios quedan en este dispositivo y se envían al volver a entrar.')}
 });
}
/* Aplica las etiquetas que aún no llegan al servidor */
function applyMarks(){(read(key('marcas'))||[]).forEach(x=>{const a=H.log.find(l=>l.uid===x.uid)?.r[x.i];if(a){a.why=x.why;a.rep=x.rep}})}
/* Causa del error y reporte de reactivo de una respuesta ya guardada */
function annotate(l,i,change){
 const a=l.r[i];Object.assign(a,change);
 const mark={uid:l.uid,i,why:a.why||null,rep:a.rep?1:0};
 [H.log.find(x=>x.uid===l.uid),S?.log?.uid===l.uid?S.log:null].forEach(x=>{if(x?.r[i])Object.assign(x.r[i],change)});
 if(S?.log?.uid===l.uid)save();
 const pending=read(key('pendientes'))||[],p=pending.find(x=>x.uid===l.uid);
 if(p){Object.assign(p.r[i],change);write(key('pendientes'),pending)}
 write(key('historial'),H.log);
 write(key('marcas'),[...(read(key('marcas'))||[]).filter(x=>!same(x,mark)),mark]);push();
}
async function load(){
 const user=U;loaded=false;status('Cargando historial…');
 await push();
 try{
  const {attempts}=await api('/api/attempts?user='+user.id);
  if(U!==user)return;
  const pending=(read(key('pendientes'))||[]).filter(p=>!attempts.some(a=>a.uid===p.uid));
  H.log=[...attempts,...pending];applyMarks();rebuild();
  if(!pending.length)status('Registro guardado.');
  else if(!/no se pudo guardar/.test(sync))status('Hay exámenes pendientes de enviar.');
  loaded=true;if(view)route();
 }catch(e){loaded=true;status('No se pudo leer el historial: '+e.message)}
}
async function login(){
 setUrl('#/nombres');view='login';U=null;S=null;picked=null;
 const msg=el('p','Cargando nombres…'),list=el('div',null,'row'),form=el('form',null,'row'),input=el('input');
 input.placeholder='Tu nombre o apodo';input.maxLength=30;input.required=true;
 const btn=el('button','Entrar como nuevo');btn.type='submit';form.append(input,btn);
 form.onsubmit=async e=>{e.preventDefault();btn.disabled=true;try{enter((await api('/api/users',{name:input.value})).user)}catch(err){msg.textContent=err.message;msg.className='err';btn.disabled=false}};
 $.replaceChildren(el('h1','Simulacro IPN'),el('p','Elige tu nombre. No hay contraseña: cualquiera con este enlace puede ver y usar los nombres, así que usa un apodo.'),list,msg,el('h3','¿No apareces?'),form);
 try{
  const {users}=await api('/api/users');
  if(view!=='login')return;
  msg.textContent=users.length?'':'Todavía no hay nombres.';
  users.forEach(u=>list.append(el('button',u.name,null,()=>enter(u))));
 }catch(e){msg.textContent='No se pudo conectar: '+e.message;msg.className='err'}
}
let sel=new Set(),cfg={n:20,min:26},open=new Set(),notice='';
const savePrefs=()=>write(key('prefs'),{sel:[...sel],cfg});
function enter(u){
 U={id:u.id,name:u.name};write('simipn:usuario',U);
 S=read(key('examen'));if(S&&!S.qs)S=null;
 const p=read(key('prefs'))||{};
 sel=new Set((p.sel||[]).map(k=>{const [m,g]=k.split('|');return m+'|'+code(m,g)}).filter(k=>{const [m,g]=k.split('|');return NAMES[m]?.[g]&&has(m,g)}));cfg=p.cfg||{n:20,min:26};open=new Set();
 const saved=read(key('historial'))||[];
 H={q:{},log:[...saved,...(read(key('pendientes'))||[]).filter(p=>!saved.some(a=>a.uid===p.uid))]};applyMarks();rebuild();loaded=false;history.replaceState(null,'','#/');home();load();
}
function record(finished){
 if(!S||S.rec)return;const r=[];
 S.qs.forEach((q,i)=>{const a=S.a[i];if(a==null&&!S.timeout&&!finished)return;r.push({k:qid(q),m:q.m,g:q.g,ok:a===q.c?1:0,resp:a??null,c:q.c,o:q.o,e:BYID.has(qid(q))?undefined:q.e||undefined,d:S.dk?.[i]?1:undefined,s:S.tm?.[i]||0,no:S.no?.[i]?.length?S.no[i]:undefined,bv:bankVersion()})});
 S.rec=true;save();
 if(!r.length)return;
 const at=new Date().toISOString();
 const l={uid:at.replace(/\W/g,'')+'-'+Math.random().toString(36).slice(2,8),at,name:S.name,n:r.filter(x=>x.ok).length,x:r.length,total:S.qs.length,done:!!finished||!!S.timeout,r};
 S.log=l;save();
 H.log.push(l);rebuild();
 if(write(key('pendientes'),[...(read(key('pendientes'))||[]),l]))push();
 /* sin cola local, se envía directo para no perderlo */
 else api('/api/attempts',{...l,userId:U.id}).then(()=>status('Registro guardado en el servidor; este dispositivo no pudo guardar copia.'),()=>status('No se pudo guardar este examen ni aquí ni en el servidor. Cópialo o descárgalo antes de cerrar.'));
}
/* Primero lo fallado, luego lo no visto, luego lo demás */
const rank=q=>{const s=H.q[qid(q)];return !s?1:s.last?2+s.v:0};
const byNeed=list=>mix([...list]).sort((a,b)=>rank(a)-rank(b));
const shuffled=q=>({m:q.m,g:q.g,t:q.t,p:q.p,c:q.c,e:q.e,lv:q.lv,o:mix([...q.o])});
/* Fuente de un materia o subtema: banco por nivel (primero lo que falta repasar) y generadores por nivel */
function source(m,g){
 const banks=[[],[],[]],gens=[[],[],[]];
 byNeed(Q.filter(q=>q.m===m&&(!g||q.g===g))).forEach(q=>banks[q.lv].push(q));
 for(const [k,f] of Object.entries(GEN[m]||{}))if(!g||k===g)gens[EASY_GEN[m]?.includes(k)?0:1].push([k,f]);
 for(const [k,f] of Object.entries(HG[m]||{}))if(!g||k===g)gens[2].push([k,f]);
 return {m,banks,gens};
}
function generate(m,list,lv,used){
 for(let i=0;list.length&&i<60;i++){const [g,f]=list[Math.random()*list.length|0],x=f();if(!used.has(x.t))return {m,g,lv,t:x.t,p:'',c:x.o[0],e:x.e||'',o:x.o}}
 return null;
}
/* Niveles ordenados del más rezagado al más cubierto */
const wanted=got=>{const n=got[0]+got[1]+got[2]+1;return [0,1,2].sort((a,b)=>(SHARE[b]*n-got[b])-(SHARE[a]*n-got[a]))};
/* Siguiente pregunta: el nivel más rezagado respecto a la mezcla; si ya acertaste las del banco, una variante generada */
function next(src,got,used){
 const free=l=>src.banks[l].filter(q=>!used.has(q.t));
 for(const l of wanted(got)){
  const bank=free(l)[0];
  const q=(bank&&rank(bank)<2?bank:generate(src.m,src.gens[l],l,used))||bank;
  if(q){src.banks[l]=src.banks[l].filter(x=>x!==q);used.add(q.t);got[l]++;return shuffled(q)}
 }
 return null;
}
/* Una pregunta por subtema en cada vuelta; dentro de la vuelta va primero el que tenga el nivel que falta */
function build(keys,total){
 const used=new Set(),got=[0,0,0],out=[];
 let topics=mix(keys.map(k=>source(...k.split('|')))),round=[];
 while(out.length<total&&topics.length){
  if(!round.length)round=[...topics];
  const want=wanted(got)[0];
  const i=Math.max(0,round.findIndex(t=>t.gens[want].length||t.banks[want].some(q=>!used.has(q.t)))),t=round.splice(i,1)[0];
  const q=next(t,got,used);
  if(q)out.push(q);else topics=topics.filter(x=>x!==t);
 }
 return mix(out);
}
function full(){
 const used=new Set();
 return SUBJECTS.flatMap(m=>{
  const src=source(m),got=[0,0,0],out=[];
  while(out.length<QUOTA[m]){const q=next(src,got,used);if(!q)break;out.push(q)}
  return mix(out).sort((a,b)=>a.p<b.p?-1:a.p>b.p?1:0);
 });
}
/* 20 preguntas repartidas entre materias, con un máximo de 10 ya falladas */
function daily(){
 const used=new Set(),got=[0,0,0],out=[],sources=mix(SUBJECTS.map(m=>source(m)));
 let failed=0;
 for(let i=0;out.length<20&&i<200;i++){
  const src=sources[i%sources.length];
  if(failed>=10)src.banks=src.banks.map(l=>l.filter(q=>rank(q)!==0));
  const q=next(src,got,used);
  if(q){out.push(q);if(rank(q)===0)failed++}
 }
 return mix(out);
}
function start(name,qs,min,base){
 S={name:name.slice(0,40),qs,base,i:0,a:{},mk:{},dk:{},tm:{},no:{},dur:min*60000,end:Date.now()+min*60000,done:false};view='';save();draw();scrollTo(0,0);
}
function go(name,make,min,base){
 const qs=make();
 if(!qs.length){notice='No hay preguntas para esa selección.';home();return}
 if(S&&!S.done)record(false);
 start(name,qs,min,base);
}
/* Vueltas: repetir solo lo fallado, sin responder o con duda; o repetir el examen completo */
const SUFFIX=/( · (vuelta \d+|repetición))+$/;
function retry(name,qs,suffix,base){
 /* mismo ritmo que el examen completo: 180 min por 140 preguntas */
 go(name.replace(SUFFIX,'').slice(0,40-suffix.length)+suffix,()=>qs.map(shuffled),Math.ceil(qs.length*180/140),base);
}
/* rows: preguntas con ok, d y opciones; full: el examen original completo */
function rounds(name,rows,full,fullLabel){
 const usable=q=>q.o&&q.c!=null,todo=rows.filter(q=>(!q.ok||q.d)&&usable(q)),all=full.filter(usable);
 const wrong=todo.filter(q=>!q.ok).length,n=Number(name.match(/ · vuelta (\d+)$/)?.[1]||1)+1;
 const box=el('div',null,'card'),row=el('div',null,'row');
 box.append(el('strong','Otra vuelta'));
 if(todo.length){
  box.append(el('p','Pendientes: '+wrong+' falladas o sin responder y '+(todo.length-wrong)+' acertadas con duda.'));
  row.append(el('button','Hacer vuelta '+n+' ('+todo.length+')',null,()=>retry(name,todo,' · vuelta '+n,all)));
 }else box.append(el('p','No queda nada pendiente: todo correcto y sin dudas.'));
 if(all.length)row.append(el('button',fullLabel+' ('+all.length+')',null,()=>retry(name,all,' · repetición',all)));
 box.append(row);return box;
}
const left=()=>Math.max(0,S.end-Date.now());
/* Aviso: en los últimos 5 minutos, o el último quinto si el examen es corto */
const lowAt=()=>Math.min(300000,(S.dur||3600000)/5);
function lowNote(){const p=el('p','Queda poco tiempo: '+Math.ceil(lowAt()/60000)+' min o menos.','notice');p.id='low';p.setAttribute('role','alert');return p}
function clock(){const s=Math.ceil(left()/1000);return [s/3600|0,(s/60|0)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')}
function clamp(v,max,def){v=Math.round(Number(v));return v>=1?Math.min(v,max):def}
/* Casilla que refleja y cambia un grupo de subtemas; queda a medias si solo hay algunos */
function groupBox(keys,set){
 const b=el('input');b.type='checkbox';b.disabled=!keys.length;
 b.onchange=()=>set(keys,b.checked);
 b.sync=()=>{const n=keys.filter(k=>sel.has(k)).length;b.checked=n>0&&n===keys.length;b.indeterminate=n>0&&n<keys.length};
 return b;
}
function card(m,update){
 const c=el('section',null,'subject');c.style.setProperty('--c',COLORS[m]);
 const d=el('details');d.open=open.has(m);d.ontoggle=()=>d.open?open.add(m):open.delete(m);
 const count=el('span',null,'badge');
 const sum=el('summary');const title=el('span',null,'title');title.append(icon(m),el('span',m));sum.append(title,count);
 const ready=l=>l.filter(([g])=>has(m,g)).map(([g])=>m+'|'+g);
 const all=TEMARIO[m].flatMap(a=>a[1]),keys=ready(all),syncs=[];
 const refresh=()=>{const n=keys.filter(k=>sel.has(k)).length;count.textContent=n?n+' de '+keys.length:keys.length+' subtemas';syncs.forEach(f=>f())};
 const set=(list,v)=>{list.forEach(k=>v?sel.add(k):sel.delete(k));refresh();update()};
 const avg=score(Q.filter(q=>q.m===m)),meta=el('p',null,'coverage');meta.append(diff(avg,'Dificultad media'));
 const tools=el('div',null,'row');tools.append(el('button','Todos',null,()=>set(keys,true)),el('button','Ninguno',null,()=>set(keys,false)));
 d.append(sum,meta,tools,el('p',keys.length+' de '+all.length+' subtemas del temario tienen preguntas.','coverage'));
 TEMARIO[m].forEach(([area,leaves])=>{
  const id=m+'|'+area,mine=ready(leaves),block=el('div',null,'area'),head=el('div',null,'area-head'),list=el('div',null,'checks');
  const parent=groupBox(mine,set),lab=el('label');lab.append(parent,el('span',area),el('small',mine.length+'/'+leaves.length));
  syncs.push(parent.sync);
  const more=el('button',null,'more',()=>{open.has(id)?open.delete(id):open.add(id);show()});
  const show=()=>{const v=open.has(id);list.hidden=!v;more.textContent=v?'▲':'▼';more.setAttribute('aria-expanded',v);more.setAttribute('aria-label','Subtemas de '+area)};
  leaves.forEach(([g,n])=>{
   const k=m+'|'+g,row=el('label'),b=el('input');b.type='checkbox';b.disabled=!has(m,g);
   syncs.push(()=>b.checked=sel.has(k));b.onchange=()=>set([k],b.checked);
   const fixed=bankOf(m,g).length;
   row.append(b,el('span',n),el('small',endless(m,g)?'sin límite':fixed?fixed+(fixed===1?' fija':' fijas'):'pendiente'));
   const dv=score(bankOf(m,g));if(dv!=null){const v=diff(dv);v.title='Dificultad promedio de las preguntas fijas';row.append(v)}list.append(row);
  });
  show();head.append(lab,more);block.append(head,list);d.append(block);
 });
 refresh();c.append(d);return c;
}
function builder(){
 const box=el('div',null,'card builder'),info=el('p'),btn=el('button','Empezar examen a la medida',null,()=>{
  const keys=[...sel],names=SUBJECTS.filter(m=>keys.some(k=>k.startsWith(m+'|')));
  go('A la medida: '+(names.length===1?names[0]:names.length+' materias'),()=>build(keys,cfg.n),cfg.min);
 });
 const bar=el('div',null,'startbar'),quick=el('button',null,'primary wide',()=>btn.click());bar.append(quick);
 const field=(label,k,max,def)=>{
  const lab=el('label',label),i=el('input');i.type='number';i.min=1;i.max=max;i.value=cfg[k];i.inputMode='numeric';
  i.oninput=()=>{cfg[k]=clamp(i.value,max,def);update()};
  i.onchange=()=>i.value=cfg[k];lab.append(i);return lab;
 };
 const update=()=>{
  savePrefs();const n=sel.size;btn.disabled=!n;bar.hidden=!n;quick.textContent='Empezar: '+n+(n===1?' tema':' temas')+', '+cfg.n+' preguntas, '+cfg.min+' min';
  if(!n){info.textContent='Marca al menos un tema en las tarjetas.';return}
  const share=cfg.n/n,each=Number.isInteger(share)?share:'entre '+Math.floor(share)+' y '+Math.ceil(share);
  const avail=[...sel].reduce((s,k)=>{const [m,g]=k.split('|');return s+(endless(m,g)?MAXQ:bankOf(m,g).length)},0);
  info.textContent=n+(n===1?' tema':' temas')+' · '+(share<1?'alcanza para '+cfg.n+' de ellos · ':each+' preguntas por tema · ')+Math.round(cfg.min*60/cfg.n)+' s por pregunta.'+(avail<cfg.n?' Solo hay '+avail+' preguntas en esos temas: el examen será de '+avail+'.':'');
 };
 const row=el('div',null,'row');row.append(field('Preguntas','n',MAXQ,20),field('Minutos','min',300,26));
 box.append(el('h2','Arma tu examen'),row,info,btn);update();return {box,update,bar};
}
/* Marca o desmarca los subtemas con preguntas de todas las materias */
function markAll(){
 const row=el('div',null,'row marks'),all=SUBJECTS.flatMap(m=>TEMARIO[m].flatMap(a=>a[1]).filter(([g])=>has(m,g)).map(([g])=>m+'|'+g));
 const set=v=>{sel=new Set(v?all:[]);savePrefs();const y=scrollY;home();scrollTo(0,y)};
 row.append(el('button','Marcar todas las materias',null,()=>set(true)),el('button','Desmarcar todas',null,()=>set(false)));
 return row;
}
function examHelp(){
 const d=el('details',null,'card');
 d.append(el('summary','¿Qué examen elijo?'),
  el('p','Diario: 20 preguntas de las ocho materias, con hasta 10 que ya fallaste. Para todos los días.'),
  el('p','Completo: 140 preguntas en 3 horas, con un reparto por materia estimado, no oficial. Para medir resistencia y ritmo.'),
  el('p','A la medida: solo los temas que marques abajo, con las preguntas y minutos que elijas.'));
 return d;
}
function home(){
 setUrl('#/');view='home';
 const row=el('div',null,'actions');
 if(S&&!S.done)row.append(el('button','Continuar: '+S.name,null,()=>{view='';draw()}));
 row.append(reviewButton(),el('button','Examen diario · 20 preguntas, 26 min','primary',()=>go('Diario',daily,26)),el('button','Examen completo · 140, 3 h',null,()=>go('Completo',full,180)),el('button','Formulario',null,()=>{formulasView();scrollTo(0,0)}));
 const b=builder(),cards=el('div',null,'cards');
 SUBJECTS.forEach(m=>cards.append(card(m,b.update)));
 const st=el('p',sync);st.id='sync';
 const top=el('div',null,'top');top.append(el('h1','Simulacro IPN · Ingeniería y Físico Matemáticas'),userButton());
 $.replaceChildren(top,el('p','Preguntas originales de práctica, no son del examen real. Sin apuntes ni calculadora.'),row,examHelp(),el('h2','Temas'),scale(),markAll(),cards,b.bar,b.box,st);
 if(notice){b.box.append(el('p',notice,'err'));notice=''}
}
const BYID=new Map(Q.map(q=>[qid(q),q]));
/* Historial completo: cada pregunta una vez, con su último intento */
const historyReport=mode=>merged(H.log,mode);
/* Revisión: verde si fue correcta, rojo si fue incorrecta o quedó sin responder */
function tagger(l,i,x){
 const box=el('div',null,'tagger'),paint=()=>{
  const a=l.r[i],row=el('div',null,'row');
  const toggle=(text,on,change)=>{const b=el('button',text,on?'primary':null,()=>{annotate(l,i,change);Object.assign(x,change);paint();box.querySelector('[data-t="'+text+'"]').focus({preventScroll:true})});b.setAttribute('aria-pressed',on);b.dataset.t=text;return b};
  const parts=[];
  if(!x.ok){const why=el('div',null,'row');for(const [k,[n]] of Object.entries(CAUSES))why.append(toggle(n,a.why===k,{why:a.why===k?null:k}));parts.push(el('p','¿Por qué fallaste?'),why)}
  row.append(toggle('Reportar error en el reactivo',!!a.rep,{rep:a.rep?0:1}));
  box.replaceChildren(...parts,row);
 };
 paint();return box;
}
function review(items,l){
 const map=el('div',null,'map'),list=el('div');
 items.forEach((x,i)=>{
  const ok=x.ok,state=ok?'Correcta':x.resp==null?'Sin responder':'Incorrecta',cls=ok?'good':'bad';
  const d=el('details',null,'card review '+cls),sum=el('summary');
  const meta=el('p',null,'meta');meta.append(el('span',(i+1)+'.'),subject(x.m,label(x.m,x.g)));if(LEVEL[x.lv])meta.append(level(x.lv));
  sum.append(meta,el('p',(ok?'✓ ':'✗ ')+state,'verdict'));
  if(x.d)sum.append(el('p','? Marcada como duda','doubt'));
  sum.append(el('p',x.t,'qtext'));d.append(sum);
  if(x.p)d.append(el('p',x.p,'card'));
  if(x.o)x.o.forEach((o,k)=>{
   const right=o===x.c,mine=o===x.resp,note=(right&&mine?' — tu respuesta, correcta':right?' — correcta':mine?' — tu respuesta':'')+(x.no?.includes(o)?' — la descartaste':'');
   d.append(el('p','ABCD'[k]+') '+o+note,'choice'+(right?' good':mine?' bad':'')));
  });
  else d.append(el('p','Tu respuesta: '+(x.resp??'sin responder'),'choice '+cls),el('p','Correcta: '+(x.c??'no registrada'),'choice good'));
  if(x.e)d.append(el('p','Por qué: '+x.e));
  if(l?.r[i])d.append(tagger(l,i,x));
  d.append(aiBox('Explícame esta pregunta',()=>questionPrompt(x),false,x));
  const n=el('button',i+1,cls+(x.d?' dk':''),()=>{if(d.hidden)only(false);d.open=true;d.scrollIntoView({behavior:'smooth'})});
  n.setAttribute('aria-label','Pregunta '+(i+1)+': '+state+(x.d?', marcada como duda':''));
  map.append(n);list.append(d);
 });
 const missed=[...list.children].filter(d=>d.classList.contains('bad')),all=el('div',null,'row marks');
 if(missed.length)all.append(el('button','Abrir falladas ('+missed.length+')',null,()=>missed.forEach(d=>d.open=true)));
 const filter=el('button','Ver solo falladas',null,()=>only(filter.getAttribute('aria-pressed')!=='true'));
 function only(on){filter.setAttribute('aria-pressed',on);filter.className=on?'primary':'';[...list.children].forEach(d=>d.hidden=on&&!d.classList.contains('bad'))}
 filter.setAttribute('aria-pressed',false);
 if(missed.length&&missed.length<items.length)all.append(filter);
 all.append(el('button','Plegar todas',null,()=>[...list.children].forEach(d=>d.open=false)));
 return [el('p','Verde: correcta. Rojo: incorrecta o sin responder. «?»: marcada como duda. Toca un número para ir a la pregunta.'),map,all,list];
}
/* Reconstruye un intento guardado; el texto base y los datos que falten salen del banco */
function restore(a){
 const same=Q.filter(q=>qid(q).slice(0,300)===a.k),q=same.find(q=>q.c===a.c)||same[0];
 return {k:a.k,no:a.no,s:a.s,why:a.why,rep:a.rep,bv:a.bv,m:a.m,g:a.g,ok:a.ok,resp:a.resp,d:a.d,t:q?q.t:a.k.slice(a.m.length+1),p:q?.p,lv:q?.lv,e:a.e??q?.e,c:a.c??q?.c,o:a.o??(q&&[...q.o].sort())};
}
const when=l=>new Date(l.at).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'});
/* Un .md por examen; la fecha y la hora en el nombre evitan que se encimen */
const fileName=l=>{
 const d=new Date(l.at),two=n=>String(n).padStart(2,'0');
 const name=l.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'');
 return 'simulacro-'+d.toLocaleDateString('en-CA')+'-'+two(d.getHours())+two(d.getMinutes())+two(d.getSeconds())+'-'+name;
};
/* uid de los exámenes marcados; null mientras no se está seleccionando */
let picked=null;
async function downloadPicked(logs,msg,btn){
 btn.disabled=true;const used=new Set();
 for(const [i,l] of logs.entries()){
  let name=fileName(l);for(let n=2;used.has(name);n++)name=fileName(l)+'-'+n;used.add(name);
  saveMd(attemptReport(l),name);msg.textContent='Descargando '+(i+1)+' de '+logs.length+'…';
  await new Promise(r=>setTimeout(r,300));
 }
 msg.textContent=(logs.length===1?'Se descargó 1 archivo.':'Se descargaron '+logs.length+' archivos.')+' Si faltan, permite las descargas múltiples en tu navegador.';btn.disabled=false;
}
/* Primero se borra en el servidor; si falla, no se toca nada en el dispositivo */
async function removeAttempts(uids){
 const user=U,pkey=key('pendientes');
 for(let i=0;i<uids.length;i+=90)await api('/api/attempts',{userId:user.id,uids:uids.slice(i,i+90)},'DELETE');
 const gone=new Set(uids);
 write(pkey,(read(pkey)||[]).filter(l=>!gone.has(l.uid)));
 if(U!==user)return;
 H.log=H.log.filter(l=>!gone.has(l.uid));rebuild();
}
/* Botón de borrar con segundo toque para confirmar */
function deleteButton(text,uids,msg,after){
 let armed=false;
 const b=el('button',text(),'danger',async()=>{
  const list=uids();
  if(!armed){armed=true;b.textContent='Toca otra vez para borrar '+(list.length===1?'1 examen':list.length+' exámenes')+' (no se puede deshacer)';return}
  b.disabled=true;
  try{await removeAttempts(list);after()}
  catch(e){msg.textContent='No se pudo borrar: '+e.message+'. Revisa tu conexión e inténtalo de nuevo.';msg.className='err';b.disabled=false;b.reset()}
 });
 b.reset=()=>{armed=false;b.textContent=text()};
 return b;
}
function history_(){
 setUrl('#/historial');view='history';
 const list=el('div'),tools=el('div',null,'row'),msg=el('p'),logs=H.log.slice().reverse();
 const chosen=()=>logs.filter(l=>picked.has(l.uid));
 const down=el('button',null,null,()=>downloadPicked(chosen(),msg,down));
 const join=el('button',null,null,()=>saveMd(merged(chosen()),'simulacro-consolidado-'+new Date().toLocaleDateString('en-CA')));
 const del=deleteButton(()=>'Borrar seleccionados ('+(picked?chosen().length:0)+')',()=>chosen().map(l=>l.uid),msg,()=>{picked=null;history_()});
 const update=()=>{const n=chosen().length;down.textContent='Descargar seleccionados ('+n+')';join.textContent='Consolidar en un .md ('+n+')';down.disabled=join.disabled=del.disabled=!n;del.reset()};
 logs.forEach(l=>{
  const b=el(picked?'label':'button',null,'attempt',picked?null:()=>{detail(l);scrollTo(0,0)});
  if(picked){
   const c=el('input');c.type='checkbox';c.checked=picked.has(l.uid);
   c.onchange=()=>{c.checked?picked.add(l.uid):picked.delete(l.uid);update()};b.append(c);
  }
  const info=el('span',null,'info');
  info.append(el('strong',l.name),el('span',l.n+' de '+l.x+' correctas','score'),el('small',when(l)+(l.done?'':' · sin terminar')));
  b.append(info);list.append(b);
 });
 if(picked){
  const all=v=>{picked=new Set(v?logs.map(l=>l.uid):[]);history_()};
  tools.append(el('button','Todos',null,()=>all(true)),el('button','Ninguno',null,()=>all(false)),down,join,del,el('button','Cancelar',null,()=>{picked=null;history_()}));
  update();
 }else if(logs.length)tools.append(el('button','Seleccionar para descargar o borrar',null,()=>{picked=new Set();history_()}));
 const st=el('p',sync);st.id='sync';
 $.replaceChildren(el('button','← Cuenta',null,()=>{picked=null;goUp('#/cuenta',account)}),el('h1','Historial de exámenes'),st,tools,msg,logs.length?list:el('p','Todavía no hay exámenes guardados.'));
}
function detail(l){
 setUrl('#/historial/'+l.uid);view='detail';
 const rows=l.r.map(restore),msg=el('p');
 $.replaceChildren(el('button','← Historial',null,()=>goUp('#/historial',history_)),el('h1',l.name),el('p',when(l)+' · '+l.n+' de '+l.x+' correctas'+(l.x<l.total?' · respondiste '+l.x+' de '+l.total:'')),rounds(l.name,rows,rows,l.x<l.total?'Repetir las respondidas':'Repetir este examen'),deleteButton(()=>'Borrar este examen',()=>[l.uid],msg,()=>goUp('#/historial',history_)),msg,exporter('Analizar este examen con una IA',mode=>attemptReport(l,mode),fileName(l)),...review(rows,l));
}
function draw(){
 if(view)return;
 setUrl('#/examen');
 if(S.done)return result();
 const i=S.i,q=S.qs[i],N=S.qs.length,h=el('header'),c=el('div',null,'card question');
 c.style.setProperty('--c',COLORS[q.m]);
 const low=left()<=lowAt(),time=el('strong',clock(),low?'low':null);time.id='clk';
 h.append(el('button','Inicio',null,()=>{home();scrollTo(0,0)}),el('span','Pregunta '+(i+1)+' de '+N),time);
 const done=Object.keys(S.a).length,bar=el('progress');bar.max=N;bar.value=done;
 const tags=el('div',null,'tags'),tag=subject(q.m,label(q.m,q.g));tag.classList.add('tag');tags.append(tag);if(LEVEL[q.lv])tags.append(level(q.lv));c.append(tags);
 if(q.p)c.append(el('p',q.p,'card'));
 c.append(el('p',q.t,'statement'));
 const out=S.no?.[i]||[];
 q.o.forEach((o,k)=>{
  const off=out.includes(o),row=el('div',null,'opt'+(off?' off':''));
  /* elegir una opción descartada la recupera; descartar la elegida quita la respuesta */
  const b=el('button',null,'op'+(S.a[i]===o?' sel':''),()=>{S.a[i]=o;if(off)S.no[i]=out.filter(x=>x!==o);save();draw()});b.setAttribute('aria-pressed',S.a[i]===o);b.append(el('b','ABCD'[k]),el('span',o));
  const x=el('button',off?'↺':'✕','drop',()=>{(S.no||(S.no={}))[i]=off?out.filter(y=>y!==o):[...out,o];if(!off&&S.a[i]===o)delete S.a[i];save();draw();$.querySelectorAll('.drop')[k].focus({preventScroll:true})});
  x.setAttribute('aria-label',(off?'Recuperar':'Descartar')+' la opción '+'ABCD'[k]);x.title=off?'Recuperar':'Descartar';
  row.append(b,x);c.append(row);
 });
 const nav=el('div',null,'row pager');
 const move=n=>{S.i=Math.min(N-1,Math.max(0,n));save();draw();scrollTo(0,0)};
 nav.append(el('button','← Anterior',null,()=>move(i-1)),el('button',S.mk[i]?'Quitar marca':'Marcar para revisar',null,()=>{S.mk[i]=!S.mk[i];save();draw()}),el('button',S.dk?.[i]?'Quitar duda':'Marcar como duda',null,()=>{(S.dk||(S.dk={}))[i]=!S.dk[i];save();draw()}),el('button','Siguiente →','primary',()=>move(i+1)));
 const map=el('div',null,'map');
 S.qs.forEach((_,n)=>map.append(el('button',n+1,(S.a[n]!=null?'ans ':'')+(S.mk[n]?'mk ':'')+(S.dk?.[n]?'dk':''),()=>move(n))));
 const fin=el('button','Terminar y calificar','finish',()=>{if(fin.dataset.ok){S.done=true;record(true);draw();scrollTo(0,0)}else{fin.dataset.ok=1;fin.textContent='Toca otra vez para confirmar ('+(N-done)+' sin responder)'}});
 $.replaceChildren(h,...(low?[lowNote()]:[]),...(stored?[]:[el('p','Este dispositivo no está guardando el avance: no cierres la pestaña.','notice')]),el('p','Respondidas: '+done+' · Faltan: '+(N-done)),bar,c,nav,el('h3','Mapa'),el('p','Borde punteado: por revisar. «?»: duda.'),map,el('p'),fin);
}
function byLevel(){
 const box=el('div',null,'row levels');
 LEVEL.forEach((_,l)=>{const a=S.qs.map((q,i)=>[q,i]).filter(([q])=>q.lv===l);if(!a.length)return;const s=el('span');s.append(level(l),el('strong',a.filter(([q,i])=>S.a[i]===q.c).length+' / '+a.length));box.append(s)});
 return box;
}
/* Con muchos subtemas la tabla se pliega para no empujar la revisión */
function topics(rows){
 const t=table(rows.map(([g,x,m,n])=>[subject(m,n),g+' / '+x,Math.round(100*g/x)+' %']));
 if(rows.length<=8)return t;
 const d=el('details',null,'card');d.append(el('summary','Aciertos por subtema ('+rows.length+')'),t);return d;
}
function result(){
 record(true);
 const l=H.log.find(x=>x.uid===S.log?.uid)||S.log;
 const rows=S.qs.map((q,i)=>({...q,resp:S.a[i]??null,ok:S.a[i]===q.c?1:0,d:S.dk?.[i]?1:0,no:S.no?.[i]}));
 let n=0;const by={};S.qs.forEach((q,i)=>{const t=q.m+' · '+label(q.m,q.g),b=by[t]||(by[t]=[0,0,q.m,label(q.m,q.g)]);b[1]++;if(S.a[i]===q.c){b[0]++;n++}});
 const st=el('p',sync);st.id='sync';
 $.replaceChildren(el('h1','Resultado: '+n+' de '+S.qs.length),...(S.timeout?[el('p','Se acabó el tiempo.','notice')]:[]),st,topics(Object.values(by)),byLevel(),el('p'),rounds(S.name,rows,S.base||S.qs,'Repetir examen completo'),el('button','Ver mis estadísticas',null,()=>{account();scrollTo(0,0)}),...(l?[exporter('Analizar este examen con una IA',mode=>attemptReport(l,mode),fileName(l))]:[]),el('h2','Revisión'),...review(rows,l));
}
setInterval(()=>{if(!U||!S||S.done)return;
 /* tiempo por pregunta: solo cuenta mientras la pregunta está a la vista */
 if(!view&&!document.hidden){S.tm||(S.tm={});S.tm[S.i]=(S.tm[S.i]||0)+1;save()}
 if(!left()){S.done=true;S.timeout=true;record(true);draw();return}const k=document.getElementById('clk');if(k){k.textContent=clock();
  /* sin volver a dibujar, para no perder la confirmación de «Terminar» */
  if(left()<=lowAt()&&!document.getElementById('low')){k.className='low';k.closest('header').after(lowNote())}}},1000);
const last=read('simipn:usuario'),entry=location.hash,state=history.state;
if(last){enter(last);if(entry&&entry!=='#/'&&entry!=='#/nombres'){history.replaceState(state,'',entry);route()}}
else{history.replaceState(null,'','#/nombres');login()}

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('online',()=>{if(U)load()});
