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
  const q = (t, c, wrong) => {
    const set = new Set([String(c)]);
    for (const w of wrong) if (set.size < 4) set.add(String(w));
    for (let k = 1; set.size < 4; k++) set.add(`${c} (${k + 1} veces)`);
    return { t, o: [...set] };
  };
  const near = (t, c, extra = [], unit = '') => {
    const step = Math.max(1, Math.round(Math.abs(c) * 0.1));
    const w = [...extra, ...[c + step, c - step, c + 2 * step, c - 2 * step, c + 1, c - 1].sort(() => Math.random() - 0.5)];
    return q(t, num(c) + unit, w.filter((x) => x !== c).map((x) => num(x) + unit));
  };
  const rad = (k, n) => (n === 1 ? String(k) : k === 1 ? `√${n}` : `${k}√${n}`);

  return {
    'Matemáticas': {
      'Sumas': () => { const a = r(125, 4999), b = r(125, 4999), c = r(10, 999); return near(`Calcula ${a} + ${b} + ${c}.`, a + b + c, [a + b + c + 100, a + b + c - 10]); },
      'Restas': () => { const a = r(1000, 9999), b = r(100, 6000), c = r(10, 900); return near(`Calcula ${a} − ${b} − ${c}.`, a - b - c, [a - b + c, a - b - c + 100]); },
      'Multiplicación': () => { const a = r(12, 99), b = r(12, 99); return near(`Calcula ${a} × ${b}.`, a * b, [a * b + 10, a * b - a, a * b + b]); },
      'División': () => { const b = r(6, 48), c = r(12, 160); return near(`Calcula ${b * c} ÷ ${b}.`, c, [c + 1, c + 10]); },
      'Potencias': () => {
        const a = r(2, 9), m = r(2, 6), n = r(2, 5);
        return any([
          () => { const b = r(2, 12), e = b > 5 ? r(2, 3) : r(2, 5); return near(`¿Cuánto es ${b}${sup(e)}?`, b ** e, [b * e, b ** (e - 1), b ** (e + 1)]); },
          () => q(`Simplifica x${sup(m)} · x${sup(n)}.`, `x${sup(m + n)}`, [`x${sup(m * n)}`, `x${sup(Math.abs(m - n) + 1)}`, `2x${sup(m + n)}`, `x${sup(m + n + 1)}`]),
          () => q(`Simplifica (x${sup(m)})${sup(n)}.`, `x${sup(m * n)}`, [`x${sup(m + n)}`, `x${sup(m ** n)}`, `${n}x${sup(m)}`, `x${sup(m * n + 1)}`, `x${sup(m * n + 2)}`]),
          () => q(`¿Cuánto es ${a}${sup(-2)}?`, `1/${a * a}`, [`−${a * a}`, `−${2 * a}`, `1/${2 * a}`, `${a * a}`, `1/${a ** 3}`]),
        ])();
      },
      'Raíces': () => any([
        () => { const n = r(4, 40); return near(`Calcula √${n * n}.`, n, [n * 2]); },
        () => { const n = r(2, 12); return near(`Calcula ∛${n ** 3}.`, n, [n * n]); },
        () => { const k = r(2, 7), n = any([2, 3, 5, 6, 7, 10, 11]); return q(`Simplifica √${k * k * n}.`, rad(k, n), [rad(n, k), rad(k * k, n), rad(k + 1, n), rad(k, n + 1)]); },
        () => { const a = r(2, 9), b = r(2, 9), n = any([2, 3, 5, 7]); return q(`Simplifica ${a}√${n} + ${b}√${n}.`, rad(a + b, n), [rad(a * b, n), rad(a + b + 1, n), rad(a + b - 1, n), rad(a + b + 2, n)]); },
      ])(),
      'Logaritmos': () => {
        const b = any([2, 3, 4, 5, 6, 7, 10]), top = b > 5 ? 4 : 6, m = r(1, top), n = r(1, top);
        return any([
          () => near(`¿Cuánto es log${sub(b)} ${b ** m}?`, m, [b ** m / b]),
          () => near(`¿Cuánto es log${sub(b)} ${b ** m} + log${sub(b)} ${b ** n}?`, m + n, [m * n]),
          () => near(`¿Cuánto es log${sub(b)} ${b ** (m + n)} − log${sub(b)} ${b ** n}?`, m, [m + n]),
          () => near(`Si log${sub(b)} x = ${m}, ¿cuánto vale x?`, b ** m, [b * m, m ** b]),
          () => near(`¿Cuánto es ${n + 1} · log${sub(b)} ${b ** m}?`, (n + 1) * m, [m + n + 1]),
        ])();
      },
      'Porcentajes': () => { const p = any([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = r(2, 90) * 20; return near(`¿Cuánto es el ${p}% de ${n}?`, (p * n) / 100, [n - (p * n) / 100]); },
      'Proporcionalidad': () => { const a = r(2, 9), p = r(3, 25), b = r(10, 30); return near(`Si ${a} piezas cuestan $${a * p}, ¿cuánto cuestan ${b} piezas?`, b * p, [a * b]); },
      'Ecuaciones lineales': () => { const a = r(2, 12), x = r(-12, 15), b = r(-30, 30); return near(`Resuelve ${a}x ${sg(b)} = ${a * x + b}.`, x, [-x]); },
      'Ecuaciones cuadráticas': () => {
        const p = r(-9, 9) || 3; let s = r(-9, 9) || -4; if (Math.abs(s) === Math.abs(p)) s = p > 0 ? p + 1 : p - 1; const B = -(p + s), C = p * s;
        const par = (x, y) => `x = ${num(x)} y x = ${num(y)}`;
        return q(`¿Cuáles son las raíces de x² ${coef(B)}x ${sg(C)} = 0?`, par(p, s), [par(-p, -s), par(p, -s), par(-p, s), par(p + 1, s - 1)]);
      },
      'Factorización': () => {
        const p = r(1, 9), s = ((p + r(0, 7)) % 9) + 1, f = (x, y) => `(x ${sg(x)})(x ${sg(y)})`, a = -p;
        return q(`Factoriza x² ${coef(a + s)}x ${sg(a * s)}.`, f(a, s), [f(-a, -s), f(a, -s), f(-a, s), f(a - 1, s + 1)]);
      },
      'Sistemas': () => { const x = r(-6, 12), y = r(-6, 12); return near(`Si x + y = ${num(x + y)} y x − y = ${num(x - y)}, ¿cuánto vale x?`, x, [y]); },
      'Desigualdades': () => { const a = r(2, 9), x = r(-9, 9), b = r(1, 20); return q(`Resuelve −${a}x + ${b} > ${-a * x + b}.`, `x < ${num(x)}`, [`x > ${num(x)}`, `x < ${num(-x - 1)}`, `x > ${num(-x - 1)}`, `x < ${num(x + 2)}`]); },
      'Sucesiones': () => { const a = r(1, 30), d = r(3, 17); return near(`¿Qué número sigue: ${[0, 1, 2, 3].map((i) => a + i * d).join(', ')}, …?`, a + 4 * d, [a + 5 * d]); },
      'Distancia': () => { const [u, v, h] = any([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), x = r(-9, 9), y = r(-9, 9); return near(`Distancia entre (${num(x)}, ${num(y)}) y (${num(x + u)}, ${num(y + v)}).`, h, [u + v]); },
      'Recta': () => { const m = r(-6, 6) || 2, x = r(-5, 5), y = r(-9, 9), d = r(1, 4); return near(`¿Cuál es la pendiente de la recta por (${num(x)}, ${num(y)}) y (${num(x + d)}, ${num(y + m * d)})?`, m, [-m, m * d]); },
      'Derivadas': () => { const a = r(2, 9), n = r(3, 7), b = r(2, 12); return q(`Deriva f(x) = ${a}x${sup(n)} + ${b}x.`, `${a * n}x${sup(n - 1)} + ${b}`, [`${a * n}x${sup(n)} + ${b}`, `${a}x${sup(n - 1)} + ${b}`, `${a * n}x${sup(n - 1)} + ${b}x`, `${a * n}x${sup(n - 1)}`]); },
      'Integrales': () => { const k = r(2, 9), n = r(2, 6), c = k * (n + 1); return q(`Calcula ∫ ${c}x${sup(n)} dx.`, `${k}x${sup(n + 1)} + C`, [`${c * n}x${sup(n - 1)} + C`, `${c}x${sup(n + 1)} + C`, `${k}x${sup(n)} + C`, `${k + 1}x${sup(n + 1)} + C`]); },
      'Probabilidad': () => { const a = r(2, 12), b = r(2, 12), t = a + b; return q(`Hay ${a} canicas rojas y ${b} azules. ¿Probabilidad de sacar una roja?`, frac(a, t), [frac(b, t), frac(a, b), `1/${t}`, frac(a + 1, t + 1)]); },
      'Estadística': () => { const m = r(10, 40), d = r(1, 8), e = r(1, 8); return near(`Promedio de ${[m - d, m + d, m - e, m + e, m].join(', ')}.`, m, [m * 5]); },
    },
    'Física': {
      'Unidades': () => { const v = r(2, 40) * 5; return near(`Convierte ${v * 18 / 5} km/h a m/s.`, v, [v * 3.6], ' m/s'); },
      'Vectores': () => { const [a, b, c] = any([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = r(1, 9); return near(`Dos fuerzas perpendiculares de ${a * k} N y ${b * k} N. ¿Magnitud de la resultante?`, c * k, [(a + b) * k], ' N'); },
      'Cinemática': () => { const v = r(0, 20), a = r(2, 8), t = 2 * r(1, 6); return near(`Un móvil con v₀ = ${v} m/s acelera ${a} m/s² durante ${t} s. ¿Qué distancia recorre?`, v * t + (a * t * t) / 2, [v * t + a * t * t, v + a * t], ' m'); },
      'Leyes de Newton': () => { const m = r(2, 60), a = r(2, 12); return near(`¿Qué fuerza neta acelera ${m} kg a ${a} m/s²?`, m * a, [m + a], ' N'); },
      'Energía': () => { const m = 2 * r(1, 25), v = r(2, 20); return near(`Energía cinética de ${m} kg a ${v} m/s.`, (m * v * v) / 2, [m * v * v, m * v], ' J'); },
      'Ley de Ohm': () => { const i = r(2, 15), R = r(2, 60); return near(`Una resistencia de ${R} Ω recibe ${i * R} V. ¿Qué corriente circula?`, i, [i * R * R], ' A'); },
      'Circuitos': () => { const a = r(2, 40), b = r(2, 40), c = r(2, 40); return near(`Resistencia total en serie de ${a} Ω, ${b} Ω y ${c} Ω.`, a + b + c, [a * b + c], ' Ω'); },
      'Ondas': () => { const f = r(2, 90), l = r(2, 20); return near(`Una onda de ${f} Hz tiene longitud de onda de ${l} m. ¿Cuál es su velocidad?`, f * l, [f + l], ' m/s'); },
      'Termodinámica': () => { const c = r(-60, 400); return near(`¿A cuántos kelvin equivalen ${num(c)} °C? (usa 273)`, c + 273, [c - 273, c + 32], ' K'); },
    },
    'Química': {
      'Mol': () => { const [s, M] = any([['H₂O', 18], ['CO₂', 44], ['NaOH', 40], ['CH₄', 16], ['NH₃', 17], ['CaCO₃', 100], ['NaCl', 58.5]]), n = r(2, 15); return near(`¿Cuántas moles hay en ${num(n * M)} g de ${s} (${M} g/mol)?`, n, [n * M], ' mol'); },
      'Disoluciones': () => { const M = r(1, 8), v = any([0.25, 0.5, 2, 4]); return near(`Molaridad de ${num(M * v)} mol de soluto en ${num(v)} L de disolución.`, M, [M * v * v], ' M'); },
      'Gases': () => { const p = r(1, 8), v = r(2, 20), k = r(2, 5); return near(`A temperatura constante, un gas ocupa ${v * k} L a ${p} atm. ¿Qué volumen ocupa a ${p * k} atm?`, v, [v * k * k], ' L'); },
      'Átomo': () => { const z = r(3, 90), n = z + r(0, 30); return near(`Un átomo tiene ${z} protones y ${n} neutrones. ¿Cuál es su número de masa?`, z + n, [n - z, z, n]); },
      'Ácidos y bases': () => { const p = r(1, 13); return near(`Si [H⁺] = 10${sup(-p)} M, ¿cuál es el pH?`, p, [14 - p, -p]); },
    },
  };
})();
