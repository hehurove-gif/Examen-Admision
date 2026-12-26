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
4.3.6|Si el pH de una disolución baja de 5 a 2, su concentración de H⁺:|aumenta 1000 veces|aumenta 3 veces|disminuye 1000 veces|aumenta 100 veces|Cada unidad de pH es un factor de 10: tres unidades menos son 10³ veces más H⁺.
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

// Los demás subtemas en los que hubo fallas
for (const [m, text] of [
['Comprensión lectora', `
1.1.1.3|«Dormir bien mejora la memoria. Durante el sueño se fijan los recuerdos y, además, al día siguiente se presta más atención.» ¿Cuál es la idea principal?|Dormir bien mejora la memoria|Durante el sueño se fijan los recuerdos|Al día siguiente se presta más atención|Todas las personas duermen mal|La principal es la que las demás oraciones apoyan.
1.1.1.3|«Los parques son necesarios en la ciudad: bajan la temperatura, absorben agua de lluvia y ofrecen espacios para convivir.» ¿Cuál es una idea secundaria?|Los parques absorben agua de lluvia|Los parques son necesarios en la ciudad|Las ciudades deben dejar de crecer|Todos los parques tienen un lago|Las secundarias son razones o ejemplos de la tesis.
1.1.1.3|«Leer en voz alta ayuda a los niños. Amplía su vocabulario y mejora su pronunciación. Por eso conviene hacerlo a diario.» ¿Qué función cumple «Amplía su vocabulario»?|Es un argumento que apoya la tesis|Es la tesis del texto|Es la conclusión del texto|Es una opinión contraria que el autor rechaza|La tesis es que ayuda; el vocabulario es una de las razones.
`],
['Competencia escrita', `
2.3.1.1|¿Qué oración usa bien las mayúsculas?|En marzo viajaremos a Oaxaca con la profesora López.|En Marzo viajaremos a Oaxaca con la profesora López.|En marzo viajaremos a oaxaca con la Profesora López.|En marzo Viajaremos a Oaxaca con la profesora lópez.|Meses y cargos comunes van en minúscula; lugares y apellidos, en mayúscula.
2.3.1.1|¿Qué oración usa bien las mayúsculas?|El río Lerma cruza varios estados de México.|El Río lerma cruza varios Estados de México.|El río lerma cruza varios estados de méxico.|El Río Lerma cruza varios Estados de méxico.|El nombre genérico (río) va en minúscula y el nombre propio en mayúscula.
2.3.1.1|¿Cuál está escrita correctamente?|Ana estudia en la Escuela Superior de Cómputo.|Ana estudia en la escuela superior de cómputo del IPN los Lunes.|Ana Estudia en la Escuela superior de cómputo.|ana estudia en la Escuela Superior de cómputo.|El nombre oficial de una institución lleva mayúsculas en sus palabras principales.
2.3.1.3|¿Cuál palabra está bien escrita?|exhibición|exibición|exhivición|ecshibición|Exhibir lleva h intermedia y b.
2.3.1.3|«Vamos ___ ver si ___ clase mañana.»|a; hay|ha; ay|a; ahí|ah; hay|«A ver» es preposición más verbo; «hay» viene de haber.
2.3.1.3|¿Cuál oración usa el parónimo correcto?|El médico le prescribió reposo.|El médico le proscribió reposo.|La ley prescribe tirar basura en la calle.|Actitud y aptitud significan lo mismo.|Prescribir es recetar u ordenar; proscribir es prohibir.
`],
['Historia y entorno', `
1.4.2|¿Cuál era la principal exigencia agraria del Plan de Ayala de 1911?|devolver a los pueblos las tierras que les habían despojado|vender los ejidos a compradores particulares|entregar las haciendas a inversionistas extranjeros|suprimir la propiedad comunal de los pueblos|Zapata exigía restituir las tierras, montes y aguas usurpados.
1.4.2|¿Quién tomó el poder tras la Decena Trágica de 1913?|Victoriano Huerta|Venustiano Carranza|Álvaro Obregón|Francisco Villa|Huerta traicionó a Madero; contra él se proclamó el Plan de Guadalupe.
1.4.2|¿Qué artículo de la Constitución de 1917 trata sobre la propiedad de las tierras y aguas?|El artículo 27|El artículo 3|El artículo 123|El artículo 130|El 3 es educación, el 123 trabajo y el 130 iglesias.
`],
['Matemáticas', `
5.2.3|Deriva f(x) = 4x³ + 7x − 9.|12x² + 7|12x² + 7x|x⁴ + 7|12x³ + 7|Regla de la potencia; la derivada de una constante es 0.
5.2.3|Si f(x) = 2x⁵ − x², ¿cuánto vale f′(1)?|8|1|10|12|f′(x) = 10x⁴ − 2x.
5.2.3|La derivada de f(x) = 6√x es:|3/√x|6/√x|3√x|12√x|6·x^(1/2) se deriva como 3·x^(−1/2).
6.2.3|Para integrar ∫ √(9 + x²) dx conviene:|x = 3 tan θ|x = 3 sen θ|x = 3 sec θ|x = 9 tan θ|Con a² + x² se usa la tangente y a = √9.
6.2.3|Para integrar ∫ dx/√(x² − 25) conviene:|x = 5 sec θ|x = 5 sen θ|x = 5 tan θ|x = 25 sec θ|Con x² − a² se usa la secante.
6.2.3|Si x = 4 sen θ, ¿en qué se convierte √(16 − x²)?|4 cos θ|4 sen θ|16 cos θ|4 tan θ|√(16 − 16 sen²θ) = 4 cos θ.
`]]) {
  text.trim().split('\n').forEach((line) => {
    const [g, ...row] = line.split('|'), e = row.pop();
    B[m].push(row); G[m].push(g);
    EXP[hid(m + '|' + row[0])] = e;
    MEDIA.add(hid(m + '|' + row[0]));
  });
}

