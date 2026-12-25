/* Variantes difíciles sin límite, construidas sobre las preguntas avanzadas fijas. Cada una: {t, o:[correcta, 3 distractores], e: explicación} */
const HG=(()=>{
 const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),any=l=>l[r(0,l.length-1)];
 const num=n=>String(Math.round(n*1000)/1000).replace('-','−');
 const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{const d=gcd(a,b);return b/d===1?String(a/d):a/d+'/'+b/d};
 /* c correcta; w distractores (errores típicos); extra rellena si alguno coincide */
 const q=(t,c,w,extra,e)=>{const s=new Set([c]);for(const x of [...w,...extra])if(s.size<4)s.add(x);return {t,o:[...s],e}};
 const nq=(t,c,w,u,e)=>q(t,num(c)+u,w.filter(x=>x!==c&&x>0).map(x=>num(x)+u),[c+1,c+2,c+3,c+4].map(x=>num(x)+u),e);
 return {
 'Matemáticas':{
  '1.1.1':()=>{const k=r(2,3),b=r(1,3),a=[r(2,4)];for(let i=1;i<7;i++)a.push(k*a[i-1]+b);return nq(`En la sucesión ${a.slice(0,5).join(', ')}, … ¿cuál es el séptimo término?`,a[6],[a[5],k*a[5],a[6]-b-k],'',`Cada término es ${k} veces el anterior más ${b}: ${a[5]} y luego ${a[6]}.`)},
  '1.5.1':()=>{const [a,b]=any([[4,6],[6,9],[6,8],[10,15],[3,4],[8,12],[5,6],[12,20]]),c=a*b/(b-a);return nq(`Un depósito se llena con una llave en ${a} h y se vacía por un desagüe en ${b} h. Si ambos se abren con el depósito vacío, ¿en cuántas horas se llena?`,c,[b-a,a*b/(a+b),(a+b)/2],' h',`Avance por hora: 1/${a} − 1/${b} = 1/${c}.`)},
  '2.1.3':()=>{const o=r(4,9),d=r(6,15),h=r(5,8),o2=o+r(1,4),h2=h+r(1,2),res=r(4,12),D=o2*h2*res/(o*h);if(!Number.isInteger(D))return HG['Matemáticas']['2.1.3']();return nq(`${o} obreros terminan una obra en ${D} días trabajando ${h} h diarias. ¿Cuántos días tardan ${o2} obreros trabajando ${h2} h diarias?`,res,[D*o2/o,Math.round(D*h/h2),Math.round(D*o/o2)],' días',`Horas-obrero: ${o}·${D}·${h} = ${o*D*h}; entre ${o2}·${h2} = ${o2*h2}.`)},
  '2.2.4':()=>{const a=r(2,7),b=r(1,6),s=a+b,p=a*b,c=a**3+b**3;return nq(`Si a + b = ${s} y ab = ${p}, ¿cuánto vale a³ + b³?`,c,[s**3,s**3-p*s,s**3-3*p],'',`(a+b)³ − 3ab(a+b) = ${s**3} − ${3*p*s}.`)},
  '2.3.4':()=>{const g=r(8,30),c=r(5,25),n=g+c,p=2*g+4*c;return nq(`En una granja hay gallinas y conejos: ${n} cabezas y ${p} patas. ¿Cuántos conejos hay?`,c,[g,p/4,n/2],'',`g + c = ${n} y 2g + 4c = ${p}, así 2c = ${p-2*n}.`)},
  '5.2.5':()=>{const L=r(5,25)*4,A=L*L/8;return nq(`Con ${L} m de cerca se encierra un terreno rectangular junto a un muro (ese lado no lleva cerca). ¿Cuál es el área máxima?`,A,[L*L/16,L*L/4,L*L/9|0],' m²',`A = x(${L} − 2x), máximo en x = ${L/4}.`)},
  '7.1.2':()=>{const C=(n,k)=>k?C(n-1,k-1)*n/k:1,m=r(4,7),h=r(3,6),v=Math.round(C(m,2)*h+C(m,3));return nq(`¿De cuántas formas se puede elegir un comité de 3 entre ${m} mujeres y ${h} hombres si debe haber al menos 2 mujeres?`,v,[C(m+h,3),C(m,2)*h,C(m,2)*(m+h-2)].map(Math.round),'',`C(${m},2)·C(${h},1) + C(${m},3).`)},
  '7.1.6':()=>{const a=r(3,8),b=r(2,7),n=a+b;return q(`De una urna con ${a} bolas rojas y ${b} azules se sacan dos sin reemplazo. ¿Probabilidad de que ambas sean rojas?`,frac(a*(a-1),n*(n-1)),[frac(a*a,n*n),frac(a,n),frac(a-1,n-1)],[frac(a,n*n),frac(b*(b-1),n*(n-1)),frac(1,n)],`(${a}/${n})·(${a-1}/${n-1}).`)},
  '7.1.8':()=>{const pa=any([50,60,70,80]),pb=100-pa,da=r(1,4),db=da+r(1,4),x=pa*da,y=pb*db;return q(`La máquina A produce ${pa} % de las piezas con ${da} % de defectos y la B ${pb} % con ${db} %. Si una pieza es defectuosa, ¿probabilidad de que venga de B?`,frac(y,x+y),[frac(pb,100),frac(db,da+db),frac(x,x+y)],[frac(y,10000),frac(y,x),'1/2','1/3'],`${y/10000} / (${x/10000} + ${y/10000}).`)},
 },
 'Física':{
  '1.5.6':()=>{const mu=any([.1,.2,.25,.3,.5]),a=10*(.6-mu*.8);return nq(`Un bloque baja por un plano inclinado de 37° con μ = ${mu} (g = 10, sen 37° = 0.6, cos 37° = 0.8). ¿Su aceleración en m/s²?`,a,[6,6+8*mu,10*(.8-mu*.6)],' m/s²',`a = g(sen θ − μ cos θ) = 10(0.6 − ${num(mu*.8)}).`)},
  '1.5.8':()=>{const m2=r(1,4),m1=m2*r(1,3),v=(m1+m2)/gcd(m1,m2)*r(1,3),V=m1*v/(m1+m2),K=m1*v*v/2,k=(m1+m2)*V*V/2;return nq(`Un cuerpo de ${m1} kg a ${v} m/s choca y se queda unido a otro de ${m2} kg en reposo. ¿Cuánta energía cinética se pierde?`,K-k,[K,k,(K-k)*2],' J',`v final = ${num(V)} m/s. Antes ${num(K)} J, después ${num(k)} J.`)},
  '1.9.6':()=>{const [a,b]=any([[6,3],[12,4],[12,6],[20,5]]),p=a*b/(a+b),R=any([1,2,3,4,5,7,8,9].filter(x=>x!==a&&x!==b)),I=r(1,4),V=I*(p+R),ib=I*p/b;return q(`Dos resistores de ${a} Ω y ${b} Ω en paralelo se conectan en serie con uno de ${R} Ω a una fuente de ${V} V. ¿Qué corriente pasa por el de ${b} Ω?`,frac(I*a,a+b)+' A',[I+' A',frac(I*b,a+b)+' A',frac(V,b)+' A'],[frac(I,2)+' A',2*I+' A',3*I+' A'],`Resistencia total ${num(p+R)} Ω, I = ${I} A; el paralelo tiene ${num(I*p)} V, así ${num(ib)} A.`)},
 },
 'Química':{
  '3.2.1':()=>{const [p1,p2]=any([[2,3],[1,2],[3,4],[4,2]]),V=r(2,6)*p2,t=any([200,300,400]),t2=t*any([1.5,2,3]),v2=p1*V*t2/(t*p2);return nq(`Un gas ocupa ${V} L a ${p1} atm y ${t} K. ¿Qué volumen ocupará a ${p2} atm y ${t2} K?`,v2,[V*p1/p2,V*t2/t,V*p2*t2/(p1*t)],' L',`V₂ = P₁V₁T₂ / (T₁P₂).`)},
  '4.1.7':()=>{const b=r(150,300),x=r(60,200),a=b+x;return q(`La reacción A → C tiene ΔH = −${a} kJ y B → C tiene ΔH = −${b} kJ. ¿Cuál es el ΔH de A → B?`,`−${x} kJ`,[`−${a+b} kJ`,`+${x} kJ`,`+${a+b} kJ`],[],`Se invierte la segunda: −${a} + ${b}.`)},
 },
 };
})();
