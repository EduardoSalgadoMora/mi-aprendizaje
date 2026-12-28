/* =========================================================
   Canciones de piano (mano derecha, melodía a una voz)

   Para añadir una canción, copia un bloque entero y cámbialo. Cada frase tiene:
     notas:  C D E F G A B (do re mi fa sol la si). Sin número es la octava central;
             G3 = una octava más grave, C5 = una octava más aguda.
             Duración, pegada a la nota:
               C negra · C- blanca · C-- blanca con puntillo · C--- redonda
               C. negra con puntillo · C_ corchea
             R es un silencio (R_ de corchea, R de negra, R- de blanca): no lleva dedo ni letra.
             La barra | separa compases.
     dedos:  uno por nota (1 pulgar … 5 meñique). (4) = con círculo: aquí se coloca la mano.
     letra:  una sílaba por nota (opcional). Un - es la misma sílaba en otra nota.
   bpm = negras por minuto.
   ========================================================= */
window.NIVELES_PIANO = [
  { id: "inicio", nombre: "Primeras teclas", texto: "La mano no se mueve: cada dedo tiene su tecla, del Do al Sol." },
  { id: "basico", nombre: "La mano se estira", texto: "Hay que alcanzar alguna nota más o cambiar de sitio una vez." },
  { id: "medio", nombre: "La mano viaja", texto: "Varios cambios de posición y notas más agudas." }
];

