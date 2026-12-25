/* Cuenta: estadísticas del perfil por materia → tema → subtema y repaso de preguntas */
const acc={level:'sub',min:1,filter:'bad',scope:null,shown:20,open:new Set(),blank:false};
const blank=a=>a.resp==null;
const AREA={};
for(const [m,areas] of Object.entries(TEMARIO)){AREA[m]={};areas.forEach(([a,l])=>l.forEach(([g])=>AREA[m][g]=a))}
const areaOf=(m,g)=>AREA[m]?.[code(m,g)]||'Otros';

function userButton(){
 const b=el('button',null,'user',()=>{account();scrollTo(0,0)});
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.7 17.8a11 11 0 1 1 18.6 0"/><circle cx="12" cy="9.8" r="3.8"/><path d="M4.6 19.8c4.4-3.9 10.4-3.9 14.8 0-4.4 4-10.4 4-14.8 0Z"/></svg>';
 b.append(el('span',U.name));b.setAttribute('aria-label','Mi cuenta: '+U.name);return b;
}
/* Respuestas guardadas → totales por materia, tema y subtema */
function stats(){
 const by={subject:new Map(),area:new Map(),sub:new Map()},total={ok:0,v:0};
 const add=(map,key,info,ok)=>{const s=map.get(key)||{...info,ok:0,v:0};s.ok+=ok;s.v++;map.set(key,s)};
 H.log.forEach(l=>l.r.forEach(a=>{
  if(!acc.blank&&blank(a))return;
  const m=a.m,g=code(m,a.g),area=areaOf(m,g),ok=a.ok?1:0;
  total.ok+=ok;total.v++;
  add(by.subject,m,{m},ok);
  add(by.area,m+'|'+area,{m,area},ok);
  add(by.sub,m+'|'+g,{m,area,g},ok);
 }));
 return {by,total};
}
/* Cada pregunta una sola vez, con su último intento; las más recientes primero */
function questions(){
 const map=new Map();
 H.log.forEach(l=>l.r.forEach(a=>{const p=map.get(a.k);map.delete(a.k);map.set(a.k,{a,v:(p?.v||0)+1,ok:(p?.ok||0)+(a.ok?1:0)})}));
 return [...map.values()].reverse();
}
const pct=s=>Math.round(100*s.ok/s.v);
/* Winrate: verde alto, rojo bajo */
function rate(s){const e=el('span',s?pct(s)+' %':'—',s?'diff':'none');if(s)e.style.setProperty('--h',hue(100-pct(s)));return e}
const tally=s=>el('small',s?s.ok+' bien · '+(s.v-s.ok)+(acc.blank?' sin acertar':' mal'):'sin intentos');
const inScope=(a,s)=>!s||a.m===s.m&&(!s.area||areaOf(a.m,a.g)===s.area)&&(!s.g||code(a.m,a.g)===s.g);
const scopeName=s=>!s?'Todas las materias':[s.m,s.g?label(s.m,s.g):s.area].filter(Boolean).join(' · ');
function see(scope,filter='all'){acc.scope=scope;acc.filter=filter;questionsView();scrollTo(0,0)}
/* El filtro va en la dirección: Atrás deshace el último filtro */
function questionsHash(){
 const p=new URLSearchParams({f:acc.filter}),s=acc.scope;
 if(s){p.set('m',s.m);if(s.area)p.set('tema',s.area);if(s.g)p.set('sub',s.g)}
 return '#/preguntas?'+p;
}
function questionsView(){
 setUrl(questionsHash());view='questions';acc.shown=20;
 const top=el('div',null,'row who');
 top.append(el('button','← Cuenta',null,()=>goUp('#/cuenta',account)),el('button','Inicio',null,()=>{home();scrollTo(0,0)}));
 $.replaceChildren(top,el('h1','Tus preguntas'),questionList(questions()));
}
const link=(text,scope)=>el('button',text,'link',()=>see(scope));

