/* =========================================================
   ACORDES
   Cómo añadir uno: copia un bloque y cámbialo.

   - id:      nombre corto único (se usa en canciones y vídeos)
   - trastes: 6 valores, de la 6ª cuerda (Mi grave, la gorda) a la 1ª (Mi agudo)
              "x" = no se toca · 0 = al aire · número = traste
   - dedos:   6 valores en el mismo orden. 0 = sin dedo · 1 índice · 2 medio · 3 anular · 4 meñique
   - cejilla: (opcional) { traste, desde, hasta } cuerdas que pisa el índice (6 → 1)
   - raiz:    (opcional) cuerda donde está la nota que da nombre al acorde (6 → 1)
   ========================================================= */

window.NIVELES_ACORDES = [
  { id: "abiertos", nombre: "Abiertos mayores", corto: "Abiertos",
    texto: "Los primeros acordes de cualquier guitarrista. Usan cuerdas al aire, suenan grandes y con ellos ya puedes tocar cientos de canciones. Empieza por Mi, La y Re." },
  { id: "menores", nombre: "Menores", corto: "Menores",
    texto: "Suenan más tristes o melancólicos. Fíjate en que Mi menor y La menor se parecen mucho a Mi y La mayor: solo cambia un dedo." },
  { id: "septimas", nombre: "Séptimas", corto: "Séptimas",
    texto: "Acordes con tensión, que piden «ir a casa». Son la base del blues y aparecen justo antes de volver al acorde principal." },
  { id: "color", nombre: "Color: sus y add", corto: "Color",
    texto: "Pequeñas variaciones que dan aire y brillo. Muchas veces basta con quitar o añadir un dedo a un acorde que ya sabes." },
  { id: "quintas", nombre: "Quintas (power chords)", corto: "Quintas",
    texto: "Dos o tres notas, sin mayor ni menor: el sonido del rock. La misma forma se mueve por todo el mástil." },
  { id: "cejilla", nombre: "Con cejilla", corto: "Cejilla",
    texto: "El gran reto. El índice pisa varias cuerdas a la vez. Al principio sonará feo: es normal. Practica pocos minutos cada día, con el pulgar detrás del mástil y el índice algo girado hacia su lado." }
];

