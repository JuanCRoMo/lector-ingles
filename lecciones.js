/*
  LECCIONES DE GRAMÁTICA (funcionan sin internet y sin API)
  ---------------------------------------------------------
  Cada lección es un objeto con:
    id     → identificador único (no lo cambies si ya tienes progreso guardado)
    t      → título
    lvl    → nivel orientativo (A1, A2, B1, B2)
    intro  → explicación corta en español
    rules  → lista de reglas (texto en español; puede llevar ejemplos en inglés)
    ex     → ejemplos [inglés, español]; los de ciencia salen del estilo del libro
    tip    → consejo práctico para leer el libro
    quiz   → preguntas [pregunta, [opciones], índice de la correcta, explicación]
  Para agregar una lección nueva, copia un bloque { ... } y cambia el id.
*/
window.LECCIONES = [
{ id: 'oracion', t: 'Cómo se arma una oración en inglés', lvl: 'A1',
  intro: 'El inglés casi siempre sigue el orden Sujeto + Verbo + Complemento. A diferencia del español, el sujeto no se puede omitir: si en español dices "Es importante", en inglés necesitas "It is important".',
  rules: [
    'Orden fijo: sujeto → verbo → objeto → lugar → tiempo. "Cells produce energy in the mitochondria every second."',
    'El sujeto es obligatorio. Cuando no hay sujeto real se usa "it" o "there": "It is cold", "There are two types of muscle".',
    'El adjetivo va ANTES del sustantivo: "red blood cells" (células rojas de la sangre), nunca "cells red".',
    'Cuando hay varios sustantivos seguidos, el último es el principal y los anteriores lo describen: "body temperature regulation" = la regulación de la temperatura corporal. Léelo de derecha a izquierda.',
    'Las preguntas invierten el orden o usan un auxiliar: "Is it alive?", "Do fish sleep?"'
  ],
  ex: [
    ['Animals need oxygen.', 'Los animales necesitan oxígeno.'],
    ['There are many types of neurons.', 'Hay muchos tipos de neuronas.'],
    ['It is difficult to measure metabolic rate.', 'Es difícil medir la tasa metabólica.'],
    ['The hummingbird has a very high heart rate.', 'El colibrí tiene una frecuencia cardiaca muy alta.'],
    ['muscle fiber contraction', 'la contracción de la fibra muscular']
  ],
  tip: 'Cuando una oración del libro te parezca enredada, busca primero el verbo principal. Lo que está antes es el sujeto; lo que viene después es lo que le pasa.',
  quiz: [
    ['¿Cuál está bien escrita?', ['Is important the temperature.', 'The temperature is important.', 'Important is the temperature.'], 1, 'Sujeto (the temperature) + verbo (is) + complemento (important).'],
    ['"Es necesario más estudio" en inglés es:', ['Is necessary more study.', 'More study necessary is.', 'More study is necessary.'], 2, 'El inglés necesita un sujeto explícito antes del verbo.'],
    ['"blood glucose levels" significa:', ['la glucosa de los niveles de sangre', 'los niveles de glucosa en la sangre', 'la sangre de los niveles de glucosa'], 1, 'Se lee de derecha a izquierda: levels (niveles) de glucose en la blood.']
  ] },

{ id: 'tobe', t: 'El verbo "to be" (ser y estar)', lvl: 'A1',
  intro: '"To be" significa a la vez ser y estar. Es el verbo más común del inglés y también sirve como auxiliar para la voz pasiva y los tiempos continuos.',
  rules: [
    'Presente: I am · you are · he/she/it is · we are · they are.',
    'Pasado: I was · you were · he/she/it was · we were · they were.',
    'Negativo: se agrega "not" después: "is not" (isn\'t), "are not" (aren\'t), "was not" (wasn\'t).',
    'Pregunta: se pone delante del sujeto: "Is the cell alive?"',
    'Participio: "been" (have been = ha sido / ha estado).'
  ],
  ex: [
    ['The heart is a muscle.', 'El corazón es un músculo.'],
    ['The animals were cold.', 'Los animales estaban fríos.'],
    ['Water is essential for life.', 'El agua es esencial para la vida.'],
    ['These results are not surprising.', 'Estos resultados no son sorprendentes.']
  ],
  tip: 'Si ves "is/are/was/were + verbo terminado en -ed o irregular", probablemente es voz pasiva (lección aparte). Si ves "is/are + verbo-ing", es presente continuo.',
  quiz: [
    ['"Las células estaban dañadas" →', ['The cells was damaged.', 'The cells were damaged.', 'The cells is damaged.'], 1, '"Cells" es plural, entonces el pasado es "were".'],
    ['"The fish ___ in cold water." (presente, singular)', ['are', 'is', 'am'], 1, 'Un solo pez → is. (Ojo: "fish" puede ser plural también; aquí el verbo nos dice que es uno.)'],
    ['¿Qué significa "has been"?', ['ha sido / ha estado', 'será', 'estaba siendo'], 0, 'have/has + been = presente perfecto de "to be".']
  ] },

{ id: 'presente', t: 'Presente simple: hechos y verdades generales', lvl: 'A1',
  intro: 'El presente simple se usa para hechos que siempre son ciertos, hábitos y descripciones. Es el tiempo que más vas a ver en un libro de texto, porque la ciencia describe cómo funcionan las cosas.',
  rules: [
    'Forma: el verbo en su forma base. "Cells divide."',
    'Con he / she / it (o un sujeto singular) se agrega -s: "The heart pumps blood." Ojo con -es: "it goes", "it passes", y y→ies: "it carries".',
    'Negativo: do not / does not + verbo base: "Fish do not breathe air." "The cell does not divide." (sin -s después de does).',
    'Pregunta: Do / Does + sujeto + verbo base: "Does the liver store glucose?"',
    'Palabras que lo acompañan: always, usually, often, sometimes, never, generally.'
  ],
  ex: [
    ['The kidney filters the blood.', 'El riñón filtra la sangre.'],
    ['Birds maintain a high body temperature.', 'Las aves mantienen una temperatura corporal alta.'],
    ['Hemoglobin carries oxygen.', 'La hemoglobina transporta oxígeno.'],
    ['Reptiles do not produce much heat.', 'Los reptiles no producen mucho calor.'],
    ['Does this enzyme require ATP?', '¿Esta enzima requiere ATP?']
  ],
  tip: 'La -s al final del verbo NO significa plural: "the muscle contracts" = el músculo se contrae. En los verbos, la -s indica un sujeto singular.',
  quiz: [
    ['"The heart ___ blood to the lungs."', ['pump', 'pumps', 'pumping'], 1, 'Sujeto singular (the heart) → verbo con -s.'],
    ['Negativo correcto:', ['The cell does not divides.', 'The cell not divide.', 'The cell does not divide.'], 2, 'Después de "does" el verbo va sin -s.'],
    ['"Hemoglobin carries oxygen" está en presente porque:', ['es algo que pasó ayer', 'es un hecho general', 'es un plan futuro'], 1, 'El presente simple describe hechos que siempre son ciertos.']
  ] },

{ id: 'continuo', t: 'Presente continuo: lo que está pasando', lvl: 'A2',
  intro: 'Se forma con am/is/are + verbo-ing y describe algo que está ocurriendo ahora o un proceso en curso. Equivale a "estar + -ando/-iendo".',
  rules: [
    'Forma: sujeto + am/is/are + verbo-ing. "The cell is dividing." = La célula se está dividiendo.',
    'Ortografía: make → making (se quita la e), run → running (se duplica la consonante), die → dying.',
    'Negativo: "is not growing". Pregunta: "Is the animal breathing?"',
    'En pasado: was/were + -ing = estaba + -ando: "The bird was flying."',
    'Algunos verbos casi nunca van en continuo porque no son acciones: know, need, contain, consist, belong.'
  ],
  ex: [
    ['Scientists are studying how hummingbirds hover.', 'Los científicos están estudiando cómo se mantienen en el aire los colibríes.'],
    ['The temperature is rising.', 'La temperatura está subiendo.'],
    ['The muscle was contracting during the experiment.', 'El músculo se estaba contrayendo durante el experimento.'],
    ['Blood contains red cells.', 'La sangre contiene glóbulos rojos. (contain NO va en continuo)']
  ],
  tip: 'No toda palabra terminada en -ing es presente continuo: si no hay is/are/was antes, puede ser un gerundio (lección de -ing).',
  quiz: [
    ['"La célula se está dividiendo" →', ['The cell divides.', 'The cell is dividing.', 'The cell dividing.'], 1, 'Proceso en curso: is + dividing.'],
    ['¿Cuál suena raro en inglés?', ['Blood is containing cells.', 'Blood contains cells.', 'The heart is beating fast.'], 0, '"Contain" es un verbo de estado; no se usa en continuo.'],
    ['"was flying" significa:', ['volará', 'estaba volando', 'ha volado'], 1, 'was + -ing = pasado continuo.']
  ] },

{ id: 'pasado', t: 'Pasado simple: regulares e irregulares', lvl: 'A2',
  intro: 'El pasado simple habla de algo que ya pasó y terminó. En los libros de ciencia lo verás en la historia de los descubrimientos y en la descripción de experimentos.',
  rules: [
    'Verbos regulares: se agrega -ed. work → worked, study → studied (y→ied), stop → stopped.',
    'Verbos irregulares: cambian de forma y hay que aprenderlos: go → went, find → found, take → took, make → made, show → showed/shown, begin → began, become → became.',
    'El pasado es igual para todas las personas: I found, she found, they found.',
    'Negativo: did not (didn\'t) + verbo BASE: "They did not find..." (no "did not found").',
    'Pregunta: Did + sujeto + verbo base: "Did the animals survive?"',
    'Irregulares que vas a ver mucho en ciencia: find/found, show/showed, lead/led, arise/arose, give/gave, grow/grew, keep/kept, lose/lost, mean/meant, run/ran, see/saw, think/thought, understand/understood.'
  ],
  ex: [
    ['Darwin proposed the theory of natural selection.', 'Darwin propuso la teoría de la selección natural.'],
    ['The researchers found a high metabolic rate.', 'Los investigadores encontraron una tasa metabólica alta.'],
    ['Early animals evolved in the ocean.', 'Los primeros animales evolucionaron en el océano.'],
    ['The experiment did not work.', 'El experimento no funcionó.'],
    ['Yesterday my phone broke and I sold a bottle of wine.', 'Ayer se me dañó el celular y vendí una botella de vino.']
  ],
  tip: 'Si un verbo termina en -ed pero hay is/are/was/were antes, ya no es pasado simple: es voz pasiva. "The cells were stained" = las células fueron teñidas.',
  quiz: [
    ['Pasado de "find":', ['finded', 'found', 'fund'], 1, 'Es irregular: find → found.'],
    ['Negativo correcto:', ['They did not found it.', 'They not found it.', 'They did not find it.'], 2, 'Después de "did" el verbo vuelve a su forma base.'],
    ['Pasado de "study":', ['studyed', 'studied', 'studed'], 1, 'Consonante + y → ied.'],
    ['"Early fish evolved in the ocean" significa:', ['Los primeros peces evolucionan en el océano', 'Los primeros peces evolucionaron en el océano', 'Los primeros peces evolucionarán en el océano'], 1, 'evolved = pasado simple.']
  ] },

{ id: 'perfecto', t: 'Presente perfecto: have + participio', lvl: 'B1',
  intro: 'Es el tiempo que más confunde a los hispanohablantes y uno de los más usados en ciencia. Conecta el pasado con el presente: algo pasó (no importa cuándo) y su resultado sigue siendo importante ahora.',
  rules: [
    'Forma: have / has + participio. "Scientists have discovered..." = Los científicos han descubierto...',
    'Participio regular = igual que el pasado (-ed): studied, evolved. Irregular: found, shown, known, been, done, taken, given, seen, grown.',
    'Se usa para resultados actuales: "Animals have evolved many strategies." (y siguen teniéndolas).',
    'Para algo que empezó en el pasado y sigue: "for" (durante) y "since" (desde): "This species has lived here for millions of years."',
    'Palabras típicas: already, yet, recently, so far, ever, never.',
    'Pasado perfecto: had + participio = "había + -ado": "The animal had eaten before the test."'
  ],
  ex: [
    ['Many studies have shown that birds are endotherms.', 'Muchos estudios han demostrado que las aves son endotermas.'],
    ['Physiologists have long known that...', 'Los fisiólogos saben desde hace mucho tiempo que...'],
    ['The population has decreased since 1990.', 'La población ha disminuido desde 1990.'],
    ['Researchers have not yet explained this.', 'Los investigadores todavía no han explicado esto.']
  ],
  tip: '"Have" + participio NO significa "tener": "They have found" = "han encontrado". Si después de have/has viene un participio, tradúcelo como "han/ha + -ado".',
  quiz: [
    ['"Studies have shown..." se traduce:', ['Los estudios tienen mostrado...', 'Los estudios han demostrado...', 'Los estudios mostrarán...'], 1, 'have + participio = han + -ado.'],
    ['"Esta especie ha vivido aquí desde 1950" →', ['This species lived here since 1950.', 'This species has lived here since 1950.', 'This species is living here since 1950.'], 1, 'Acción que empezó en el pasado y sigue: presente perfecto + since.'],
    ['¿Cuál es participio de "know"?', ['knowed', 'knew', 'known'], 2, 'know → knew (pasado) → known (participio).']
  ] },

{ id: 'pasiva', t: 'Voz pasiva: la reina de los textos científicos', lvl: 'B1',
  intro: 'En la voz pasiva lo importante es lo que le pasa a algo, no quién lo hace. Por eso la ciencia la usa todo el tiempo: "The samples were analyzed" (las muestras fueron analizadas / se analizaron).',
  rules: [
    'Forma: to be (en el tiempo que sea) + participio. "is regulated", "was measured", "has been shown", "will be discussed", "can be found".',
    'Quien hace la acción, si aparece, va con "by": "Glucose is regulated by insulin." = La glucosa es regulada por la insulina.',
    'En español suele sonar más natural traducirla con "se": "Oxygen is transported in the blood" = El oxígeno se transporta en la sangre.',
    'Tiempos: is/are + part. (presente) · was/were + part. (pasado) · has/have been + part. (presente perfecto) · will be + part. (futuro) · can/may be + part. (modal).',
    '"It is thought that..." / "It is known that..." = Se cree que... / Se sabe que...'
  ],
  ex: [
    ['Body temperature is controlled by the hypothalamus.', 'La temperatura corporal es controlada por el hipotálamo.'],
    ['The animals were kept at 25 °C.', 'Los animales se mantuvieron a 25 °C.'],
    ['This mechanism has been studied for decades.', 'Este mecanismo se ha estudiado durante décadas.'],
    ['These proteins can be found in all cells.', 'Estas proteínas se pueden encontrar en todas las células.'],
    ['It is thought that the first animals lived in water.', 'Se cree que los primeros animales vivían en el agua.']
  ],
  tip: 'Truco rápido: si ves is/are/was/were/been + participio, piensa "se + verbo". "Is produced" = se produce.',
  quiz: [
    ['"Insulin is produced by the pancreas" →', ['La insulina produce el páncreas.', 'La insulina es producida por el páncreas.', 'La insulina producirá el páncreas.'], 1, 'is + produced (participio) + by = es producida por.'],
    ['¿Cuál es pasiva en pasado?', ['The samples were measured.', 'The samples measure.', 'The samples are measuring.'], 0, 'were + participio.'],
    ['"Se sabe que..." en inglés académico:', ['It knows that...', 'It is known that...', 'Is known that...'], 1, 'It + is + known: la pasiva con "it" como sujeto.'],
    ['"can be found" significa:', ['puede encontrar', 'se puede encontrar', 'pudo encontrar'], 1, 'Modal + be + participio = se puede + verbo.']
  ] },

{ id: 'futuro', t: 'Futuro y condicionales', lvl: 'A2',
  intro: 'El futuro se forma sobre todo con "will" (para predicciones y hechos futuros) y "be going to" (para planes o algo que se ve venir). Los condicionales usan "if".',
  rules: [
    'will + verbo base: "The body will lose heat." = El cuerpo perderá calor.',
    'be going to + verbo base: "It is going to rain." = Va a llover.',
    'Condicional real (cero): if + presente, presente → hechos: "If temperature drops, metabolism slows."',
    'Condicional primero: if + presente, will + verbo → probable: "If you heat the protein, it will denature."',
    'Condicional segundo: if + pasado, would + verbo → hipotético: "If humans had gills, they would breathe underwater."',
    '"would" = -ría: would increase = aumentaría.'
  ],
  ex: [
    ['In this chapter we will discuss the heart.', 'En este capítulo discutiremos el corazón.'],
    ['If blood pressure rises, the heart rate decreases.', 'Si la presión arterial sube, la frecuencia cardiaca disminuye.'],
    ['If the animal does not eat, it will lose weight.', 'Si el animal no come, perderá peso.'],
    ['Without oxygen, the cells would die.', 'Sin oxígeno, las células morirían.']
  ],
  tip: 'En los libros de texto "we will see / we will discuss" anuncia lo que viene en el capítulo. Úsalo como mapa de lectura.',
  quiz: [
    ['"would increase" significa:', ['aumentó', 'aumentaría', 'aumentará'], 1, 'would = terminación -ría.'],
    ['"If you heat the protein, it ___ denature."', ['will', 'would', 'was'], 0, 'Condicional probable: if + presente, will + verbo.'],
    ['"we will discuss" →', ['discutimos', 'discutiremos', 'discutíamos'], 1, 'will + verbo = futuro.']
  ] },

{ id: 'modales', t: 'Verbos modales: can, may, might, must, should', lvl: 'B1',
  intro: 'Los modales expresan posibilidad, capacidad u obligación. En ciencia son claves porque los autores los usan para mostrar qué tan seguros están ("may" = puede que, "must" = debe).',
  rules: [
    'Siempre van seguidos del verbo base, sin "to" y sin -s: "It can live", nunca "it cans lives".',
    'can = poder / ser capaz · could = podría / pudo.',
    'may / might = puede que, es posible que (menos seguro que can).',
    'must = deber (obligación fuerte) o "debe de" (deducción): "It must be cold." = Debe de estar frío.',
    'should = debería · would = -ría · will = futuro.',
    'Con pasiva: "can be explained" = se puede explicar · "may be caused" = puede ser causado.'
  ],
  ex: [
    ['Some fish can breathe air.', 'Algunos peces pueden respirar aire.'],
    ['This may explain why birds fly so far.', 'Esto puede explicar por qué las aves vuelan tan lejos.'],
    ['The cell must maintain its volume.', 'La célula debe mantener su volumen.'],
    ['These results should be interpreted with caution.', 'Estos resultados deberían interpretarse con cautela.']
  ],
  tip: 'Fíjate en el modal para saber qué tan seguro está el autor: will/must (muy seguro) > should > may/might/could (posible).',
  quiz: [
    ['¿Cuál está bien?', ['It cans swim.', 'It can swims.', 'It can swim.'], 2, 'Modal + verbo base, sin -s.'],
    ['"may explain" expresa:', ['certeza total', 'posibilidad', 'obligación'], 1, 'may = puede que.'],
    ['"should be interpreted" →', ['deberían interpretarse', 'fueron interpretados', 'se interpretan'], 0, 'should + be + participio = deberían + verbo pasivo.']
  ] },

{ id: 'ly', t: 'Adverbios con -ly (la terminación "-mente")', lvl: 'A2',
  intro: 'La terminación -ly en inglés equivale casi siempre a "-mente" en español: cordially = cordialmente, rapidly = rápidamente. Convierte un adjetivo (cómo es algo) en adverbio (cómo se hace algo).',
  rules: [
    'Regla básica: adjetivo + -ly. slow → slowly, quick → quickly, careful → carefully.',
    'Terminados en -y: y → ily. easy → easily, happy → happily.',
    'Terminados en -le: se cambia por -ly. simple → simply, possible → possibly.',
    'Terminados en -ic: + -ally. basic → basically, specific → specifically.',
    'Irregulares: good → well (bien), fast → fast, hard → hard (hardly significa "apenas", otra cosa).',
    'Adjetivo describe un sustantivo: "a rapid response". Adverbio describe un verbo o adjetivo: "it responds rapidly", "highly efficient" (altamente eficiente).',
    'No todo -ly es adverbio: friendly, lovely, daily, costly son adjetivos.'
  ],
  ex: [
    ['Yours cordially.', 'Cordialmente (al final de una carta).'],
    ['The heart beats rapidly during flight.', 'El corazón late rápidamente durante el vuelo.'],
    ['This process is highly regulated.', 'Este proceso está altamente regulado.'],
    ['Oxygen diffuses easily across the membrane.', 'El oxígeno se difunde fácilmente a través de la membrana.'],
    ['Specifically, we will look at the kidney.', 'Específicamente, veremos el riñón.']
  ],
  tip: 'En el libro verás muchos adverbios de grado: highly (altamente), relatively (relativamente), approximately (aproximadamente), particularly (particularmente), largely (en gran parte, ¡no "largamente"!).',
  quiz: [
    ['Adverbio de "careful":', ['carefuly', 'carefully', 'carefull'], 1, 'careful + ly = carefully (dos L).'],
    ['Adverbio de "basic":', ['basicly', 'basically', 'basicaly'], 1, 'Terminados en -ic → -ically.'],
    ['"largely" significa:', ['largamente', 'en gran parte', 'grandemente largo'], 1, 'Palabra engañosa: largely = mostly = en gran parte.'],
    ['"She sings ___." (bien)', ['good', 'well', 'goodly'], 1, 'good es adjetivo; el adverbio es well.']
  ] },

{ id: 'comparar', t: 'Comparativos y superlativos', lvl: 'A2',
  intro: 'Para comparar se agrega -er / -est a los adjetivos cortos, o se usa more / most con los largos. En fisiología se compara todo: más grande, más rápido, la tasa más alta.',
  rules: [
    'Cortos (1 sílaba): -er / the -est. fast → faster → the fastest. big → bigger → the biggest.',
    'Terminados en -y: -ier / -iest. heavy → heavier → the heaviest.',
    'Largos: more / the most. efficient → more efficient → the most efficient.',
    'Menos: less / the least: "less oxygen", "the least active".',
    'Comparación: "than" = que: "Birds are warmer than reptiles."',
    'Igualdad: as ... as: "as large as" = tan grande como.',
    'Irregulares: good → better → best · bad → worse → worst · far → farther/further.',
    '"The more..., the more..." = Cuanto más..., más...: "The smaller the animal, the higher its metabolic rate."'
  ],
  ex: [
    ['Small animals lose heat faster than large animals.', 'Los animales pequeños pierden calor más rápido que los grandes.'],
    ['The hummingbird has one of the highest metabolic rates.', 'El colibrí tiene una de las tasas metabólicas más altas.'],
    ['Aerobic metabolism is more efficient than anaerobic metabolism.', 'El metabolismo aerobio es más eficiente que el anaerobio.'],
    ['The larger the animal, the slower its heart rate.', 'Cuanto más grande el animal, más lenta su frecuencia cardiaca.']
  ],
  tip: 'La estructura "the -er ..., the -er ..." aparece mucho en fisiología para describir relaciones entre variables (escalamiento alométrico).',
  quiz: [
    ['Comparativo de "efficient":', ['efficienter', 'more efficient', 'most efficient'], 1, 'Adjetivo largo → more.'],
    ['Superlativo de "good":', ['the goodest', 'the best', 'the better'], 1, 'Irregular: good → better → best.'],
    ['"The smaller the animal, the higher its rate" significa:', ['El animal pequeño es alto.', 'Cuanto más pequeño el animal, más alta su tasa.', 'Los animales pequeños y altos.'], 1, 'The -er..., the -er... = cuanto más..., más...']
  ] },

{ id: 'ing', t: 'Palabras con -ing y -ed que no son verbos conjugados', lvl: 'B1',
  intro: 'Muchas palabras con -ing o -ed funcionan como sustantivos o adjetivos. Reconocerlas evita confundirse con los tiempos verbales.',
  rules: [
    'Gerundio = sustantivo: "Swimming requires energy." = Nadar requiere energía. Después de preposición siempre -ing: "by measuring" = midiendo / al medir, "before eating" = antes de comer.',
    'Adjetivo con -ing (algo que causa o hace): "a living cell" (una célula viva), "the surrounding water" (el agua circundante), "an interesting result".',
    'Adjetivo con -ed (algo que recibe la acción): "dissolved oxygen" (oxígeno disuelto), "a damaged tissue" (un tejido dañado), "an isolated cell".',
    'Frases que acortan oraciones: "Animals living in deserts..." = Los animales que viven en desiertos... · "Proteins found in muscle..." = Las proteínas que se encuentran en el músculo...',
    'Después de ciertos verbos va -ing: avoid, keep, stop, finish, involve: "This involves pumping ions."'
  ],
  ex: [
    ['Breathing is controlled by the brain stem.', 'La respiración es controlada por el tronco encefálico.'],
    ['Dissolved oxygen is low in warm water.', 'El oxígeno disuelto es bajo en el agua cálida.'],
    ['Animals living at high altitude have more red blood cells.', 'Los animales que viven a gran altitud tienen más glóbulos rojos.'],
    ['By measuring oxygen consumption, we can estimate metabolic rate.', 'Midiendo el consumo de oxígeno podemos estimar la tasa metabólica.']
  ],
  tip: 'Si un -ing va justo después de un sustantivo ("animals living in..."), tradúcelo como "que + verbo": los animales que viven en...',
  quiz: [
    ['"dissolved oxygen" →', ['oxígeno disolvió', 'oxígeno disuelto', 'disolviendo oxígeno'], 1, '-ed como adjetivo = participio en español (-ado/-ido).'],
    ['"Cells growing in culture" →', ['Las células crecieron en cultivo', 'Las células que crecen en cultivo', 'Las células crecerán'], 1, 'Sustantivo + -ing = que + verbo.'],
    ['"before eating" →', ['antes de comer', 'antes comió', 'antes come'], 0, 'Preposición + -ing = preposición + infinitivo en español.']
  ] },

{ id: 'relativas', t: 'Oraciones relativas: which, that, who, whose', lvl: 'B1',
  intro: 'Sirven para dar más información sobre algo sin empezar otra oración. Son muy comunes en los libros de texto y hacen que las oraciones sean largas.',
  rules: [
    'which / that = que (para cosas y animales): "the protein that carries oxygen".',
    'who = que / quien (para personas): "scientists who study fish".',
    'whose = cuyo / cuya: "animals whose body temperature varies" = animales cuya temperatura corporal varía.',
    'where = donde · when = cuando.',
    'Con comas, la frase es información extra: "The heart, which has four chambers, pumps blood."',
    'A veces "that" desaparece: "the results (that) we obtained" = los resultados que obtuvimos.',
    'Con preposición: "the environment in which they live" = el ambiente en el que viven.'
  ],
  ex: [
    ['Hemoglobin is a protein that binds oxygen.', 'La hemoglobina es una proteína que se une al oxígeno.'],
    ['Ectotherms are animals whose temperature depends on the environment.', 'Los ectotermos son animales cuya temperatura depende del ambiente.'],
    ['The kidney, which filters blood, is very active.', 'El riñón, que filtra la sangre, es muy activo.'],
    ['This is the region where the nerve begins.', 'Esta es la región donde empieza el nervio.']
  ],
  tip: 'En una oración larga, pon entre paréntesis mentales lo que va entre comas o después de which/that. Lee primero la oración sin eso y después agrégalo.',
  quiz: [
    ['"animals whose blood is cold" →', ['animales quienes sangre es fría', 'animales cuya sangre es fría', 'animales que la sangre fría'], 1, 'whose = cuyo/cuya.'],
    ['Para personas se usa:', ['which', 'who', 'whose'], 1, 'who = que/quien para personas.'],
    ['"the data we collected" significa:', ['los datos que recolectamos', 'recolectamos los datos', 'los datos recolectarán'], 0, 'Se omitió "that": the data (that) we collected.']
  ] },

{ id: 'conectores', t: 'Conectores académicos', lvl: 'B1',
  intro: 'Los conectores te dicen cómo se relaciona una idea con la anterior: si la contradice, la explica o es su consecuencia. Entenderlos es la mitad de entender un párrafo.',
  rules: [
    'Contraste: however (sin embargo), whereas / while (mientras que), although / though (aunque), despite / in spite of (a pesar de), nevertheless (no obstante), on the other hand (por otro lado).',
    'Causa: because (porque), since / as (ya que), due to / because of (debido a), owing to (debido a).',
    'Consecuencia: therefore (por lo tanto), thus (así, por lo tanto), consequently / as a result (en consecuencia), hence (de ahí que).',
    'Adición: moreover / furthermore (además), in addition (además), also, as well (también).',
    'Ejemplo y precisión: for example / for instance (por ejemplo), such as (como), namely (es decir), i.e. (es decir), e.g. (por ejemplo).',
    'Orden: first, then, finally · in summary / overall (en resumen).'
  ],
  ex: [
    ['Mammals are endotherms, whereas most fish are ectotherms.', 'Los mamíferos son endotermos, mientras que la mayoría de los peces son ectotermos.'],
    ['Small animals lose heat quickly; therefore, they need more food.', 'Los animales pequeños pierden calor rápido; por lo tanto, necesitan más comida.'],
    ['Despite its size, the hummingbird migrates long distances.', 'A pesar de su tamaño, el colibrí migra grandes distancias.'],
    ['Some tissues, such as muscle, use a lot of energy.', 'Algunos tejidos, como el músculo, usan mucha energía.']
  ],
  tip: 'Cuando veas "however" o "whereas", prepárate: viene lo contrario de lo que se acaba de decir.',
  quiz: [
    ['"therefore" significa:', ['sin embargo', 'por lo tanto', 'además'], 1, 'Consecuencia.'],
    ['"whereas" significa:', ['mientras que (contraste)', 'porque', 'donde'], 0, 'Contrasta dos ideas.'],
    ['"due to the cold" →', ['debido al frío', 'hecho por el frío', 'hacia el frío'], 0, 'due to = debido a.']
  ] },

{ id: 'raices', t: 'Prefijos y sufijos científicos', lvl: 'B1',
  intro: 'La mayoría de las palabras técnicas del libro se arman con piezas del griego y el latín, casi iguales en español. Si aprendes las piezas, puedes adivinar miles de palabras.',
  rules: [
    'hypo- = debajo, poco (hypothermia, hypoxia) · hyper- = encima, exceso (hypertension).',
    'endo- = dentro (endotherm, endocrine) · exo- / ecto- = fuera (ectotherm, exocytosis).',
    'homeo- = igual (homeostasis) · hetero- = diferente · iso- = igual (isotonic).',
    'cardio- = corazón · hemo- / hemat- = sangre · neuro- = nervio · osteo- = hueso · myo- = músculo · nephr- / ren- = riñón · hepat- = hígado · pulmo- / pneum- = pulmón.',
    '-ase = enzima (lipase, ATPase) · -ose = azúcar (glucose) · -cyte = célula (erythrocyte) · -osis = proceso o condición (osmosis) · -lysis = ruptura (glycolysis, hydrolysis) · -genesis = formación · -itis = inflamación.',
    '-tion / -sion = -ción/-sión (regulation) · -ity = -dad (activity) · -ous / -al / -ic = adjetivos (porous, neural, aerobic) · -ize = -izar.',
    'Las palabras de -tion casi siempre son iguales al español con -ción: contraction, digestion, ventilation.'
  ],
  ex: [
    ['Hypoxia is a lack of oxygen.', 'La hipoxia es la falta de oxígeno.'],
    ['Erythrocytes carry oxygen.', 'Los eritrocitos (glóbulos rojos) transportan oxígeno.'],
    ['Glycolysis breaks down glucose.', 'La glucólisis descompone la glucosa.'],
    ['Homeostasis keeps the internal environment stable.', 'La homeostasis mantiene estable el medio interno.']
  ],
  tip: 'Antes de tocar una palabra para traducirla, intenta partirla en piezas. Si la adivinas, la recordarás mucho mejor.',
  quiz: [
    ['"hyperthermia" significa:', ['temperatura muy baja', 'temperatura muy alta', 'temperatura normal'], 1, 'hyper- = exceso + thermia = calor.'],
    ['Una palabra que termina en -ase probablemente es:', ['un azúcar', 'una enzima', 'una célula'], 1, '-ase = enzima.'],
    ['"myocyte" es:', ['una célula muscular', 'una célula nerviosa', 'una célula de sangre'], 0, 'myo- = músculo + -cyte = célula.']
  ] },

{ id: 'plurales', t: 'Plurales irregulares de ciencia', lvl: 'B1',
  intro: 'Muchas palabras científicas vienen del latín y del griego y conservan su plural original. Si no los conoces, puedes pensar que son palabras distintas.',
  rules: [
    '-um → -a: bacterium → bacteria, medium → media, datum → data, ovum → ova.',
    '-us → -i: nucleus → nuclei, stimulus → stimuli, fungus → fungi.',
    '-is → -es: hypothesis → hypotheses, analysis → analyses, axis → axes.',
    '-on → -a: mitochondrion → mitochondria, phenomenon → phenomena, criterion → criteria.',
    '-a → -ae: larva → larvae, alga → algae, vertebra → vertebrae.',
    '-ex / -ix → -ices: index → indices, matrix → matrices, appendix → appendices.',
    'Normales irregulares: fish → fish, mouse → mice, tooth → teeth, foot → feet, child → children, leaf → leaves.'
  ],
  ex: [
    ['Mitochondria produce most of the ATP.', 'Las mitocondrias producen la mayor parte del ATP.'],
    ['The data show a clear trend.', 'Los datos muestran una tendencia clara.'],
    ['Larvae develop in water.', 'Las larvas se desarrollan en el agua.'],
    ['Each stimulus produces a response.', 'Cada estímulo produce una respuesta.']
  ],
  tip: '"Data" es plural en el lenguaje académico: "the data show", aunque en el día a día muchos digan "the data shows".',
  quiz: [
    ['Plural de "nucleus":', ['nucleuses', 'nuclei', 'nucleas'], 1, '-us → -i.'],
    ['"bacteria" es:', ['singular', 'plural', 'un verbo'], 1, 'Singular: bacterium.'],
    ['Plural de "hypothesis":', ['hypothesises', 'hypotheses', 'hypothesi'], 1, '-is → -es.']
  ] },

{ id: 'phrasal', t: 'Phrasal verbs: verbos de dos palabras', lvl: 'B1',
  intro: 'Un phrasal verb es un verbo + una partícula (up, down, out, off...) que juntos tienen un significado nuevo. No se traducen palabra por palabra.',
  rules: [
    'break down = descomponer(se) / averiarse: "Enzymes break down proteins."',
    'carry out = llevar a cabo, realizar: "We carried out an experiment."',
    'take up = absorber, captar: "Cells take up glucose."',
    'give off / give out = liberar, desprender: "Muscles give off heat."',
    'build up = acumular(se): "Lactate builds up during exercise."',
    'set up = establecer, montar · point out = señalar · rely on / depend on = depender de · result in = dar como resultado · account for = explicar, representar · make up = componer, formar ("Water makes up 60% of the body").',
    'Si una palabra como up/down/out va pegada a un verbo y la traducción literal no tiene sentido, busca el phrasal verb completo.'
  ],
  ex: [
    ['Muscle accounts for 40% of body mass.', 'El músculo representa el 40 % de la masa corporal.'],
    ['Glycogen is broken down into glucose.', 'El glucógeno se descompone en glucosa.'],
    ['Plants take up carbon dioxide.', 'Las plantas captan dióxido de carbono.'],
    ['This results in a loss of heat.', 'Esto da como resultado una pérdida de calor.']
  ],
  tip: 'Cuando guardes un phrasal verb en tu vocabulario, toca las dos palabras juntas y guárdalo como expresión.',
  quiz: [
    ['"carry out an experiment" →', ['cargar un experimento', 'realizar un experimento', 'sacar un experimento'], 1, 'carry out = llevar a cabo.'],
    ['"Water makes up 60% of the body" →', ['El agua maquilla el 60 %', 'El agua compone el 60 % del cuerpo', 'El agua hace subir el 60 %'], 1, 'make up = componer.'],
    ['"break down" en bioquímica:', ['descomponer', 'romper el corazón', 'bajar'], 0, 'Enzymes break down molecules.']
  ] },

{ id: 'falsos', t: 'Palabras engañosas: parecen español, pero no lo son', lvl: 'A2',
  intro: 'Son palabras que se parecen al español pero significan otra cosa. Son la causa número uno de malas traducciones mentales.',
  rules: [
    'actually = en realidad (no "actualmente"; actualmente = currently).',
    'eventually = finalmente, con el tiempo (no "eventualmente").',
    'sensible = sensato (sensible = sensitive).',
    'library = biblioteca (librería = bookstore).',
    'realize = darse cuenta (realizar = carry out / perform).',
    'assist = ayudar · attend = asistir · large = grande · exit = salida (éxito = success).',
    'constipated = estreñido (no constipado) · embarrassed = avergonzado (no embarazada = pregnant).',
    'in fact = de hecho · relevant = pertinente · remove = quitar, eliminar · support = apoyar (soportar = tolerate).'
  ],
  ex: [
    ['Actually, fish can feel pain.', 'En realidad, los peces pueden sentir dolor.'],
    ['Eventually, the animal adapts.', 'Con el tiempo, el animal se adapta.'],
    ['I realized the result was wrong.', 'Me di cuenta de que el resultado estaba mal.'],
    ['The kidney removes waste.', 'El riñón elimina los desechos.']
  ],
  tip: 'Cuando una palabra parecida al español no tenga sentido en la oración, sospecha que es una palabra engañosa y tócala para revisar.',
  quiz: [
    ['"actually" significa:', ['actualmente', 'en realidad', 'activamente'], 1, 'actualmente = currently.'],
    ['"large" significa:', ['largo', 'grande', 'lejano'], 1, 'largo = long.'],
    ['"realize" significa:', ['realizar', 'darse cuenta', 'relajarse'], 1, 'realizar = carry out.']
  ] },

{ id: 'articulos', t: 'Artículos: a, an, the y cuándo no usarlos', lvl: 'A1',
  intro: '"The" es el artículo definido (el, la, los, las). "A / an" son indefinidos (un, una). La gran diferencia con el español: para hablar en general, el inglés NO usa artículo.',
  rules: [
    'a + sonido de consonante: a cell, a university (suena "yu").',
    'an + sonido de vocal: an animal, an hour (la h no suena).',
    'the = algo específico: "the heart of this bird".',
    'Sin artículo para hablar en general: "Water is essential." (El agua es esencial.) "Mammals have hair." (Los mamíferos tienen pelo.)',
    'Sin artículo con sustantivos incontables en general: oxygen, energy, information, research, evidence.',
    'Incontables no llevan -s ni "a": "an information" está mal; se dice "information" o "a piece of information".'
  ],
  ex: [
    ['Energy is needed for movement.', 'La energía es necesaria para el movimiento.'],
    ['The energy stored in fat is high.', 'La energía almacenada en la grasa es alta.'],
    ['An animal needs food.', 'Un animal necesita comida.'],
    ['Research shows that...', 'La investigación muestra que...']
  ],
  tip: 'Cuando traduzcas del inglés al español, muchas veces tienes que agregar "el/la/los" aunque en inglés no esté.',
  quiz: [
    ['"Los peces respiran por branquias" (en general) →', ['The fish breathe through gills.', 'Fish breathe through gills.', 'A fish breathe through gills.'], 1, 'En general, sin artículo.'],
    ['¿Cuál está bien?', ['an university', 'a university', 'the a university'], 1, 'University empieza con sonido "yu" (consonante).'],
    ['¿Cuál está bien?', ['an information', 'informations', 'information'], 2, 'Information es incontable.']
  ] },

{ id: 'pron', t: 'Pronunciación de -ed, -s y la "th"', lvl: 'A2',
  intro: 'Estas tres cosas son las que más delatan a un hispanohablante. Con estas reglas vas a sonar mucho más claro cuando practiques en voz alta.',
  rules: [
    '-ed suena /t/ después de sonidos sordos (p, k, f, s, sh, ch): worked (workt), stopped, passed.',
    '-ed suena /d/ después de sonidos sonoros y vocales: evolved (evolvd), played, used.',
    '-ed suena /ɪd/ (sílaba extra) solo después de t o d: needed (nídid), wanted, isolated (áisoleitid). Ojo: measured termina en r, así que suena mézhurd, sin sílaba extra.',
    '-s suena /s/ tras sonidos sordos (cats), /z/ tras sonoros (cells, dogs) e /ɪz/ tras s, z, sh, ch (glasses, changes).',
    'th: saca un poco la lengua entre los dientes. "think, through" (sorda, como la z de España) · "this, the, that" (sonora, vibra).',
    'Vocales cortas vs largas: ship / sheep, live / leave, fit / feet: la diferencia cambia el significado.',
    'Las palabras científicas en inglés tienen el acento en otra sílaba: PROtein, MEtabolism (me-TA-bo-lism), ENzyme, HOMEostasis.'
  ],
  ex: [
    ['The cells evolved and changed.', 'Las células evolucionaron y cambiaron. (evolvd / cheinchd)'],
    ['We needed more data.', 'Necesitábamos más datos. (nídid)'],
    ['They think the theory is right.', 'Creen que la teoría es correcta.'],
    ['Proteins and enzymes.', 'Proteínas y enzimas.']
  ],
  tip: 'Usa el botón de escuchar en cada ejemplo y luego el de practicar. Repite cada frase 3 veces: lento, normal y rápido.',
  quiz: [
    ['¿Cómo suena "stopped"?', ['stopid', 'stopt', 'stoped'], 1, 'Después de p (sorda), -ed suena /t/.'],
    ['¿En cuál -ed agrega una sílaba?', ['worked', 'needed', 'played'], 1, 'Solo después de t o d.'],
    ['La -s de "glasses" suena:', ['/s/', '/z/', '/ɪz/'], 2, 'Después de s, la -s agrega sílaba /ɪz/.']
  ] }
];
