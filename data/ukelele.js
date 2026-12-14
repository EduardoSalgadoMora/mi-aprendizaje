/* =========================================================
   ACORDES DE UKELELE (afinación estándar Sol-Do-Mi-La, con el Sol agudo)

   Igual que los de guitarra, pero con 4 valores:
   - trastes: de la 4ª cuerda (Sol, la de arriba) a la 1ª (La, la de abajo)
              "x" = no se toca · 0 = al aire · número = traste
   - dedos:   1 índice · 2 medio · 3 anular · 4 meñique (0 = sin dedo)
   - cejilla: (opcional) { traste, desde, hasta } con cuerdas de 4 a 1
   - raiz:    (opcional) cuerda donde está la nota que da nombre al acorde
   ========================================================= */

window.NIVELES_UKE = [
  { id: "uke-basicos", nombre: "Los cuatro mágicos", corto: "Básicos",
    texto: "Do, La menor, Fa y Sol: con estos cuatro ya puedes tocar cientos de canciones. Empieza por Do y La menor (¡un solo dedo cada uno!)." },
  { id: "uke-mas", nombre: "Mayores y menores", corto: "Más acordes",
    texto: "Para tocar en más tonalidades. Re y La salen enseguida; Mi menor cuesta un poco más." },
  { id: "uke-septimas", nombre: "Séptimas", corto: "Séptimas",
    texto: "En el ukelele muchas séptimas son facilísimas: La menor séptima se toca ¡sin pisar nada!" },
  { id: "uke-reto", nombre: "Reto: cejilla y estiramientos", corto: "Reto",
    texto: "Si bemol y Si menor llevan una pequeña cejilla; Mi mayor es el acorde más temido del ukelele. Con calma y poco a poco." }
];

window.ACORDES_UKE = [
  /* ---------- BÁSICOS ---------- */
  { id: "C", nombre: "Do mayor", nivel: "uke-basicos", trastes: [0, 0, 0, 3], dedos: [0, 0, 0, 3], raiz: 3,
    consejo: "Un solo dedo: el anular en el traste 3 de la cuerda de abajo (La)." },
  { id: "Am", nombre: "La menor", nivel: "uke-basicos", trastes: [2, 0, 0, 0], dedos: [2, 0, 0, 0], raiz: 1,
    consejo: "Un solo dedo: el medio en el traste 2 de la cuerda de arriba (Sol)." },
  { id: "F", nombre: "Fa mayor", nivel: "uke-basicos", trastes: [2, 0, 1, 0], dedos: [2, 0, 1, 0], raiz: 2,
    consejo: "La menor + el índice en la cuerda Mi. Del Am al F solo añades un dedo." },
  { id: "G", nombre: "Sol mayor", nivel: "uke-basicos", trastes: [0, 2, 3, 2], dedos: [0, 1, 3, 2], raiz: 4,
    consejo: "Un triángulo con tres dedos. Es la misma forma que el Re de la guitarra." },

  /* ---------- MÁS ACORDES ---------- */
  { id: "A", nombre: "La mayor", nivel: "uke-mas", trastes: [2, 1, 0, 0], dedos: [2, 1, 0, 0], raiz: 1,
    consejo: "Dos dedos arriba, dos cuerdas al aire abajo." },
  { id: "D", nombre: "Re mayor", nivel: "uke-mas", trastes: [2, 2, 2, 0], dedos: [1, 2, 3, 0], raiz: 3,
    consejo: "Tres dedos en fila en el traste 2. Si no caben, prueba con un solo dedo haciendo cejilla." },
  { id: "Dm", nombre: "Re menor", nivel: "uke-mas", trastes: [2, 2, 1, 0], dedos: [2, 3, 1, 0], raiz: 3,
    consejo: "Como Fa mayor añadiendo el anular en la cuerda Do." },
  { id: "Em", nombre: "Mi menor", nivel: "uke-mas", trastes: [0, 4, 3, 2], dedos: [0, 3, 2, 1], raiz: 3,
    consejo: "Una escalera de tres dedos. Mantén la muñeca baja para llegar al traste 4." },
  { id: "Gm", nombre: "Sol menor", nivel: "uke-mas", trastes: [0, 2, 3, 1], dedos: [0, 2, 3, 1], raiz: 4,
    consejo: "Sol mayor bajando el dedo de la 1ª cuerda un traste." },

  /* ---------- SÉPTIMAS ---------- */
  { id: "C7", nombre: "Do séptima", nivel: "uke-septimas", trastes: [0, 0, 0, 1], dedos: [0, 0, 0, 1], raiz: 3,
    consejo: "Un dedo en el traste 1. Lleva de forma natural a Fa." },
  { id: "G7", nombre: "Sol séptima", nivel: "uke-septimas", trastes: [0, 2, 1, 2], dedos: [0, 2, 1, 3], raiz: 4,
    consejo: "Un triángulo «al revés». Lleva de forma natural a Do." },
  { id: "A7", nombre: "La séptima", nivel: "uke-septimas", trastes: [0, 1, 0, 0], dedos: [0, 1, 0, 0], raiz: 1,
    consejo: "Un dedo. Lleva a Re." },
  { id: "D7", nombre: "Re séptima", nivel: "uke-septimas", trastes: [2, 0, 2, 0], dedos: [1, 0, 2, 0],
    consejo: "Dos dedos en el traste 2, saltándote una cuerda." },
  { id: "E7", nombre: "Mi séptima", nivel: "uke-septimas", trastes: [1, 2, 0, 2], dedos: [1, 2, 0, 3], raiz: 2,
    consejo: "Mucho más fácil que Mi mayor y suena muy bien para volver a La menor." },
  { id: "Am7", nombre: "La menor séptima", nivel: "uke-septimas", trastes: [0, 0, 0, 0], dedos: [0, 0, 0, 0], raiz: 1,
    consejo: "¡Las cuatro cuerdas al aire! El acorde más fácil del mundo." },
  { id: "Cmaj7", nombre: "Do séptima mayor", nivel: "uke-septimas", trastes: [0, 0, 0, 2], dedos: [0, 0, 0, 1], raiz: 3,
    consejo: "Como Do, pero un traste más abajo. Suena soñador." },
  { id: "Dm7", nombre: "Re menor séptima", nivel: "uke-septimas", trastes: [2, 2, 1, 3], dedos: [2, 3, 1, 4], raiz: 3,
    consejo: "Re menor + el meñique en la cuerda La, traste 3." },

  /* ---------- RETO ---------- */
  { id: "Bb", nombre: "Si bemol mayor", nivel: "uke-reto", trastes: [3, 2, 1, 1], dedos: [3, 2, 1, 1], raiz: 1,
    cejilla: { traste: 1, desde: 2, hasta: 1 },
    consejo: "El índice pisa las dos cuerdas de abajo en el traste 1. Muy usado con Fa y Do." },
  { id: "Bm", nombre: "Si menor", nivel: "uke-reto", trastes: [4, 2, 2, 2], dedos: [3, 1, 1, 1], raiz: 1,
    cejilla: { traste: 2, desde: 3, hasta: 1 },
    consejo: "Cejilla de tres cuerdas en el traste 2 y el anular estirado arriba." },
  { id: "B7", nombre: "Si séptima", nivel: "uke-reto", trastes: [2, 3, 2, 2], dedos: [1, 2, 1, 1], raiz: 1,
    cejilla: { traste: 2, desde: 4, hasta: 1 },
    consejo: "Cejilla entera en el traste 2 y el medio en la cuerda Do." },
  { id: "E", nombre: "Mi mayor", nivel: "uke-reto", trastes: [4, 4, 4, 2], dedos: [2, 3, 4, 1], raiz: 3,
    consejo: "El temido Mi. Muchas canciones permiten cambiarlo por E7, que es mucho más fácil." }
];