window.ACORDES = [
  /* ---------- ABIERTOS MAYORES ---------- */
  { id: "C", nombre: "Do mayor", nivel: "abiertos", trastes: ["x", 3, 2, 0, 1, 0], dedos: [0, 3, 2, 0, 1, 0], raiz: 5,
    consejo: "No toques la 6ª cuerda. Arquea bien los dedos para que la 1ª suene limpia." },
  { id: "D", nombre: "Re mayor", nivel: "abiertos", trastes: ["x", "x", 0, 2, 3, 2], dedos: [0, 0, 0, 1, 3, 2], raiz: 4,
    consejo: "Solo suenan las 4 cuerdas finas. Forma un pequeño triángulo con los tres dedos." },
  { id: "E", nombre: "Mi mayor", nivel: "abiertos", trastes: [0, 2, 2, 1, 0, 0], dedos: [0, 2, 3, 1, 0, 0], raiz: 6,
    consejo: "Suenan las 6 cuerdas. Es Mi menor con el índice añadido en la 3ª cuerda." },
  { id: "G", nombre: "Sol mayor", nivel: "abiertos", trastes: [3, 2, 0, 0, 0, 3], dedos: [2, 1, 0, 0, 0, 3], raiz: 6,
    consejo: "Suenan las 6 cuerdas. Si te cuesta, prueba con 3-4 (anular en la 2ª, meñique en la 1ª)." },
  { id: "A", nombre: "La mayor", nivel: "abiertos", trastes: ["x", 0, 2, 2, 2, 0], dedos: [0, 0, 1, 2, 3, 0], raiz: 5,
    consejo: "Los tres dedos en fila, en el traste 2. Si no caben, inclínalos un poco." },

  /* ---------- MENORES ---------- */
  { id: "Am", nombre: "La menor", nivel: "menores", trastes: ["x", 0, 2, 2, 1, 0], dedos: [0, 0, 2, 3, 1, 0], raiz: 5,
    consejo: "Misma forma que Mi mayor, pero una cuerda más abajo. No toques la 6ª." },
  { id: "Em", nombre: "Mi menor", nivel: "menores", trastes: [0, 2, 2, 0, 0, 0], dedos: [0, 2, 3, 0, 0, 0], raiz: 6,
    consejo: "El acorde más fácil: dos dedos y suenan todas las cuerdas." },
  { id: "Dm", nombre: "Re menor", nivel: "menores", trastes: ["x", "x", 0, 2, 3, 1], dedos: [0, 0, 0, 2, 3, 1], raiz: 4,
    consejo: "Como Re mayor pero con el índice bajando a la 1ª cuerda, traste 1." },

  /* ---------- SÉPTIMAS ---------- */
  { id: "A7", nombre: "La séptima", nivel: "septimas", trastes: ["x", 0, 2, 0, 2, 0], dedos: [0, 0, 2, 0, 3, 0], raiz: 5,
    consejo: "Como La mayor quitando el dedo de la 3ª cuerda." },
  { id: "B7", nombre: "Si séptima", nivel: "septimas", trastes: ["x", 2, 1, 2, 0, 2], dedos: [0, 2, 1, 3, 0, 4], raiz: 5,
    consejo: "Usa los cuatro dedos. Imprescindible para tocar en Mi." },
  { id: "C7", nombre: "Do séptima", nivel: "septimas", trastes: ["x", 3, 2, 3, 1, 0], dedos: [0, 3, 2, 4, 1, 0], raiz: 5,
    consejo: "Do mayor + el meñique en la 3ª cuerda, traste 3." },
  { id: "D7", nombre: "Re séptima", nivel: "septimas", trastes: ["x", "x", 0, 2, 1, 2], dedos: [0, 0, 0, 2, 1, 3], raiz: 4,
    consejo: "Un triángulo «al revés» que el de Re mayor." },
  { id: "E7", nombre: "Mi séptima", nivel: "septimas", trastes: [0, 2, 0, 1, 0, 0], dedos: [0, 2, 0, 1, 0, 0], raiz: 6,
    consejo: "Mi mayor quitando el anular. ¡Más fácil que el original!" },
  { id: "G7", nombre: "Sol séptima", nivel: "septimas", trastes: [3, 2, 0, 0, 0, 1], dedos: [3, 2, 0, 0, 0, 1], raiz: 6,
    consejo: "Lleva de forma natural a Do mayor." },
  { id: "Am7", nombre: "La menor séptima", nivel: "septimas", trastes: ["x", 0, 2, 0, 1, 0], dedos: [0, 0, 2, 0, 1, 0], raiz: 5,
    consejo: "La menor quitando el anular. Suave y abierto." },
  { id: "Em7", nombre: "Mi menor séptima", nivel: "septimas", trastes: [0, 2, 0, 0, 0, 0], dedos: [0, 2, 0, 0, 0, 0], raiz: 6,
    consejo: "Un solo dedo. Ideal para el primer día." },
  { id: "Dm7", nombre: "Re menor séptima", nivel: "septimas", trastes: ["x", "x", 0, 2, 1, 1], dedos: [0, 0, 0, 2, 1, 1], raiz: 4,
    cejilla: { traste: 1, desde: 2, hasta: 1 },
    consejo: "El índice pisa a la vez la 1ª y 2ª cuerda: tu primera mini-cejilla." },
  { id: "Cmaj7", nombre: "Do séptima mayor", nivel: "septimas", trastes: ["x", 3, 2, 0, 0, 0], dedos: [0, 3, 2, 0, 0, 0], raiz: 5,
    consejo: "Do mayor quitando el índice. Sonido soñador." },
  { id: "Fmaj7", nombre: "Fa séptima mayor", nivel: "septimas", trastes: ["x", "x", 3, 2, 1, 0], dedos: [0, 0, 3, 2, 1, 0], raiz: 4,
    consejo: "El «Fa fácil» mientras aprendes la cejilla." },

  /* ---------- COLOR: SUS Y ADD ---------- */
  { id: "Dsus2", nombre: "Re suspendido 2ª", nivel: "color", trastes: ["x", "x", 0, 2, 3, 0], dedos: [0, 0, 0, 1, 3, 0], raiz: 4,
    consejo: "Re mayor levantando el dedo de la 1ª cuerda." },
  { id: "Dsus4", nombre: "Re suspendido 4ª", nivel: "color", trastes: ["x", "x", 0, 2, 3, 3], dedos: [0, 0, 0, 1, 2, 3], raiz: 4,
    consejo: "Alterna Re → Dsus4 → Re con el meñique o anular: suena a canción." },
  { id: "Asus2", nombre: "La suspendido 2ª", nivel: "color", trastes: ["x", 0, 2, 2, 0, 0], dedos: [0, 0, 1, 2, 0, 0], raiz: 5,
    consejo: "La mayor dejando la 2ª cuerda al aire." },
  { id: "Asus4", nombre: "La suspendido 4ª", nivel: "color", trastes: ["x", 0, 2, 2, 3, 0], dedos: [0, 0, 1, 2, 3, 0], raiz: 5,
    consejo: "Como La mayor con el anular un traste más arriba." },
  { id: "Esus4", nombre: "Mi suspendido 4ª", nivel: "color", trastes: [0, 2, 2, 2, 0, 0], dedos: [0, 2, 3, 4, 0, 0], raiz: 6,
    consejo: "Alterna con Mi mayor para dar movimiento." },
  { id: "Cadd9", nombre: "Do añadida 9ª", nivel: "color", trastes: ["x", 3, 2, 0, 3, 0], dedos: [0, 2, 1, 0, 3, 0], raiz: 5,
    consejo: "Muy cómodo para pasar desde y hacia Sol mayor." },

  /* ---------- QUINTAS ---------- */
  { id: "E5", nombre: "Mi quinta", nivel: "quintas", trastes: [0, 2, 2, "x", "x", "x"], dedos: [0, 1, 2, 0, 0, 0], raiz: 6,
    consejo: "Solo las tres cuerdas graves. Apaga el resto con la palma." },
  { id: "A5", nombre: "La quinta", nivel: "quintas", trastes: ["x", 0, 2, 2, "x", "x"], dedos: [0, 0, 1, 2, 0, 0], raiz: 5,
    consejo: "Igual que Mi5 pero una cuerda más abajo." },
  { id: "G5", nombre: "Sol quinta", nivel: "quintas", trastes: [3, 5, 5, "x", "x", "x"], dedos: [1, 3, 4, 0, 0, 0], raiz: 6,
    consejo: "Forma móvil: el índice marca la nota. Muévela y tendrás cualquier quinta." },
  { id: "C5", nombre: "Do quinta", nivel: "quintas", trastes: ["x", 3, 5, 5, "x", "x"], dedos: [0, 1, 3, 4, 0, 0], raiz: 5,
    consejo: "La misma forma que Sol5, empezando en la 5ª cuerda." },

  /* ---------- CEJILLA ---------- */
  { id: "F", nombre: "Fa mayor", nivel: "cejilla", trastes: [1, 3, 3, 2, 1, 1], dedos: [1, 3, 4, 2, 1, 1], raiz: 6,
    cejilla: { traste: 1, desde: 6, hasta: 1 },
    consejo: "Es la forma de Mi mayor con cejilla en el traste 1. Muévela y tendrás todos los mayores." },
  { id: "Fm", nombre: "Fa menor", nivel: "cejilla", trastes: [1, 3, 3, 1, 1, 1], dedos: [1, 3, 4, 1, 1, 1], raiz: 6,
    cejilla: { traste: 1, desde: 6, hasta: 1 },
    consejo: "Forma de Mi menor con cejilla." },
  { id: "F#m", nombre: "Fa# menor", nivel: "cejilla", trastes: [2, 4, 4, 2, 2, 2], dedos: [1, 3, 4, 1, 1, 1], raiz: 6,
    cejilla: { traste: 2, desde: 6, hasta: 1 },
    consejo: "Fa menor un traste más arriba. Sale en muchísimas canciones en La." },
  { id: "Gm", nombre: "Sol menor", nivel: "cejilla", trastes: [3, 5, 5, 3, 3, 3], dedos: [1, 3, 4, 1, 1, 1], raiz: 6,
    cejilla: { traste: 3, desde: 6, hasta: 1 },
    consejo: "Más fácil que Fa: en el traste 3 las cuerdas ceden mejor." },
  { id: "Bb", nombre: "Si bemol mayor", nivel: "cejilla", trastes: ["x", 1, 3, 3, 3, 1], dedos: [0, 1, 2, 3, 4, 1], raiz: 5,
    cejilla: { traste: 1, desde: 5, hasta: 1 },
    consejo: "Forma de La mayor con cejilla. No toques la 6ª." },
  { id: "B", nombre: "Si mayor", nivel: "cejilla", trastes: ["x", 2, 4, 4, 4, 2], dedos: [0, 1, 2, 3, 4, 1], raiz: 5,
    cejilla: { traste: 2, desde: 5, hasta: 1 },
    consejo: "Si bemol un traste más arriba." },
  { id: "Bm", nombre: "Si menor", nivel: "cejilla", trastes: ["x", 2, 4, 4, 3, 2], dedos: [0, 1, 3, 4, 2, 1], raiz: 5,
    cejilla: { traste: 2, desde: 5, hasta: 1 },
    consejo: "Forma de La menor con cejilla. Clave para tocar en Re y en Sol." },
  { id: "Cm", nombre: "Do menor", nivel: "cejilla", trastes: ["x", 3, 5, 5, 4, 3], dedos: [0, 1, 3, 4, 2, 1], raiz: 5,
    cejilla: { traste: 3, desde: 5, hasta: 1 },
    consejo: "Si menor un traste más arriba." },
  { id: "C#m", nombre: "Do# menor", nivel: "cejilla", trastes: ["x", 4, 6, 6, 5, 4], dedos: [0, 1, 3, 4, 2, 1], raiz: 5,
    cejilla: { traste: 4, desde: 5, hasta: 1 },
    consejo: "Muy habitual en canciones en Mi y en La." }
];
