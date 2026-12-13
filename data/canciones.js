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
    consejo: "Arpegiada queda preciosa. El reto es el Fa: prueba primero con Fmaj7." }
];
