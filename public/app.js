const $=document.getElementById('app');
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const Q=[];for(const [m,l] of Object.entries(B))l.forEach((r,k)=>{let [t,...o]=r,p='';if(/^T\d\|/.test(t)){p=T[t.slice(0,2)];t=t.slice(3)}Q.push({m,g:G[m][k],t,p,c:o[0],o})});
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const id=i=>Q[i].m+'|'+Q[i].t;
const el=(tag,text,cls,fn)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;return e};
const table=rows=>{const t=el('table');rows.forEach(r=>{const tr=el('tr');r.forEach(x=>tr.append(el('td',x)));t.append(tr)});return t};
/* Estado por usuario: S = examen en curso, H = historial (la fuente es D1; aquí solo caché y pendientes) */
let U=null,S=null,H={q:{},log:[]},view='',sync='';
const key=k=>'simipn:'+U.id+':'+k;
const save=()=>write(key('examen'),S);
async function api(path,body){
 const r=await fetch(path,body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:undefined);
 const d=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(d.error||'Error '+r.status);
 return d;
}
function rebuild(){
 H.log.sort((a,b)=>a.at<b.at?-1:1);H.q={};
 H.log.forEach(l=>l.r.forEach(a=>{const s=H.q[a.k]||(H.q[a.k]={v:0,ok:0,last:0});s.v++;s.ok+=a.ok;s.last=a.ok}));
}
function status(t){sync=t;const e=document.getElementById('sync');if(e)e.textContent=t}
async function push(){
 const user=U,pkey=key('pendientes');
 try{
  for(const l of read(pkey)||[]){await api('/api/attempts',{...l,userId:user.id});write(pkey,(read(pkey)||[]).filter(x=>x.uid!==l.uid))}
  status('Registro guardado.');
 }catch(e){status('Sin conexión: los intentos quedan en este dispositivo y se envían al volver a entrar.')}
}
async function load(){
 const user=U;status('Cargando historial…');
 await push();
 try{
  const {attempts}=await api('/api/attempts?user='+user.id);
  if(U!==user)return;
  const pending=(read(key('pendientes'))||[]).filter(p=>!attempts.some(a=>a.uid===p.uid));
  H.log=[...attempts,...pending];rebuild();
  if(!pending.length)status('Registro guardado.');
  if(view==='home')home();
 }catch(e){status('No se pudo leer el historial: '+e.message)}
}
async function login(){
 view='login';U=null;S=null;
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
function enter(u){
 U={id:u.id,name:u.name};write('simipn:usuario',U);
 S=read(key('examen'));H={q:{},log:read(key('pendientes'))||[]};rebuild();home();load();
}
function record(finished){
 if(!S||S.rec)return;const r=[];
 S.ids.forEach((qi,i)=>{const a=S.a[i];if(a==null&&!S.timeout&&!finished)return;const q=Q[qi];r.push({k:id(qi),m:q.m,g:q.g,ok:a===q.c?1:0,resp:a??null})});
 S.rec=true;save();
 if(!r.length)return;
 const at=new Date().toISOString();
 const l={uid:at.replace(/\W/g,'')+'-'+Math.random().toString(36).slice(2,8),at,name:S.name,n:r.filter(x=>x.ok).length,x:r.length,total:S.ids.length,done:!!finished||!!S.timeout,r};
 H.log.push(l);rebuild();write(key('pendientes'),[...(read(key('pendientes'))||[]),l]);push();
}
/* Diario: primero lo fallado, luego lo no visto, luego lo demás */
function pick(n,m){
 const pool=Q.map((_,i)=>i).filter(i=>!m||Q[i].m===m);
 const rank=i=>{const s=H.q[id(i)];return !s?1:s.last?2+s.v:0};
 const sorted=mix(pool).sort((a,b)=>rank(a)-rank(b));
 if(m)return sorted.slice(0,n);
 const bad=sorted.filter(i=>rank(i)===0).slice(0,Math.ceil(n/2));
 const rest=sorted.filter(i=>!bad.includes(i));
 const by={};rest.forEach(i=>(by[Q[i].m]||(by[Q[i].m]=[])).push(i));
 const out=[...bad],groups=mix(Object.values(by));
 while(out.length<n&&groups.some(g=>g.length))for(const g of groups)if(g.length&&out.length<n)out.push(g.shift());
 return mix(out);
}
function start(name,ids){
 S={name,ids,i:0,a:{},mk:{},ord:ids.map(i=>mix([...Q[i].o])),end:Date.now()+Math.ceil(ids.length*180/140)*60000,done:false};view='';save();draw();scrollTo(0,0);
}
const left=()=>Math.max(0,S.end-Date.now());
function clock(){const s=Math.ceil(left()/1000);return [s/3600|0,(s/60|0)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')}
function weakness(){
 const by={};Q.forEach((q,i)=>{const s=H.q[id(i)];if(!s)return;const k=q.m+' · '+q.g,b=by[k]||(by[k]=[0,0]);b[0]+=s.ok;b[1]+=s.v});
 return Object.entries(by).map(([k,[ok,v]])=>({k,ok,v,p:ok/v})).filter(x=>x.p<0.8).sort((a,b)=>a.p-b.p||b.v-a.v);
}
function home(){
 view='home';
 const row=el('div',null,'row');
 if(S&&!S.done&&S.ord)row.append(el('button','Continuar: '+S.name,null,()=>{view='';draw()}));
 const go=(name,ids)=>{if(S&&!S.done)record(false);start(name,ids())};
 row.append(el('button','Examen diario · 20 preguntas, 26 min',null,()=>go('Diario',()=>pick(20))),el('button','Examen completo · 140, 3 h',null,()=>go('Completo',()=>Q.map((_,i)=>i))));
 const subj=el('div',null,'row');
 Object.keys(B).forEach(m=>subj.append(el('button',m,null,()=>go(m,()=>pick(10,m)))));
 const who=el('div',null,'row');who.append(el('strong',U.name),el('button','Cambiar de nombre',null,()=>{write('simipn:usuario',null);login()}));
 const st=el('p',sync);st.id='sync';
 $.replaceChildren(el('h1','Simulacro IPN · Ingeniería y Físico Matemáticas'),who,el('p','Preguntas originales de práctica, no son del examen real. Sin apuntes ni calculadora.'),row,el('h3','Practicar una materia (10 preguntas)'),subj,el('h2','Tus puntos débiles'),st);
 const w=weakness(),seen=Object.keys(H.q).length;
 if(!seen){$.append(el('p','Todavía no hay datos. Haz un examen diario para empezar el registro.'));return}
 $.append(el('p','Has visto '+seen+' de '+Q.length+' preguntas. Con pocos intentos por tema, toma el porcentaje como pista.'));
 if(w.length)$.append(table([['Tema','Aciertos','%'],...w.map(x=>[x.k,x.ok+' / '+x.v,Math.round(100*x.p)+' %'])]));
 else $.append(el('p','Ningún tema por debajo de 80 % en lo que has respondido.'));
 $.append(el('h2','Todos los intentos ('+H.log.length+')'),table(H.log.slice().reverse().map(l=>[new Date(l.at).toLocaleDateString('es-MX'),l.name,l.n+' / '+l.x])));
}
function draw(){
 if(view==='home')return;
 if(S.done)return result();
 const i=S.i,q=Q[S.ids[i]],N=S.ids.length,h=el('header'),c=el('div',null,'card');
 const time=el('strong',clock());time.id='clk';
 h.append(el('button','Inicio',null,()=>{home();scrollTo(0,0)}),el('span',(i+1)+' / '+N+' · '+q.m),time);
 if(q.p)c.append(el('p',q.p,'card'));
 c.append(el('p',q.t));
 S.ord[i].forEach((o,k)=>c.append(el('button','ABCD'[k]+') '+o,'op'+(S.a[i]===o?' sel':''),()=>{S.a[i]=o;save();draw()})));
 const nav=el('div',null,'row');
 const go=n=>{S.i=Math.min(N-1,Math.max(0,n));save();draw();scrollTo(0,0)};
 nav.append(el('button','← Anterior',null,()=>go(i-1)),el('button',S.mk[i]?'Quitar marca':'Marcar para revisar',null,()=>{S.mk[i]=!S.mk[i];save();draw()}),el('button','Siguiente →',null,()=>go(i+1)));
 const map=el('div',null,'map');
 S.ids.forEach((_,n)=>map.append(el('button',n+1,(S.a[n]!=null?'ans ':'')+(S.mk[n]?'mk':''),()=>go(n))));
 const fin=el('button','Terminar y calificar',null,()=>{if(fin.dataset.ok){S.done=true;record(true);draw();scrollTo(0,0)}else{fin.dataset.ok=1;fin.textContent='Toca otra vez para confirmar ('+(N-Object.keys(S.a).length)+' sin responder)'}});
 $.replaceChildren(h,c,nav,el('h3','Mapa'),map,el('p'),fin);
}
function result(){
 record(true);
 let n=0;const by={};S.ids.forEach((qi,i)=>{const q=Q[qi],b=by[q.m]||(by[q.m]=[0,0]);b[1]++;if(S.a[i]===q.c){b[0]++;n++}});
 $.replaceChildren(el('h1','Resultado: '+n+' de '+S.ids.length),table(Object.entries(by).map(([m,[g,x]])=>[m,g+' / '+x,Math.round(100*g/x)+' %'])),el('p'),el('button','Volver al inicio y ver puntos débiles',null,()=>{home();scrollTo(0,0)}),el('h2','Errores y sin responder'));
 S.ids.forEach((qi,i)=>{const q=Q[qi];if(S.a[i]===q.c)return;const d=el('div',null,'card');d.append(el('strong',(i+1)+'. '+q.m+' · '+q.g));if(q.p)d.append(el('p',q.p));d.append(el('p',q.t),el('p','Tu respuesta: '+(S.a[i]??'sin responder')),el('p','Correcta: '+q.c));$.append(d)});
}
setInterval(()=>{if(view==='home'&&!S?.ord)return;if(!U||!S||S.done||!S.ord)return;if(!left()){S.done=true;S.timeout=true;record(true);draw();return}const k=document.getElementById('clk');if(k)k.textContent=clock()},1000);
const last=read('simipn:usuario');
last?enter(last):login();
