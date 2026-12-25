/* Explicaciones con Gemini dentro de la página. La API key vive en el servidor (/api/ai). */
const chats=new Map(); // por pregunta o reporte: sobrevive a volver a dibujar la pantalla

/* Markdown básico armado con nodos: el texto de la IA nunca se interpreta como HTML */
function inline(node,text){
 text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).forEach(t=>{
  if(!t)return;
  if(t.startsWith('**')&&t.endsWith('**')&&t.length>4)node.append(el('strong',t.slice(2,-2)));
  else if(t.startsWith('`')&&t.endsWith('`')&&t.length>2)node.append(el('code',t.slice(1,-1)));
  else node.append(t);
 });
 return node;
}
function markdown(text){
 const out=el('div',null,'md');let list=null,code=null;
 text.split('\n').forEach(line=>{
  if(line.trim().startsWith('```')){code=code?null:out.appendChild(el('pre'));list=null;return}
  if(code){code.textContent+=line+'\n';return}
  const h=line.match(/^#{1,6}\s+(.*)/),b=line.match(/^\s*[-*]\s+(.*)/),n=line.match(/^\s*(\d+)[.)]\s+(.*)/);
  if(b||n){
   const tag=b?'UL':'OL';
   if(list?.tagName!==tag){list=out.appendChild(el(tag.toLowerCase()));if(n)list.start=Number(n[1])}
   list.append(inline(el('li'),b?b[1]:n[2]));return;
  }
  if(!line.trim())return;
  list=null;out.append(inline(el(h?'h4':'p'),h?h[1]:line));
 });
 return out;
}
/* Las conversaciones se guardan en este dispositivo (las 100 más recientes) */
const savedChats=()=>read(key('gemini'))||[];
/* marcar la causa del error o reportar no cambia la conversación que le toca */
const chatKey=prompt=>hid(prompt.split('\n').filter(l=>!/^(\*\*Causa de mi error|- error_cause|- reported)/.test(l)).join('\n'));
function remember(chat){
 write(chat.store,[[chat.hash,chat.msgs],...(read(chat.store)||[]).filter(x=>x[0]!==chat.hash)].slice(0,100));
}
const MISTAKE='¿En qué me equivoqué?';
async function ask(chat,text){
 chat.msgs.push({role:'user',text});chat.busy=true;chat.error='';chat.paint();
 try{chat.msgs.push({role:'model',text:(await api('/api/ai',{messages:chat.msgs,deep:chat.deep})).text});remember(chat)}
 catch(e){chat.retry=chat.msgs.pop().text;chat.error=e.message}
 chat.busy=false;chat.paint();
}
/* Una pregunta: primero la resolución, que se guarda para todos; lo personal se pide aparte */
async function solve(chat,fresh){
 const q=chat.q;chat.busy=true;chat.error='';chat.paint();
 try{
  const {text}=await api('/api/ai',{solve:{m:q.m,p:q.p,t:q.t,o:q.o,c:q.c},fresh});
  chat.msgs=[{role:'user',text:chat.make()},{role:'model',text}];remember(chat);
 }catch(e){chat.error=e.message}
 chat.busy=false;chat.paint();
}
/* Botón que pide la explicación y luego permite seguir preguntando */
/* deep: análisis de varias preguntas, usa primero el modelo pesado */
function aiBox(label,make,deep,q){
 const prompt=make(),box=el('div',null,'ai');
 const hash=chatKey(prompt),stored=savedChats().find(x=>x[0]===hash);
 const chat=chats.get(U.id+'|'+hash)||{msgs:stored?stored[1]:[],busy:false,error:'',retry:''};chats.set(U.id+'|'+hash,chat);
 chat.q=q?.o&&q.c!=null&&q.o.includes(q.c)?q:null;chat.make=make;
 chat.deep=!!deep;chat.hash=hash;chat.store=key('gemini');
 chat.paint=()=>{
  box.replaceChildren();
  chat.msgs.slice(1).forEach(m=>box.append(m.role==='user'?el('p',m.text,'mine'):markdown(m.text)));
  if(chat.busy){const w=el('p','Gemini está pensando…','wait');w.setAttribute('role','status');box.append(w);return}
  if(chat.error){const e=el('p',chat.error,'err');e.setAttribute('role','alert');box.append(e)}
  if(!chat.msgs.length){box.append(el('button',chat.error?'Reintentar':label,'ask',()=>chat.q?solve(chat):ask(chat,make())));return}
  if(chat.q){
   const tools=el('div',null,'row');
   if(!chat.q.ok&&chat.q.resp!=null&&!chat.msgs.some(m=>m.text===MISTAKE))tools.append(el('button','¿En qué me equivoqué?',null,()=>{chat.msgs[0].text=chat.make();ask(chat,MISTAKE)}));
   tools.append(el('button','Volver a generar',null,()=>solve(chat,true)));box.append(tools);
  }
  const form=el('form',null,'row'),input=el('input'),send=el('button','Preguntar');
  input.placeholder='Pregúntale algo más…';input.setAttribute('aria-label','Tu pregunta para Gemini');input.maxLength=2000;input.required=true;send.type='submit';
  if(chat.error)input.value=chat.retry;
  form.onsubmit=e=>{e.preventDefault();ask(chat,input.value.trim())};
  form.append(input,send);box.append(form);
 };
 chat.paint();return box;
}
/* Una sola pregunta del historial o de la revisión */
const questionPrompt=x=>['Resuelve esta pregunta y di en qué me equivoqué, si fallé. Si hay causa de mi error, enfócate en ella. [descartada] = opciones que eliminé. Si la clave está mal, dilo.','',item(1,x),...(x.why?['**Causa de mi error:** '+causeText(x.why)]:[])].join('\n');
