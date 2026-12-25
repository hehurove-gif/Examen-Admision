// Refuerzo de Física y Química. subtema|pregunta|CORRECTA|d|d|d|explicación ; nivel: fácil o media
for (const [m, lv, text] of [
['Física', 1, `
1.6.19|Por un tubo de 10 cm de diámetro el agua va a 1.5 m/s. Si el diámetro se reduce a 5 cm, ¿a qué rapidez va?|6 m/s|3 m/s|0.375 m/s|1.5 m/s|El área depende del diámetro al cuadrado: a la mitad de diámetro, un cuarto de área y el cuádruple de rapidez.
1.6.19|Un gasto de 20 L/s pasa por un tubo de 0.01 m² de sección. ¿Cuál es la rapidez del agua?|2 m/s|0.2 m/s|20 m/s|0.5 m/s|20 L/s = 0.02 m³/s; v = Q/A = 0.02/0.01.
1.6.19|Un tubo de 12 cm² con agua a 3 m/s se divide en dos tubos iguales de 3 cm² cada uno. ¿Qué rapidez lleva el agua en cada uno?|6 m/s|12 m/s|3 m/s|1.5 m/s|A₁v₁ = 2·A₂v₂: 12·3 = 2·3·v.
1.9.6|Por una resistencia conectada a 120 V circulan 4 A. ¿Cuánto vale la resistencia?|30 Ω|480 Ω|0.033 Ω|124 Ω|R = V/I = 120/4.
1.9.6|Una resistencia de 3 kΩ se conecta a 12 V. ¿Qué corriente circula?|4 mA|4 A|36 mA|0.25 mA|I = V/R = 12/3000 = 0.004 A.
1.9.6|Si en un resistor se triplica el voltaje y se cambia a una resistencia de la mitad del valor, la corriente queda:|multiplicada por 6|multiplicada por 1.5|multiplicada por 3|dividida entre 6|I = V/R: (3V)/(R/2) = 6·V/R.
1.12.16|Un objeto está a 30 cm de una lente convergente de f = 10 cm. La imagen es:|real, invertida y a 15 cm|real, invertida y a 7.5 cm|virtual, derecha y a 15 cm|real, derecha y a 20 cm|1/q = 1/10 − 1/30 = 1/15. Con q positiva es real e invertida.
1.12.16|Un objeto está a 12 cm de una lente divergente de f = −12 cm. La imagen es:|virtual, derecha y a 6 cm|real, invertida y a 6 cm|virtual, derecha y a 24 cm|real, invertida y a 24 cm|1/q = −1/12 − 1/12 = −1/6. Con q negativa es virtual y derecha.
1.12.16|Un objeto está a 20 cm de un espejo cóncavo de f = 10 cm. La imagen es:|real, invertida y del mismo tamaño|virtual, derecha y del doble de tamaño|real, invertida y del doble de tamaño|real, derecha y de la mitad de tamaño|El objeto está en 2f: q = 20 cm y el aumento es −1.
1.8.11|En un punto hay un campo de 8 N/C hacia el este y otro de 3 N/C hacia el oeste. El campo resultante es:|5 N/C hacia el este|11 N/C hacia el este|5 N/C hacia el oeste|8.5 N/C hacia el noreste|Sentidos opuestos: se restan y gana el mayor.
1.8.11|¿Cuál es el campo eléctrico a 3 m de una carga puntual de 2 nC? (k = 9×10⁹ N·m²/C²)|2 N/C|6 N/C|18 N/C|0.5 N/C|E = kq/r² = 9×10⁹·2×10⁻⁹/9.
1.8.11|Dos campos perpendiculares, de 6 N/C y 8 N/C, actúan en un punto. La magnitud resultante es:|10 N/C|14 N/C|2 N/C|48 N/C|Pitágoras: √(36 + 64).
1.8.8|Una carga de 3 µC está en un campo de 500 N/C. ¿Qué fuerza siente?|1.5 mN|1.5 N|167 N|6 mN|F = qE = 3×10⁻⁶·500 = 1.5×10⁻³ N.
1.8.8|Una carga de prueba de 4 µC siente una fuerza de 12 mN. El campo eléctrico vale:|3000 N/C|3 N/C|48 N/C|0.33 N/C|E = F/q = 0.012/0.000004. Convierte primero mN y µC a N y C.
1.8.8|En un punto de un campo eléctrico se duplica el valor de la carga de prueba. El campo en ese punto:|no cambia|se duplica|se reduce a la mitad|se cuadruplica|El campo lo crean las otras cargas; la fuerza sí se duplica.
1.10.1|En una celda galvánica, los electrones viajan por el cable externo:|del ánodo al cátodo|del cátodo al ánodo|del puente salino al ánodo|del cátodo al puente salino|En el ánodo se liberan (oxidación) y en el cátodo se consumen (reducción).
1.10.1|El puente salino de una celda galvánica sirve para:|mantener neutras las disoluciones con el paso de iones|llevar los electrones de un electrodo al otro|aumentar la masa de los dos electrodos|impedir que circule la corriente|Deja pasar iones y así se cierra el circuito sin que se acumule carga.
1.10.1|En una pila de zinc y cobre, el metal que se oxida es:|el zinc, en el ánodo|el cobre, en el ánodo|el zinc, en el cátodo|el cobre, en el cátodo|El zinc cede electrones con más facilidad; oxidación siempre en el ánodo.
1.12.6|Dos ondas iguales de 3 cm de amplitud se superponen desfasadas 180°. La amplitud resultante es:|0 cm|6 cm|3 cm|9 cm|En oposición de fase las crestas coinciden con los valles y se cancelan.
1.12.6|Dos ondas en fase, de amplitudes 5 cm y 2 cm, se superponen. La amplitud resultante es:|7 cm|3 cm|10 cm|3.5 cm|En fase las amplitudes se suman.
1.12.6|Dos fuentes en fase producen interferencia destructiva donde la diferencia de recorrido es:|media longitud de onda|una longitud de onda|dos longitudes de onda|cero|Media longitud de onda de diferencia deja las ondas en oposición.
`],
['Química', 1, `
4.2.8|Para 2SO₂ + O₂ ⇌ 2SO₃, la constante Kc es:|[SO₃]² / ([SO₂]²[O₂])|[SO₂]²[O₂] / [SO₃]²|[SO₃] / ([SO₂][O₂])|2[SO₃] / (2[SO₂][O₂])|Productos arriba, reactivos abajo y cada coeficiente como exponente.
4.2.8|Para H₂ + I₂ ⇌ 2HI, en el equilibrio [H₂] = 0.1 M, [I₂] = 0.1 M y [HI] = 0.7 M. ¿Cuánto vale Kc?|49|7|70|0.02|Kc = (0.7)² / (0.1·0.1) = 0.49/0.01.
4.2.8|Para CaCO₃(s) ⇌ CaO(s) + CO₂(g), la expresión de Kc es:|[CO₂]|[CaO][CO₂] / [CaCO₃]|[CaCO₃] / ([CaO][CO₂])|1 / [CO₂]|Los sólidos puros no aparecen en la constante.
4.3.6|¿Cuál es el pH de una disolución 0.001 M de HCl?|3|11|1|0.001|Ácido fuerte: [H⁺] = 10⁻³ y pH = 3.
4.3.6|¿Cuál es el pH de una disolución 0.01 M de NaOH?|12|2|10|14|[OH⁻] = 10⁻² da pOH = 2 y pH = 14 − 2.
4.3.6|Una disolución tiene pOH = 5. Su concentración de H⁺ es:|1×10⁻⁹ M|1×10⁻⁵ M|1×10⁻¹⁴ M|9 M|pH = 14 − 5 = 9, así que [H⁺] = 10⁻⁹.
3.4.6|Mientras un acumulador de plomo se descarga, el ácido sulfúrico del electrolito:|se consume y baja su densidad|se produce y sube su densidad|se mantiene sin ningún cambio|se convierte en plomo metálico|Forma PbSO₄ en las placas y agua en la disolución.
3.4.6|Cada celda de un acumulador de plomo da cerca de 2 V. Para obtener 12 V se necesitan:|6 celdas en serie|12 celdas en serie|6 celdas en paralelo|2 celdas en serie|En serie los voltajes se suman: 6·2 V.
3.4.6|Al recargar un acumulador, la transformación de energía es:|de eléctrica a química|de química a eléctrica|de mecánica a química|de térmica a eléctrica|La corriente externa invierte la reacción y guarda energía química.
`]]) {
  text.trim().split('\n').forEach((line) => {
    const [g, ...row] = line.split('|'), e = row.pop();
    B[m].push(row); G[m].push(g);
    EXP[hid(m + '|' + row[0])] = e;
    if (lv) MEDIA.add(hid(m + '|' + row[0]));
  });
}
