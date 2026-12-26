/* Segunda tanda de avanzadas, construidas sobre los formatos de la primera */
T.T15 = 'Desde que la biblioteca de la colonia amplió su horario nocturno, sus préstamos subieron 30 %. Algunos vecinos concluyen que abrir de noche "crea lectores". Puede ser, pero en el mismo mes se inscribieron los alumnos de una secundaria cercana, a quienes se les pidió leer tres novelas. Mientras no sepamos quiénes piden los libros y a qué hora, celebrar el horario como la causa es adelantarse. Conviene mantenerlo unos meses más y registrar ambos datos: cuesta poco y evitaría decidir a ciegas.';
T.T16 = 'Our library is testing a new rule this month. Students may borrow up to five books, but only two of them can be from the exam preparation shelf, because those copies are limited. Books are lent for two weeks. You can renew a book once, unless another student is waiting for it. Late returns do not cost money; instead, you cannot borrow again for as many days as you were late.';
addBank('Comprensión lectora', String.raw`
1.1.2.3|@T15 ¿Cuál es la postura del autor?|no hay evidencia suficiente para atribuir el aumento al horario|el horario nocturno debe cancelarse|abrir de noche crea lectores sin duda, por lo que la medida debe extenderse a todas las bibliotecas|la secundaria causó todo el aumento|Señala otra causa posible y pide datos antes de concluir.
1.1.2.2|@T15 ¿Qué hallazgo apoyaría más la opinión de los vecinos?|que el aumento venga de préstamos nocturnos hechos por personas ajenas a la secundaria|que casi todos los préstamos registrados en el horario nocturno sean de las tres novelas que pidieron en la escuela|que los alumnos solo acudan por la mañana a pedir esas novelas|que el horario nocturno cueste poco|Eso descartaría la explicación alternativa y ligaría el alza al horario.
1.1.1.3|@T15 La mención de la secundaria sirve para:|introducir una explicación alternativa del aumento|demostrar que los vecinos mienten sobre el uso de la biblioteca|recomendar tres novelas|cambiar de tema|Es otro factor que coincidió en el tiempo.
`);
addBank('Competencia escrita', String.raw`
2.1.2.5|Completa: «El método es barato; ___, requiere personal capacitado, ___ no cualquier escuela puede aplicarlo».|no obstante – de modo que|por lo tanto – aunque|es decir – sino que|además – a pesar de que|Primero hay contraste y luego consecuencia.
2.4.3.3|Pasa a estilo indirecto: El maestro preguntó: «¿Ya terminaron su proyecto?»|El maestro preguntó si ya habían terminado su proyecto.|El maestro preguntó que ya terminaron su proyecto.|El maestro preguntó si ya terminaron mi proyecto.|El maestro preguntó de que si ya habían terminado.|La pregunta cerrada pasa con «si» y el pretérito se vuelve pluscuamperfecto.
2.1.1.2|¿Qué oración tiene un error de concordancia verbal?|La lista de materiales necesarios para las prácticas ya están publicadas.|Ni el director ni los maestros de la escuela asistieron a la reunión de la tarde.|El conjunto de datos fue analizado.|Me preocupan los resultados.|El núcleo es «lista», en singular.
`);
addBank('Biología', String.raw`
1.5.5|En los guisantes, A (amarillo) domina sobre a (verde) y R (liso) sobre r (rugoso). En el cruce AaRr × AaRr, ¿qué fracción será verde y lisa?|3/16|9/16|1/16|1/4|Verde 1/4 por liso 3/4.
1.5.5|Una persona de sangre tipo A (genotipo AO) tiene hijos con una tipo B (BO). ¿Probabilidad de un hijo tipo O?|1/4|0|1/2|3/4|Solo OO: 1/2 · 1/2.
1.2.4|Una célula se coloca en una disolución muy concentrada en sal. ¿Qué le ocurre?|pierde agua por ósmosis y se encoge|gana agua hasta reventar|absorbe la sal y crece|no cambia porque la membrana es impermeable al agua|El agua sale hacia donde hay más soluto.
1.4.5|¿En qué etapa del ciclo celular se duplica el ADN?|fase S de la interfase|profase|metafase de la mitosis|citocinesis|La replicación ocurre antes de la división.
1.3.2|Si a una célula animal se le bloquea la cadena respiratoria, lo esperable es que:|produzca mucho menos ATP y aumente la fermentación láctica|libere mayor cantidad de oxígeno como producto de desecho y detenga la glucólisis por completo|produzca etanol en cantidad|aumente la producción de ATP|Queda la glucólisis, que regenera NAD⁺ con ácido láctico.
`);
addBank('Historia y entorno', String.raw`
1.2.5|Ordena: 1) Sentimientos de la Nación, 2) Grito de Dolores, 3) Plan de Iguala, 4) Entrada del Ejército Trigarante.|2, 1, 3, 4|1, 2, 3, 4|2, 3, 1, 4|3, 2, 1, 4|1810, 1813, febrero de 1821 y septiembre de 1821.
2.3.3|Relaciona: 1) FMI, 2) OMS, 3) UNESCO; a) educación y cultura, b) estabilidad monetaria, c) salud.|1b, 2c, 3a|1a, 2c, 3b|1c, 2a, 3b|1b, 2a, 3c|Cada organismo tiene su ámbito.
2.4.2|Si el PIB nominal creció 8 % y la inflación fue de 5 %, el PIB real creció aproximadamente:|3 %|13 %|8 %|40 %|El crecimiento real descuenta la inflación.
1.3.4|¿Cuál describe mejor la economía del Porfiriato?|inversión extranjera y ferrocarriles, con tierra muy concentrada|reparto agrario extenso y nacionalización de las principales industrias del país|cierre al capital extranjero|sustitución de importaciones con banca estatal|Hubo modernización desigual.
2.2.1|En la crisis de 1929, la propuesta asociada a Keynes fue:|que el Estado aumentara el gasto para reactivar la demanda|que el Estado redujera todo su gasto hasta equilibrar de nuevo el presupuesto|esperar sin intervenir|abolir la moneda|Defendió la intervención estatal contracíclica.
`);
addBank('Inglés', String.raw`
1.4.2|@T16 Ana already has one book from the exam preparation shelf and two novels. What can she still borrow?|One more exam preparation book and one other book|Three exam preparation books|Nothing at all until she returns the two novels that she has at home|Two exam preparation books|Five in total and two from that shelf: two books left, one of them from the shelf.
1.3.1|@T16 Luis returned a book three days late. What happens?|He cannot borrow books for three days|He pays three coins|He loses the right to renew forever|Nothing happens|The block lasts as many days as the delay.
1.7.2|@T16 When is it impossible to renew a book?|When another student is waiting for it|When it is from the exam shelf|When the book has already been at home for one week|When the student has five books|The only stated exception besides having renewed once.
`);
