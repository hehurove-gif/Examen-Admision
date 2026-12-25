/* Repaso espaciado y formulario. Todo sale del historial: no guarda nada aparte */
const STEPS=[1,3,7]; // días hasta el siguiente repaso
const dayOf=d=>new Date(d).toLocaleDateString('en-CA');
const plusDays=(at,n)=>{const d=new Date(at);d.setDate(d.getDate()+n);return dayOf(d)};
/* Una falla o una duda entra a la cola; sube de escalón al acertarla el día que toca o después */
function schedule(log){
 const map=new Map();
 [...log].sort((a,b)=>a.at<b.at?-1:1).forEach(l=>l.r.forEach(a=>{
  if(a.resp==null)return; // sin responder no cuenta
  const p=map.get(a.k);
  if(!a.ok||a.d)map.set(a.k,{a,step:0,due:plusDays(l.at,STEPS[0])});
  else if(p&&dayOf(l.at)>=p.due){
   if(p.step+1<STEPS.length)map.set(a.k,{a,step:p.step+1,due:plusDays(l.at,STEPS[p.step+1])});
   else map.delete(a.k);
  }
 }));
 return [...map.values()];
}
const dueToday=()=>schedule(H.log).filter(x=>x.due<=dayOf(Date.now())).sort((a,b)=>a.due<b.due?-1:1).map(x=>restore(x.a)).filter(q=>q.o&&q.c!=null);
function reviewButton(){
 const list=dueToday(),next=schedule(H.log).map(x=>x.due).filter(d=>d>dayOf(Date.now())).sort()[0];
 const n=Math.min(list.length,40);
 const text=n?'Repaso de hoy · '+n+(n===1?' pregunta':' preguntas'):'Repaso de hoy · nada pendiente'+(next?' (vuelve el '+new Date(next+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'short'})+')':'');
 const b=el('button',text,null,()=>retry('Repaso',list.slice(0,n),'',null));b.disabled=!n;return b;
}

