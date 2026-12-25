/* Cada pantalla tiene su dirección (#/…): Atrás y Adelante del navegador se mueven dentro del simulador */
history.scrollRestoration='manual';
/* La llama cada pantalla al dibujarse; solo agrega una entrada si la dirección cambia */
function setUrl(hash){
 if(location.hash===hash)return;
 if(!location.hash){history.replaceState(null,'',hash);return}
 history.replaceState({...history.state,y:scrollY},'');
 history.pushState({from:location.hash},'',hash);
}
/* Botones «← …»: regresan en el historial si de ahí se venía; si no, abren la pantalla */
function goUp(hash,open){
 if(history.state?.from?.split('?')[0]===hash)history.back();
 else{open();scrollTo(0,0)}
}
/* Dibuja la pantalla que corresponde a la dirección actual */
function route(){
 const [path,query]=location.hash.slice(2).split('?'),[page,id]=path.split('/');
 picked=null;
 if(!U){history.replaceState(null,'','#/nombres');login();return}
 if(page==='cuenta')return account();
 if(page==='formulario')return formulasView();
 if(page==='preguntas'){
  const p=new URLSearchParams(query),m=p.get('m');
  acc.filter=['bad','blank','good','doubt','all'].includes(p.get('f'))?p.get('f'):'bad';
  acc.scope=TEMARIO[m]?{m,area:p.get('tema')||undefined,g:p.get('sub')||undefined}:null;
  return questionsView();
 }
 if(page==='historial'){
  const l=id&&H.log.find(x=>x.uid===id);
  if(l)return detail(l);
  /* si el historial aún no llega del servidor, se conserva la dirección y se reintenta al cargar */
  if(id&&!loaded){view='history';return}
  if(id)history.replaceState(history.state,'','#/historial');
  return history_();
 }
 if(page==='examen'&&S){view='';return draw()}
 history.replaceState(history.state,'','#/');home();
}
addEventListener('popstate',e=>{route();scrollTo(0,e.state?.y||0)});
