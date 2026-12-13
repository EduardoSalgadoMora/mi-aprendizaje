/* =========================================================
   RASGUEOS (y arpegios)

   patron: golpes separados por espacios, uno por subdivisión
     B = abajo (↓)   S = arriba (↑)   - = la mano se mueve pero no toca
     X = golpe apagado / chasquido (la palma frena las cuerdas)
     p i m a = dedos de la mano derecha en arpegio
               (p pulgar: cuerda grave del acorde · i 3ª · m 2ª · a 1ª)
   tiempos:    tiempos por compás (4 = 4/4, 3 = 3/4)
   porTiempo:  golpes por tiempo (1 = negras, 2 = corcheas)
   bpm:        velocidad recomendada para empezar
   ========================================================= */

window.RASGUEOS = [
  { id: "negras", nombre: "Cuatro abajo", nivel: "Inicial", estilo: "Básico",
    patron: "B B B B", tiempos: 4, porTiempo: 1, bpm: 70,
    descripcion: "Un golpe hacia abajo en cada tiempo. Cuenta «1, 2, 3, 4» en voz alta. Es el primer paso para no perder el pulso cuando cambias de acorde." },
  { id: "corcheas", nombre: "Abajo-arriba", nivel: "Inicial", estilo: "Básico",
    patron: "B S B S B S B S", tiempos: 4, porTiempo: 2, bpm: 70,
    descripcion: "La mano baja en los números y sube en las «y». Mueve la muñeca como si sacudieras agua, no el brazo entero." },
  { id: "folk", nombre: "El de toda la vida", nivel: "Inicial", estilo: "Pop / folk",
    patron: "B - B S - S B S", tiempos: 4, porTiempo: 2, bpm: 80,
    descripcion: "El rasgueo más usado del pop: «abajo, abajo-arriba, arriba-abajo-arriba». La mano nunca se para: en los silencios pasa por encima de las cuerdas sin tocarlas." },
  { id: "balada", nombre: "Balada lenta", nivel: "Inicial", estilo: "Balada",
    patron: "B - B S B - B S", tiempos: 4, porTiempo: 2, bpm: 66,
    descripcion: "Tranquilo y repetitivo. Acentúa un poco el golpe del 1 y el del 3." },
  { id: "vals", nombre: "Vals (3/4)", nivel: "Inicial", estilo: "Vals / ranchera",
    patron: "B - B S B S", tiempos: 3, porTiempo: 2, bpm: 90,
    descripcion: "Compás de tres: «UN-dos-tres». Primer golpe fuerte y los demás suaves. Para «Cumpleaños feliz», «Cielito lindo» o «Hallelujah»." },
  { id: "rock", nombre: "Rock de corcheas", nivel: "Intermedio", estilo: "Rock / punk",
    patron: "B B B B B B B B", tiempos: 4, porTiempo: 2, bpm: 110,
    descripcion: "Todo hacia abajo, con energía. Funciona de maravilla con quintas (power chords). Apoya un poco la palma junto al puente para un sonido más seco." },
  { id: "apagado", nombre: "Con golpe apagado", nivel: "Intermedio", estilo: "Pop / rumba",
    patron: "B - X S - S X S", tiempos: 4, porTiempo: 2, bpm: 85,
    descripcion: "En los tiempos 2 y 4 la mano cae y frena las cuerdas con la palma: suena como una caja de batería. Da mucho ritmo a cualquier canción." },
  { id: "reggae", nombre: "Contratiempo", nivel: "Intermedio", estilo: "Reggae / ska",
    patron: "- S - S - S - S", tiempos: 4, porTiempo: 2, bpm: 80,
    descripcion: "Solo se toca en las «y», hacia arriba y cortito. Suelta la presión de la mano izquierda justo después para que el sonido se corte." },
  { id: "arpegio-pima", nombre: "Arpegio p-i-m-a", nivel: "Intermedio", estilo: "Arpegio",
    patron: "p i m a m i p i", tiempos: 4, porTiempo: 2, bpm: 70,
    descripcion: "Sin púa, con los dedos. El pulgar toca el bajo del acorde y luego índice, medio y anular suben y bajan por las tres cuerdas finas." },
  { id: "arpegio-vals", nombre: "Arpegio en 3/4", nivel: "Intermedio", estilo: "Arpegio",
    patron: "p i m a m i", tiempos: 3, porTiempo: 2, bpm: 70,
    descripcion: "El mismo arpegio en compás de tres. Precioso para baladas lentas y nanas." }
];