// Matemáticas: al menos tres preguntas por subtema sin generador
for (const [m, text] of [['Matemáticas', `
1.1.2|¿Qué término sigue en Z1, X3, V5, T7, …?|R9|S9|R8|Q9|Las letras retroceden de dos en dos y los números son impares.
1.1.3|¿Qué expresión genera 5, 8, 11, 14, …, con n = 1, 2, 3, …?|3n + 2|5n|n + 3|3n + 5|La diferencia es 3 y con n = 1 debe dar 5.
1.2.1|Una fila de triángulos se arma con palillos: 1 usa 3, 2 usan 5 y 3 usan 7. ¿Cuántos palillos usan 20 triángulos?|41|60|40|43|El término general es 2n + 1.
1.2.1|La figura 1 tiene 1 punto, la 2 tiene 4 y la 3 tiene 9, formando cuadrados. ¿Cuántos puntos tiene la figura 12?|144|24|121|156|La figura n tiene n² puntos.
1.2.2|¿Cuántos ejes de simetría tiene un triángulo equilátero?|3|1|2|6|Cada eje va de un vértice al punto medio del lado opuesto.
1.2.2|Al reflejar el punto (3, −2) respecto al eje y se obtiene:|(−3, −2)|(3, 2)|(−3, 2)|(−2, 3)|Reflejar en el eje y cambia el signo de x.
1.2.3|Al cortar un cilindro con un plano paralelo a sus bases se obtiene:|un círculo|un rectángulo|un triángulo|una parábola|El corte paralelo a la base repite su forma.
1.2.3|¿Cuántas aristas tiene una pirámide de base cuadrada?|8|5|12|6|4 en la base y 4 que van al vértice.
1.3.1|¿Cuál es el volumen de una caja de 2 m × 50 cm × 40 cm?|0.4 m³|4000 m³|4 m³|0.04 m³|2 · 0.5 · 0.4 = 0.4 m³.
1.3.1|Un terreno cuadrado tiene 36 m² de área. ¿Cuál es su perímetro?|24 m|36 m|6 m|12 m|El lado mide 6 m y el perímetro es 4 · 6.
1.4.1|De 40 alumnos, 14 prefieren futbol. ¿Qué porcentaje representa?|35 %|14 %|28 %|40 %|14/40 = 0.35.
1.4.1|Las temperaturas de cuatro días son 18, 22, 25 y 19 °C. ¿Cuál es el rango?|7 °C|21 °C|25 °C|1 °C|Rango = máximo − mínimo = 25 − 18.
2.1.1|La igualdad a(b + c) = ab + ac corresponde a la propiedad:|distributiva|asociativa|conmutativa|del elemento neutro|El factor se reparte entre los sumandos.
2.1.1|¿Cuál es el inverso multiplicativo de −3/5?|−5/3|5/3|3/5|0|El producto de un número por su inverso es 1.
2.2.1|«El cuadrado de la suma de dos números» se escribe:|(x + y)²|x² + y²|2(x + y)|x + y²|Primero se suma y después se eleva al cuadrado.
2.2.1|Luis tiene 4 años menos que el triple de la edad de Ana. Si Ana tiene x años, Luis tiene:|3x − 4|3(x − 4)|x/3 − 4|4 − 3x|Triple de x y luego se restan 4.
2.3.1|Si f(x) = x² − 2x, ¿cuánto vale f(−3)?|15|3|−15|9|(−3)² − 2(−3) = 9 + 6.
2.3.2|Si a = b y b = c, entonces a = c. Esta es la propiedad:|transitiva|reflexiva|simétrica|distributiva|La igualdad se transmite a través de b.
2.3.2|Para despejar x en x/4 = 7 se deben:|multiplicar ambos lados por 4|dividir ambos lados entre 4|sumar 4 a ambos lados|restar 7 a ambos lados|Se aplica la operación inversa de dividir.
2.4.1|¿Hacia dónde abre la parábola y = −2x² + 3x + 1?|hacia abajo|hacia arriba|hacia la derecha|hacia la izquierda|El coeficiente de x² es negativo.
2.4.1|¿Dónde corta al eje y la gráfica de f(x) = x² − 5x + 6?|(0, 6)|(6, 0)|(0, 2)|(0, −5)|Se evalúa en x = 0.
3.1.1|La semirrecta que divide un ángulo en dos ángulos iguales se llama:|bisectriz|mediatriz|mediana|altura|La mediatriz parte segmentos; la bisectriz, ángulos.
3.1.1|El segmento que une un vértice de un triángulo con el punto medio del lado opuesto es la:|mediana|altura|bisectriz|mediatriz|La altura es perpendicular; la mediana llega al punto medio.
3.2.1|¿Cuánto mide el suplemento de un ángulo de 115°?|65°|245°|25°|75°|Los suplementarios suman 180°.
3.2.1|Dos ángulos opuestos por el vértice miden 2x + 10 y 70°. ¿Cuánto vale x?|30|40|50|60|Son iguales: 2x + 10 = 70.
3.2.2|En un triángulo dos ángulos miden 48° y 67°. ¿Cuánto mide el tercero?|65°|75°|115°|55°|Los tres suman 180°.
3.2.3|¿Cuánto suman los ángulos interiores de un pentágono?|540°|360°|720°|450°|(n − 2) · 180° con n = 5.
3.2.3|¿Cuántas diagonales tiene un hexágono?|9|6|12|18|n(n − 3)/2 con n = 6.
3.2.4|Un ángulo inscrito abarca un arco de 100°. ¿Cuánto mide el ángulo?|50°|100°|200°|80°|El ángulo inscrito es la mitad del arco.
3.3.1|¿Cuál es el periodo de y = cos(x/2)?|4π|π|2π|π/2|Periodo = 2π / (1/2).
3.3.1|¿Cuál es el rango de y = 2 sen x + 1?|[−1, 3]|[−2, 2]|[0, 3]|[−3, 1]|El seno va de −1 a 1; se multiplica por 2 y se suma 1.
3.3.2|La expresión sec²θ − tan²θ es igual a:|1|0|cos²θ|sen²θ|Como 1 + tan²θ = sec²θ, la diferencia es 1.
3.3.3|En un triángulo rectángulo, el cateto opuesto a θ mide 5 y la hipotenusa 13. ¿Cuánto vale tan θ?|5/12|5/13|12/13|12/5|El cateto adyacente es √(169 − 25) = 12.
4.2.1|¿Cuál es la ecuación de la circunferencia con centro (−1, 4) y radio 3?|(x + 1)² + (y − 4)² = 9|(x − 1)² + (y + 4)² = 9|(x + 1)² + (y − 4)² = 3|(x − 1)² + (y − 4)² = 9|(x − h)² + (y − k)² = r².
4.2.2|¿Cuál es la directriz de la parábola y² = 8x?|x = −2|x = 2|y = −2|x = −8|4p = 8, así que p = 2 y la directriz es x = −p.
4.2.3|¿Cuál es la longitud del eje mayor de x²/16 + y²/49 = 1?|14|7|8|49|El mayor denominador es a² = 49 y el eje mide 2a.
4.2.4|¿Cuáles son los vértices de x²/16 − y²/9 = 1?|(±4, 0)|(0, ±4)|(±3, 0)|(±5, 0)|Con el término positivo en x, los vértices son (±a, 0).
4.2.4|¿Cuál es la distancia del centro a cada foco en x²/9 − y²/16 = 1?|5|√7|7|25|En la hipérbola c² = a² + b² = 25.
4.3.1|El punto cartesiano (1, 1) en coordenadas polares es:|(√2, 45°)|(2, 45°)|(√2, 90°)|(1, 45°)|r = √(1 + 1) y tan θ = 1.
4.3.1|En coordenadas polares, la ecuación r = 4 representa:|una circunferencia de radio 4|una recta horizontal y = 4|una recta que forma 4 rad|una parábola con foco en 4|Todos los puntos están a 4 unidades del polo.
5.1.1|¿Cuál es el dominio de f(x) = 1/(x² − 9)?|todos los reales menos ±3|todos los reales menos 9|x > 3|todos los reales|El denominador no puede ser cero.
5.1.1|¿Cuál es el rango de f(x) = x² + 2?|y ≥ 2|y ≥ 0|todos los reales|y ≤ 2|x² nunca es negativo.
5.1.3|Para que exista lím (x→a) f(x) se necesita que:|los límites laterales existan y sean iguales|f(a) esté definida|f sea positiva cerca de a|f(a) sea igual a cero|El límite no depende del valor en a.
5.1.3|Si al acercarse a 2 por la izquierda f(x) tiende a 3 y por la derecha a 5, el límite en 2:|no existe|vale 3|vale 5|vale 4|Los límites laterales son distintos.
5.1.4|Calcula lím (x→2) (x² + x − 6)/(x − 2).|5|0|4|no existe|Se factoriza (x − 2)(x + 3) y se evalúa x + 3.
5.1.5|Calcula lím (x→∞) (5x + 1)/(x² + 3).|0|5|1/3|∞|El denominador tiene mayor grado.
5.1.5|Calcula lím (x→∞) (4x³ − x)/(2x³ + 7).|2|0|4|−1/7|Con grados iguales se dividen los coeficientes principales.
5.1.6|La función f(x) = 1/(x − 5) es discontinua en:|x = 5|x = −5|x = 0|ningún punto|En x = 5 no está definida.
5.1.6|Sea f(x) = kx + 1 si x < 2, y f(x) = 7 si x ≥ 2. ¿Qué k la hace continua?|3|4|7|2|Se necesita 2k + 1 = 7.
5.2.1|La derivada f′(a) también es igual a:|lím (x→a) (f(x) − f(a))/(x − a)|lím (x→a) (f(x) + f(a))/(x + a)|(f(a) − f(0))/a|lím (x→a) f(x)/(x − a)|Es el límite de la pendiente de la secante.
5.2.1|La derivada de una función en un punto representa:|la razón de cambio instantánea|el área bajo su curva|su valor promedio|su razón de cambio total|Es el límite de la razón de cambio promedio.
5.2.2|¿Cuál es la ecuación de la tangente a y = x² en (1, 1)?|y = 2x − 1|y = 2x + 1|y = x|y = 2x|La pendiente es 2 y pasa por (1, 1).
5.2.2|Si la recta tangente a f en x = a es horizontal, entonces:|f′(a) = 0|f(a) = 0|f′(a) no existe|f′(a) = 1|La pendiente de una recta horizontal es cero.
6.1.1|¿Cuál es una antiderivada de f(x) = cos x?|sen x|−sen x|−cos x|cos²x/2|La derivada de sen x es cos x.
6.1.1|¿Cuál de estas es una antiderivada de f(x) = 3x²?|x³ + 5|6x|x³/3|3x³|Al derivar x³ + 5 queda 3x².
6.1.2|Si F′(x) = 4 y F(0) = −1, entonces F(x) es:|4x − 1|4x + 1|4x|−x + 4|F(x) = 4x + C y C = −1.
6.1.2|¿Por qué se agrega C al calcular una integral indefinida?|las constantes tienen derivada cero|porque el área puede ser negativa|porque la función no es continua|para que la integral valga cero|Hay una familia de antiderivadas que difieren en una constante.
6.2.1|Calcula ∫ (2x)/(x² + 1) dx.|ln(x² + 1) + C|x²/(x³/3 + x) + C|arctan x + C|2 ln x + C|Con u = x² + 1, du = 2x dx.
6.2.2|Calcula ∫ ln x dx, con x > 0.|x ln x − x + C|1/x + C|x ln x + C|(ln x)²/2 + C|Por partes con u = ln x y dv = dx.
6.2.4|¿Cómo se descompone 5/((x + 2)(x − 3))?|1/(x − 3) − 1/(x + 2)|1/(x + 2) − 1/(x − 3)|5/(x − 3) − 5/(x + 2)|2/(x + 2) + 3/(x − 3)|Al sumar la primera opción el numerador queda 5.
6.2.4|Calcula ∫ dx/(x(x + 1)), con x > 0.|ln x − ln(x + 1) + C|ln x + ln(x + 1) + C|ln(x² + x) + C|1/x − 1/(x + 1) + C|1/(x(x + 1)) = 1/x − 1/(x + 1).
6.3.1|Calcula la integral definida de 3x² desde 1 hasta 2.|7|8|9|3|x³ evaluada: 8 − 1.
6.3.1|Si F(x) = ∫ de 0 a x de (t² + 1) dt, entonces F′(x) es:|x² + 1|2x|x³/3 + x|x²|El teorema fundamental: la derivada devuelve el integrando.
6.3.2|¿Cuál es el área bajo y = 2x entre x = 1 y x = 4?|15|16|6|30|x² evaluada: 16 − 1.
6.3.3|¿Cuál es la longitud del segmento de la recta y = x entre x = 0 y x = 3?|3√2|3|6|9/2|√(1 + 1) · 3.
6.3.3|La longitud de arco de y = x²/2 entre 0 y 1 se plantea como la integral de 0 a 1 de:|√(1 + x²) dx|√(1 + x⁴/4) dx|(1 + x) dx|√(x²) dx|f′(x) = x, se usa √(1 + [f′(x)]²).
7.1.1|Si A = {1,2,3} y B = {3,4}, ¿cuál es A ∪ B?|{1,2,3,4}|{3}|{1,2,4}|{1,2,3,3,4}|La unión reúne todos sin repetir.
7.1.1|De 30 alumnos, 18 estudian inglés, 12 francés y 5 ambos. ¿Cuántos no estudian ninguno?|5|0|10|7|Estudian alguno 18 + 12 − 5 = 25.
7.1.3|¿Cuántos resultados tiene lanzar un dado y una moneda?|12|8|6|36|6 · 2.
7.1.3|¿Cuál es el espacio muestral al lanzar dos monedas? (A = águila, S = sol)|{AA, AS, SA, SS}|{AA, AS, SS}|{A, S}|{AA, SS}|AS y SA son resultados distintos.
7.1.5|¿Cuál de estos es un evento seguro al lanzar un dado de seis caras?|obtener un número menor que 7|obtener un número par|obtener un 6|obtener un número mayor que 6|Ocurre con cualquier resultado.
7.1.5|Dos eventos que no pueden ocurrir al mismo tiempo se llaman:|mutuamente excluyentes|independientes|complementarios seguros|equiprobables|Su intersección es vacía.
7.1.7|Se lanzan una moneda y un dado. ¿Cuál es la probabilidad de águila y 6?|1/12|1/8|2/3|1/6|Son independientes: 1/2 · 1/6.
7.1.7|Si A y B son independientes, P(A) = 0.5 y P(B) = 0.4, ¿cuánto vale P(A ∩ B)?|0.2|0.9|0.1|0.7|Se multiplican las probabilidades.
7.2.1|En una tabla, una clase tiene frecuencia 12 de un total de 48 datos. Su frecuencia relativa es:|0.25|0.12|4|0.48|12/48.
7.2.1|Las frecuencias de tres clases son 4, 7 y 9. ¿Cuál es la frecuencia acumulada de la segunda?|11|7|16|20|4 + 7.
7.2.2|¿Qué gráfica conviene para ver cómo cambia una temperatura a lo largo de la semana?|de líneas|circular|de Venn|de árbol|Las líneas muestran la evolución en el tiempo.
7.2.2|En una gráfica circular, una categoría con 25 % del total ocupa un ángulo de:|90°|25°|45°|100°|0.25 · 360°.
7.2.3|El conjunto completo de individuos que se quiere estudiar se llama:|población|muestra|variable|frecuencia|La muestra es solo una parte.
7.2.3|¿Cuál es la mejor muestra para saber la opinión de toda una escuela?|alumnos al azar de todos los grupos|solo el grupo más grande|los primeros en llegar un lunes|los amigos del encuestador|El azar en todos los grupos reduce el sesgo.
7.2.5|En los datos 1, 3, 5, 7, 9, ¿qué valor corresponde a la mediana o percentil 50?|5|3|7|4.5|Es el dato central.
7.2.5|Que un puntaje esté en el percentil 80 significa que:|supera aproximadamente al 80 % de los datos|obtuvo 80 aciertos|obtuvo 80 % de aciertos|80 % de los datos lo superan|El percentil es una posición, no una calificación.
7.2.6|La varianza de un conjunto de datos es 16. Su desviación estándar es:|4|8|16|256|Es la raíz cuadrada de la varianza.
`]]) {
  text.trim().split('\n').forEach((line) => {
    const [g, ...row] = line.split('|'), e = row.pop();
    B[m].push(row); G[m].push(g);
    EXP[hid(m + '|' + row[0])] = e;
    MEDIA.add(hid(m + '|' + row[0]));
  });
}
