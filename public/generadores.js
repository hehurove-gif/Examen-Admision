// Preguntas generadas con números aleatorios: {pregunta, correcta, 3 distractores}. No se agotan como el banco fijo.
const GEN = (() => {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const any = (list) => list[r(0, list.length - 1)];
  const sup = (n) => String(n).replace(/[-0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? '⁻');
  const sub = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const sg = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
  const coef = (n) => (Math.abs(n) === 1 ? sg(n).slice(0, -1) : sg(n)); // +x en vez de +1x
  const num = (n) => String(Math.round(n * 1000) / 1000).replace('-', '−');
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (a, b) => { const d = gcd(a, b); return b / d === 1 ? String(a / d) : `${a / d}/${b / d}`; };
  // Completa 3 distractores distintos; si faltan, usa valores cercanos
  const q = (t, c, wrong, e) => {
    const set = new Set([String(c)]);
    for (const w of wrong) if (set.size < 4) set.add(String(w));
    for (let k = 1; set.size < 4; k++) set.add(`${c} (${k + 1} veces)`);
    return { t, o: [...set], e };
  };
  const near = (t, c, extra = [], unit = '', e) => {
    const step = Math.max(1, Math.round(Math.abs(c) * 0.1));
    const w = [...extra, ...[c + step, c - step, c + 2 * step, c - 2 * step, c + 1, c - 1].sort(() => Math.random() - 0.5)];
    return q(t, num(c) + unit, w.filter((x) => x !== c).map((x) => num(x) + unit), e);
  };
  const rad = (k, n) => (n === 1 ? String(k) : k === 1 ? `√${n}` : `${k}√${n}`);

  return {
    'Matemáticas': {
      'Operaciones': () => any([
        () => { const a = r(3, 12), b = r(2, 9), c = r(2, 9), d = r(10, 20); return near(`¿Cuál es el valor de ${a} − ${b}[${c} − (${d} − ${c})] ÷ ${b}?`, a - (c - (d - c)), [a + (c - (d - c)), a - b], '', `Primero el paréntesis (${d - c}), luego el corchete (${c - (d - c)}) y la división; al final la resta.`); },
        () => { const a = r(2, 5), b = a + r(1, 4), c = r(2, 6), t = a * b * c * r(2, 9), left = t - t / a - (t - t / a) / b; return near(`Un presupuesto de $${t} se reparte así: 1/${a} en renta y, de lo que sobra, 1/${b} en transporte. ¿Cuánto queda?`, left, [t - t / a - t / b, t / b], '', `Tras la renta quedan ${t - t / a}; se quita 1/${b} de eso y quedan ${left}.`); },
      ])(),
      'Exponentes': () => {
        const m = r(3, 7), n = r(2, 6), k = r(2, 5);
        return any([
          () => q(`Simplifica (x${sup(m)})${sup(k)} / x${sup(n)}.`, `x${sup(m * k - n)}`, [`x${sup(m + k - n)}`, `x${sup(m * k + n)}`, `x${sup(Math.round((m * k) / n) + 20)}`, `x${sup(m * k - n + 1)}`], `Potencia de potencia: ${m}·${k} = ${m * k}; al dividir se resta ${n}.`),
          () => q(`Simplifica (${k}a${sup(m)}b)² / (${k}a${sup(n)}).`, `${k}a${sup(2 * m - n)}b²`, [`a${sup(2 * m - n)}b²`, `${k}a${sup(m + 2 - n)}b²`, `${k * k}a${sup(2 * m - n)}b`, `${k}a${sup(2 * m + n)}b²`], `Al cuadrado queda ${k * k}a${sup(2 * m)}b²; se divide el coeficiente entre ${k} y se restan exponentes.`),
        ])();
      },
      'Raíces': () => any([
        () => { const k = r(2, 7), n = any([2, 3, 5, 6, 7, 10, 11]); return q(`Simplifica √${k * k * n}.`, rad(k, n), [rad(n, k), rad(k * k, n), rad(k + 1, n), rad(k, n + 1)], `${k * k * n} = ${k * k}·${n} y √${k * k} = ${k}.`); },
        () => { const a = r(2, 6), b = a + r(1, 4), c = r(1, a + b - 1), n = any([2, 3, 5, 7]); return q(`Simplifica √${a * a * n} + √${b * b * n} − √${c * c * n}.`, rad(a + b - c, n), [rad(a + b + c, n), rad(a * b, n), rad(a + b - c + 1, n), `√${(a * a + b * b - c * c) * n}`], `Se sacan factores: ${a}√${n} + ${b}√${n} − ${c}√${n}.`); },
      ])(),
      'Logaritmos': () => {
        const b = any([2, 3, 4, 5, 6, 7, 10]), top = b > 5 ? 4 : 6, m = r(1, top), n = r(1, top);
        return any([
          () => near(`¿Cuánto es log${sub(b)} ${b ** m}?`, m, [b ** m / b], '', `${b}${sup(m)} = ${b ** m}.`),
          () => near(`¿Cuánto es log${sub(b)} ${b ** m} + log${sub(b)} ${b ** n}?`, m + n, [m * n], '', `Los logaritmos valen ${m} y ${n}.`),
          () => near(`¿Cuánto es log${sub(b)} ${b ** (m + n)} − log${sub(b)} ${b ** n}?`, m, [m + n], '', `Los logaritmos valen ${m + n} y ${n}; se restan.`),
          () => near(`Si log${sub(b)} x = ${m}, ¿cuánto vale x?`, b ** m, [b * m, m ** b], '', `log de base ${b} igual a ${m} significa x = ${b}${sup(m)}.`),
          () => near(`¿Cuánto es ${n + 1} · log${sub(b)} ${b ** m}?`, (n + 1) * m, [m + n + 1], '', `El logaritmo vale ${m}; se multiplica por ${n + 1}.`),
        ])();
      },
      'Porcentajes': () => { const p = any([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = r(2, 90) * 20; return near(`¿Cuánto es el ${p}% de ${n}?`, (p * n) / 100, [n - (p * n) / 100], '', `${n} · ${p}/100 = ${(p * n) / 100}.`); },
      'Proporcionalidad': () => { const a = r(2, 9), p = r(3, 25), b = r(10, 30); return near(`Si ${a} piezas cuestan $${a * p}, ¿cuánto cuestan ${b} piezas?`, b * p, [a * b], '', `Cada pieza cuesta $${p}; ${b} · ${p}.`); },
      'Ecuaciones lineales': () => { const a = r(2, 12), x = r(-12, 15), b = r(-30, 30); return near(`Resuelve ${a}x ${sg(b)} = ${a * x + b}.`, x, [-x], '', `${a}x = ${a * x + b} − (${num(b)}) = ${num(a * x)}; se divide entre ${a}.`); },
      'Ecuaciones cuadráticas': () => {
        const p = r(-9, 9) || 3; let s = r(-9, 9) || -4; if (Math.abs(s) === Math.abs(p)) s = p > 0 ? p + 1 : p - 1; const B = -(p + s), C = p * s;
        const par = (x, y) => `x = ${num(x)} y x = ${num(y)}`;
        return q(`¿Cuáles son las raíces de x² ${coef(B)}x ${sg(C)} = 0?`, par(p, s), [par(-p, -s), par(p, -s), par(-p, s), par(p + 1, s - 1)], `Se factoriza (x − (${num(p)}))(x − (${num(s)})) = 0.`);
      },
      'Factorización': () => {
        const p = r(1, 9), s = ((p + r(0, 7)) % 9) + 1, f = (x, y) => `(x ${sg(x)})(x ${sg(y)})`, a = -p;
        return q(`Factoriza x² ${coef(a + s)}x ${sg(a * s)}.`, f(a, s), [f(-a, -s), f(a, -s), f(-a, s), f(a - 1, s + 1)], `Los números ${num(a)} y ${num(s)} suman ${num(a + s)} y multiplican ${num(a * s)}.`);
      },
      'Sistemas': () => { const x = r(-6, 12), y = r(-6, 12); return near(`Si x + y = ${num(x + y)} y x − y = ${num(x - y)}, ¿cuánto vale x?`, x, [y], '', `Al sumar las ecuaciones 2x = ${num(2 * x)}.`); },
      'Desigualdades': () => { const a = r(2, 9), x = r(-9, 9), b = r(1, 20); return q(`Resuelve −${a}x + ${b} > ${-a * x + b}.`, `x < ${num(x)}`, [`x > ${num(x)}`, `x < ${num(-x - 1)}`, `x > ${num(-x - 1)}`, `x < ${num(x + 2)}`], `Se resta ${b} y se divide entre −${a}, lo que invierte la desigualdad.`); },
      'Sucesiones': () => { const a = r(1, 30), d = r(3, 17); return near(`¿Qué número sigue: ${[0, 1, 2, 3].map((i) => a + i * d).join(', ')}, …?`, a + 4 * d, [a + 5 * d], '', `Cada término suma ${d}.`); },
      'Distancia': () => { const [u, v, h] = any([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), x = r(-9, 9), y = r(-9, 9); return near(`Distancia entre (${num(x)}, ${num(y)}) y (${num(x + u)}, ${num(y + v)}).`, h, [u + v], '', `√(${u}² + ${v}²) = ${h}.`); },
      'Recta': () => { const m = r(-6, 6) || 2, x = r(-5, 5), y = r(-9, 9), d = r(1, 4); return near(`¿Cuál es la pendiente de la recta por (${num(x)}, ${num(y)}) y (${num(x + d)}, ${num(y + m * d)})?`, m, [-m, m * d], '', `Cambio en y (${num(m * d)}) entre cambio en x (${d}).`); },
      'Derivadas': () => { const a = r(2, 9), n = r(3, 7), b = r(2, 12); return q(`Deriva f(x) = ${a}x${sup(n)} + ${b}x.`, `${a * n}x${sup(n - 1)} + ${b}`, [`${a * n}x${sup(n)} + ${b}`, `${a}x${sup(n - 1)} + ${b}`, `${a * n}x${sup(n - 1)} + ${b}x`, `${a * n}x${sup(n - 1)}`], `Regla de la potencia: ${a}·${n} = ${a * n} y se resta 1 al exponente; la derivada de ${b}x es ${b}.`); },
      'Integrales': () => { const k = r(2, 9), n = r(2, 6), c = k * (n + 1); return q(`Calcula ∫ ${c}x${sup(n)} dx.`, `${k}x${sup(n + 1)} + C`, [`${c * n}x${sup(n - 1)} + C`, `${c}x${sup(n + 1)} + C`, `${k}x${sup(n)} + C`, `${k + 1}x${sup(n + 1)} + C`], `Se suma 1 al exponente y se divide: ${c}/${n + 1} = ${k}.`); },
      'Probabilidad': () => { const a = r(2, 12), b = r(2, 12), t = a + b; return q(`Hay ${a} canicas rojas y ${b} azules. ¿Probabilidad de sacar una roja?`, frac(a, t), [frac(b, t), frac(a, b), `1/${t}`, frac(a + 1, t + 1)], `${a} casos favorables de ${t}.`); },
      'Estadística': () => { const m = r(10, 40), d = r(1, 8), e = r(1, 8); return near(`Promedio de ${[m - d, m + d, m - e, m + e, m].join(', ')}.`, m, [m * 5], '', `La suma es ${m * 5}; entre 5 datos es ${m}.`); },
    },
    'Física': {
      'Unidades': () => { const v = r(2, 40) * 5; return near(`Convierte ${v * 18 / 5} km/h a m/s.`, v, [v * 3.6], ' m/s', `Se divide entre 3.6.`); },
      'Vectores': () => { const [a, b, c] = any([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = r(1, 9); return near(`Dos fuerzas perpendiculares de ${a * k} N y ${b * k} N. ¿Magnitud de la resultante?`, c * k, [(a + b) * k], ' N', `√(${a * k}² + ${b * k}²) = ${c * k}.`); },
      'Cinemática': () => { const v = r(0, 20), a = r(2, 8), t = 2 * r(1, 6); return near(`Un móvil con v₀ = ${v} m/s acelera ${a} m/s² durante ${t} s. ¿Qué distancia recorre?`, v * t + (a * t * t) / 2, [v * t + a * t * t, v + a * t], ' m', `d = v₀t + ½at² = ${v * t} + ${(a * t * t) / 2}.`); },
      'Leyes de Newton': () => { const m = r(2, 60), a = r(2, 12); return near(`¿Qué fuerza neta acelera ${m} kg a ${a} m/s²?`, m * a, [m + a], ' N', `F = ma = ${m}·${a}.`); },
      'Energía': () => { const m = 2 * r(1, 25), v = r(2, 20); return near(`Energía cinética de ${m} kg a ${v} m/s.`, (m * v * v) / 2, [m * v * v, m * v], ' J', `Ec = ½mv² = ½·${m}·${v}².`); },
      'Ley de Ohm': () => { const i = r(2, 15), R = r(2, 60); return near(`Una resistencia de ${R} Ω recibe ${i * R} V. ¿Qué corriente circula?`, i, [i * R * R], ' A', `I = V/R = ${i * R}/${R}.`); },
      'Circuitos': () => { const a = r(2, 40), b = r(2, 40), c = r(2, 40); return near(`Resistencia total en serie de ${a} Ω, ${b} Ω y ${c} Ω.`, a + b + c, [a * b + c], ' Ω', `En serie las resistencias se suman.`); },
      'Ondas': () => { const f = r(2, 90), l = r(2, 20); return near(`Una onda de ${f} Hz tiene longitud de onda de ${l} m. ¿Cuál es su velocidad?`, f * l, [f + l], ' m/s', `v = λf = ${l}·${f}.`); },
      'Termodinámica': () => { const c = r(-60, 400); return near(`¿A cuántos kelvin equivalen ${num(c)} °C? (usa 273)`, c + 273, [c - 273, c + 32], ' K', `K = °C + 273.`); },
    },
    'Química': {
      'Mol': () => { const [s, M] = any([['H₂O', 18], ['CO₂', 44], ['NaOH', 40], ['CH₄', 16], ['NH₃', 17], ['CaCO₃', 100], ['NaCl', 58.5]]), n = r(2, 15); return near(`¿Cuántas moles hay en ${num(n * M)} g de ${s} (${M} g/mol)?`, n, [n * M], ' mol', `n = masa / masa molar = ${num(n * M)}/${M}.`); },
      'Disoluciones': () => { const M = r(1, 8), v = any([0.25, 0.5, 2, 4]); return near(`Molaridad de ${num(M * v)} mol de soluto en ${num(v)} L de disolución.`, M, [M * v * v], ' M', `M = mol / L = ${num(M * v)}/${num(v)}.`); },
      'Gases': () => { const p = r(1, 8), v = r(2, 20), k = r(2, 5); return near(`A temperatura constante, un gas ocupa ${v * k} L a ${p} atm. ¿Qué volumen ocupa a ${p * k} atm?`, v, [v * k * k], ' L', `Boyle: ${p}·${v * k} = ${p * k}·V.`); },
      'Átomo': () => { const z = r(3, 90), n = z + r(0, 30); return near(`Un átomo tiene ${z} protones y ${n} neutrones. ¿Cuál es su número de masa?`, z + n, [n - z, z, n], '', `Número de masa = protones + neutrones = ${z} + ${n}.`); },
      'Ácidos y bases': () => { const p = r(1, 13); return near(`Si [H⁺] = 10${sup(-p)} M, ¿cuál es el pH?`, p, [14 - p, -p], '', `pH = −log[H⁺] = ${p}.`); },
    },
  };
})();

/* Nombre anterior → clave del temario. Sirve para los generadores y para el historial ya guardado */
const ALIAS = {"Matemáticas":{"Operaciones":"2.1.2","Sumas":"2.1.2","Restas":"2.1.2","Multiplicación":"2.1.2","División":"2.1.2","Potencias":"2.2.3","Exponentes":"2.2.3","Raíces":"2.2.3","Logaritmos":"3.1.2","Exponenciales":"3.1.2","Porcentajes":"2.1.3","Proporcionalidad":"2.1.3","Ecuaciones lineales":"2.3.3","Ecuaciones cuadráticas":"2.4.2","Factorización":"2.2.5","Productos notables":"2.2.4","Sistemas":"2.3.4","Desigualdades":"5.1.2","Sucesiones":"1.1.1","Imaginación espacial":"1.2.3","Distancia":"4.1.1","Recta":"4.1.2","Pitágoras":"3.2.2","Trigonometría":"3.3.3","Círculo":"3.2.4","Circunferencia":"4.2.1","Parábola":"4.2.2","Coordenadas polares":"4.3.1","Funciones":"5.1.1","Límites":"5.1.4","Derivadas":"5.2.3","Máximos y mínimos":"5.2.5","Integrales":"6.1.3","Probabilidad":"7.1.4","Conjuntos":"7.1.1","Estadística":"7.2.4"},"Física":{"Unidades":"1.1.1","Vectores":"1.2.3","Estática":"1.3.3","Cinemática":"1.4.1","Leyes de Newton":"1.5.2","Energía":"1.5.12","Fluidos":"1.6.15","Termodinámica":"1.7.1","Electrostática":"1.8.10","Ley de Ohm":"1.9.7","Circuitos":"1.9.10","Electroquímica":"1.10.1","Electromagnetismo":"1.11.23","Ondas":"1.12.1"},"Química":{"Materia":"1.1.4","Átomo":"1.2.3","Tabla periódica":"1.3.2","Enlace":"1.4.2","Nomenclatura":"1.5.2","Reacciones":"2.1.3","Balanceo":"2.1.4","Mol":"2.2.1","Orgánica":"2.3.8","Gases":"3.2.4","Disoluciones":"3.3.4","Termoquímica":"4.1.1","Cinética":"4.2.4","Ácidos y bases":"4.3.5"}};
for (const m in GEN) {
  const by = {};
  for (const [name, f] of Object.entries(GEN[m])) (by[ALIAS[m][name]] ||= []).push(f);
  GEN[m] = Object.fromEntries(Object.entries(by).map(([g, l]) => [g, () => l[Math.floor(Math.random() * l.length)]()]));
}
