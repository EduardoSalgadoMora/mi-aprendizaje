/* =========================================================
   Canciones de piano (mano derecha, melodía a una voz)

   Para añadir una canción, copia un bloque entero y cámbialo. Cada frase tiene:
     notas:  C D E F G A B (do re mi fa sol la si). Sin número es la octava central;
             G3 = una octava más grave, C5 = una octava más aguda.
             Duración, pegada a la nota:
               C negra · C- blanca · C-- blanca con puntillo · C--- redonda
               C. negra con puntillo · C_ corchea
               C_. corchea con puntillo · C= semicorchea · Ct corchea de tresillo (van de tres en tres)
             Teclas negras: # sostenido, b bemol, tras la letra: F# · Bb3 · C#5_
             ~ al final liga con la siguiente (suena como una sola; la segunda no lleva dedo ni letra).
             R es un silencio (R_ de corchea, R de negra, R- de blanca): no lleva dedo ni letra.
             La barra | separa compases.
     dedos:  uno por nota (1 pulgar … 5 meñique). (4) = con círculo: aquí se coloca la mano.
     parte:  título que se pone encima de esa frase, en las canciones largas (opcional).
     letra:  una sílaba por nota (opcional). Un - es la misma sílaba en otra nota.
   tipo: clasica, mundo, infantil o villancico (para el filtro de la lista).
   bpm = negras por minuto.
   ========================================================= */
window.NIVELES_PIANO = [
  { id: "inicio", nombre: "Primeras teclas", texto: "La mano no se mueve: cada dedo tiene su tecla, del Do al Sol." },
  { id: "basico", nombre: "La mano se estira", texto: "Hay que alcanzar alguna nota más o cambiar de sitio una vez." },
  { id: "medio", nombre: "La mano viaja", texto: "Varios cambios de posición y notas más agudas." },
  { id: "reto", nombre: "Un reto", texto: "Temas de concierto. A trozos pequeños y muy despacio." }
];

