/* Preguntas avanzadas. Línea: clave|pregunta|CORRECTA|distractor|distractor|distractor|explicación */
addBank('Matemáticas', String.raw`
1.1.1|En la sucesión 2, 5, 11, 23, 47, … ¿cuál es el séptimo término?|191|95|189|143|Cada término es el doble del anterior más 1: 95 y luego 191.
1.1.2|Con el alfabeto de 26 letras (sin Ñ), ¿qué elemento continúa la secuencia B3, E6, I11, N18, …?|T27|S27|T29|S29|Las letras avanzan 3, 4, 5 y 6 lugares: después de N sigue T. Los números suben 3, 5, 7 y 9: 18 + 9 = 27.
1.1.3|¿Cuál es el término general de la sucesión 3, 8, 15, 24, 35, …?|n² + 2n|2n² + 1|n² + n + 1|5n − 2|Para n = 1, 2, 3: 3, 8, 15. Es (n + 1)² − 1 = n² + 2n.
1.5.1|Un depósito se llena con una llave en 6 h y se vacía por un desagüe en 9 h. Si ambos se abren con el depósito vacío, ¿en cuánto tiempo se llena?|18 h|15 h|3.6 h|7.5 h|Avance por hora: 1/6 − 1/9 = 1/18.
2.1.3|8 obreros terminan una obra en 15 días trabajando 6 h diarias. ¿Cuántos días tardan 10 obreros trabajando 8 h diarias?|9|16|12|25|Horas-obrero: 8·15·6 = 720. Entre 10·8 = 80 quedan 9 días.
2.2.2|Simplifica (x² − 9)/(x² − x − 6).|(x + 3)/(x + 2)|(x − 3)/(x + 2)|(x + 3)/(x − 2)|3/(x + 2)|(x−3)(x+3) / ((x−3)(x+2)).
2.2.3|Simplifica (√12 + √27) / √75.|1|√39/√75|5√3|13/25|2√3 + 3√3 = 5√3, y √75 = 5√3.
2.2.4|Si a + b = 7 y ab = 10, ¿cuánto vale a³ + b³?|133|343|273|113|(a+b)³ − 3ab(a+b) = 343 − 210.
2.3.4|En una granja hay gallinas y conejos: 35 cabezas y 94 patas. ¿Cuántos conejos hay?|12|23|17|24|g + c = 35 y 2g + 4c = 94, así 2c = 24.
2.4.2|¿Para qué valor de k la ecuación x² − 6x + k = 0 tiene una sola solución real doble?|9|6|36|−9|El discriminante 36 − 4k debe ser 0.
3.2.2|Una escalera de 10 m se apoya en un muro y su base queda a 6 m de este. Si la base se aleja 2 m más, ¿cuánto baja la parte superior?|2 m|1 m|4 m|6 m|La altura pasa de 8 m a 6 m (triángulos 6-8-10 y 8-6-10).
3.2.4|Un arco de 60° en una circunferencia de radio 9 cm mide:|3π cm|9π cm|6π cm|27π/2 cm|(60/360)·2π·9 = 3π.
3.3.2|Si sen θ = 3/5 y θ está en el segundo cuadrante, ¿cuánto vale sen 2θ?|−24/25|24/25|6/5|−7/25|cos θ = −4/5 y sen 2θ = 2·(3/5)(−4/5).
4.1.2|La recta perpendicular a 3x + 4y = 12 que pasa por (3, 1) es:|4x − 3y = 9|3x + 4y = 13|4x + 3y = 15|3x − 4y = 5|La pendiente perpendicular es 4/3: y − 1 = (4/3)(x − 3).
4.2.1|El centro y radio de x² + y² − 4x + 6y − 12 = 0 son:|(2, −3) y 5|(−2, 3) y 5|(2, −3) y 25|(4, −6) y √12|Completando cuadrados: (x−2)² + (y+3)² = 25.
4.2.2|La parábola x² = −12y tiene foco en:|(0, −3)|(0, 3)|(−3, 0)|(0, −12)|x² = 4py con p = −3.
4.2.3|¿Cuál es la distancia entre los focos de x²/25 + y²/9 = 1?|8|4|10|16|c² = 25 − 9 = 16, c = 4 y la distancia es 2c.
5.1.4|¿Cuánto vale el límite cuando x → 4 de (√x − 2)/(x − 4)?|1/4|0|1/2|no existe|x − 4 = (√x − 2)(√x + 2), queda 1/(√x + 2).
5.2.4|La derivada de f(x) = (3x² − 1)⁴ es:|24x(3x² − 1)³|4(3x² − 1)³|12x(3x² − 1)³|24x(6x)³|Regla de la cadena: 4(3x² − 1)³ · 6x.
5.2.5|Con 40 m de cerca se encierra un terreno rectangular junto a un muro (ese lado no lleva cerca). ¿Cuál es el área máxima?|200 m²|100 m²|400 m²|160 m²|A = x(40 − 2x); el máximo está en x = 10: 10·20.
6.2.1|∫ 3x²(x³ + 1)⁴ dx es igual a:|(x³ + 1)⁵/5 + C|(x³ + 1)⁵ + C|3(x³ + 1)⁵/5 + C|x³(x³ + 1)⁵/5 + C|Con u = x³ + 1, du = 3x² dx: queda ∫u⁴ du = u⁵/5.
6.2.2|∫ x·cos x dx es igual a:|x·sen x + cos x + C|x·sen x − cos x + C|−x·sen x + cos x + C|(x²/2)·sen x + C|Por partes con u = x y dv = cos x dx: x·sen x − ∫sen x dx.
6.3.2|El área encerrada entre y = x² y y = 2x es:|4/3|8/3|4|2/3|∫₀² (2x − x²) dx = 4 − 8/3.
7.1.2|¿De cuántas formas se puede elegir un comité de 3 entre 5 mujeres y 4 hombres si debe haber al menos 2 mujeres?|50|40|84|60|C(5,2)·C(4,1) + C(5,3) = 40 + 10.
7.1.4|Al lanzar dos dados, ¿cuál es la probabilidad de que la suma sea mayor que 9?|1/6|1/4|5/36|1/12|Casos: suma 10 (3), 11 (2), 12 (1): 6/36.
7.1.6|De una urna con 5 bolas rojas y 3 azules se sacan dos sin reemplazo. ¿Probabilidad de que ambas sean rojas?|5/14|25/64|5/8|2/7|(5/8)(4/7) = 20/56.
7.1.8|La máquina A produce 60 % de las piezas con 2 % de defectos y la B 40 % con 5 %. Si una pieza es defectuosa, ¿probabilidad de que venga de B?|5/8|2/5|1/2|5/7|0.4·0.05 = 0.020 y 0.6·0.02 = 0.012; 0.020/0.032.
7.2.4|El promedio de cinco calificaciones es 8. Al quitar una, el promedio de las otras cuatro es 8.5. ¿Cuál se quitó?|6|7|5.5|8|40 − 34 = 6.
7.2.6|¿Cuál es la desviación estándar poblacional de 2, 4, 4, 4, 5, 5, 7, 9?|2|4|2.5|√8|La media es 5 y la varianza 32/8 = 4.
`);
addBank('Física', String.raw`
1.2.2|Dos fuerzas de 8 N y 5 N forman un ángulo de 60°. ¿Cuál es la magnitud de la resultante?|√129 N|13 N|√89 N|√49 N|R² = 8² + 5² + 2·8·5·cos 60° = 129.
1.4.2|Se lanza un proyectil a 40 m/s con un ángulo de 30° (g = 10 m/s²). ¿Cuál es su alcance en terreno plano?|80√3 m|80 m|160 m|40√3 m|R = v² sen 2θ / g = 1600·(√3/2)/10.
1.5.6|Un bloque baja por un plano inclinado de 37° con μ = 0.25 (g = 10, sen 37° = 0.6, cos 37° = 0.8). ¿Su aceleración?|4 m/s²|6 m/s²|8 m/s²|3.5 m/s²|a = g(sen θ − μ cos θ) = 10(0.6 − 0.2).
1.5.8|Un cuerpo de 3 kg a 4 m/s choca y se queda unido a otro de 1 kg en reposo. ¿Cuánta energía cinética se pierde?|6 J|0 J|18 J|24 J|v = 12/4 = 3 m/s. Antes 24 J, después 18 J.
1.5.15|Un resorte (k = 200 N/m) comprimido 0.2 m lanza una masa de 0.5 kg sobre una superficie sin fricción. ¿Con qué rapidez sale?|4 m/s|16 m/s|8 m/s|2 m/s|½kx² = 4 J = ½mv², v² = 16.
1.6.12|Un bloque flota con 3/4 de su volumen sumergido en agua. ¿Cuál es su densidad?|750 kg/m³|250 kg/m³|1333 kg/m³|1000 kg/m³|La fracción sumergida es la razón de densidades.
1.6.19|Por una tubería el agua va a 1 m/s. Si el diámetro se reduce a la mitad, la rapidez es:|4 m/s|2 m/s|0.5 m/s|8 m/s|El área se reduce a la cuarta parte y A·v se conserva.
1.7.4|Se mezclan 50 g de hielo a 0 °C con 200 g de agua a 40 °C (L = 80 cal/g). ¿Temperatura final?|16 °C|32 °C|20 °C|0 °C|200(40 − T) = 4000 + 50T, T = 16.
1.8.3|Dos cargas de 2 µC y 3 µC están a 30 cm (k = 9×10⁹). ¿Qué fuerza ejercen entre sí?|0.6 N|0.18 N|6 N|0.06 N|F = 9×10⁹·6×10⁻¹² / 0.09.
1.9.6|Dos resistores de 6 Ω y 3 Ω en paralelo se conectan en serie con uno de 4 Ω a una fuente de 12 V. ¿Qué corriente pasa por el de 3 Ω?|4/3 A|2 A|2/3 A|4 A|Total 6 Ω, I = 2 A. El paralelo tiene 4 V, así que 4/3 A.
1.9.8|Un foco de 60 W y 120 V se conecta a 60 V. Si su resistencia no cambia, ¿qué potencia consume?|15 W|30 W|60 W|120 W|P = V²/R: la mitad de voltaje da la cuarta parte.
1.11.19|Un protón entra perpendicularmente a un campo magnético uniforme. Su trayectoria es:|circular con rapidez constante|parabólica con rapidez creciente|rectilínea acelerada|circular con rapidez creciente|La fuerza es siempre perpendicular a la velocidad y no hace trabajo.
1.11.26|Un transformador ideal reduce de 240 V a 12 V. Si el secundario entrega 4 A, ¿cuánta corriente toma el primario?|0.2 A|80 A|4 A|0.5 A|La potencia se conserva: 48 W / 240 V.
1.12.10|Una onda tiene frecuencia de 50 Hz y la distancia entre dos crestas consecutivas es de 40 cm. ¿Cuánto tarda en recorrer 100 m?|5 s|2 s|50 s|0.8 s|v = 0.4·50 = 20 m/s.
1.12.16|Un objeto está a 6 cm de un espejo cóncavo de f = 10 cm. La imagen es:|virtual, derecha y a 15 cm|real, invertida y a 15 cm|virtual, invertida y a 3.75 cm|real, derecha y a 16 cm|1/q = 1/10 − 1/6 = −1/15.
`);
addBank('Química', String.raw`
2.1.5|Al balancear KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O, el coeficiente del HCl es:|16|8|10|5|2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O.
2.2.3|Un compuesto de fórmula empírica CH₂ tiene masa molar de 56 g/mol. ¿Su fórmula molecular?|C₄H₈|C₂H₄|C₅H₁₀|C₄H₁₀|56/14 = 4.
2.2.5|Al calentar 50 g de CaCO₃ (M = 100) se obtienen 16.8 g de CaO (M = 56). ¿Rendimiento?|60 %|33.6 %|84 %|56 %|Teórico: 0.5 mol · 56 = 28 g; 16.8/28.
1.5.1|Relaciona cada compuesto con el número de oxidación del nitrógeno: 1) NH₃, 2) N₂O, 3) NO₂, 4) HNO₃; a) +5, b) −3, c) +4, d) +1.|1b, 2d, 3c, 4a|1b, 2c, 3d, 4a|1a, 2d, 3c, 4b|1d, 2b, 3a, 4c|H es +1 y O es −2; la suma es cero.
3.2.1|Un gas ocupa 6 L a 2 atm y 300 K. ¿Qué volumen ocupará a 3 atm y 450 K?|6 L|4 L|9 L|13.5 L|V₂ = P₁V₁T₂/(T₁P₂) = 2·6·450/(300·3).
3.3.3|¿Cuántos gramos de NaOH (M = 40) se necesitan para 250 mL de disolución 0.4 M?|4 g|16 g|1 g|10 g|0.25 L · 0.4 mol/L = 0.1 mol.
3.4.5|¿Qué masa de cobre (M = 63.5, Cu²⁺) deposita una carga de 2 faradays?|63.5 g|127 g|31.75 g|2 g|Cada mol de Cu²⁺ requiere 2 mol de electrones.
4.1.7|C + O₂ → CO₂ tiene ΔH = −394 kJ y CO + ½O₂ → CO₂ tiene ΔH = −283 kJ. ¿ΔH de C + ½O₂ → CO?|−111 kJ|−677 kJ|+111 kJ|−172 kJ|Se invierte la segunda: −394 + 283.
4.2.8|En H₂ + I₂ ⇌ 2HI, en equilibrio [H₂] = [I₂] = 0.2 M y [HI] = 1.4 M. ¿Kc?|49|7|35|0.02|(1.4)² / (0.2·0.2) = 1.96/0.04.
4.2.9|Para N₂ + 3H₂ ⇌ 2NH₃ (exotérmica), ¿qué cambio aumenta el rendimiento de NH₃?|subir la presión y bajar la temperatura|bajar la presión y subir la temperatura|agregar un catalizador|retirar H₂|Hay menos moles de gas en productos y se libera calor.
4.3.6|¿Cuál es el pH de una disolución 0.005 M de Ba(OH)₂ (disociación completa)?|12|2|11.7|2.3|[OH⁻] = 0.01 M, pOH = 2.
2.3.7|¿Cuántos isómeros estructurales tiene el pentano, C₅H₁₂?|3|2|4|5|n-pentano, metilbutano y dimetilpropano.
2.4.11|Al reaccionar ácido etanoico con etanol en medio ácido se forma:|etanoato de etilo|éter dietílico|etanoato de metilo|butanoato de etilo|Esterificación de Fischer: se forma también agua.
`);
addBank('Biología', String.raw`
1.5.5|Dos padres heterocigotos (Aa × Aa) tienen un hijo. ¿Probabilidad de que sea portador sin mostrar el rasgo recesivo?|1/2|1/4|3/4|2/3|Genotipos: AA 1/4, Aa 1/2, aa 1/4.
1.5.5|Una mujer portadora de daltonismo (ligado al X) tiene hijos con un hombre de visión normal. ¿Qué se espera?|la mitad de los varones daltónicos|todas las niñas daltónicas|la mitad de las niñas daltónicas|todos los varones daltónicos|Los varones reciben su único X de la madre.
1.4.5|Una célula con 2n = 8 termina la meiosis. Cada célula hija tiene:|4 cromosomas|8 cromosomas|2 cromosomas|16 cromosomas|La meiosis reduce a la mitad el número.
1.3.2|Relaciona: 1) glucólisis, 2) ciclo de Krebs, 3) cadena respiratoria; a) crestas mitocondriales, b) citoplasma, c) matriz mitocondrial.|1b, 2c, 3a|1c, 2b, 3a|1b, 2a, 3c|1a, 2c, 3b|La glucólisis es citoplásmica; Krebs ocurre en la matriz.
1.2.5|Una célula que secreta muchas proteínas tendrá muy desarrollados:|el retículo rugoso y el aparato de Golgi|los lisosomas encargados de la digestión y una gran vacuola central|el retículo liso y los centriolos|los cloroplastos y la pared|Síntesis en ribosomas del RER y empaquetado en Golgi.
1.7.5|Si los productores fijan 10 000 kcal, ¿cuánta energía llega aproximadamente a los consumidores secundarios?|100 kcal|1000 kcal|10 kcal|2000 kcal|Pasa cerca del 10 % en cada nivel.
`);