function tiles(total,rows){
 const all=H.log.flatMap(l=>l.r),none=all.filter(blank).length,good=all.filter(a=>a.ok).length;
 const box=el('div',null,'tiles');
 [['Winrate',total.v?pct(total)+' %':'—'],['Exámenes',H.log.length],['Preguntas',all.length],['Bien',good,'good'],['Mal',all.length-good-none,'bad'],['No respondidas',none],['Con duda',rows.filter(x=>x.a.d).length]]
  .forEach(([n,v,c])=>{const t=el('div',null,'tile'+(c?' '+c:''));t.append(el('strong',v),el('small',n));box.append(t)});
 return box;
}
/* Misma interfaz de tarjetas que «Arma tu examen» */
function statCard(m,by){
 const c=el('section',null,'subject');c.style.setProperty('--c',COLORS[m]);
 const d=el('details');d.open=acc.open.has(m);d.ontoggle=()=>d.open?acc.open.add(m):acc.open.delete(m);
 const s=by.subject.get(m),sum=el('summary'),title=el('span',null,'title');
 title.append(icon(m),el('span',m));sum.append(title,el('span',s?pct(s)+' % · '+s.v+' resp.':'sin intentos','badge'));
 const head=el('div',null,'row');head.append(rate(s),tally(s));
 if(s)head.append(link('Ver preguntas',{m}));
 d.append(sum,head);
 const areas=TEMARIO[m].map(([a,l])=>[a,l.map(x=>x[0])]);
 const others=[...by.sub.values()].filter(x=>x.m===m&&x.area==='Otros').map(x=>x.g);
 if(others.length)areas.push(['Otros',others]);
 areas.forEach(([area,leaves])=>{
  const id=m+'|'+area,a=by.area.get(id),block=el('div',null,'area'),top=el('div',null,'area-head'),list=el('div',null,'checks');
  const name=el('span',area,'name'),more=el('button',null,'more',()=>{acc.open.has(id)?acc.open.delete(id):acc.open.add(id);show()});
  const show=()=>{const v=acc.open.has(id);list.hidden=!v;more.textContent=v?'▲':'▼';more.setAttribute('aria-expanded',v);more.setAttribute('aria-label','Subtemas de '+area)};
  top.append(name,rate(a),more);
  if(a){const r=el('div',null,'stat-row');r.append(tally(a),link('Ver preguntas',{m,area}));list.append(r)}
  leaves.forEach(g=>{
   const x=by.sub.get(m+'|'+g),r=el('div',null,'stat-row');
   r.append(x?link(label(m,g),{m,area,g}):el('span',label(m,g),'name'),tally(x),rate(x));list.append(r);
  });
  show();block.append(top,list);d.append(block);
 });
 c.append(d);return c;
}
function select(title,value,options,set){
 const lab=el('label',title,'pick'),s=el('select');
 options.forEach(([v,t])=>{const o=el('option',t);o.value=v;s.append(o)});
 s.value=value;s.onchange=()=>set(s.value);lab.append(s);return lab;
}
function ranking(by){
 const box=el('div');
 const draw=()=>{
  const list=[...by[acc.level].values()].filter(s=>s.v>=acc.min&&s.ok<s.v).sort((a,b)=>a.ok/a.v-b.ok/b.v||b.v-a.v);
  const controls=el('div',null,'row');
  controls.append(
   select('Agrupar por',acc.level,[['subject','Materia'],['area','Tema'],['sub','Subtema']],v=>{acc.level=v;draw()}),
   select('Mínimo de intentos',acc.min,[[1,'1'],[3,'3'],[5,'5'],[10,'10']],v=>{acc.min=Number(v);draw()}));
  box.replaceChildren(controls);
  if(!list.length){box.append(el('p','No hay nada con fallas y al menos '+acc.min+' intentos.'));return}
  const rows=list.slice(0,15).map(s=>{
   const text=s.g?label(s.m,s.g):s.area,name=el('span',null,'with-icon');
   name.append(icon(s.m),link(text?s.m+' · '+text:s.m,{m:s.m,area:s.area,g:s.g}));
   return [name,s.ok+' / '+s.v,rate(s)];
  });
  box.append(table([['Peor winrate primero','Aciertos','%'],...rows]));
  const keys=[...by.sub.values()].filter(s=>s.ok<s.v&&s.v>=acc.min&&has(s.m,s.g)).sort((a,b)=>a.ok/a.v-b.ok/b.v||b.v-a.v).slice(0,5).map(s=>s.m+'|'+s.g);
  if(keys.length)box.append(el('button','Practicar mis '+keys.length+' peores subtemas · hasta 20 preguntas','primary wide',()=>go('Refuerzo',()=>build(keys,20),26)));
 };
 draw();return box;
}
function questionCard({a,v,ok}){
 const x=restore(a),d=el('details',null,'card review '+(x.ok?'good':'bad')),sum=el('summary');
 const meta=el('p',null,'meta');meta.append(subject(x.m,label(x.m,x.g)));if(LEVEL[x.lv])meta.append(level(x.lv));
 sum.append(meta,el('p',(x.ok?'✓ Bien':x.resp==null?'✗ Sin responder':'✗ Mal')+(x.d?' · con duda':''),'verdict'),el('p',x.t),el('small',v+(v===1?' intento':' intentos')+' · '+ok+' bien · '+(v-ok)+' mal'));
 d.append(sum);
 if(x.p)d.append(el('p',x.p,'card'));
 d.append(el('p','Tu última respuesta: '+(x.resp??'sin responder'),'choice '+(x.ok?'good':'bad')),el('p','Correcta: '+(x.c??'no registrada'),'choice good'));
 if(x.e)d.append(el('p','Por qué: '+x.e));
 d.append(aiBox('Explícame esta pregunta',()=>questionPrompt(x),false,x));
 return d;
}
function questionList(all){
 const box=el('div');
 const draw=()=>{
  const mine=all.filter(x=>inScope(x.a,acc.scope));
  const groups={bad:['Mal',x=>!x.a.ok&&!blank(x.a)],blank:['No respondidas',x=>blank(x.a)],good:['Bien',x=>x.a.ok],doubt:['Con duda',x=>x.a.d],all:['Todas',()=>true]};
  const tabs=el('div',null,'tabs');
  for(const [k,[n,f]] of Object.entries(groups)){
   const b=el('button',n+' ('+mine.filter(f).length+')',acc.filter===k?'primary':null,()=>{const y=scrollY;acc.filter=k;questionsView();scrollTo(0,y);$.querySelector('[aria-pressed=true]').focus({preventScroll:true})});
   b.setAttribute('aria-pressed',acc.filter===k);tabs.append(b);
  }
  const where=el('div',null,'scope');where.append(el('strong',scopeName(acc.scope)));
  if(acc.scope)where.append(el('button','✕ Quitar filtro','clear',()=>{acc.scope=null;questionsView()}));
  const list=mine.filter(groups[acc.filter][1]);
  box.replaceChildren(where,tabs,el('p','Cuenta tu último intento de cada pregunta. Toca una para ver la respuesta.'),...list.slice(0,acc.shown).map(questionCard));
  if(!list.length)box.append(el('p','No hay preguntas en este filtro.'));
  if(list.length>acc.shown)box.append(el('button','Ver más ('+(list.length-acc.shown)+')','wide',()=>{acc.shown+=20;draw()}));
 };
 draw();return box;
}
/* Atajos para no recorrer toda la página */
function jumps(){
 const nav=el('nav',null,'jump');nav.setAttribute('aria-label','Secciones de la cuenta');
 [['progreso','Progreso'],['materias','Materias'],['peores','Peor winrate']].forEach(([id,t])=>nav.append(el('button',t,null,()=>document.getElementById(id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}))));
 nav.append(el('button','Preguntas',null,()=>see(null,'bad')));
 return nav;
}
const heading=(id,text)=>{const h=el('h2',text,'anchor');h.id=id;return h};
function account(){
 setUrl('#/cuenta');view='account';acc.blank=read(key('sinresponder'))===true;
 const {by,total}=stats(),rows=questions(),st=el('p',sync);st.id='sync';
 const top=el('div',null,'row who');
 top.append(el('button','← Inicio',null,()=>{home();scrollTo(0,0)}),el('button','Cambiar de nombre',null,()=>{write('simipn:usuario',null);login()}));
 $.replaceChildren(top,el('h1','Cuenta de '+U.name),st,tiles(total,rows),
  el('button','Historial de exámenes ('+H.log.length+')','wide',()=>{history_();scrollTo(0,0)}));
 if(!rows.length){$.append(el('p','Todavía no hay datos. Haz un examen para empezar el registro.'));return}
 $.append(jumps(),heading('progreso','Progreso'),progress(),heading('materias','Estadísticas por materia'));
 const opt=el('label',null,'option'),box=el('input');box.type='checkbox';box.checked=acc.blank;
 box.onchange=()=>{acc.blank=box.checked;write(key('sinresponder'),acc.blank);account()};
 opt.append(box,el('span','Contar las no respondidas como errores en el winrate'));$.append(opt);
 const cards=el('div',null,'cards');SUBJECTS.forEach(m=>cards.append(statCard(m,by)));
 $.append(cards,
  heading('peores','Temas con peor winrate'),el('p','Con pocos intentos, toma el porcentaje como pista.'),ranking(by),
  el('button','Ver mis preguntas (bien, mal y con duda)','primary wide',()=>see(null,'bad')),
  exporter('Analizar todo mi historial con una IA',historyReport,'historial'));
}
