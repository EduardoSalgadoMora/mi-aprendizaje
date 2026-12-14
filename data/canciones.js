/* =========================================================
   CANCIONES DE PRÁCTICA
   Solo acordes y estructura (las letras las tienes en cualquier cancionero).

   - id:        nombre corto único (se usa para asociar vídeos)
   - nivel:     1 fácil · 2 medio · 3 reto
   - rasgueo:   id de data/rasgueos.js
   - capo:      (opcional) traste donde poner el capo para sonar como el original
   - secciones: cada una con su nombre y sus acordes.
                Separa los acordes con espacios y los compases con «|».
                Los acordes deben existir en data/acordes.js para que salga su diagrama.
   ========================================================= */

window.CANCIONES = [
  { id: "cumpleanos", titulo: "Cumpleaños feliz", artista: "Popular", nivel: 1, rasgueo: "vals", bpm: 100,
    secciones: [
      { nombre: "Toda", acordes: "G | D7 | D7 | G | G | C | G D7 | G" }
    ],
    consejo: "Solo tres acordes y en 3/4. La canción que más vas a tocar en tu vida." },

  { id: "heavens-door", titulo: "Knockin' on Heaven's Door", artista: "Bob Dylan", nivel: 1, rasgueo: "folk", bpm: 68,
    secciones: [
      { nombre: "Estrofa", acordes: "G D | Am | G D | C" },
      { nombre: "Estribillo", acordes: "G D | Am | G D | C" }
    ],
    consejo: "Dos compases por línea y siempre igual: perfecta para trabajar el cambio Am → G." },

  { id: "riptide", titulo: "Riptide", artista: "Vance Joy", nivel: 1, rasgueo: "folk", bpm: 100,
    secciones: [
      { nombre: "Estrofa", acordes: "Am | G | C | C" }
    ],
    consejo: "Am, G y C en bucle. Ve subiendo el tempo poco a poco." },

  { id: "sweet-home", titulo: "Sweet Home Alabama", artista: "Lynyrd Skynyrd", nivel: 1, rasgueo: "folk", bpm: 98,
    secciones: [
      { nombre: "Toda", acordes: "D | Cadd9 | G | G" }
    ],
    consejo: "Puedes usar C en lugar de Cadd9. Deja el anular y el meñique fijos para pasar de Cadd9 a G." },

  { id: "zombie", titulo: "Zombie", artista: "The Cranberries", nivel: 1, rasgueo: "rock", bpm: 84,
    secciones: [
      { nombre: "Toda", acordes: "Em | C | G | D" }
    ],
    consejo: "Cuatro acordes que se repiten toda la canción. Prueba suave en las estrofas y fuerte en el estribillo." },

  { id: "la-bamba", titulo: "La Bamba", artista: "Popular mexicana", nivel: 1, rasgueo: "apagado", bpm: 100,
    secciones: [
      { nombre: "Toda", acordes: "G C | D | G C | D" }
    ],
    consejo: "El original va en Do (C F G); aquí en Sol para evitar la cejilla." },

  { id: "cielito-lindo", titulo: "Cielito lindo", artista: "Popular mexicana", nivel: 1, rasgueo: "vals", bpm: 110,
    secciones: [
      { nombre: "Estrofa", acordes: "D | A7 | A7 | D" },
      { nombre: "Estribillo", acordes: "D | D7 | G | G | A7 | A7 | D | D" }
    ],
    consejo: "Practica el paso D → A7 hasta que salga sin mirar." },

  { id: "blues-la", titulo: "Blues de 12 compases en La", artista: "Estructura clásica", nivel: 2, rasgueo: "corcheas", bpm: 90,
    secciones: [
      { nombre: "1ª línea", acordes: "A7 | A7 | A7 | A7" },
      { nombre: "2ª línea", acordes: "D7 | D7 | A7 | A7" },
      { nombre: "3ª línea", acordes: "E7 | D7 | A7 | E7" }
    ],
    consejo: "La base de miles de canciones. Toca las corcheas «a lo swing»: largo-corto, largo-corto." },

  { id: "stand-by-me", titulo: "Stand By Me", artista: "Ben E. King", nivel: 2, rasgueo: "apagado", bpm: 118,
    secciones: [
      { nombre: "Toda", acordes: "A | A | F#m | F#m | D | E | A | A" }
    ],
    consejo: "Tu primera cejilla en una canción real (F#m). Mientras la aprendes, puedes tocar Am con capo… o saltártela." },

  { id: "let-it-be", titulo: "Let It Be", artista: "The Beatles", nivel: 2, rasgueo: "balada", bpm: 72,
    secciones: [
      { nombre: "Estrofa", acordes: "C G | Am F | C G | F C" },
      { nombre: "Estribillo", acordes: "Am G | F C | C G | F C" }
    ],
    consejo: "Si el Fa con cejilla aún no sale, usa Fmaj7." },

  { id: "imagine", titulo: "Imagine", artista: "John Lennon", nivel: 2, rasgueo: "balada", bpm: 75,
    secciones: [
      { nombre: "Estrofa", acordes: "C Cmaj7 | F | C Cmaj7 | F" },
      { nombre: "Puente", acordes: "F Am | Dm F | G | G7" },
      { nombre: "Estribillo", acordes: "F G | C E7 | F G | C E7" }
    ],
    consejo: "El paso C → Cmaj7 es solo levantar un dedo. Aquí también vale Fmaj7 en lugar de F." },

  { id: "perfect", titulo: "Perfect", artista: "Ed Sheeran", nivel: 2, rasgueo: "vals", bpm: 63, capo: 1,
    secciones: [
      { nombre: "Estrofa", acordes: "G | Em | C | D" },
      { nombre: "Estribillo", acordes: "Em | C | G | D" }
    ],
    consejo: "Va en 6/8: cuenta «1-2-3, 4-5-6». Con capo en el 1 suena como la grabación." },

  { id: "hallelujah", titulo: "Hallelujah", artista: "Leonard Cohen", nivel: 3, rasgueo: "arpegio-vals", bpm: 60,
    secciones: [
      { nombre: "Estrofa", acordes: "C Am | C Am | F G | C G" },
      { nombre: "Subida", acordes: "C F G | Am F | G E7 | Am" },
      { nombre: "Estribillo", acordes: "F | Am | F | C G | C" }
    ],
    consejo: "Arpegiada queda preciosa. El reto es el Fa: prueba primero con Fmaj7." },

  /* ---------- VILLANCICOS (salen en la sección 🎄 de ukelele.html)
     villancico: true  ·  etiqueta: texto de la pastilla  ·  su vídeo está en data/videos.js
     Los acordes son una versión fácil: si el vídeo va en otro tono, cámbialos aquí. ---------- */

  { id: "peces-rio", titulo: "Los peces en el río", artista: "Popular", nivel: 1, rasgueo: "apagado", bpm: 100,
    villancico: true, etiqueta: "Día 1",
    secciones: [
      { nombre: "Estrofa", acordes: "Am | E7 | E7 | Am | Am | E7 | E7 | Am" },
      { nombre: "Estribillo", acordes: "Dm | Am | E7 | Am" }
    ],
    consejo: "Solo La menor y Mi séptima en la estrofa. El golpe apagado le da el aire de rumba." },

  { id: "feliz-navidad", titulo: "Feliz Navidad", artista: "José Feliciano", nivel: 1, rasgueo: "folk", bpm: 100,
    villancico: true, etiqueta: "Día 2",
    secciones: [
      { nombre: "Feliz Navidad", acordes: "F | G | C | Am | F | G | C | C" },
      { nombre: "I wanna wish you", acordes: "F | G | C | Am | F | G | C | C" }
    ],
    consejo: "Los cuatro mágicos del ukelele en bucle: F, G, C, Am." },

  { id: "navidad-navidad", titulo: "Navidad, Navidad (Jingle Bells)", artista: "Popular", nivel: 1, rasgueo: "corcheas", bpm: 110,
    villancico: true, etiqueta: "Día 3",
    secciones: [
      { nombre: "Estribillo", acordes: "C | C | C | C7 | F | C | D7 | G7" },
      { nombre: "Final", acordes: "C | C | C | C7 | F | C | G7 | C" }
    ],
    consejo: "Ojo al D7 → G7 del final de la primera vuelta: es el que hace volver al Do." },

  { id: "campana", titulo: "Campana sobre campana", artista: "Popular", nivel: 1, rasgueo: "corcheas", bpm: 100,
    villancico: true, etiqueta: "Día 4",
    secciones: [
      { nombre: "Estrofa", acordes: "Am | E7 | E7 | Am | Am | E7 | E7 | Am" },
      { nombre: "Belén, campanas de Belén", acordes: "Dm | Am | E7 | Am" }
    ],
    consejo: "Como Los peces en el río: Am y E7 te sacan casi toda la canción." },

  { id: "ande-ande", titulo: "Ande, ande, ande (La Marimorena)", artista: "Popular", nivel: 1, rasgueo: "apagado", bpm: 110,
    villancico: true, etiqueta: "Día 5",
    secciones: [
      { nombre: "Estrofa", acordes: "C | F | G7 | C" },
      { nombre: "Estribillo", acordes: "C | G7 | G7 | C | C | G7 | G7 | C" }
    ],
    consejo: "Con el golpe apagado suena a zambomba. Del C al G7 cambian los tres dedos: practícalo despacio." },

  { id: "burra-belen", titulo: "Hacia Belén va una burra", artista: "Popular", nivel: 1, rasgueo: "apagado", bpm: 100,
    villancico: true, etiqueta: "Día 6",
    secciones: [
      { nombre: "Estrofa", acordes: "Am | E7 | E7 | Am" },
      { nombre: "Estribillo", acordes: "C | G7 | E7 | Am" }
    ],
    consejo: "El estribillo pasa por Do y Sol séptima antes de volver al La menor." },

  { id: "noche-paz", titulo: "Noche de paz", artista: "Popular", nivel: 1, rasgueo: "vals", bpm: 80,
    villancico: true, etiqueta: "Día 7",
    secciones: [
      { nombre: "Primera parte", acordes: "C | C | G7 | C | F | C | F | C" },
      { nombre: "Final", acordes: "G7 | G7 | C | C | G7 | C" }
    ],
    consejo: "Va en 3/4 y muy suave. Queda precioso arpegiado." },

  { id: "happy-xmas", titulo: "Happy Xmas (War Is Over)", artista: "John Lennon", nivel: 2, rasgueo: "vals", bpm: 95,
    villancico: true, etiqueta: "Extra",
    secciones: [
      { nombre: "Estrofa", acordes: "C | Dm | G | C | F | G | C | C" },
      { nombre: "War is over", acordes: "F | G | C | Am | F | G | C | C" }
    ],
    consejo: "Ritmo de vals: «1-2-3». El Re menor es el único acorde nuevo." },

  { id: "chiquirritin", titulo: "Ay del Chiquirritín", artista: "Popular", nivel: 1, rasgueo: "vals", bpm: 110,
    villancico: true, etiqueta: "Extra",
    secciones: [
      { nombre: "Estrofa", acordes: "Am | E7 | E7 | Am" },
      { nombre: "Estribillo", acordes: "Dm | Am | E7 | Am" }
    ],
    consejo: "En 3/4 y alegre. Am, Dm y E7: los acordes de casi todos los villancicos en menor." }
];
