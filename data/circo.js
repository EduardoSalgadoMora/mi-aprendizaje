/* =========================================================
   CIRCO: malabares (bolas, mazas, aros), contact ball y monociclo

   Cada disciplina tiene niveles y trucos. Cómo añadir un truco:
   copia uno de la lista y cámbialo.

   - id:          nombre corto único dentro de la disciplina (sin espacios)
   - nivel:       id de uno de los niveles de esa disciplina
   - siteswap:    (opcional) patrón en notación siteswap para ver la animación
                  (con inversa: true se anima en cascada inversa; giros: 2 = mazas con doble giro)
                  ("3" cascada, "51" ducha, "40" dos en una mano, "300" una sola bola…)
   - descripcion: qué es
   - pasos:       lista de pasos para aprenderlo
   - consejo:     el truco del truco
   ========================================================= */

window.DISCIPLINAS = [
  /* ===================================================== BOLAS */
  {
    id: "bolas", nombre: "Bolas", emoji: "🔴", objeto: "bola",
    intro: "La base de todos los malabares. Con tres bolas aprendes el ritmo, la altura y la precisión que luego usarás con mazas y aros.",
    consejos: [
      "Practica delante de una cama o un sofá: recogerás menos del suelo.",
      "Los lanzamientos importan más que las recogidas: si lanzas bien, la bola cae sola en la mano.",
      "Altura de referencia: un poco por encima de los ojos.",
      "Codos pegados al cuerpo y antebrazos paralelos al suelo."
    ],
    niveles: [
      { id: "inicio", nombre: "Primeros pasos", texto: "Una y dos bolas. Parece poco, pero aquí se construye toda la cascada." },
      { id: "basico", nombre: "La cascada", texto: "El patrón de tres bolas y sus primeras variaciones." },
      { id: "medio", nombre: "Trucos de tres", texto: "Cambios de patrón y lanzamientos especiales." },
      { id: "avanzado", nombre: "Más bolas", texto: "Cuatro y cinco bolas, y siteswaps con más ritmo." }
    ],
    trucos: [
      { id: "una-bola", nombre: "Una bola de mano a mano", nivel: "inicio", siteswap: "300",
        descripcion: "Lanzar una bola en arco de una mano a la otra, siempre a la misma altura.",
        pasos: ["Lanza desde la altura del ombligo, por dentro.", "La bola dibuja un arco que pasa a la altura de los ojos.", "Recoge por fuera y vuelve a lanzar desde dentro.", "Repite 20 veces seguidas sin mover los pies."],
        consejo: "Mira el punto más alto del arco, no las manos." },
      { id: "intercambio", nombre: "Intercambio de dos bolas", nivel: "inicio", siteswap: "330",
        descripcion: "Una bola en cada mano: lanzas la primera y, cuando llega arriba, lanzas la segunda por debajo.",
        pasos: ["Lanza la bola de la derecha.", "Cuando esté en lo más alto, lanza la de la izquierda.", "Recoge las dos y para.", "Empieza también con la otra mano."],
        consejo: "Di en voz alta «uno… dos» en lo más alto de cada bola." },
      { id: "flash-3", nombre: "Flash de tres", nivel: "inicio",
        descripcion: "Tres lanzamientos seguidos y recoger las tres bolas. El primer paso hacia la cascada.",
        pasos: ["Dos bolas en la mano dominante y una en la otra.", "Lanza: dominante, otra, dominante, cada una cuando la anterior está arriba.", "Recoge las tres y para.", "Cuando salga 10 veces seguidas, sigue lanzando: ya es cascada."],
        consejo: "No tengas prisa: el segundo lanzamiento siempre llega antes de lo que crees." },
      { id: "cascada-3", nombre: "Cascada de tres", nivel: "basico", siteswap: "3",
        descripcion: "El patrón básico de los malabares: las bolas se cruzan en forma de ocho tumbado.",
        pasos: ["Empieza con un flash.", "Cuenta los lanzamientos: 5, luego 10, luego 20…", "Si te vas hacia delante, ponte frente a una pared.", "Termina siempre recogiendo, no dejando caer."],
        consejo: "Lanza siempre por dentro y recoge por fuera." },
      { id: "cascada-inversa", nombre: "Cascada inversa", nivel: "basico", siteswap: "3", inversa: true,
        descripcion: "La misma cascada, pero lanzando por fuera y por encima de las bolas que bajan.",
        pasos: ["Practica con una bola: lanza desde fuera hacia dentro.", "Intercambio de dos bolas en inversa.", "Tres bolas: todas por encima."],
        consejo: "Las bolas caen por el centro: las manos van a buscarlas hacia dentro." },
      { id: "dos-una-mano", nombre: "Dos bolas en una mano", nivel: "basico", siteswap: "40",
        descripcion: "Fuente con dos bolas en la misma mano, en círculos hacia fuera.",
        pasos: ["Lanza una bola recta hacia arriba.", "Cuando baje, lanza la segunda por dentro.", "Recoge la primera por fuera.", "Hazlo con las dos manos: es la base de 4 bolas."],
        consejo: "Las dos bolas a la misma altura, como dos columnas." },
      { id: "columnas", nombre: "Columnas", nivel: "basico",
        descripcion: "Tres bolas subiendo y bajando en tres columnas rectas: una en el centro y dos a los lados.",
        pasos: ["Lanza la bola del centro recta.", "Cuando baje, lanza las dos de los lados a la vez.", "Repite con el ritmo «centro… lados… centro… lados»."],
        consejo: "Muy vistoso y más fácil de lo que parece." },
      { id: "ducha", nombre: "Ducha de tres", nivel: "medio", siteswap: "51",
        descripcion: "Las bolas giran en círculo: una mano lanza alto y la otra pasa rápido por abajo.",
        pasos: ["Con dos bolas: alto con la derecha, pase rápido con la izquierda.", "Añade la tercera.", "Aprende también hacia el otro lado."],
        consejo: "El pase de abajo es casi horizontal, como dar una palmadita." },
      { id: "423", nombre: "423", nivel: "medio", siteswap: "423",
        descripcion: "Un siteswap clásico: una bola sube recta, otra se queda un instante en la mano y otra cruza.",
        pasos: ["Mira la animación varias veces.", "Lanza una «4» recta (más alta) con una mano.", "Cuenta 4-2-3 en voz alta."],
        consejo: "El «2» no se lanza: es solo sujetar la bola un momento." },
      { id: "441", nombre: "441", nivel: "medio", siteswap: "441",
        descripcion: "Dos lanzamientos altos rectos y un pase rápido de mano a mano.",
        pasos: ["Lanza dos «4» rectas, una con cada mano.", "El «1» es un pase horizontal rápido.", "Repite el ciclo."],
        consejo: "Mantén los «4» en columnas, sin cruzar." },
      { id: "531", nombre: "531", nivel: "medio", siteswap: "531",
        descripcion: "Una alta, una de cascada y un pase: muy vistoso.",
        pasos: ["Practica primero el 51 (ducha).", "Mete un 3 entre medias.", "Cuenta 5-3-1."],
        consejo: "El 5 sale cruzado y alto: dale tiempo a llegar." },
      { id: "cuatro-fuente", nombre: "Fuente de cuatro", nivel: "avanzado", siteswap: "4",
        descripcion: "Dos bolas en cada mano, cada mano a lo suyo y sin cruzar.",
        pasos: ["Domina dos en una mano con las dos manos por separado.", "Juntas, alternando (asíncrono).", "Juntas a la vez (síncrono), como variante."],
        consejo: "Las bolas no se cruzan nunca: si chocan, abre más los círculos." },
      { id: "cascada-5", nombre: "Cascada de cinco", nivel: "avanzado", siteswap: "5",
        descripcion: "El gran reto de las bolas: cascada con lanzamientos mucho más altos y rápidos.",
        pasos: ["Practica la cascada de 3 con lanzamientos de «5» (muy altos).", "Flash de cinco.", "Cuenta cada intento: 5, 6, 7… lanzamientos."],
        consejo: "Precisión antes que velocidad: todas las bolas a la misma altura." }
    ]
  },

  /* ===================================================== MAZAS */
  {
    id: "mazas", nombre: "Mazas", emoji: "🎳", objeto: "maza",
    intro: "Las mazas giran en el aire: además del ritmo de la cascada hay que controlar los giros. Si ya haces cascada de bolas, vas por buen camino.",
    consejos: [
      "Agarra la maza por el mango, cerca del extremo, sin apretar.",
      "Un giro simple = la maza da una vuelta completa en el aire.",
      "Lanza con la muñeca, no con todo el brazo.",
      "Practica en un sitio alto y despejado: un golpe con maza duele."
    ],
    niveles: [
      { id: "inicio", nombre: "Una y dos mazas", texto: "Controlar el giro antes de juntar mazas." },
      { id: "basico", nombre: "La cascada de mazas", texto: "Tres mazas en el aire." },
      { id: "medio", nombre: "Trucos", texto: "Variaciones de la cascada y lanzamientos especiales." },
      { id: "avanzado", nombre: "Retos", texto: "Giros múltiples y trucos de lucimiento." }
    ],
    trucos: [
      { id: "giro-simple", nombre: "Giro simple con una maza", nivel: "inicio", siteswap: "300",
        descripcion: "Lanzar una maza de una mano a la otra dando una sola vuelta.",
        pasos: ["Sujeta la maza con el cuerpo hacia arriba.", "Lanza con un golpe suave de muñeca, cruzando hacia la otra mano.", "Recoge por el mango, con el cuerpo de la maza hacia arriba.", "Repite hasta que caiga siempre igual."],
        consejo: "Si la maza llega con la cabeza hacia abajo, gira demasiado: menos muñeca." },
      { id: "intercambio-mazas", nombre: "Intercambio de dos mazas", nivel: "inicio", siteswap: "330",
        descripcion: "Una maza en cada mano: lanzas una y, cuando está arriba, la otra.",
        pasos: ["Giro simple con la derecha.", "En lo más alto, giro simple con la izquierda.", "Recoge las dos.", "Empieza con las dos manos."],
        consejo: "La segunda maza sale por dentro de la primera." },
      { id: "flash-mazas", nombre: "Flash de tres mazas", nivel: "inicio",
        descripcion: "Tres lanzamientos y recoger: el paso antes de la cascada.",
        pasos: ["Dos mazas en la mano dominante (una sobre otra, en V).", "Lanza primero la de delante.", "Tres lanzamientos y para."],
        consejo: "Sujetar dos mazas en una mano es medio truco: practícalo solo." },
      { id: "cascada-mazas", nombre: "Cascada de tres mazas", nivel: "basico", siteswap: "3",
        descripcion: "Como la cascada de bolas, con todas las mazas dando un giro simple.",
        pasos: ["Flash de tres sin fallos.", "Sigue: 4, 5, 6 lanzamientos…", "Termina recogiendo las tres."],
        consejo: "Lanza un poco más alto que con bolas: los giros necesitan tiempo." },
      { id: "dobles", nombre: "Dobles", nivel: "basico", siteswap: "3", giros: 2,
        descripcion: "Cascada en la que cada maza da dos vueltas en el aire.",
        pasos: ["Con una maza: lanza con doble giro, más alto.", "Mete un doble suelto en la cascada.", "Cascada entera de dobles."],
        consejo: "No es más fuerza de muñeca, es más altura." },
      { id: "bajo-pierna", nombre: "Bajo la pierna", nivel: "medio",
        descripcion: "Una maza de la cascada se lanza por debajo de la pierna levantada.",
        pasos: ["Con una maza: levanta la rodilla y lanza por debajo.", "En la cascada, lanza una bajo la pierna de vez en cuando.", "Prueba con las dos piernas."],
        consejo: "Sube la rodilla antes de lanzar, no a la vez." },
      { id: "espalda", nombre: "Por detrás de la espalda", nivel: "medio",
        descripcion: "Lanzar una maza por detrás de la espalda para que aparezca por el hombro contrario.",
        pasos: ["Con una maza: lanza desde detrás de la cadera.", "Que salga por encima del hombro contrario.", "Mételo en la cascada."],
        consejo: "Gira un poco el tronco hacia el lado que lanza." },
      { id: "chops", nombre: "Chops", nivel: "medio",
        descripcion: "Las mazas se recogen y se lanzan con un movimiento de «hachazo» cruzando el cuerpo.",
        pasos: ["Recoge la maza alto y bájala cruzando, como cortando.", "Lanza desde el lado contrario.", "Alterna las manos."],
        consejo: "Mira algún vídeo: es más fácil verlo que explicarlo." },
      { id: "molinillo", nombre: "Molinillo (flourish)", nivel: "avanzado",
        descripcion: "Girar una maza en la mano sin lanzarla, como adorno entre lanzamientos.",
        pasos: ["Con la maza en la mano, gírala por fuera de la muñeca.", "Recógela de nuevo por el mango.", "Hazlo antes de lanzar en la cascada."],
        consejo: "Empieza muy despacio, de pie junto a una cama." },
      { id: "triples", nombre: "Triples", nivel: "avanzado",
        descripcion: "Tres giros por lanzamiento: más altura, más tiempo, más espectáculo.",
        pasos: ["Triple suelto con una maza.", "Un triple dentro de la cascada de simples.", "Cascada de triples."],
        consejo: "Busca techo alto o sal al aire libre." }
    ]
  },

  /* ===================================================== AROS */
  {
    id: "aros", nombre: "Aros", emoji: "⭕", objeto: "aro",
    intro: "Los aros no giran como las mazas: vuelan de canto, de perfil, y se ven enormes desde el público. Son fáciles de lanzar y muy vistosos.",
    consejos: [
      "Agarra el aro por el borde, con el pulgar por dentro.",
      "Lánzalo de perfil (de canto) para que el aire no lo desvíe.",
      "Los aros vuelan muy juntos: lanza un poco hacia fuera.",
      "Es normal que giren sobre sí mismos (efecto peonza): da estabilidad."
    ],
    niveles: [
      { id: "inicio", nombre: "Primeros lanzamientos", texto: "Control de uno y dos aros." },
      { id: "basico", nombre: "La cascada de aros", texto: "Tres aros de perfil." },
      { id: "medio", nombre: "Trucos", texto: "Giros, cambios de plano y aros al cuerpo." }
    ],
    trucos: [
      { id: "un-aro", nombre: "Un aro de mano a mano", nivel: "inicio", siteswap: "300",
        descripcion: "Lanzar un aro de perfil de una mano a la otra.",
        pasos: ["Sujeta el aro por abajo, de canto, mirando al frente.", "Lánzalo cruzando hacia la otra mano.", "Recógelo por el borde superior al bajar."],
        consejo: "Si el aro se tuerce en el aire, usa menos muñeca." },
      { id: "intercambio-aros", nombre: "Intercambio de dos aros", nivel: "inicio", siteswap: "330",
        descripcion: "Un aro en cada mano, lanzados uno tras otro como con bolas.",
        pasos: ["Lanza el de la derecha.", "Cuando esté arriba, el de la izquierda.", "Recoge los dos."],
        consejo: "Separa un poco las manos: los aros ocupan más que las bolas." },
      { id: "cascada-aros", nombre: "Cascada de tres aros", nivel: "basico", siteswap: "3",
        descripcion: "La cascada de siempre, con tres aros volando de perfil.",
        pasos: ["Flash de tres.", "Cascada: 5, 10, 20 lanzamientos.", "Prueba a lanzar un poco más alto."],
        consejo: "Sujeta los aros de reserva en la misma mano, uno detrás de otro." },
      { id: "panqueques", nombre: "Panqueques (pancakes)", nivel: "medio",
        descripcion: "Un aro da media vuelta horizontal en el aire, como dar la vuelta a una tortita.",
        pasos: ["Con un aro: lanza girando la muñeca para que vuele plano.", "Que dé media vuelta y lo recojas.", "Mételo en la cascada."],
        consejo: "Lanza un poco más alto que en la cascada." },
      { id: "collar", nombre: "Collar", nivel: "medio",
        descripcion: "Dejar caer un aro del patrón para que se quede colgado del cuello.",
        pasos: ["Con un aro: lánzalo recto sobre la cabeza.", "Agacha un poco la cabeza para que caiga al cuello.", "En la cascada: un aro al cuello y sigue con dos."],
        consejo: "Un final perfecto para terminar un número." },
      { id: "giro-aro", nombre: "Girar un aro en el brazo", nivel: "medio",
        descripcion: "El aro gira alrededor del brazo o la mano mientras sigues con los demás.",
        pasos: ["Con un aro: haz que gire en tu antebrazo.", "Recógelo y vuelve a lanzar.", "Dentro del patrón con dos aros."],
        consejo: "Muy buena transición entre trucos." }
    ]
  },

  /* ===================================================== CONTACT BALL */
  {
    id: "contact", nombre: "Contact ball", emoji: "🔮", objeto: "contacto",
    intro: "La bola no se lanza: rueda por las manos y el cuerpo sin perder el contacto. Es lenta, hipnótica y muy de sensación. Con bola de acrílico o de escenario (más blanda) se aprende igual.",
    consejos: [
      "Muévete despacio: la contact es tranquila.",
      "La palma abierta y relajada, con los dedos un poco separados.",
      "Practica sentado o sobre una superficie blanda para que la bola no se golpee.",
      "Mira la bola, no tus manos: el efecto está en que la bola parezca flotar."
    ],
    niveles: [
      { id: "inicio", nombre: "Palmrolls", texto: "Rodar la bola por la palma y entre las manos." },
      { id: "basico", nombre: "Aislamientos", texto: "Que la bola parezca quieta en el aire." },
      { id: "medio", nombre: "Body rolls", texto: "Rodar por brazos, hombros y pecho." }
    ],
    trucos: [
      { id: "palmroll", nombre: "Palmroll", nivel: "inicio",
        descripcion: "Hacer rodar la bola por la palma de una mano, en círculos, sin que se caiga.",
        pasos: ["Bola en el centro de la palma.", "Mueve los dedos uno a uno para que ruede hacia el pulgar.", "Que vuelva al centro.", "Círculos completos."],
        consejo: "Mueve los dedos, no la muñeca." },
      { id: "mano-a-mano", nombre: "Paso de mano a mano", nivel: "inicio",
        descripcion: "La bola pasa rodando de una palma a la otra, con las manos juntas por el canto.",
        pasos: ["Manos juntas, palmas arriba.", "Inclina para que ruede hacia la otra.", "Ida y vuelta lenta."],
        consejo: "Las manos hacen de «puente» para la bola." },
      { id: "butterfly", nombre: "Butterfly (mariposa)", nivel: "inicio",
        descripcion: "La bola rueda por el dorso de la mano y pasa al otro lado entre los dedos.",
        pasos: ["Bola en el dorso de la mano.", "Gira la mano para que ruede a los dedos.", "Pásala a la palma por entre el índice y el pulgar."],
        consejo: "Es el truco estrella de la contact: mira un vídeo a cámara lenta." },
      { id: "isolation", nombre: "Aislamiento", nivel: "basico",
        descripcion: "Las manos giran alrededor de la bola y la bola parece quedarse fija en el aire.",
        pasos: ["Bola entre las dos manos, como sujetando un globo.", "Gira las manos alrededor sin mover el centro de la bola.", "Practica delante de un espejo."],
        consejo: "Fija la mirada en un punto de la bola: así sabrás si se mueve." },
      { id: "arm-roll", nombre: "Rodar por el brazo", nivel: "medio",
        descripcion: "La bola rueda desde la mano hasta el codo por el antebrazo y vuelve.",
        pasos: ["Brazo recto y un poco girado hacia arriba.", "Deja que la bola ruede por el antebrazo.", "Haz que vuelva subiendo un poco el codo."],
        consejo: "La bola va por el «canal» del antebrazo." },
      { id: "chest-roll", nombre: "Rodar por el pecho", nivel: "medio",
        descripcion: "La bola cruza de un brazo al otro pasando por el pecho.",
        pasos: ["Brazos abiertos en cruz.", "La bola rueda del brazo al pecho.", "Saca el pecho para que pase al otro brazo."],
        consejo: "Mucho más fácil con la bola de escenario (blanda)." }
    ]
  },

  /* ===================================================== MONOCICLO */
  {
    id: "monociclo", nombre: "Monociclo", emoji: "🚲", objeto: "monociclo",
    intro: "Una rueda y mucha paciencia. Los primeros días cuesta subir; luego, de repente, salen los primeros metros. Lleva casco y practica junto a una pared o una barandilla.",
    consejos: [
      "Casco siempre. Muñequeras y rodilleras al principio.",
      "Sillín alto: con el pedal abajo, la pierna casi estirada.",
      "El peso en el sillín, no en los pedales.",
      "Mira lejos, al frente, no a la rueda.",
      "Si te caes, déjalo caer: salta hacia delante y suéltalo."
    ],
    niveles: [
      { id: "inicio", nombre: "Subir y equilibrio", texto: "Montar con apoyo y encontrar el equilibrio." },
      { id: "basico", nombre: "Primeros metros", texto: "Pedalear sin apoyo." },
      { id: "medio", nombre: "Control", texto: "Montar sin ayuda, girar y parar." },
      { id: "avanzado", nombre: "Trucos", texto: "Equilibrio en parado, marcha atrás y saltos." }
    ],
    trucos: [
      { id: "ajuste", nombre: "Ajustar el sillín", nivel: "inicio",
        descripcion: "La altura del sillín lo cambia todo.",
        pasos: ["Siéntate con un pedal abajo del todo.", "La pierna debe quedar casi estirada.", "Aprieta bien la tija."],
        consejo: "Demasiado bajo cansa mucho y cuesta más." },
      { id: "subir-pared", nombre: "Subir con apoyo", nivel: "inicio",
        descripcion: "Montar apoyándote en una pared, barandilla o una persona.",
        pasos: ["Pedales en horizontal (3 y 9 del reloj).", "Pie en el pedal de atrás, mano en la pared.", "Sube el peso al sillín y pon el otro pie.", "Quédate sentado con los pedales horizontales."],
        consejo: "Sube el peso al sillín antes de poner el segundo pie." },
      { id: "pedalear-apoyo", nombre: "Pedalear junto a la pared", nivel: "inicio",
        descripcion: "Avanzar despacio con una mano rozando la pared.",
        pasos: ["Media vuelta de pedal y para.", "Una vuelta entera.", "Varias vueltas, apoyándote cada vez menos."],
        consejo: "Cuerpo recto, como si te tiraran de un hilo desde la cabeza." },
      { id: "primeros-metros", nombre: "Primeros metros sin apoyo", nivel: "basico",
        descripcion: "Separarte de la pared y pedalear hasta otra pared o persona.",
        pasos: ["Pared a pared en un pasillo estrecho.", "Suelta la mano y pedalea 2-3 vueltas.", "Cuenta las vueltas cada día."],
        consejo: "Brazos abiertos a los lados para equilibrar." },
      { id: "subida-libre", nombre: "Subida libre", nivel: "medio",
        descripcion: "Montar sin apoyo: el pedal de atrás retrocede un poco y la rueda te sube.",
        pasos: ["Pedal de atrás un poco por debajo de la horizontal.", "Pisa y deja que la rueda retroceda un poco hacia ti.", "Sube el peso al sillín y empieza a pedalear."],
        consejo: "Hazlo con decisión: dudar a medias es lo que hace caer." },
      { id: "girar", nombre: "Girar", nivel: "medio",
        descripcion: "Cambiar de dirección mientras pedaleas.",
        pasos: ["Gira los hombros y la cadera hacia donde quieres ir.", "Curvas amplias primero.", "Ochos en un espacio abierto."],
        consejo: "El monociclo sigue a tus hombros." },
      { id: "parar", nombre: "Parar y bajar", nivel: "medio",
        descripcion: "Frenar de forma controlada y bajar por detrás.",
        pasos: ["Frena con los pedales, haciendo fuerza contra el giro.", "Con los pedales horizontales, baja el pie de atrás.", "Sujeta el sillín al bajar."],
        consejo: "Bajar bien es tan importante como subir." },
      { id: "idling", nombre: "Balanceo en parado (idling)", nivel: "avanzado",
        descripcion: "Quedarse en el sitio balanceando la rueda adelante y atrás.",
        pasos: ["Junto a la pared, mueve el pedal de abajo adelante y atrás.", "Medio giro de pedal en cada sentido.", "Sin pared."],
        consejo: "El pie de abajo hace casi todo el trabajo." },
      { id: "marcha-atras", nombre: "Marcha atrás", nivel: "avanzado",
        descripcion: "Pedalear hacia atrás.",
        pasos: ["Desde el idling, da una vuelta entera hacia atrás.", "Mira hacia delante, no hacia atrás.", "Varias vueltas."],
        consejo: "Peso un poco hacia atrás, pero poco." },
      { id: "saltos", nombre: "Saltos", nivel: "avanzado",
        descripcion: "Saltar en el sitio con el monociclo, sujetando el sillín.",
        pasos: ["Pedales horizontales, una mano en el sillín.", "Flexiona y salta tirando del sillín.", "Saltos pequeños seguidos."],
        consejo: "La mano en el sillín mantiene la rueda pegada a ti." }
    ]
  }
];