window.CANCIONES_PIANO = [
  {
    id: "hot-cross-buns", titulo: "Hot Cross Buns", autor: "Tradicional inglesa", nivel: "inicio", compas: "4/4", bpm: 84,
    consejo: "Solo tres notas. Es la mejor para empezar: mira la partitura, no la mano.",
    frases: [
      { notas: "E D C- | E D C- |", dedos: "(3) 2 1 3 2 1", letra: "HOT CROSS BUNS HOT CROSS BUNS" },
      { notas: "C_ C_ C_ C_ D_ D_ D_ D_ | E D C- |", dedos: "1 1 1 1 2 2 2 2 3 2 1", letra: "ONE A PEN NY TWO A PEN NY HOT CROSS BUNS" }
    ]
  },
  {
    id: "mary-lamb", titulo: "Mary Had a Little Lamb", autor: "Tradicional", nivel: "inicio", compas: "4/4", bpm: 96,
    consejo: "Casi todo son pasos de una tecla a la de al lado. Solo hay un salto: del Mi al Sol.",
    frases: [
      { notas: "E D C D | E E E- |", dedos: "(3) 2 1 2 3 3 3", letra: "MA RY HAD A LIT TLE LAMB" },
      { notas: "D D D- | E G G- |", dedos: "2 2 2 3 5 5", letra: "LIT TLE LAMB LIT TLE LAMB" },
      { notas: "E D C D | E E E E |", dedos: "3 2 1 2 3 3 3 3", letra: "MA RY HAD A LIT TLE LAMB ITS" },
      { notas: "D D E D | C--- |", dedos: "2 2 3 2 1", letra: "FLEECE WAS WHITE AS SNOW" }
    ]
  },
  {
    id: "jingle-bells", titulo: "Jingle Bells", autor: "James Lord Pierpont", nivel: "inicio", compas: "4/4", bpm: 120,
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
    id: "muneca-azul", titulo: "Tengo una muñeca vestida de azul", autor: "Popular española", nivel: "basico", compas: "4/4", bpm: 112,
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
    id: "debajo-boton", titulo: "Debajo un botón", autor: "Popular", nivel: "basico", compas: "4/4", bpm: 104,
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
    id: "patio-casa", titulo: "El patio de mi casa", autor: "Popular española", nivel: "basico", compas: "2/4", bpm: 88,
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
    id: "estrellita", titulo: "Estrellita, ¿dónde estás?", autor: "Melodía popular francesa · variaciones de Mozart", nivel: "basico", compas: "4/4", bpm: 92,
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
    id: "himno-alegria", titulo: "Himno de la alegría", autor: "Ludwig van Beethoven", nivel: "basico", compas: "4/4", bpm: 100,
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
    id: "london-bridge", titulo: "London Bridge", autor: "Tradicional inglesa", nivel: "basico", compas: "4/4", bpm: 108,
    consejo: "La mano empieza con el pulgar en Re. Solo se mueve en la última frase.",
    frases: [
      { notas: "G. A_ G F | E F G- |", dedos: "(4) 5 4 3 2 3 4", letra: "LON DON BRIDGE IS FALL ING DOWN" },
      { notas: "D E F- | E F G- |", dedos: "1 2 3 2 3 4", letra: "FALL ING DOWN FALL ING DOWN" },
      { notas: "G. A_ G F | E F G- |", dedos: "4 5 4 3 2 3 4", letra: "LON DON BRIDGE IS FALL ING DOWN" },
      { notas: "D- G- | E C-- |", dedos: "(2) 5 3 1", letra: "MY FAIR LA DY" }
    ]
  },
  {
    id: "martinillo", titulo: "Martinillo", autor: "Tradicional francesa (Frère Jacques)", nivel: "basico", compas: "4/4", bpm: 96,
    consejo: "Cada frase se repite dos veces. Es un canon: si otra persona empieza una frase más tarde, suena genial.",
    frases: [
      { notas: "C D E C | C D E C |", dedos: "(1) 2 3 1 1 2 3 1", letra: "MAR TI NI LLO MAR TI NI LLO" },
      { notas: "E F G- | E F G- |", dedos: "3 4 5 3 4 5", letra: "DÓN DES TÁ DÓN DES TÁ" },
      { notas: "G_ A_ G_ F_ E C | G_ A_ G_ F_ E C |", dedos: "(4) 5 4 3 2 1 4 5 4 3 2 1", letra: "TO CA LA CAM PA NA TO CA LA CAM PA NA" },
      { notas: "C G3 C- | C G3 C- |", dedos: "(4) 1 4 4 1 4", letra: "DIN DON DAN DIN DON DAN" }
    ]
  },
  {
    id: "arre-borriquito", titulo: "Arre borriquito", autor: "Villancico popular español", nivel: "medio", compas: "4/4", bpm: 138,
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
    id: "marimorena", titulo: "La Marimorena (Ande, ande, ande)", autor: "Villancico popular español", nivel: "medio", compas: "4/4", bpm: 144,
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
    id: "campana", titulo: "Campana sobre campana", autor: "Villancico popular andaluz", nivel: "medio", compas: "4/4", bpm: 126,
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
    id: "reyes-magos", titulo: "Ya vienen los Reyes Magos", autor: "Villancico popular español", nivel: "medio", compas: "4/4", bpm: 138,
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
    id: "cumpleanos", titulo: "Cumpleaños feliz", autor: "Patty y Mildred Hill", nivel: "medio", compas: "3/4", bpm: 100,
    consejo: "Empieza antes del compás: las dos primeras notas son rápidas y van «cogiendo carrerilla».",
    frases: [
      { notas: "G_ G_ | A G C5 | B-", dedos: "(1) 1 2 1 4 3", letra: "CUM PLE A ÑOS FE LIZ" },
      { notas: "G_ G_ | A G D5 | C5-", dedos: "1 1 2 1 5 4", letra: "CUM PLE A ÑOS FE LIZ" },
      { notas: "G_ G_ | G5 E5 C5 | B A", dedos: "1 1 5 3 1 (3) 2", letra: "TE DE SE A MOS TO DOS" },
      { notas: "F5_ F5_ | E5 C5 D5 | C5- |", dedos: "(4) 4 3 1 2 1", letra: "CUM PLE A ÑOS FE LIZ" }
    ]
  },
  {
    id: "row-your-boat", titulo: "Row, Row, Row Your Boat", autor: "Tradicional", nivel: "medio", compas: "6/8", bpm: 108,
    consejo: "Se balancea como una barca: largo-corto, largo-corto. En «merrily» la mano baja por cuatro teclas, tres veces cada una.",
    frases: [
      { notas: "C. C. | C D_ E. |", dedos: "(1) 1 1 2 3", letra: "ROW ROW ROW YOUR BOAT" },
      { notas: "E D_ E F_ | G-- |", dedos: "3 2 3 4 5", letra: "GEN TLY DOWN THE STREAM" },
      { notas: "C5_ C5_ C5_ G_ G_ G_ | E_ E_ E_ C_ C_ C_ |", dedos: "(5) 5 5 3 3 3 2 2 2 1 1 1", letra: "MER RI LY MER RI LY MER RI LY MER RI LY" },
      { notas: "G F_ E D_ | C-- |", dedos: "(5) 4 3 2 1", letra: "LIFE IS BUT A DREAM" }
    ]
  },
  {
    id: "old-macdonald", titulo: "Old MacDonald", autor: "Tradicional", nivel: "medio", compas: "4/4", bpm: 116,
    consejo: "Coloca el pulgar en el Sol central. En «E-I-E-I-O» la mano sube y luego vuelve.",
    frases: [
      { notas: "C5 C5 C5 G | A A G- |", dedos: "(4) 4 4 1 2 2 1", letra: "OLD MAC DON ALD HAD A FARM" },
      { notas: "E5 E5 D5 D5 | C5--", dedos: "(5) 5 4 4 3", letra: "E I E I O" },
      { notas: "G | C5 C5 C5 G | A A G- |", dedos: "(1) 4 4 4 1 2 2 1", letra: "AND ON THAT FARM HE HAD A COW" },
      { notas: "E5 E5 D5 D5 | C5--- |", dedos: "(5) 5 4 4 3", letra: "E I E I O" }
    ]
  },
  {
    id: "claro-luna", titulo: "Au clair de la lune", autor: "Tradicional francesa", nivel: "medio", compas: "4/4", bpm: 100,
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
  }
];
