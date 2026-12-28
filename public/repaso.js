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
 'Matemáticas|1.1.1':['Aritmética: aₙ = a₁ + (n − 1)d','Suma aritmética: Sₙ = n(a₁ + aₙ)/2','Geométrica: aₙ = a₁·rⁿ⁻¹','Suma geométrica: Sₙ = a₁(rⁿ − 1)/(r − 1), con r ≠ 1'],
 'Matemáticas|1.3.1':['Rectángulo: A = b·h · Triángulo: A = b·h/2','Trapecio: A = (B + b)h/2 · Rombo: A = D·d/2','Cubo: V = a³ · Prisma y cilindro: V = área de la base × h','Pirámide y cono: V = área de la base × h / 3','Esfera: V = 4πr³/3 · A = 4πr²'],
 'Matemáticas|2.1.3':['a/b = c/d → a·d = b·c','Directa: y = kx · Inversa: x·y = k'],
 'Matemáticas|2.2.2':['a/b + c/d = (ad + bc)/bd','a/b · c/d = ac/bd · (a/b)/(c/d) = ad/bc'],
 'Matemáticas|2.2.3':['aᵐ·aⁿ = aᵐ⁺ⁿ · aᵐ/aⁿ = aᵐ⁻ⁿ · (aᵐ)ⁿ = aᵐⁿ','a⁰ = 1 (a ≠ 0) · a⁻ⁿ = 1/aⁿ','La raíz n-ésima de aᵐ es a^(m/n)','√(ab) = √a·√b, con a, b ≥ 0'],
 'Matemáticas|2.2.4':['(a ± b)² = a² ± 2ab + b²','(a + b)(a − b) = a² − b²','(a ± b)³ = a³ ± 3a²b + 3ab² ± b³','(x + a)(x + b) = x² + (a + b)x + ab'],
 'Matemáticas|2.2.5':['a² − b² = (a + b)(a − b)','a² ± 2ab + b² = (a ± b)²','a³ ± b³ = (a ± b)(a² ∓ ab + b²)'],
 'Matemáticas|2.3.3':['ax + b = 0 → x = −b/a'],
 'Matemáticas|2.3.4':['ax + by = c, dx + ey = f','x = (ce − bf)/(ae − bd) · y = (af − cd)/(ae − bd)'],
 'Matemáticas|2.4.1':['y = ax² + bx + c: vértice en x = −b/(2a)','y = a(x − h)² + k: vértice (h, k)','a > 0 abre hacia arriba · a < 0 hacia abajo'],
 'Matemáticas|2.4.2':['x = (−b ± √(b² − 4ac)) / 2a','Discriminante b² − 4ac: > 0 dos raíces reales · = 0 una · < 0 ninguna real','Suma de raíces = −b/a · producto = c/a'],
 'Matemáticas|3.1.2':['180° = π radianes','Complementarios suman 90° · suplementarios 180°'],
 'Matemáticas|3.2.2':['Ángulos interiores: 180°','Pitágoras: c² = a² + b²','A = b·h/2 · Herón: A = √(s(s − a)(s − b)(s − c)), s = semiperímetro'],
 'Matemáticas|3.2.3':['Suma de ángulos interiores: (n − 2)·180°','Diagonales: n(n − 3)/2','Polígono regular: A = perímetro × apotema / 2'],
 'Matemáticas|3.2.4':['C = 2πr · A = πr²','Arco = rθ · Sector = r²θ/2 (θ en radianes)','Ángulo inscrito = mitad del ángulo central'],
 'Matemáticas|3.3.2':['sen²θ + cos²θ = 1','1 + tan²θ = sec²θ · 1 + cot²θ = csc²θ','sen 2θ = 2 sen θ cos θ · cos 2θ = cos²θ − sen²θ','sen(a ± b) = sen a cos b ± cos a sen b','cos(a ± b) = cos a cos b ∓ sen a sen b'],
 'Matemáticas|3.3.3':['sen = opuesto / hipotenusa','cos = adyacente / hipotenusa','tan = opuesto / adyacente','30°: sen 1/2, cos √3/2 · 45°: sen = cos = √2/2 · 60°: sen √3/2, cos 1/2','Ley de senos: a/sen A = b/sen B = c/sen C','Ley de cosenos: c² = a² + b² − 2ab cos C'],
 'Matemáticas|4.1.1':['Distancia: d = √((x₂ − x₁)² + (y₂ − y₁)²)','Punto medio: ((x₁ + x₂)/2, (y₁ + y₂)/2)'],
 'Matemáticas|4.1.2':['m = (y₂ − y₁) / (x₂ − x₁) = tan θ','y − y₁ = m(x − x₁) · y = mx + b','Paralelas: m₁ = m₂ · Perpendiculares: m₁·m₂ = −1','Distancia de un punto a Ax + By + C = 0: abs(Ax₀ + By₀ + C)/√(A² + B²)'],
 'Matemáticas|4.2.1':['(x − h)² + (y − k)² = r²','General: x² + y² + Dx + Ey + F = 0, centro (−D/2, −E/2)'],
 'Matemáticas|4.2.2':['(x − h)² = 4p(y − k): foco (h, k + p), directriz y = k − p','(y − k)² = 4p(x − h): foco (h + p, k), directriz x = h − p','Lado recto = abs(4p)'],
 'Matemáticas|4.2.3':['x²/a² + y²/b² = 1, a > b','c² = a² − b² · e = c/a < 1','Eje mayor 2a · lado recto 2b²/a'],
 'Matemáticas|4.2.4':['x²/a² − y²/b² = 1','c² = a² + b² · e = c/a > 1','Asíntotas: y = ±(b/a)x'],
 'Matemáticas|4.3.1':['x = r cos θ · y = r sen θ','r = √(x² + y²) · tan θ = y/x (cuida el cuadrante)'],
 'Matemáticas|5.1.1':['Dominio: denominador ≠ 0 · radicando de raíz par ≥ 0 · argumento de logaritmo > 0'],
 'Matemáticas|5.1.2':['Al multiplicar o dividir por un número negativo, se invierte la desigualdad','abs x < a → −a < x < a · abs x > a → x > a o x < −a'],
 'Matemáticas|5.1.4':['El límite de una suma, producto o cociente es la suma, producto o cociente de los límites','En el cociente, el límite de abajo no puede ser 0','Límite de sen x / x cuando x → 0 es 1','0/0: factoriza o racionaliza antes de sustituir'],
 'Matemáticas|5.1.5':['x → ∞ en un cociente de polinomios:','grado de arriba menor → 0 · igual → cociente de coeficientes principales · mayor → ±∞'],
 'Matemáticas|5.1.6':['Continua en a: f(a) existe, existe el límite en a y ambos son iguales'],
 'Matemáticas|5.2.1':['f′(x) = límite, con h → 0, de (f(x + h) − f(x))/h'],
 'Matemáticas|5.2.2':['f′(a) es la pendiente de la tangente en x = a','Recta tangente: y − f(a) = f′(a)(x − a)'],
 'Matemáticas|5.2.3':['(xⁿ)′ = n·xⁿ⁻¹ · (constante)′ = 0','(sen x)′ = cos x · (cos x)′ = −sen x · (tan x)′ = sec²x','(eˣ)′ = eˣ · (aˣ)′ = aˣ ln a · (ln x)′ = 1/x','(uv)′ = u′v + uv′ · (u/v)′ = (u′v − uv′)/v²'],
 'Matemáticas|5.2.4':['[f(g(x))]′ = f′(g(x))·g′(x)'],
 'Matemáticas|5.2.5':['Puntos críticos: f′(x) = 0 o no existe','f″ > 0: mínimo · f″ < 0: máximo','Inflexión: f″ cambia de signo'],
 'Matemáticas|6.1.3':['∫xⁿ dx = xⁿ⁺¹/(n+1) + C, con n ≠ −1','∫dx/x = ln(abs x) + C · ∫eˣ dx = eˣ + C','∫sen x dx = −cos x + C · ∫cos x dx = sen x + C','∫sec²x dx = tan x + C · ∫dx/(1 + x²) = arctan x + C'],
 'Matemáticas|6.2.1':['u = g(x), du = g′(x)dx → ∫f(g(x))g′(x)dx = ∫f(u)du'],
 'Matemáticas|6.2.2':['∫u dv = uv − ∫v du'],
 'Matemáticas|6.2.3':['√(a² − x²) → x = a sen θ','√(a² + x²) → x = a tan θ','√(x² − a²) → x = a sec θ'],
 'Matemáticas|6.2.4':['(px + q)/((x − a)(x − b)) = A/(x − a) + B/(x − b)','Factor repetido (x − a)²: A/(x − a) + B/(x − a)²'],
 'Matemáticas|6.3.1':['∫ de a a b de f(x) dx = F(b) − F(a), con F′ = f'],
 'Matemáticas|6.3.2':['Área entre curvas: ∫ de a a b de (la de arriba − la de abajo) dx'],
 'Matemáticas|6.3.3':['L = ∫ de a a b de √(1 + (f′(x))²) dx'],
 'Matemáticas|7.1.1':['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)'],
 'Matemáticas|7.1.2':['nPr = n! / (n − r)!','nCr = n! / (r!(n − r)!)','Con elementos repetidos: n! / (a!·b!·…)','Principio multiplicativo: m·n maneras'],
 'Matemáticas|7.1.4':['P(A) = casos favorables / casos posibles','P(no A) = 1 − P(A)','P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'],
 'Matemáticas|7.1.6':['P(A dado B) = P(A ∩ B) / P(B)'],
 'Matemáticas|7.1.7':['Independientes: P(A ∩ B) = P(A)·P(B)','Dependientes: P(A ∩ B) = P(A)·P(B dado A)'],
 'Matemáticas|7.1.8':['P(A dado B) = P(B dado A)·P(A) / P(B)'],
 'Matemáticas|7.2.1':['Frecuencia relativa = f / n · porcentaje = 100·f / n'],
 'Matemáticas|7.2.4':['media = suma / número de datos','mediana = dato central ya ordenado','moda = dato más repetido'],
 'Matemáticas|7.2.5':['Cuartiles, deciles y percentiles parten los datos ordenados en 4, 10 y 100 partes','Posición del percentil k ≈ k(n + 1)/100'],
 'Matemáticas|7.2.6':['Rango = máximo − mínimo','Varianza poblacional: σ² = suma de (x − media)² / n (muestral: entre n − 1)','Desviación estándar: σ = √σ²'],
 'Física|1.1.1':['Error absoluto = abs(medido − real)','Error relativo = error absoluto / real · porcentual = ×100'],
 'Física|1.2.3':['Vx = V cos θ · Vy = V sen θ','V = √(Vx² + Vy²) · tan θ = Vy/Vx'],
 'Física|1.3.3':['Equilibrio: ΣF = 0 y Στ = 0','Torca: τ = F·d·sen θ'],
 'Física|1.3.4':['x del centro de masa = (m₁x₁ + m₂x₂ + …)/(m₁ + m₂ + …)'],
 'Física|1.4.1':['v = v₀ + at','d = v₀t + at²/2','v² = v₀² + 2ad · d = (v₀ + v)t/2','Caída libre desde el reposo: v = gt · h = gt²/2'],
 'Física|1.4.2':['Tiro parabólico: x = v₀ cos θ·t · y = v₀ sen θ·t − gt²/2','Alcance = v₀² sen 2θ / g · altura máxima = v₀² sen²θ / 2g','Circular: v = ωr · ω = 2π/T = 2πf · aᶜ = v²/r'],
 'Física|1.5.2':['F = m·a · peso: w = m·g','Plano inclinado: paralela = mg sen θ · normal = mg cos θ'],
 'Física|1.5.6':['f = μ·N (estático máximo: μₑN)'],
 'Física|1.5.7':['F = G·m₁m₂/r², G = 6.67×10⁻¹¹ N·m²/kg²','g = G·M/r²'],
 'Física|1.5.9':['W = F·d·cos θ','P = W / t'],
 'Física|1.5.10':['P = F·v'],
 'Física|1.5.11':['Palanca: F₁·d₁ = F₂·d₂','Ventaja mecánica = carga / fuerza aplicada'],
 'Física|1.5.12':['Ec = mv²/2','Ep = mgh · elástica: kx²/2'],
 'Física|1.5.14':['W neto = ΔEc'],
 'Física|1.5.15':['Sin fricción: Ec₁ + Ep₁ = Ec₂ + Ep₂'],
 'Física|1.5.16':['p = m·v · impulso J = F·Δt = Δp','Choque: m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′','Perfectamente inelástico: quedan unidos con una sola velocidad'],
 'Física|1.6.2':['ρ = m / V · peso específico = ρg','Densidad relativa = ρ / ρ del agua (1000 kg/m³)'],
 'Física|1.6.6':['F = k·x'],
 'Física|1.6.7':['Esfuerzo = F/A · deformación = ΔL/L','Módulo de Young: Y = esfuerzo / deformación'],
 'Física|1.6.8':['Rigidez: S = esfuerzo cortante / deformación angular'],
 'Física|1.6.9':['Volumétrico: B = −ΔP / (ΔV/V)'],
 'Física|1.6.12':['P = P₀ + ρgh'],
 'Física|1.6.13':['1 atm = 101 325 Pa = 760 mmHg','P absoluta = P atmosférica + P manométrica'],
 'Física|1.6.14':['P = F/A · P = ρgh'],
 'Física|1.6.15':['Pascal: F₁/A₁ = F₂/A₂','Empuje = ρ(líquido)·V(sumergido)·g'],
 'Física|1.6.19':['A₁v₁ = A₂v₂','Gasto: Q = A·v = volumen / tiempo · gasto masa = ρQ'],
 'Física|1.6.20':['P + ρv²/2 + ρgh = constante'],
 'Física|1.6.21':['v = √(2gh)'],
 'Física|1.7.1':['K = °C + 273','°F = 1.8·°C + 32'],
 'Física|1.7.2':['ΔL = α·L₀·ΔT','Superficial: β ≈ 2α · volumétrica: γ ≈ 3α'],
 'Física|1.7.3':['Q = m·c·ΔT','1 cal = 4.186 J · c del agua = 1 cal/(g·°C)'],
 'Física|1.7.4':['Sistema aislado: calor cedido = calor ganado'],
 'Física|1.7.6':['Q = m·L'],
 'Física|1.7.8':['ΔU = Q − W (W hecho por el gas)','Eficiencia: η = W/Q caliente = 1 − Q frío/Q caliente','Carnot: η = 1 − T fría/T caliente (kelvin)'],
 'Física|1.8.8':['E = F / q  (F = qE)'],
 'Física|1.8.10':['F = k·q₁q₂ / r², k = 9×10⁹ N·m²/C²'],
 'Física|1.8.11':['E = k·q / r²','Perpendiculares: E = √(E₁² + E₂²)'],
 'Física|1.8.12':['Φ = E·A·cos θ'],
 'Física|1.8.14':['Flujo por una superficie cerrada = q encerrada / ε₀'],
 'Física|1.8.15':['V = k·q / r · U = k·q₁q₂ / r','W = q·ΔV · campo uniforme: ΔV = E·d'],
 'Física|1.8.16':['C = Q / V · energía = CV²/2','Paralelo: C = C₁ + C₂ · Serie: 1/C = 1/C₁ + 1/C₂'],
 'Física|1.9.1':['I = Q / t · densidad de corriente J = I / A'],
 'Física|1.9.3':['Conductancia G = 1/R · conductividad σ = 1/ρ'],
 'Física|1.9.4':['R = ρ·L / A'],
 'Física|1.9.5':['R = R₀(1 + α·ΔT)'],
 'Física|1.9.6':['V = I·R'],
 'Física|1.9.7':['V = I·R','I = V / R','R = V / I'],
 'Física|1.9.8':['P = V·I = I²R = V²/R','Energía = P·t · Joule: calor en cal = 0.24·I²Rt'],
 'Física|1.9.9':['η = potencia útil / potencia consumida'],
 'Física|1.9.10':['Serie: R = R₁ + R₂ (misma corriente)','Paralelo: 1/R = 1/R₁ + 1/R₂ (mismo voltaje)'],
 'Física|1.9.11':['Nodo: suma de corrientes que entran = suma de las que salen','Malla: la suma de voltajes es 0'],
 'Física|1.10.4':['Pilas en serie: se suman los voltajes','Iguales en paralelo: mismo voltaje, más carga disponible'],
 'Física|1.11.11':['Φ = B·A·cos θ'],
 'Física|1.11.14':['Alambre recto: B = μ₀I/(2πr), μ₀ = 4π×10⁻⁷ T·m/A','Centro de una espira: B = μ₀I/(2r) · solenoide: B = μ₀NI/L'],
 'Física|1.11.19':['F = q·v·B·sen θ · sobre un alambre: F = I·L·B·sen θ','F total = q(E + v × B)'],
 'Física|1.11.21':['Fuerza magnetomotriz = N·I = flujo × reluctancia'],
 'Física|1.11.23':['ε = −N·ΔΦ / Δt'],
 'Física|1.11.26':['V₁/V₂ = N₁/N₂ · ideal: V₁I₁ = V₂I₂'],
 'Física|1.12.1':['v = λ·f','T = 1 / f'],
 'Física|1.12.5':['n = c / v · Snell: n₁ sen θ₁ = n₂ sen θ₂','Reflexión: ángulo incidente = ángulo reflejado'],
 'Física|1.12.10':['En el aire: v ≈ 331 + 0.6·T (m/s, T en °C)'],
 'Física|1.12.11':['Nivel sonoro: β = 10·log(I/I₀) dB, I₀ = 10⁻¹² W/m²'],
 'Física|1.12.14':['f′ = f·(v ± v del observador)/(v ∓ v de la fuente)','Arriba: al acercarse · abajo: al alejarse'],
 'Física|1.12.15':['Iluminancia: E = I / d²'],
 'Física|1.12.16':['1/f = 1/p + 1/q','M = −q / p','q > 0: imagen real e invertida · q < 0: virtual y derecha'],
 'Química|1.2.3':['A = Z + número de neutrones','Masa atómica = suma de (masa del isótopo × abundancia)'],
 'Química|1.2.7':['n = 1, 2, 3… · l de 0 a n − 1 · m de −l a l · s = ±1/2','Electrones por nivel: 2n² · por subnivel: s 2, p 6, d 10, f 14'],
 'Química|1.5.1':['Elemento libre: 0 · H: +1 (−1 en hidruros metálicos) · O: −2 (−1 en peróxidos)','La suma en un compuesto es 0; en un ion, su carga'],
 'Química|2.1.6':['Oxidación: pierde electrones (sube el número) · es el agente reductor','Reducción: gana electrones (baja el número) · es el agente oxidante'],
 'Química|2.2.1':['n = masa / masa molar','1 mol = 6.022×10²³ partículas'],
 'Química|2.2.3':['% de un elemento = 100 × (masa del elemento en 1 mol) / masa molar','Fórmula molecular = (empírica)×k, k = masa molar / masa empírica'],
 'Química|2.2.5':['Rendimiento = 100 × obtenido / teórico'],
 'Química|2.2.6':['Pureza = 100 × masa de sustancia pura / masa de la muestra'],
 'Química|2.4.1':['Alcanos: CₙH₂ₙ₊₂ · cicloalcanos: CₙH₂ₙ'],
 'Química|2.4.2':['Alquenos (un doble enlace): CₙH₂ₙ'],
 'Química|2.4.3':['Alquinos (un triple enlace): CₙH₂ₙ₋₂'],
 'Química|3.2.1':['1 atm = 760 mmHg = 101.3 kPa','K = °C + 273 · 1 L = 1000 mL = 1 dm³'],
 'Química|3.2.2':['Volumen molar (0 °C, 1 atm): 22.4 L/mol','n = V/22.4 en condiciones normales'],
 'Química|3.2.4':['PV = nRT, R = 0.082 L·atm/(mol·K)','P₁V₁/T₁ = P₂V₂/T₂ (T en kelvin)','Boyle: P₁V₁ = P₂V₂ · Charles: V₁/T₁ = V₂/T₂ · Gay-Lussac: P₁/T₁ = P₂/T₂','Densidad de un gas: d = PM/(RT)'],
 'Química|3.3.1':['M = moles de soluto / litros de disolución','molalidad = moles de soluto / kg de disolvente','% en masa = 100 × masa de soluto / masa de disolución','Normalidad = equivalentes / litros'],
 'Química|3.3.3':['Peso equivalente = masa molar / número de H⁺, OH⁻ o electrones intercambiados'],
 'Química|3.3.4':['C₁V₁ = C₂V₂','Titulación: N₁V₁ = N₂V₂'],
 'Química|3.4.3':['Q = I·t · 1 F = 96 500 C por mol de electrones'],
 'Química|3.4.5':['m = M·I·t / (z·F), z = electrones por ion','Pila: E = E(cátodo) − E(ánodo); espontánea si E > 0'],
 'Química|4.1.3':['q = m·c·ΔT'],
 'Química|4.1.4':['ΔH = ΣΔHf(productos) − ΣΔHf(reactivos)','ΔH < 0: exotérmica · ΔH > 0: endotérmica'],
 'Química|4.1.7':['Hess: ΔH total = suma de los ΔH de los pasos','Al invertir una reacción cambia el signo; al multiplicarla, se multiplica ΔH'],
 'Química|4.2.2':['Rapidez = cambio de concentración / tiempo, dividido entre el coeficiente'],
 'Química|4.2.6':['rapidez = k[A]ᵐ[B]ⁿ (m y n se obtienen experimentalmente)'],
 'Química|4.2.8':['aA + bB ⇌ cC + dD: Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)','No entran sólidos ni líquidos puros'],
 'Química|4.3.3':['Kw = [H⁺][OH⁻] = 10⁻¹⁴ a 25 °C'],
 'Química|4.3.5':['pH = −log[H⁺]','pH + pOH = 14'],
 'Química|4.3.6':['pH = −log[H⁺] · pOH = −log[OH⁻]','pH + pOH = 14','Ácido débil: Ka = [H⁺][A⁻]/[HA] · [H⁺] ≈ √(Ka·C)','Ba(OH)₂ aporta 2 OH⁻ por fórmula'],
 'Química|4.3.8':['Punto de equivalencia: moles de H⁺ = moles de OH⁻'],
 'Química|4.3.10':['pH = pKa + log([base]/[ácido])']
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
 /* las demás, por materia y en el orden del temario */
 const rest=SUBJECTS.flatMap(m=>{
  const keys=Object.keys(FORMULAS).filter(k=>k.startsWith(m+'|')&&!by.has(k)).sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
  if(!keys.length)return [];
  const head=el('h3',null,'anchor');head.id='f-'+SUBJECTS.indexOf(m);head.append(subject(m));
  return [head,...keys.map(k=>formulaCard(m,k.split('|')[1],[]))];
 });
 const nav=el('nav',null,'jump');nav.setAttribute('aria-label','Materias del formulario');
 rest.filter(e=>e.tagName==='H3').forEach(h=>nav.append(el('button',h.textContent,null,()=>h.scrollIntoView())));
 $.replaceChildren(el('button','← Inicio',null,()=>goUp('#/',home)),el('h1','Formulario'),el('h2','Las que no te sabías ('+mine.length+')'),
  ...(mine.length?mine:[el('p','Marca «No me sabía la fórmula» al revisar un examen y aparecerá aquí.')]),el('h2','Todas las demás'),el('p','Matemáticas, Física y Química. Las otras materias del examen no usan fórmulas.'),nav,...rest);
}