T.T12 = 'Con frecuencia se afirma que la inteligencia artificial "aprende como un niño". La comparación seduce, pero engaña. Un niño reconoce un perro tras ver unos cuantos; muchos sistemas necesitan miles de imágenes etiquetadas. Además, el niño usa lo que sabe del mundo: entiende que un perro de peluche no ladra. Un modelo puede acertar en las fotografías con las que se le evaluó y fallar cuando cambia el fondo, porque quizá no aprendió a reconocer al animal, sino el césped que solía acompañarlo.\n\nEsto no vuelve inútiles a estas herramientas. Al contrario: conocer en qué se equivocan permite usarlas mejor. Lo imprudente es confiar en un porcentaje de aciertos sin preguntar en qué condiciones se obtuvo.';
T.T13 = 'CIUDAD.— El servicio de bicicletas compartidas sumará 40 estaciones antes de junio, anunció este lunes la Secretaría de Movilidad. La ampliación llevará el sistema a tres colonias del oriente que hoy carecen de él. Según la dependencia, los viajes diarios crecieron 18 % en un año. Usuarios consultados celebraron la medida, aunque advirtieron que en horas pico es común encontrar estaciones vacías, problema para el que la Secretaría no presentó un plan.';
addBank('Comprensión lectora', String.raw`
1.1.2.3|@T12 ¿Cuál es el propósito principal del autor?|matizar una comparación para que la herramienta se use con criterio|demostrar que la inteligencia artificial no sirve para resolver problemas reales|explicar cómo aprenden a hablar los niños|promover un modelo que reconoce animales|Critica la analogía, pero aclara que las herramientas no son inútiles.
1.1.2.2|@T12 El ejemplo del césped permite inferir que un modelo puede:|acertar apoyándose en rasgos ajenos al objeto que debe reconocer|reconocer con mayor precisión las fotografías de plantas que las fotografías de animales|fallar solo cuando las fotos tienen poca luz|aprender con pocas imágenes si hay césped|Asoció el fondo con la etiqueta.
1.1.1.1|@T12 ¿Qué función cumple el segundo párrafo?|acotar el alcance de la crítica y extraer una recomendación|presentar una tesis opuesta que sustituye a la primera|narrar un caso que ocurrió antes|enumerar las causas de los errores|Empieza concediendo utilidad y termina recomendando prudencia.
1.1.1.3|@T12 ¿Qué enunciado resume mejor la idea principal?|Comparar la IA con un niño oculta diferencias que importan al juzgar sus resultados|Los niños necesitan ver miles de imágenes distintas antes de que puedan reconocer correctamente a un perro|Los porcentajes de aciertos siempre son falsos|Los sistemas fallan cuando ven un perro de peluche|Las demás opciones deforman o exageran detalles.
1.3.1.3|@T13 ¿Cuál es la información de mayor jerarquía en la nota?|la ampliación de 40 estaciones antes de junio|la opinión que tienen los usuarios sobre la ampliación del servicio|el crecimiento de 18 % de los viajes|las estaciones vacías en hora pico|Es el hecho anunciado y encabeza la entrada.
1.3.2.3|@T13 De la nota se puede inferir que:|sumar estaciones no garantiza resolver la falta de bicicletas en hora pico|el servicio de bicicletas dejará de operar en las estaciones del poniente a partir de junio|los usuarios rechazan la ampliación|los viajes disminuirán en junio|El problema señalado queda sin plan.
1.3.1.2|@T13 ¿Qué dato de la noticia NO se proporciona?|cuánto costará la ampliación|quién la anunció|cuándo se anunció|a qué zona de la ciudad llegará|No se menciona ningún presupuesto.
`);
addBank('Competencia escrita', String.raw`
2.1.1.2|¿Qué oración tiene la concordancia correcta?|Hubo muchas quejas sobre el servicio.|Hubieron muchas quejas sobre el servicio.|Habían muchas quejas sobre el servicio.|Se venden boleto en la entrada.|Haber impersonal se conjuga solo en singular.
2.1.2.1|Ordena para formar un párrafo coherente: 1) Por ello, varias ciudades buscan reducirlo. 2) El ruido constante afecta el sueño y la concentración. 3) Una medida común es limitar el horario de las obras. 4) Sin embargo, su efecto depende de que se vigile el cumplimiento.|2, 1, 3, 4|1, 2, 3, 4|2, 3, 4, 1|3, 4, 2, 1|Problema, consecuencia, medida y objeción.
2.3.1.2|¿Qué opción tiene todas las tildes correctas?|Él me preguntó si aún quería más té.|El me preguntó si aún quería más té.|Él me preguntó si aun quería mas té.|Él me pregunto si aún queria más te.|Él (pronombre), aún (todavía), más (cantidad) y té (bebida) llevan tilde.
2.3.2|Solo aprobaron quienes estudiaron. ¿Qué oración lo expresa con la puntuación correcta?|Los alumnos que estudiaron aprobaron; los demás repetirán.|Los alumnos, que estudiaron, aprobaron; los demás repetirán.|Los alumnos; que estudiaron aprobaron, los demás repetirán.|Los alumnos que, estudiaron aprobaron los demás, repetirán.|Sin comas, «que estudiaron» limita a quiénes; el punto y coma separa las dos ideas.
2.4.3.1|¿En qué oración el gerundio se usa incorrectamente?|Se cayó de la escalera, rompiéndose el brazo dos días después.|Entró a la casa cantando la canción que había escuchado en la radio.|Estudiando diario, mejorarás.|Vimos a los niños jugando en el patio.|El gerundio no debe expresar una acción posterior.
2.4.3.2|Completa: «No sé ___ se fue ni el motivo ___ no avisó.»|por qué – por el que|porque – por que|porqué – porque|por que – por qué|Interrogativa indirecta y después preposición más relativo.
2.4.1|¿Qué oración presenta una anfibología (ambigüedad)?|Pedro le dijo a Luis que su hermana había llegado.|Subió para arriba sin avisar.|Hubieron varios problemas durante la reunión que tuvimos ayer.|Me se olvidó la tarea.|No se sabe de quién es la hermana.
2.4.4.5|En el sistema APA, ¿cuál es una cita parentética correcta?|(García, 2020, p. 15)|[García; p. 15; 2020]|(2020, García: 15)|(p. 15, García)|Autor, año y página separados por comas.
2.2.3|Elige la opción correcta: «___ un accidente, ___ que llamar a la ambulancia que está ___.»|Hubo – hay – ahí|Ubo – ay – hay|Hubo – ahí – ay|Uvo – hay – ahí|Hay es de haber, ahí es lugar y ay es exclamación.
`);
addBank('Historia y entorno', String.raw`
1.3.2|Ordena cronológicamente: 1) Constitución liberal, 2) Guerra de Reforma, 3) Segundo Imperio, 4) Restauración de la República.|1, 2, 3, 4|2, 1, 3, 4|1, 3, 2, 4|3, 1, 2, 4|1857, 1858-1861, 1864-1867 y 1867.
1.4.2|Relaciona: 1) Plan de San Luis, 2) Plan de Ayala, 3) Plan de Guadalupe; a) Carranza contra Huerta, b) Madero contra Díaz, c) Zapata por la tierra.|1b, 2c, 3a|1a, 2c, 3b|1b, 2a, 3c|1c, 2b, 3a|San Luis 1910, Ayala 1911, Guadalupe 1913.
2.2.1|¿Cuál fue una consecuencia de la crisis de 1929 en México?|cayeron las exportaciones y regresaron miles de trabajadores de Estados Unidos|creció de inmediato la venta de minerales mexicanos al exterior y aumentó el empleo en las zonas mineras|se firmó el TLCAN|se nacionalizó la banca|La contracción estadounidense redujo la demanda y el empleo.
1.6.3|¿Qué sucedió en México con el llamado «error de diciembre» de 1994?|una fuerte devaluación del peso y una crisis financiera|la expropiación petrolera|la reforma agraria|el fin de la sustitución de importaciones en 1940|La devaluación detonó la crisis de 1995.
2.9.2|Relaciona los artículos constitucionales: 1) 3.º, 2) 27, 3) 123; a) trabajo, b) educación, c) tierras y aguas.|1b, 2c, 3a|1a, 2c, 3b|1b, 2a, 3c|1c, 2b, 3a|3.º educación, 27 propiedad de la nación y 123 trabajo.
`);
T.T14 = 'Dear applicants: our summer internship runs from June 3 to August 9. Interns work 30 hours a week and receive a small monthly payment. You do not need previous experience, but you must be able to attend the office at least three days a week. Applications without a letter from a teacher will not be considered. Send yours before April 15.';
addBank('Inglés', String.raw`
1.5.1|@T14 Which applicant would be rejected?|One who has no letter from a teacher|One who has no previous experience|One who can go to the office four days a week|One who applies on April 10|Applications without the letter are not considered.
1.7.2|@T14 What can be inferred about the internship?|Part of the work may be done away from the office|It is unpaid|It lasts the whole year|It is only for students who already have work experience|Only three office days are required.
1.3.1|@T14 What must an applicant do to be considered?|Get a teacher's letter and send it before April 15|Work at least 30 hours during April and then send the schedule to the office|Visit the office on June 3|Pay a monthly fee|Both the letter and the deadline are required.
`);