/* Fórmulas por subtema (materia|clave del temario) */
const FORMULAS={
 'Matemáticas|2.2.4':['(a ± b)² = a² ± 2ab + b²','(a + b)(a − b) = a² − b²'],
 'Matemáticas|2.4.2':['x = (−b ± √(b² − 4ac)) / 2a'],
 'Matemáticas|3.3.2':['sen²θ + cos²θ = 1','1 + tan²θ = sec²θ'],
 'Matemáticas|3.3.3':['sen = opuesto / hipotenusa','cos = adyacente / hipotenusa','tan = opuesto / adyacente'],
 'Matemáticas|4.1.2':['m = (y₂ − y₁) / (x₂ − x₁)','y − y₁ = m(x − x₁)'],
 'Matemáticas|4.2.1':['(x − h)² + (y − k)² = r²'],
 'Matemáticas|5.2.3':['(xⁿ)′ = n·xⁿ⁻¹','(constante)′ = 0','(sen x)′ = cos x · (cos x)′ = −sen x','(eˣ)′ = eˣ · (ln x)′ = 1/x'],
 'Matemáticas|5.2.4':['[f(g(x))]′ = f′(g(x))·g′(x)'],
 'Matemáticas|6.1.3':['∫xⁿ dx = xⁿ⁺¹/(n+1) + C, con n ≠ −1','∫dx/x = ln(abs x) + C','∫eˣ dx = eˣ + C'],
 'Matemáticas|6.2.2':['∫u dv = uv − ∫v du'],
 'Matemáticas|6.2.3':['√(a² − x²) → x = a sen θ','√(a² + x²) → x = a tan θ','√(x² − a²) → x = a sec θ'],
 'Matemáticas|7.1.2':['nPr = n! / (n − r)!','nCr = n! / (r!(n − r)!)'],
 'Matemáticas|7.2.4':['media = suma / número de datos','mediana = dato central ya ordenado','moda = dato más repetido'],
 'Física|1.4.1':['v = v₀ + at','d = v₀t + at²/2','v² = v₀² + 2ad'],
 'Física|1.5.2':['F = m·a'],
 'Física|1.5.9':['W = F·d·cos θ','P = W / t'],
 'Física|1.5.12':['Ec = mv²/2','Ep = mgh'],
 'Física|1.6.2':['ρ = m / V'],
 'Física|1.6.6':['F = k·x'],
 'Física|1.6.12':['P = P₀ + ρgh'],
 'Física|1.6.14':['P = ρgh'],
 'Física|1.6.15':['F₁/A₁ = F₂/A₂','Empuje = ρ(líquido)·V(sumergido)·g'],
 'Física|1.6.19':['A₁v₁ = A₂v₂','Q = A·v = volumen / tiempo'],
 'Física|1.6.20':['P + ρv²/2 + ρgh = constante'],
 'Física|1.7.1':['K = °C + 273','°F = 1.8·°C + 32'],
 'Física|1.8.8':['E = F / q  (F = qE)'],
 'Física|1.8.10':['F = k·q₁q₂ / r², k = 9×10⁹ N·m²/C²'],
 'Física|1.8.11':['E = k·q / r²','Perpendiculares: E = √(E₁² + E₂²)'],
 'Física|1.8.16':['C = Q / V'],
 'Física|1.9.6':['V = I·R'],
 'Física|1.9.7':['V = I·R','I = V / R','R = V / I'],
 'Física|1.9.10':['Serie: R = R₁ + R₂','Paralelo: 1/R = 1/R₁ + 1/R₂'],
 'Física|1.11.23':['ε = −N·ΔΦ / Δt'],
 'Física|1.12.1':['v = λ·f','T = 1 / f'],
 'Física|1.12.16':['1/f = 1/p + 1/q','M = −q / p','q > 0: imagen real e invertida · q < 0: virtual y derecha'],
 'Química|3.2.4':['PV = nRT','P₁V₁/T₁ = P₂V₂/T₂ (T en kelvin)'],
 'Química|3.3.4':['C₁V₁ = C₂V₂'],
 'Química|4.2.8':['aA + bB ⇌ cC + dD: Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)','No entran sólidos ni líquidos puros'],
 'Química|4.3.5':['pH = −log[H⁺]','pH + pOH = 14'],
 'Química|4.3.6':['pH = −log[H⁺] · pOH = −log[OH⁻]','pH + pOH = 14','Ba(OH)₂ aporta 2 OH⁻ por fórmula']
};
/* Preguntas marcadas «No me sabía la fórmula» que aún no se aciertan sin duda */
function missingFormulas(){
 const map=new Map();
 [...H.log].sort((a,b)=>a.at<b.at?-1:1).forEach(l=>l.r.forEach(a=>{if(a.why==='formula')map.set(a.k,a);else if(a.ok&&!a.d)map.delete(a.k)}));
 return [...map.values()];
}
function formulaCard(m,g,questions){
 const d=el('details',null,'card flash'),sum=el('summary'),list=FORMULAS[m+'|'+g];
 sum.append(subject(m,label(m,g)),el('p',list?'¿Recuerdas la fórmula? Toca para verla.':'Toca para ver cómo se resuelve.'));
 d.append(sum,...(list||[]).map(f=>el('p',f,'formula')));
 questions.forEach(x=>d.append(el('p',x.t),el('p','Respuesta: '+x.c+(x.e?'. '+x.e:''))));
 return d;
}
function formulasView(){
 setUrl('#/formulario');view='formulas';
 const by=new Map();
 missingFormulas().forEach(a=>{const k=a.m+'|'+code(a.m,a.g);by.set(k,[...(by.get(k)||[]),restore(a)])});
 const mine=[...by].map(([k,q])=>formulaCard(...k.split('|'),q));
 const rest=Object.keys(FORMULAS).filter(k=>!by.has(k)).map(k=>formulaCard(...k.split('|'),[]));
 $.replaceChildren(el('button','← Inicio',null,()=>goUp('#/',home)),el('h1','Formulario'),el('h2','Las que no te sabías ('+mine.length+')'),
  ...(mine.length?mine:[el('p','Marca «No me sabía la fórmula» al revisar un examen y aparecerá aquí.')]),el('h2','Todas las demás'),...rest);
}
