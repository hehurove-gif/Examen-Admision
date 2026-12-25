/* Progreso por día: aciertos y segundos por pregunta */
let progressOf='';
function byDay(subjectName){
 const map=new Map();
 [...H.log].sort((a,b)=>a.at<b.at?-1:1).forEach(l=>l.r.forEach(a=>{
  if(a.resp==null||subjectName&&a.m!==subjectName)return;
  const day=dayOf(l.at),d=map.get(day)||{day,ok:0,v:0,s:0,timed:0};
  d.v++;d.ok+=a.ok?1:0;if(a.s!=null){d.s+=a.s;d.timed++}map.set(day,d);
 }));
 return [...map.values()].slice(-30);
}
const shortDay=day=>new Date(day+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'short'});
/* points: [día, valor]; una sola serie por gráfica */
function lineChart(title,points,max,unit){
 const box=el('figure',null,'chart');box.append(el('figcaption',title));
 if(!points.length){box.append(el('p','Todavía no hay datos.'));return box}
 const NS='http://www.w3.org/2000/svg',W=320,H_=150,pad={l:34,r:14,t:18,b:22};
 const node=(tag,attrs,text)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!=null)e.textContent=text;return e};
 const x=i=>points.length===1?(pad.l+W-pad.r)/2:pad.l+i*(W-pad.l-pad.r)/(points.length-1),y=v=>pad.t+(1-v/max)*(H_-pad.t-pad.b);
 const svg=node('svg',{viewBox:'0 0 '+W+' '+H_,role:'img','aria-label':title+': '+points.map(([d,v])=>shortDay(d)+' '+v+unit).join(', ')});
 [0,max/2,max].forEach(v=>svg.append(node('line',{x1:pad.l,x2:W-pad.r,y1:y(v),y2:y(v),class:'grid'}),node('text',{x:pad.l-5,y:y(v)+3,'text-anchor':'end'},Math.round(v))));
 svg.append(node('polyline',{points:points.map(([,v],i)=>x(i)+','+y(v)).join(' '),class:'line'}));
 points.forEach(([d,v],i)=>{const c=node('circle',{cx:x(i),cy:y(v),r:4});c.append(node('title',{},shortDay(d)+': '+v+unit));svg.append(c)});
 const last=points.length-1;
 svg.append(node('text',{x:x(last),y:y(points[last][1])-8,'text-anchor':last?'end':'middle',class:'value'},points[last][1]+unit));
 [...new Set([0,last])].forEach(i=>svg.append(node('text',{x:x(i),y:H_-6,'text-anchor':!last?'middle':i?'end':'start'},shortDay(points[i][0]))));
 box.append(svg);return box;
}
function progress(){
 const box=el('div',null,'card');
 const draw=()=>{
  const days=byDay(progressOf),secs=days.filter(d=>d.timed).map(d=>[d.day,Math.round(d.s/d.timed)]);
  box.replaceChildren(
   select('Materia',progressOf,[['','Todas'],...SUBJECTS.map(m=>[m,m])],v=>{progressOf=v;draw()}),
   lineChart('Aciertos por día (%)',days.map(d=>[d.day,Math.round(100*d.ok/d.v)]),100,' %'),
   lineChart('Segundos por pregunta',secs,Math.max(10,Math.ceil(Math.max(0,...secs.map(p=>p[1]))/10)*10),' s'));
  if(days.length)box.append(table([['Día','Aciertos','Segundos'],...days.slice(-7).reverse().map(d=>[shortDay(d.day),d.ok+' / '+d.v,d.timed?String(Math.round(d.s/d.timed)):'—'])]));
 };
 draw();return box;
}
