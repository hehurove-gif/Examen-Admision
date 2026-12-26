// Preguntas nuevas, con el nivel que les dio una revisión a ciegas (IA). subtema|pregunta|CORRECTA|d|d|d|explicación
// Difíciles
addBank('Física', `
1.4.1|Un auto parte del reposo, acelera a 2 m/s² durante 10 s y luego frena a 4 m/s² hasta detenerse. ¿Qué distancia total recorre?|150 m|100 m|200 m|125 m|Acelerando recorre 100 m y llega a 20 m/s; frenando, 400/8 = 50 m.
1.4.2|Desde una torre de 60 m se lanza una piedra hacia arriba a 20 m/s (g = 10 m/s²). ¿Cuánto tarda en llegar al suelo?|6 s|4 s|5 s|8 s|−60 = 20t − 5t², de donde t² − 4t − 12 = 0 y t = 6.
1.5.2|Dos bloques de 3 kg y 2 kg cuelgan de una polea ideal (g = 10 m/s²). ¿Cuál es la tensión de la cuerda?|24 N|20 N|30 N|50 N|a = 10/5 = 2 m/s²; T = 2·(10 + 2) = 24 N.
1.5.2|Un bloque de 4 kg sobre una mesa con μ = 0.25 se une por una polea a otro colgante de 2 kg (g = 10 m/s²). ¿Qué aceleración tienen?|5/3 m/s²|10/3 m/s²|5/2 m/s²|1 m/s²|(20 − 0.25·40)/6 = 10/6.
1.6.15|Un cuerpo pesa 50 N en el aire y 30 N sumergido en agua (g = 10 m/s²). ¿Cuál es su densidad?|2500 kg/m³|1500 kg/m³|1667 kg/m³|600 kg/m³|El empuje de 20 N da V = 0.002 m³; 5 kg / 0.002 m³.
1.8.11|Cargas de +4 µC y +1 µC están separadas 30 cm. ¿A qué distancia de la de +4 µC es nulo el campo eléctrico?|20 cm|10 cm|15 cm|24 cm|4/x² = 1/(30 − x)² da x = 2(30 − x).
1.12.16|Una lente convergente forma una imagen real del triple de tamaño de un objeto colocado a 20 cm. ¿Cuál es su distancia focal?|15 cm|30 cm|10 cm|60 cm|q = 3p = 60; 1/f = 1/20 + 1/60 = 1/15.
1.5.9|Un motor sube 200 kg a 15 m en 20 s con rendimiento de 75 % (g = 10 m/s²). ¿Qué potencia consume?|2000 W|1500 W|1125 W|30 000 W|Potencia útil 30 000/20 = 1500 W; entre 0.75.
1.9.7|Un foco de 100 W y otro de 25 W, ambos para 120 V, se conectan en serie a 120 V. ¿Cuál brilla más?|el de 25 W|el de 100 W|brillan igual|ninguno enciende|El de 25 W tiene mayor resistencia y con la misma corriente disipa más.
1.4.2|Un cuerpo en caída libre recorre 35 m durante cierto segundo (g = 10 m/s², desde el reposo). ¿Cuál segundo es?|el cuarto|el tercero|el quinto|el séptimo|La distancia del segundo n es 5(2n − 1) = 35, n = 4.
1.5.6|Un bloque sube por un plano de 37° con velocidad inicial de 10 m/s y μ = 0.5 (g = 10, sen 37° = 0.6, cos 37° = 0.8). ¿Qué distancia recorre antes de detenerse?|5 m|8.33 m|25 m|10 m|La desaceleración es 10(0.6 + 0.5·0.8) = 10 m/s²; d = 100/20.
1.5.15|Un carrito entra a un rizo circular de radio 2 m sin fricción. ¿Desde qué altura mínima sobre la base del rizo debe soltarse desde el reposo para no despegarse arriba?|5 m|4 m|6 m|3 m|Arriba v² = gR; h = 2R + R/2.
1.12.16|Un espejo cóncavo forma una imagen real a 60 cm cuando el objeto está a 30 cm. Si el objeto se acerca a 10 cm, la imagen queda:|virtual, a 20 cm|real, a 20 cm|virtual, a 7 cm|real, a 40 cm|f = 20 cm; 1/q = 1/20 − 1/10 = −1/20.
`);
addBank('Química', `
2.2.4|Se mezclan 4 g de H₂ con 16 g de O₂ para formar agua. ¿Cuánta agua se obtiene como máximo?|18 g|20 g|36 g|9 g|Hay 2 mol de H₂ y 0.5 mol de O₂; el oxígeno limita y da 1 mol de H₂O.
4.3.8|¿Qué volumen de NaOH 0.1 M neutraliza 25 mL de H₂SO₄ 0.2 M?|100 mL|50 mL|25 mL|12.5 mL|0.005 mol de ácido aportan 0.01 mol de H⁺.
4.2.8|Se colocan 1 mol de A en 1 L; en A ⇌ 2B reacciona el 50 %. ¿Cuál es Kc?|2|1|0.5|4|[A] = 0.5 y [B] = 1; 1²/0.5.
2.2.3|Un compuesto tiene 40 % de C, 6.7 % de H y 53.3 % de O, con masa molar 180 g/mol. ¿Cuál es su fórmula molecular?|C₆H₁₂O₆|CH₂O|C₃H₆O₃|C₁₂H₂₂O₁₁|La empírica es CH₂O (30 g/mol) y 180/30 = 6.
2.2.5|Si el rendimiento de N₂ + 3H₂ → 2NH₃ es 40 %, ¿cuántos moles de NH₃ se obtienen con 6 mol de H₂ y 3 mol de N₂?|1.6 mol|4 mol|2.4 mol|1.2 mol|Limita el H₂: daría 4 mol; el 40 % es 1.6.
3.4.5|¿Cuántos minutos tarda una corriente de 9.65 A en depositar 6.35 g de cobre (M = 63.5) desde Cu²⁺? (F = 96 500 C/mol)|33.3 min|16.7 min|66.7 min|10 min|0.2 mol de e⁻ son 19 300 C; 2000 s.
`);
// Medias (1) y fáciles (0)
for (const [m, lv, text] of [
['Física', 1, `
1.3.3|Una viga uniforme de 4 m y 100 N descansa en sus extremos. Una carga de 200 N está a 1 m del extremo izquierdo. ¿Cuánto soporta el apoyo izquierdo?|200 N|150 N|100 N|250 N|Momentos en el apoyo derecho: 4F = 100·2 + 200·3.
1.5.7|Un planeta tiene el doble de masa y el doble de radio que la Tierra. Si en la Tierra g = 10 m/s², ¿cuánto vale g en ese planeta?|5 m/s²|10 m/s²|20 m/s²|2.5 m/s²|g es proporcional a M/R²: 2/4.
1.5.16|Una esfera de 2 kg a 6 m/s choca de frente, elásticamente, con otra de 1 kg en reposo. ¿Qué rapidez adquiere la de 1 kg?|8 m/s|4 m/s|6 m/s|12 m/s|En choque elástico v₂ = 2m₁v/(m₁ + m₂) = 24/3.
1.5.16|Una pelota de 0.2 kg llega a una pared a 15 m/s y rebota a 10 m/s. Si el contacto dura 0.05 s, ¿qué fuerza media recibe?|100 N|20 N|60 N|500 N|Δp = 0.2·25 = 5 kg·m/s; F = 5/0.05.
1.6.15|Un bloque de madera de densidad 600 kg/m³ y 0.01 m³ flota en agua (g = 10 m/s²). ¿Qué fuerza hacia abajo lo sumerge por completo?|40 N|60 N|100 N|16 N|Empuje total 100 N menos el peso de 60 N.
1.7.3|¿Cuánto calor se necesita para pasar 100 g de hielo a −10 °C a agua a 20 °C? (c hielo 0.5 cal/g°C, c agua 1 cal/g°C, L = 80 cal/g)|10 500 cal|10 000 cal|8500 cal|3000 cal|500 + 8000 + 2000.
1.8.10|Tres cargas iguales están en línea, separadas 10 cm entre vecinas. Si la fuerza entre dos vecinas es F, la fuerza neta sobre una de los extremos es:|5F/4|2F|3F/4|3F/2|F de la vecina más F/4 de la lejana, en el mismo sentido.
1.9.10|Una resistencia de 2 Ω está en serie con un paralelo de 12 Ω y 6 Ω, a 18 V. ¿Qué corriente pasa por la de 12 Ω?|1 A|2 A|3 A|1.5 A|R total 6 Ω, I = 3 A; el paralelo tiene 12 V.
1.9.7|Un calentador de 10 Ω conectado a 100 V calienta 1 kg de agua durante 42 s. ¿Cuánto sube su temperatura? (1 cal = 4.2 J, c agua 1 cal/g°C, sin pérdidas)|10 °C|42 °C|2.4 °C|100 °C|P = 1000 W; E = 42 000 J = 10 000 cal para 1000 g.
1.8.16|Un capacitor de 4 µF cargado a 30 V se conecta en paralelo con uno de 2 µF descargado. ¿Qué voltaje final queda?|20 V|30 V|15 V|10 V|La carga de 120 µC se reparte en 6 µF.
`],
['Física', 0, `
1.3.3|Una lámpara de 60 N cuelga de dos cables que forman 30° cada uno con la horizontal. ¿Cuál es la tensión de cada cable?|60 N|30 N|35 N|120 N|2T·sen 30° = 60.
`],
['Química', 1, `
2.2.4|Reaccionan 54 g de Al (M = 27) con 213 g de Cl₂ (M = 71) para dar AlCl₃ (M = 133.5). ¿Cuántos gramos de producto se forman como máximo?|267 g|200.25 g|400.5 g|133.5 g|Hay 2 mol de Al y 3 mol de Cl₂, justo en proporción 2:3; salen 2 mol.
2.2.6|Al tratar 25 g de caliza impura con HCl se liberan 4.48 L de CO₂ en condiciones normales. ¿Qué porcentaje de CaCO₃ (M = 100) tiene?|80 %|20 %|45 %|90 %|0.2 mol de CO₂ provienen de 20 g de CaCO₃.
2.2.3|Al calentar 4.99 g de CuSO₄·xH₂O quedan 3.19 g de sal anhidra (M = 159.5; agua = 18). ¿Cuánto vale x?|5|2|7|10|0.02 mol de sal y 0.1 mol de agua.
2.2.2|Se queman 0.1 mol de un hidrocarburo y se obtienen 13.2 g de CO₂ y 7.2 g de agua. ¿Cuál es su fórmula?|C₃H₈|C₃H₆|C₂H₆|C₄H₈|0.3 mol de C y 0.8 mol de H por 0.1 mol.
3.2.4|Un gas tiene densidad de 1.96 g/L a 273 K y 1 atm. ¿Cuál puede ser?|CO₂ (M = 44)|O₂ (M = 32)|N₂ (M = 28)|SO₂ (M = 64)|M = 1.96·22.4 = 43.9 g/mol.
3.3.4|¿Qué molaridad tiene un H₂SO₄ (M = 98) al 49 % en masa y densidad 1.4 g/mL?|7 M|5 M|14 M|3.5 M|1 L pesa 1400 g y tiene 686 g de ácido: 7 mol.
4.3.8|Se mezclan 100 mL de HCl 0.3 M con 100 mL de NaOH 0.1 M. ¿Cuál es el pH final?|1|2|13|0.7|Sobran 0.02 mol de H⁺ en 0.2 L: 0.1 M.
4.3.6|Un ácido débil 0.1 M tiene pH 3. ¿Cuál es su Ka aproximada?|10⁻⁵|10⁻³|10⁻⁶|10⁻²|[H⁺]² / 0.1 = 10⁻⁶ / 10⁻¹.
4.2.8|En H₂ + I₂ ⇌ 2HI con Kc = 64 se parte de 1 M de H₂ y 1 M de I₂. ¿Cuál es [HI] en el equilibrio?|1.6 M|0.8 M|1.8 M|2 M|2x/(1 − x) = 8 da x = 0.8.
4.2.6|Para A + B → C, al duplicar [A] la rapidez se duplica y al duplicar [B] se cuadruplica. Si ambas se triplican, la rapidez se multiplica por:|27|9|18|6|v = k[A][B]², así que 3·3².
4.1.7|Con C + O₂ → CO₂ (−394 kJ), H₂ + ½O₂ → H₂O (−286 kJ) y CH₄ + 2O₂ → CO₂ + 2H₂O (−890 kJ), ¿cuál es ΔH de formación del CH₄?|−76 kJ|+76 kJ|−210 kJ|−1570 kJ|−394 + 2(−286) − (−890).
2.1.5|Al balancear KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O con enteros mínimos, ¿cuál es el coeficiente del HCl?|16|8|10|5|2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O.
2.1.5|En la reacción en medio ácido MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺, ¿cuántos H⁺ aparecen al balancear por completo?|8|4|5|10|MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.
`],
['Química', 0, `
3.2.4|Un globo tiene 3 L a 1 atm y 27 °C. ¿Qué volumen tendrá a 0.5 atm y −23 °C?|5 L|6 L|1.25 L|2.5 L|V = 3·(1/0.5)·(250/300).
4.3.8|¿Qué masa molar tiene un ácido monoprótico si 0.90 g se neutralizan con 30 mL de NaOH 0.5 M?|60 g/mol|30 g/mol|90 g/mol|45 g/mol|0.015 mol de ácido en 0.90 g.
1.2.3|El cloro (masa promedio 35.5) tiene isótopos de masa 35 y 37. ¿Qué porcentaje es de masa 35?|75 %|25 %|50 %|65 %|35x + 37(1 − x) = 35.5 da x = 0.75.
`],
]) text.trim().split('\n').forEach((line) => {
  const [g, ...row] = line.split('|'), e = row.pop();
  B[m].push(row); G[m].push(g);
  EXP[hid(m + '|' + row[0])] = e;
  if (lv) MEDIA.add(hid(m + '|' + row[0]));
});