/* =========================================================
   VILLANCICOS PARA UKELELE
   Tutoriales de la lista «Villancicos Ukelele Fácil» (Marta Burgos).
   Para añadir uno: copia una línea y cambia id, título y enlace.
   ========================================================= */

window.PLAYLIST_VILLANCICOS = "https://www.youtube.com/playlist?list=PLVGR1bswFZ_lNT46sos4nD28IbGV-yY9N";

window.VILLANCICOS_UKE = [
  { id: "peces-rio",        titulo: "Los peces en el río",          etiqueta: "Día 1", url: "https://www.youtube.com/watch?v=cfnFzzvEJEA" },
  { id: "feliz-navidad",    titulo: "Feliz Navidad",                etiqueta: "Día 2", url: "https://www.youtube.com/watch?v=VUUF6Q8z4i0" },
  { id: "navidad-navidad",  titulo: "Navidad, Navidad",             etiqueta: "Día 3", url: "https://www.youtube.com/watch?v=hS2vhronzOE" },
  { id: "campana",          titulo: "Campana sobre campana",        etiqueta: "Día 4", url: "https://www.youtube.com/watch?v=Hj01RfK_uT4" },
  { id: "ande-ande",        titulo: "Ande, ande, ande",             etiqueta: "Día 5", url: "https://www.youtube.com/watch?v=e6Ykl-4R3L4" },
  { id: "burra-belen",      titulo: "Hacia Belén va una burra",     etiqueta: "Día 6", url: "https://www.youtube.com/watch?v=P1xKK-g21wo" },
  { id: "noche-paz",        titulo: "Noche de paz",                 etiqueta: "Día 7", url: "https://www.youtube.com/watch?v=LGz7Ex6fdYU" },
  { id: "happy-xmas",       titulo: "Happy Xmas (John Lennon)",     etiqueta: "Extra", url: "https://www.youtube.com/watch?v=u8bw_ZutuUU" },
  { id: "chiquirritin",     titulo: "Ay del Chiquirritín",          etiqueta: "Extra", url: "https://www.youtube.com/watch?v=_W2fhxK8d_w" }
];