window.CANCIONES_PIANO = [
  {
    id: "hot-cross-buns", titulo: "Hot Cross Buns", autor: "Tradicional inglesa", tipo: "infantil", nivel: "inicio", compas: "4/4", bpm: 84,
    consejo: "Solo tres notas. Es la mejor para empezar: mira la partitura, no la mano.",
    frases: [
      { notas: "E D C- | E D C- |", dedos: "(3) 2 1 3 2 1", letra: "HOT CROSS BUNS HOT CROSS BUNS" },
      { notas: "C_ C_ C_ C_ D_ D_ D_ D_ | E D C- |", dedos: "1 1 1 1 2 2 2 2 3 2 1", letra: "ONE A PEN NY TWO A PEN NY HOT CROSS BUNS" }
    ]
  },
  {
    id: "mary-lamb", titulo: "Mary Had a Little Lamb", autor: "Tradicional", tipo: "infantil", nivel: "inicio", compas: "4/4", bpm: 96,
    consejo: "Casi todo son pasos de una tecla a la de al lado. Solo hay un salto: del Mi al Sol.",
    frases: [
      { notas: "E D C D | E E E- |", dedos: "(3) 2 1 2 3 3 3", letra: "MA RY HAD A LIT TLE LAMB" },
      { notas: "D D D- | E G G- |", dedos: "2 2 2 3 5 5", letra: "LIT TLE LAMB LIT TLE LAMB" },
      { notas: "E D C D | E E E E |", dedos: "3 2 1 2 3 3 3 3", letra: "MA RY HAD A LIT TLE LAMB ITS" },
      { notas: "D D E D | C--- |", dedos: "2 2 3 2 1", letra: "FLEECE WAS WHITE AS SNOW" }
    ]
  },
  {
    id: "jingle-bells", titulo: "Jingle Bells", autor: "James Lord Pierpont", tipo: "villancico", nivel: "inicio", compas: "4/4", bpm: 120,
    consejo: "Es el estribillo. Pulgar en Do y no muevas la mano: cada dedo ya está encima de su tecla.",
    frases: [
      { notas: "E E E- | E E E- |", dedos: "(3) 3 3 3 3 3", letra: "JIN GLE BELLS JIN GLE BELLS" },
      { notas: "E G C. D_ | E--- |", dedos: "3 5 1 2 3", letra: "JIN GLE ALL THE WAY" },
      { notas: "F F F. F_ | F E E E_ E_ |", dedos: "4 4 4 4 4 3 3 3 3", letra: "OH WHAT FUN IT IS TO RIDE IN A" },
      { notas: "E D D E | D- G- |", dedos: "3 2 2 3 2 5", letra: "ONE HORSE O PEN SLEIGH HEY!" },
      { notas: "E E E- | E E E- |", dedos: "3 3 3 3 3 3", letra: "JIN GLE BELLS JIN GLE BELLS" },
      { notas: "E G C. D_ | E--- |", dedos: "3 5 1 2 3", letra: "JIN GLE ALL THE WAY" },
      { notas: "F F F. F_ | F E E E_ E_ |", dedos: "4 4 4 4 4 3 3 3 3", letra: "OH WHAT FUN IT IS TO RIDE IN A" },
      { notas: "G G F D | C--- |", dedos: "5 5 4 2 1", letra: "ONE HORSE O PEN SLEIGH" }
    ]
  },
  {
    id: "muneca-azul", titulo: "Tengo una muñeca vestida de azul", autor: "Popular española", tipo: "infantil", nivel: "basico", compas: "4/4", bpm: 112,
    consejo: "Son solo dos frases que se repiten. En la segunda, la mano baja una tecla.",
    frases: [
      { notas: "G G G A | G E C E |", dedos: "(4) 4 4 5 4 2 1 2", letra: "TEN GO UNA MU ÑE CA VES TI" },
      { notas: "G- A- | G- R- |", dedos: "4 5 4", letra: "DA DEA ZUL" },
      { notas: "F F F G | F E D E |", dedos: "(4) 4 4 5 4 3 2 3", letra: "CON SU CA MI SI TA Y SU" },
      { notas: "F- D- | C- R- |", dedos: "4 2 1", letra: "CA NE SÚ" },
      { notas: "G G G A | G E C E |", dedos: "(4) 4 4 5 4 2 1 2", letra: "LA SA QUÉA PA SEO Y SE ME" },
      { notas: "G- A- | G- R- |", dedos: "4 5 4", letra: "CONS TI PÓ" },
      { notas: "F F F G | F E D E |", dedos: "(4) 4 4 5 4 3 2 3", letra: "LA TEN GOEN LA CA MA CON MU" },
      { notas: "F- D- | C- R- |", dedos: "4 2 1", letra: "CHO DO LOR" }
    ]
  },
  {
    id: "debajo-boton", titulo: "Debajo un botón", autor: "Popular", tipo: "infantil", nivel: "basico", compas: "4/4", bpm: 104,
    consejo: "Los finales «ton, ton, ton» repiten siempre la misma tecla: aprovéchalos para preparar la siguiente posición.",
    frases: [
      { notas: "C. D_ E F | G G G- |", dedos: "(1) 2 3 4 5 5 5", letra: "DE BA JOUN BO TÓN TÓN TÓN" },
      { notas: "A. B_ C5 A | G G G- |", dedos: "(2) 3 4 2 1 1 1", letra: "QUEEN CON TRÓ MAR TÍN TÍN TÍN" },
      { notas: "F. G_ A F | E E E- |", dedos: "(3) 4 5 3 2 2 2", letra: "HA BÍ AUN RA TÓN TÓN TÓN" },
      { notas: "D. E_ F D | C C C- |", dedos: "(2) 3 4 2 1 1 1", letra: "AY QUÉ CHI QUI TÍN TÍN TÍN" },
      { notas: "C. D_ E F | G G G- |", dedos: "1 2 3 4 5 5 5", letra: "AY QUÉ CHI QUI TÍN TÍN TÍN" },
      { notas: "A. B_ C5 A | G G G- |", dedos: "(2) 3 4 2 1 1 1", letra: "E RAA QUEL RA TÓN TÓN TÓN" },
      { notas: "F. G_ A F | E E E- |", dedos: "(3) 4 5 3 2 2 2", letra: "QUEEN CON TRÓ MAR TÍN TÍN TÍN" },
      { notas: "D. E_ F D | C C C- |", dedos: "(2) 3 4 2 1 1 1", letra: "DE BA JOUN BO TÓN TÓN TÓN" }
    ]
  },
  {
    id: "patio-casa", titulo: "El patio de mi casa", autor: "Popular española", tipo: "infantil", nivel: "basico", compas: "2/4", bpm: 88,
    consejo: "El pulgar vive en el Sol. Casi todas las frases empiezan con un silencio corto: respira y entra.",
    frases: [
      { notas: "R_ G_ C5_ C5_ | C5_ E5_ C5 |", dedos: "(1) 3 3 3 5 3", letra: "EL PA TIO DE MI CA" },
      { notas: "C5 E5_ C5_ | E5_ C5_ G |", dedos: "3 5 3 5 3 1", letra: "SA ES PAR TI CU LAR" },
      { notas: "R_ G_ C5_ C5_ | C5_ E5_ D5 |", dedos: "1 3 3 3 5 4", letra: "CUAN DO LLUE VE SE MO" },
      { notas: "D5 G_ G_ | G_ G_ C5 |", dedos: "4 1 1 1 1 3", letra: "JA CO MO LOS DE MÁS" },
      { notas: "R_ G_ C5 | D5 C5 |", dedos: "1 3 4 3", letra: "A GÁ CHA TE" },
      { notas: "R_ G_ C5_ C5_ | D5_ D5_ C5 |", dedos: "1 3 3 4 4 3", letra: "Y VUÉL VE TEA GA CHAR" },
      { notas: "R_ G_ C5_ C5_ | C5_ C5_ D5 |", dedos: "1 3 3 3 3 4", letra: "QUE LOS A GA CHA DI" },
      { notas: "D5_ C5_ B | A_ B_ C5 |", dedos: "4 3 2 (1) 2 3", letra: "TOS NO SA BEN BAI LAR" }
    ]
  },
  {
    id: "estrellita", titulo: "Estrellita, ¿dónde estás?", autor: "Melodía popular francesa · variaciones de Mozart", tipo: "infantil", nivel: "basico", compas: "4/4", bpm: 92,
    consejo: "Los dedos son los de tu ficha. Donde hay un círculo, la mano cambia de sitio: párate, colócala y sigue.",
    frases: [
      { notas: "C C G G | A A G- |", dedos: "(1) 1 3 3 4 4 3", letra: "ES TRE LLI TA DÓN DES TÁS" },
      { notas: "F F E E | D D C- |", dedos: "(4) 4 3 3 2 2 1", letra: "ME PRE GUN TO QUIÉN SE RÁS" },
      { notas: "G G F F | E E D- |", dedos: "(4) 4 3 3 2 2 1", letra: "EN EL CIE LO OEN EL MAR" },
      { notas: "G G F F | E E D- |", dedos: "4 4 3 3 2 2 1", letra: "UN DIA MAN TE DE VER DAD" },
      { notas: "C C G G | A A G- |", dedos: "(1) 1 3 3 4 4 3", letra: "ES TRE LLI TA DÓN DES TÁS" },
      { notas: "F F E E | D D C- |", dedos: "(4) 4 3 3 2 2 1", letra: "ME PRE GUN TO QUIÉN SE RÁS" }
    ]
  },
  {
    id: "himno-alegria", titulo: "Himno de la Alegría", autor: "Ludwig van Beethoven", tipo: "clasica", nivel: "basico", compas: "4/4", bpm: 100,
    consejo: "Las frases 1, 2 y las dos últimas son casi iguales. Apréndete una y tendrás media canción.",
    frases: [
      { notas: "E E F G | G F E D |", dedos: "(3) 3 4 5 5 4 3 2" },
      { notas: "C C D E | E. D_ D- |", dedos: "1 1 2 3 3 2 2" },
      { notas: "E E F G | G F E D |", dedos: "3 3 4 5 5 4 3 2" },
      { notas: "C C D E | D. C_ C- |", dedos: "1 1 2 3 2 1 1" },
      { notas: "D D E C | D E_ F_ E C |", dedos: "2 2 3 1 2 3 4 3 1" },
      { notas: "D E_ F_ E D | C D G3- |", dedos: "2 3 4 3 2 1 2 (1)" },
      { notas: "E E F G | G F E D |", dedos: "(3) 3 4 5 5 4 3 2" },
      { notas: "C C D E | D. C_ C- |", dedos: "1 1 2 3 2 1 1" }
    ]
  },
  {
    id: "london-bridge", titulo: "London Bridge", autor: "Tradicional inglesa", tipo: "infantil", nivel: "basico", compas: "4/4", bpm: 108,
    consejo: "La mano empieza con el pulgar en Re. Solo se mueve en la última frase.",
    frases: [
      { notas: "G. A_ G F | E F G- |", dedos: "(4) 5 4 3 2 3 4", letra: "LON DON BRIDGE IS FALL ING DOWN" },
      { notas: "D E F- | E F G- |", dedos: "1 2 3 2 3 4", letra: "FALL ING DOWN FALL ING DOWN" },
      { notas: "G. A_ G F | E F G- |", dedos: "4 5 4 3 2 3 4", letra: "LON DON BRIDGE IS FALL ING DOWN" },
      { notas: "D- G- | E C-- |", dedos: "(2) 5 3 1", letra: "MY FAIR LA DY" }
    ]
  },
  {
    id: "martinillo", titulo: "Martinillo", autor: "Tradicional francesa (Frère Jacques)", tipo: "infantil", nivel: "basico", compas: "4/4", bpm: 96,
    consejo: "Cada frase se repite dos veces. Es un canon: si otra persona empieza una frase más tarde, suena genial.",
    frases: [
      { notas: "C D E C | C D E C |", dedos: "(1) 2 3 1 1 2 3 1", letra: "MAR TI NI LLO MAR TI NI LLO" },
      { notas: "E F G- | E F G- |", dedos: "3 4 5 3 4 5", letra: "DÓN DES TÁ DÓN DES TÁ" },
      { notas: "G_ A_ G_ F_ E C | G_ A_ G_ F_ E C |", dedos: "(4) 5 4 3 2 1 4 5 4 3 2 1", letra: "TO CA LA CAM PA NA TO CA LA CAM PA NA" },
      { notas: "C G3 C- | C G3 C- |", dedos: "(4) 1 4 4 1 4", letra: "DIN DON DAN DIN DON DAN" }
    ]
  },
  {
    id: "arre-borriquito", titulo: "Arre borriquito", autor: "Villancico popular español", tipo: "villancico", nivel: "medio", compas: "4/4", bpm: 138,
    consejo: "Es el estribillo. Sube a pasitos y baja como un tobogán, hasta las teclas graves.",
    frases: [
      { notas: "C C C E | C- C- |", dedos: "(1) 1 1 3 1 1", letra: "A RRE BO RRI QUI TO" },
      { notas: "C D E F | G- G- |", dedos: "1 2 3 4 5 5", letra: "A RRE BU RRO A RRE" },
      { notas: "A G F E | D- C- |", dedos: "(5) 4 3 (3) 2 1", letra: "A RRE BO RRI QUI TO" },
      { notas: "B3 A3 G3 G | E- E- |", dedos: "(3) 2 1 (5) 3 3", letra: "QUE LLE GA MOS TAR DE" },
      { notas: "C C C E | C- C- |", dedos: "1 1 1 3 1 1", letra: "A RRE BO RRI QUI TO" },
      { notas: "C D E F | G--- |", dedos: "1 2 3 4 5", letra: "VA MOS A BE LÉN" },
      { notas: "A G F E | D- C- |", dedos: "(5) 4 3 (3) 2 1", letra: "QUE MA ÑA NAES FIES TA" },
      { notas: "B3 A3 G3 G | C--- |", dedos: "(3) 2 1 (5) 1", letra: "YAL O TRO TAM BIÉN" }
    ]
  },
  {
    id: "marimorena", titulo: "La Marimorena (Ande, ande, ande)", autor: "Villancico popular español", tipo: "villancico", nivel: "medio", compas: "4/4", bpm: 144,
    consejo: "Las dos primeras frases son el estribillo. Al acabar el portal de Belén, vuelve a tocarlas.",
    frases: [
      { notas: "C C C D | E E G G | G G F D |", dedos: "(1) 1 1 2 3 3 5 5 5 5 4 2", letra: "AN DE AN DE AN DE LA MA RI MO RE NA" },
      { notas: "F F E F | G A G F | E D D C |", dedos: "(3) 3 2 3 4 5 4 3 (3) 2 2 1", letra: "AN DE AN DE AN DE QUEES LA NO CHE BUE NA" },
      { notas: "G C5 C5 C5 | C5 B_ D5_ C5- |", dedos: "(1) 4 4 4 4 3 5 4", letra: "EN EL POR TAL DE BE - LÉN" },
      { notas: "A B C5 D5 | C5 B A G |", dedos: "2 3 4 5 4 3 2 1", letra: "HAY ES TRE LLAS SOL Y LU NA" },
      { notas: "G C5 B A | B A G- |", dedos: "1 4 3 2 3 2 1", letra: "LA VIR GEN Y SAN JO SÉ" },
      { notas: "A_ G_ G G G | F E D C |", dedos: "(5) 4 4 4 4 (4) 3 2 1", letra: "Y EL NI ÑO QUEES TÁEN LA CU NA" }
    ]
  },
  {
    id: "campana", titulo: "Campana sobre campana", autor: "Villancico popular andaluz", tipo: "villancico", nivel: "medio", compas: "4/4", bpm: 126,
    consejo: "Donde la letra lleva un guion, la sílaba anterior se canta con dos notas.",
    frases: [
      { notas: "C | C C C B3 | C D_ B3_ G3", dedos: "(4) 4 4 4 3 4 5 3 1", letra: "CAM PA NA SO BRE CAM PA - NA" },
      { notas: "D | D E F E | D E_ D_ C", dedos: "(2) 2 3 4 3 2 3 2 1", letra: "Y SO BRE CAM PA NA U - NA" },
      { notas: "C | C C C B3 | C D_ B3_ G3", dedos: "(4) 4 4 4 3 4 5 3 1", letra: "A SÓ MA TEA LA VEN TA - NA" },
      { notas: "D | D E F E | D E_ D_ C", dedos: "(2) 2 3 4 3 2 3 2 1", letra: "VE RÁS EL NI ÑOEN LA CU - NA" },
      { notas: "E | G G A G | F A G", dedos: "(1) 3 3 4 3 2 4 3", letra: "BE LÉN CAM PA NAS DE BE LÉN" },
      { notas: "G | A G A B | C5- E", dedos: "(1) 2 1 2 3 4 (1)", letra: "QUE LOS ÁN GE LES TO CAN" },
      { notas: "A | G F E D | C-- |", dedos: "4 3 2 1 (2) 1", letra: "QUÉ NUE VAS ME TRA ÉIS" }
    ]
  },
  {
    id: "reyes-magos", titulo: "Ya vienen los Reyes Magos", autor: "Villancico popular español", tipo: "villancico", nivel: "medio", compas: "4/4", bpm: 138,
    consejo: "Perfecta para el 5 de enero. Las dos primeras frases son iguales.",
    frases: [
      { notas: "C E G A | G F G E |", dedos: "(1) 2 4 5 4 3 4 2", letra: "YA VIE NEN LOS RE YES MA GOS" },
      { notas: "C E G A | G F G E |", dedos: "1 2 4 5 4 3 4 2", letra: "YA VIE NEN LOS RE YES MA GOS" },
      { notas: "G G G E | C D E", dedos: "(5) 5 5 3 1 2 3", letra: "CA MI NI TO DE BE LÉN" },
      { notas: "G | A G F E | D B3_ C_ D", dedos: "(4) 5 4 3 2 (3) 1 2 3", letra: "O LÉ O LÉ HO LAN DAY O LÉ" },
      { notas: "E | G F E D | C- E F |", dedos: "(3) 5 4 3 2 1 3 4", letra: "HO LAN DA YA SE VE YA SE" },
      { notas: "G- E D | C--- |", dedos: "5 3 2 1", letra: "VE YA SE VE" }
    ]
  },
  {
    id: "cumpleanos", titulo: "Cumpleaños feliz", autor: "Patty y Mildred Hill", tipo: "mundo", nivel: "medio", compas: "3/4", bpm: 100,
    consejo: "Empieza antes del compás: las dos primeras notas son rápidas y van «cogiendo carrerilla».",
    frases: [
      { notas: "G_ G_ | A G C5 | B-", dedos: "(1) 1 2 1 4 3", letra: "CUM PLE A ÑOS FE LIZ" },
      { notas: "G_ G_ | A G D5 | C5-", dedos: "1 1 2 1 5 4", letra: "CUM PLE A ÑOS FE LIZ" },
      { notas: "G_ G_ | G5 E5 C5 | B A", dedos: "1 1 5 3 1 (3) 2", letra: "TE DE SE A MOS TO DOS" },
      { notas: "F5_ F5_ | E5 C5 D5 | C5- |", dedos: "(4) 4 3 1 2 1", letra: "CUM PLE A ÑOS FE LIZ" }
    ]
  },
  {
    id: "row-your-boat", titulo: "Row, Row, Row Your Boat", autor: "Tradicional", tipo: "infantil", nivel: "medio", compas: "6/8", bpm: 108,
    consejo: "Se balancea como una barca: largo-corto, largo-corto. En «merrily» la mano baja por cuatro teclas, tres veces cada una.",
    frases: [
      { notas: "C. C. | C D_ E. |", dedos: "(1) 1 1 2 3", letra: "ROW ROW ROW YOUR BOAT" },
      { notas: "E D_ E F_ | G-- |", dedos: "3 2 3 4 5", letra: "GEN TLY DOWN THE STREAM" },
      { notas: "C5_ C5_ C5_ G_ G_ G_ | E_ E_ E_ C_ C_ C_ |", dedos: "(5) 5 5 3 3 3 2 2 2 1 1 1", letra: "MER RI LY MER RI LY MER RI LY MER RI LY" },
      { notas: "G F_ E D_ | C-- |", dedos: "(5) 4 3 2 1", letra: "LIFE IS BUT A DREAM" }
    ]
  },
  {
    id: "old-macdonald", titulo: "Old MacDonald", autor: "Tradicional", tipo: "infantil", nivel: "medio", compas: "4/4", bpm: 116,
    consejo: "Coloca el pulgar en el Sol central. En «E-I-E-I-O» la mano sube y luego vuelve.",
    frases: [
      { notas: "C5 C5 C5 G | A A G- |", dedos: "(4) 4 4 1 2 2 1", letra: "OLD MAC DON ALD HAD A FARM" },
      { notas: "E5 E5 D5 D5 | C5--", dedos: "(5) 5 4 4 3", letra: "E I E I O" },
      { notas: "G | C5 C5 C5 G | A A G- |", dedos: "(1) 4 4 4 1 2 2 1", letra: "AND ON THAT FARM HE HAD A COW" },
      { notas: "E5 E5 D5 D5 | C5--- |", dedos: "(5) 5 4 4 3", letra: "E I E I O" }
    ]
  },
  {
    id: "claro-luna", titulo: "Au clair de la lune", autor: "Tradicional francesa", tipo: "infantil", nivel: "medio", compas: "4/4", bpm: 100,
    consejo: "En la tercera frase la mano baja a las teclas graves. Las demás son todas iguales.",
    frases: [
      { notas: "C C C D | E- D- |", dedos: "(1) 1 1 2 3 2", letra: "AU CLAIR DE LA LU NE" },
      { notas: "C E D D | C--- |", dedos: "1 3 2 2 1", letra: "MON A MI PIER ROT" },
      { notas: "C C C D | E- D- |", dedos: "1 1 1 2 3 2", letra: "PRÊ TE MOI TA PLU ME" },
      { notas: "C E D D | C--- |", dedos: "1 3 2 2 1", letra: "POUR É CRIRE UN MOT" },
      { notas: "D D D D | A3- A3- |", dedos: "(5) 5 5 5 2 2", letra: "MA CHAN DELLE EST MOR TE" },
      { notas: "D C B3 A3 | G3--- |", dedos: "5 4 3 2 1", letra: "JE N'AI PLUS DE FEU" },
      { notas: "C C C D | E- D- |", dedos: "(1) 1 1 2 3 2", letra: "OU VRE MOI TA POR TE" },
      { notas: "C E D D | C--- |", dedos: "1 3 2 2 1", letra: "POUR L'A MOUR DE DIEU" }
    ]
  },
  {
    id: "saints", titulo: "When the Saints Go Marching In", autor: "Tradicional de Nueva Orleans", tipo: "mundo", nivel: "inicio", compas: "4/4", bpm: 138,
    consejo: "Puro jazz con cinco teclas. Cuenta bien los silencios: la gracia está en entrar justo después.",
    frases: [
      { notas: "C E F | G--- |", dedos: "(1) 3 4 5", letra: "OH WHEN THE SAINTS" },
      { notas: "R C E F | G--- |", dedos: "1 3 4 5", letra: "GO MAR CHING IN" },
      { notas: "R C E F | G- E- | C- E- | D--- |", dedos: "1 3 4 5 3 1 3 2", letra: "OH WHEN THE SAINTS GO MAR CHING IN" },
      { notas: "R E E D | C--- | E- G- | G F-- |", dedos: "3 3 2 1 3 5 5 4", letra: "I WANT TO BE IN THAT NUM BER" },
      { notas: "R- E F | G- E- | C- D- | C--- |", dedos: "3 4 5 3 1 2 1", letra: "WHEN THE SAINTS GO MAR CHING IN" }
    ]
  },
  {
    id: "scarborough", titulo: "Scarborough Fair", autor: "Balada tradicional inglesa", tipo: "mundo", nivel: "medio", compas: "3/4", bpm: 120,
    consejo: "Solo teclas blancas y mucho misterio. Deja sonar las notas largas y no corras.",
    frases: [
      { notas: "D- D | A- A | E. F_ E | D--~ | D", dedos: "(1) 1 5 5 2 3 2 1", letra: "ARE YOU GO ING TO SCAR BOROUGH FAIR" },
      { notas: "A C5 | D5- C5 | A B G | A--~ | A-", dedos: "(2) 4 5 4 2 3 1 2", letra: "PARS LEY SAGE ROSE MA RY AND THYME" },
      { notas: "D5 | D5- D5 | C5- A | A G F | E C-~ | C-- |", dedos: "5 5 5 4 2 (5) 4 3 2 1", letra: "RE MEM BER ME TO ONE WHO LIVES THERE -" },
      { notas: "D- A | G- F | E D C | D--~ | D-- |", dedos: "(1) 5 4 3 2 1 (1) 2", letra: "SHE ONCE WAS A TRUE LOVE OF MINE" }
    ]
  },
  {
    id: "bella-ciao", titulo: "Bella ciao", autor: "Popular italiana", tipo: "mundo", nivel: "medio", compas: "4/4", bpm: 126,
    consejo: "La única tecla negra es el Si♭: la tocas con el meñique, sin mover la mano.",
    frases: [
      { notas: "A3_ D_ E_ | F_ D.~ D_ A3_ D_ E_ | F_ D.~ D_", dedos: "(1) 2 3 4 2 1 2 3 4 2", letra: "U NA MAT TI NA MI SON SVE GLIA TO" },
      { notas: "A3_ D_ E_ | F E_ D_ F E_ D_ |", dedos: "1 2 3 4 3 2 4 3 2", letra: "O BEL LA CIAO BEL LA CIAO BEL LA" },
      { notas: "A A A_ A_ G_ A_ | Bb_ Bb.~ Bb_", dedos: "(4) 4 4 4 3 4 5 5", letra: "CIAO CIAO CIAO U NA MAT TI NA" },
      { notas: "Bb_ A_ G_ | Bb_ A.~ A_", dedos: "5 4 3 5 4", letra: "MI SON SVE GLIA TO" },
      { notas: "A_ G_ F_ | E A F E | D- R_", dedos: "4 3 2 (2) 5 3 2 1", letra: "E HO TRO VA TO L'IN VA SOR" }
    ]
  },
  {
    id: "el-vito", titulo: "El vito", autor: "Popular andaluza", tipo: "mundo", nivel: "medio", compas: "3/8", bpm: 92,
    consejo: "Tiene que bailar: cuenta 1-2-3 y apoya el 1. El final baja con aire flamenco, Si, Sol, Fa, Mi.",
    frases: [
      { notas: "R_ E5_ E5_ | E5 E5_ | E5 D5_ | D5 C5_~ | C5_", dedos: "(5) 5 5 5 5 4 4 3", letra: "CON EL VI TO VI TO VI TO" },
      { notas: "B_ C5_ | E5_ B | C5_ A | G# E_ |", dedos: "2 3 5 2 3 1 (3) 1", letra: "CON EL VI TO VI TO VA -" },
      { notas: "R_ E5_ E5_ | E5 E5_ | E5 D5_ | D5 C5_~ | C5_", dedos: "(5) 5 5 5 5 4 4 3", letra: "CON EL VI TO VI TO VI TO" },
      { notas: "B_ C5_ | E5_ B | C5_ A | G# E_ |", dedos: "2 3 5 2 3 1 (3) 1", letra: "CON EL VI TO VI TO VA -" },
      { notas: "R_ E_ G#_ | B G#_ | R_ A_ B_ | A G#_ |", dedos: "(1) 3 5 3 4 5 4 3", letra: "YO NO QUIE RO QUE ME MI REN" },
      { notas: "R_ A_ B_ | C5_ A | B_ G | F E_ |", dedos: "(1) 2 3 1 (5) 3 2 1", letra: "QUE ME PON GO CO LO RÁ -" },
      { notas: "R_ E_ G#_ | B G#_ | R_ A_ B_ | A G#_ |", dedos: "(1) 3 5 3 4 5 4 3", letra: "YO NO QUIE RO QUE ME MI REN" },
      { notas: "R_ A_ B_ | C5_ A | B_ G | F E_ |", dedos: "(1) 2 3 1 (5) 3 2 1", letra: "QUE ME PON GO CO LO RÁ -" }
    ]
  },
  {
    id: "korobeiniki", titulo: "Korobeiniki (la del Tetris)", autor: "Popular rusa", tipo: "mundo", nivel: "medio", compas: "4/4", bpm: 138,
    consejo: "Empieza lento y ve acelerando, como cuando caen las piezas.",
    frases: [
      { notas: "A3. C#_ E C#_ A3_ | D. F_ A G_ F_ |", dedos: "(1) 2 4 2 1 (1) 2 4 3 2" },
      { notas: "E. F_ G A | F D D- |", dedos: "(1) 2 3 4 (3) 1 1" },
      { notas: "Bb. C5_ D5 C5_ Bb_ | A. Bb_ A G_ F_ |", dedos: "(3) 4 5 4 3 (4) 5 4 3 2" },
      { notas: "E. F_ G A | F D D- |", dedos: "(1) 2 3 4 (3) 1 1" }
    ]
  },
  {
    id: "mozart-serenata", titulo: "Pequeña serenata nocturna", autor: "W. A. Mozart", tipo: "clasica", nivel: "medio", compas: "4/4", bpm: 132,
    consejo: "El arranque más famoso de Mozart. Firme y con los silencios bien cortados.",
    frases: [
      { notas: "C5 R_ G_ C5 R_ G_ | C5_ G_ C5_ E5_ G5 R |", dedos: "(3) 1 3 1 3 1 3 4 5" },
      { notas: "F5 R_ D5_ F5 R_ D5_ | F5_ D5_ B_ D5_ G R |", dedos: "(5) 3 5 3 5 3 1 3 (1)" }
    ]
  },
  {
    id: "greensleeves", titulo: "Greensleeves", autor: "Tradicional inglesa, siglo XVI", tipo: "mundo", nivel: "medio", compas: "3/4", bpm: 112,
    consejo: "El puntillo le da el balanceo: largo, corto, largo. Las teclas negras salen al final de cada vuelta.",
    frases: [
      { notas: "A | C5- D5 | E5. F5_ E5 | D5- B | G. A_ B |", dedos: "(1) 2 3 4 5 4 3 1 (1) 2 3" },
      { notas: "C5- A | A. G#_ A | B- G# | E- A |", dedos: "4 2 2 1 2 (5) 3 1 (1)" },
      { notas: "C5- D5 | E5. F5_ E5 | D5- B | G. A_ B |", dedos: "2 3 4 5 4 3 1 (1) 2 3" },
      { notas: "C5. B_ A | G#. F#_ G# | A-- | A-- |", dedos: "(5) 4 3 2 1 2 3 3" },
      { notas: "G5-- | G5. F5_ E5 | D5- B | G. A_ B |", dedos: "(5) 5 4 3 2 1 (1) 2 3" },
      { notas: "C5- A | A. G#_ A | B- G# | E-- |", dedos: "4 2 2 1 2 (5) 3 1" },
      { notas: "G5-- | G5. F5_ E5 | D5- B | G. A_ B |", dedos: "(5) 5 4 3 2 1 (1) 2 3" },
      { notas: "C5. B_ A | G#. F#_ G# | A-- | A- |", dedos: "(5) 4 3 2 1 2 3 3" }
    ]
  },
  {
    id: "rising-sun", titulo: "The House of the Rising Sun", autor: "Tradicional estadounidense", tipo: "mundo", nivel: "medio", compas: "6/8", bpm: 120,
    consejo: "Notas largas y mucho sentimiento. Cuenta hasta seis en cada compás.",
    frases: [
      { notas: "A3_ | D.~ D E_ | F.~ F A_ | G_ D_ D_~ D.~ | D.~ D", dedos: "(1) (1) 2 3 5 4 1 1" },
      { notas: "D5_ | D5.~ D5 D5_ | C5.~ C5 A_ | A--~ | A.~ A", dedos: "(5) 5 5 4 2 2" },
      { notas: "D5_ | D5.~ D5 D5_ | C5.~ C5 A_ | G.~ G D_ | F.~ F", dedos: "5 5 5 4 2 (4) 1 3" },
      { notas: "D_ | D.~ D D_ | C#_ A3~ A3 C#_ | D--~ | D.~ D", dedos: "(4) 4 4 3 1 3 4" }
    ]
  },
  {
    id: "canon", titulo: "Canon en Do", autor: "Johann Pachelbel", tipo: "clasica", nivel: "reto", compas: "4/4", bpm: 80,
    consejo: "Las dos primeras frases son una escalera que baja. Domina esas antes de pasar a las corcheas.",
    frases: [
      { notas: "E5 D5 C5 B | A G A B |", dedos: "(5) 4 3 2 (2) 1 2 3" },
      { notas: "C5 B A G | F E F D |", dedos: "4 3 2 1 (4) 3 4 2" },
      { notas: "C_ E_ G_ F_ E_ C_ E_ D_ | C_ A3_ C_ G_ F_ A_ G_ F_ |", dedos: "(1) 3 5 4 3 1 3 2 (3) 1 (1) 4 3 5 4 3" },
      { notas: "E_ C_ D_ B_ C5_ E5_ G5_ G_ |", dedos: "3 1 2 (1) 2 3 5 (1)" },
      { notas: "A_ F_ G_ E_ C_ C5_ C5_ B_ | C5--- |", dedos: "(5) 3 4 2 1 (5) 5 4 5" }
    ]
  },
  {
    id: "rey-montana", titulo: "En la gruta del rey de la montaña", autor: "Edvard Grieg", tipo: "clasica", nivel: "reto", compas: "4/4", bpm: 120,
    consejo: "De puntillas. Al acabar, vuelve al principio: cada vuelta, un poco más rápida y más fuerte.",
    frases: [
      { notas: "A3_ B3_ C_ D_ E_ C_ E | D#_ B3_ D# D_ Bb3_ D |", dedos: "(1) 2 3 4 5 3 5 4 2 4 4 2 4" },
      { notas: "A3_ B3_ C_ D_ E_ C_ E_ A_ | G_ E_ C_ E_ G R |", dedos: "1 2 (1) 2 3 1 3 5 4 2 1 2 4" },
      { notas: "E_ F#_ G#_ A_ B_ G#_ B | C5_ G#_ C5 B_ G#_ B |", dedos: "(1) 2 3 4 5 3 5 (5) 2 5 4 2 4" },
      { notas: "E_ F#_ G#_ A_ B_ G#_ B | C5_ G#_ C5 B R |", dedos: "(1) 2 3 4 5 3 5 (5) 2 5 4" }
    ]
  },
  {
    id: "para-elisa", titulo: "Para Elisa (el tema)", autor: "Ludwig van Beethoven", tipo: "clasica", nivel: "reto", compas: "3/4", bpm: 126,
    consejo: "Mi y Re♯ se turnan como un temblor suave. Al soltar el La, la mano salta abajo para subir por el arpegio.",
    frases: [
      { notas: "E5_ D#5_ | E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "(5) 4 5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_", dedos: "(5) (1) 2 4 5 1" },
      { notas: "E5_ D#5_ | E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "(5) 4 5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A- |", dedos: "(4) 1 5 4 3" }
    ]
  },
  {
    id: "para-elisa-entera", titulo: "Para Elisa (entera)", autor: "Ludwig van Beethoven", tipo: "clasica", nivel: "reto", compas: "3/4", bpm: 120,
    consejo: "Es larga: apréndela por partes. El tema vuelve tres veces, así que con la parte 1 ya tienes más de la mitad.",
    frases: [
      { parte: "1 · El tema", notas: "E5_ D#5_ | E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "(5) 4 5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_ E5_ D#5_ |", dedos: "(5) (1) 2 4 5 (1) (5) 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A R_ B_ C5_ D5_ |", dedos: "(4) 1 5 4 3 (1) 2 3" },
      { notas: "E5. G_ F5_ E5_ | D5. F_ E5_ D5_ |", dedos: "4 1 5 4 (4) 1 5 4" },
      { notas: "C5. E_ D5_ C5_ | B R_ E_ E5_ E_ |", dedos: "(4) 1 5 4 3 (1) 5 1" },
      { notas: "E5_ E5_ E6_ D#5_ E5_ D#5_ | E5_ D#5_ E5_ D#5_ E5_ D#5_ |", dedos: "(1) 1 5 (4) 5 4 5 4 5 4 5 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_ E5_ D#5_ |", dedos: "(5) (1) 2 4 5 (1) (5) 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A R_ C5_ C5_ C5_ |", dedos: "(4) 1 5 4 3 (4) 4 4" },
      { parte: "2 · La parte alegre", notas: "C5- F5_. E5= | E5 D5 Bb5_. A5= |", dedos: "(2) 5 4 4 3 (5) 4" },
      { notas: "A5_ G5_ F5_ E5_ D5_ C5_ | Bb A A= G= A= Bb= |", dedos: "4 3 2 1 (4) 3 2 1 (2) 1 2 3" },
      { notas: "C5- D5_ D#5_ | E5. E5_ F5_ A_ |", dedos: "4 (2) 3 4 4 5 1" },
      { notas: "C5- D5_. B= |", dedos: "3 4 2" },
      { notas: "C5= G5= G= G5= A= G5= B= G5= C5= G5= D5= G5= |", dedos: "(2) 5 1 5 1 5 1 5 1 5 2 5" },
      { notas: "E5= G5= C6= B5= A5= G5= F5= E5= D5= G5= F5= D5= |", dedos: "(1) 2 5 4 3 2 1 (3) 2 5 4 2" },
      { notas: "C5= G5= G= G5= A= G5= B= G5= C5= G5= D5= G5= |", dedos: "(2) 5 1 5 1 5 1 5 1 5 2 5" },
      { notas: "E5= G5= C6= B5= A5= G5= F5= E5= D5= G5= F5= D5= |", dedos: "(1) 2 5 4 3 2 1 (3) 2 5 4 2" },
      { notas: "E5= F5= E5= D#5= E5= B= E5= D#5= E5= B= E5= D#5= |", dedos: "(4) 5 4 3 4 1 4 3 4 1 4 3" },
      { notas: "E5. B_ E5_ D#5_ | E5. B_ E5_ D#5_ |", dedos: "4 1 4 3 4 1 4 3" },
      { notas: "E5_ D#5_ E5_ D#5_ E5_ D#5_ |", dedos: "5 4 5 4 5 4" },
      { parte: "3 · Vuelve el tema", notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_ E5_ D#5_ |", dedos: "(5) (1) 2 4 5 (1) (5) 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A R_ B_ C5_ D5_ |", dedos: "(4) 1 5 4 3 (1) 2 3" },
      { notas: "E5. G_ F5_ E5_ | D5. F_ E5_ D5_ |", dedos: "4 1 5 4 (4) 1 5 4" },
      { notas: "C5. E_ D5_ C5_ | B R_ E_ E5_ E_ |", dedos: "(4) 1 5 4 3 (1) 5 1" },
      { notas: "E5_ E5_ E6_ D#5_ E5_ D#5_ | E5_ D#5_ E5_ D#5_ E5_ D#5_ |", dedos: "(1) 1 5 (4) 5 4 5 4 5 4 5 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_ E5_ D#5_ |", dedos: "(5) (1) 2 4 5 (1) (5) 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A R- |", dedos: "(4) 1 5 4 3" },
      { parte: "4 · La tormenta", notas: "C#5-- | D5- E5_ F5_ | F5- F5 |", dedos: "(2) 3 4 5 5 5" },
      { notas: "E5-- | D5- C5_ B_ | A- A |", dedos: "4 (4) 3 2 1 1" },
      { notas: "A C5 B | A-- |", dedos: "1 3 2 1" },
      { notas: "C#5-- | D5- E5_ F5_ | F5- F5 |", dedos: "(2) 3 4 5 5 5" },
      { notas: "F5-- | Eb5- D5_ C5_ | Bb- A |", dedos: "5 4 3 2 (3) 2" },
      { notas: "G#- G# | A- R | B R- |", dedos: "1 1 2 3" },
      { notas: "A3t Ct Et At C5t E5t D5t C5t Bt |", dedos: "(1) 2 4 (1) 3 5 4 3 2" },
      { notas: "At C5t E5t A5t C6t E6t D6t C6t B5t |", dedos: "(1) 2 4 (1) 3 5 4 3 2" },
      { notas: "C#6t C6t B5t Bb5t A5t G#5t G5t F#5t F5t |", dedos: "(3) 2 1 3 1 3 1 3 1" },
      { parte: "5 · El final", notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_ E5_ D#5_ |", dedos: "(5) (1) 2 4 5 (1) (5) 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A R_ B_ C5_ D5_ |", dedos: "(4) 1 5 4 3 (1) 2 3" },
      { notas: "E5. G_ F5_ E5_ | D5. F_ E5_ D5_ |", dedos: "4 1 5 4 (4) 1 5 4" },
      { notas: "C5. E_ D5_ C5_ | B R_ E_ E5_ E_ |", dedos: "(4) 1 5 4 3 (1) 5 1" },
      { notas: "E5_ E5_ E6_ D#5_ E5_ D#5_ | E5_ D#5_ E5_ D#5_ E5_ D#5_ |", dedos: "(1) 1 5 (4) 5 4 5 4 5 4 5 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ G#_ B_ | C5 R_ E_ E5_ D#5_ |", dedos: "(5) (1) 2 4 5 (1) (5) 4" },
      { notas: "E5_ D#5_ E5_ B_ D5_ C5_ | A R_ C_ E_ A_ |", dedos: "5 4 5 2 4 3 1 (1) 2 5" },
      { notas: "B R_ E_ C5_ B_ | A- |", dedos: "(4) 1 5 4 3" }
    ]
  },
  {
    id: "danny-boy", titulo: "Danny Boy", autor: "Tradicional irlandesa (Londonderry Air)", tipo: "mundo", nivel: "reto", compas: "4/4", bpm: 76,
    consejo: "Respira en cada silencio. El punto más alto está casi al final: guarda fuerza para llegar.",
    frases: [
      { notas: "B3_ C_ D_ | E. D_ E_ A_ G_ E_ | D_ C_ A3", dedos: "(1) 2 3 (2) 1 2 5 4 2 (4) 3 1" },
      { notas: "R_ C_ E_ F_ | G. A_ G_ E_ C_ E_ | D-", dedos: "(1) 2 3 4 5 4 2 1 3 2" },
      { notas: "R_ B3_ C_ D_ | E. D_ E_ A_ G_ E_ | D_ C_ A3_ G#3_", dedos: "(1) 2 3 (2) 1 2 5 4 2 (5) 4 2 1" },
      { notas: "A3_ B3_ C_ D_ | E. F_ E_ D_ C_ D_ | C-", dedos: "2 3 (1) 2 3 4 3 2 1 2 1" },
      { notas: "R_ G_ A_ B_ | C5. B_ B_ A_ G_ E_ | G_ E_ C", dedos: "(2) 3 4 5 4 4 3 2 1 (5) 3 1" },
      { notas: "R_ G_ A_ B_ | C5. B_ B_ A_ G_ E_ | D-", dedos: "(2) 3 4 5 4 4 3 2 1 (1)" },
      { notas: "R_ G_ G_ G_ | E5. D5_ D5_ C5_ A_ C5_ | G_ E_ C", dedos: "(1) 1 1 5 4 4 3 1 3 (5) 3 1" },
      { notas: "R_ B3_ C_ D_ | E_ A_ G_ E_ D_ C_ A3_ B3_ | C- R_", dedos: "(1) 2 3 (2) 5 4 2 (4) 3 1 2 3" }
    ]
  },
  {
    id: "gymnopedie", titulo: "Gymnopédie n.º 1", autor: "Erik Satie", tipo: "clasica", nivel: "reto", compas: "3/4", bpm: 72,
    consejo: "Lenta y como flotando. Las notas largas son parte de la música: no las recortes.",
    frases: [
      { notas: "R E5 G5 | F5 E5 B | A B C5 | G-- |", dedos: "(3) 5 4 3 (4) 3 4 5 2" },
      { notas: "E--~ | E--~ | E--~ | E-- |", dedos: "1" },
      { notas: "R E5 G5 | F5 E5 B | A B C5 | G-- |", dedos: "(3) 5 4 3 (4) 3 4 5 2" },
      { notas: "B-- | E5-- | D--~ | D--~ | D-- |", dedos: "(2) 5 (1)" },
      { notas: "G A Bb | D5 C5 A | C5 Bb A | C5--~ | C5- C5 |", dedos: "(1) 2 3 5 4 2 4 3 2 4 4" },
      { notas: "D5 Eb5 F5 | G5 Bb C5 | D5 C5 A | C5--~ | C5- C5 |", dedos: "(2) 3 4 5 (1) 2 3 2 1 3 3" },
      { notas: "F5-- | E5-- | A G A | B C5 D5 |", dedos: "(5) 4 (2) 1 2 3 4 5" },
      { notas: "B C5 D5 | E-- | Bb-- | C5-- |", dedos: "3 4 5 (1) 4 5" }
    ]
  }
];
