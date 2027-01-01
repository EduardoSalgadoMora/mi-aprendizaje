/* =========================================================
   Acordes de piano

   notas: de grave a aguda, con su octava (C4 = Do central). # sostenido, b bemol.
   dcha / izda: el dedo de cada nota, en el mismo orden (1 pulgar … 5 meñique).
   Para añadir un acorde, copia una línea y cámbiala.
   ========================================================= */
window.NIVELES_ACORDES_PIANO = [
  { id: "blancas", corto: "Solo blancas", nombre: "Para empezar: solo teclas blancas", texto: "Seis acordes con la misma forma: una tecla sí, una no. Con ellos ya se acompañan muchísimas canciones." },
  { id: "negras", corto: "Con negras", nombre: "Con alguna tecla negra", texto: "La misma forma de la mano, pero algún dedo sube a una negra." },
  { id: "septimas", corto: "Séptimas", nombre: "Acordes de séptima", texto: "Cuatro notas. Suenan a «falta algo» y piden volver al acorde principal." }
];

window.ACORDES_PIANO = [
  { id: "C", nombre: "Do mayor", nivel: "blancas", notas: "C4 E4 G4", dcha: "1 3 5", izda: "5 3 1", consejo: "El primero de todos. Pulgar en el Do central y los demás caen solos." },
  { id: "F", nombre: "Fa mayor", nivel: "blancas", notas: "F4 A4 C5", dcha: "1 3 5", izda: "5 3 1", consejo: "Es la forma de Do movida tres teclas a la derecha." },
  { id: "G", nombre: "Sol mayor", nivel: "blancas", notas: "G4 B4 D5", dcha: "1 3 5", izda: "5 3 1", consejo: "Con Do, Fa y Sol puedes acompañar casi todas las canciones infantiles." },
  { id: "Am", nombre: "La menor", nivel: "blancas", notas: "A4 C5 E5", dcha: "1 3 5", izda: "5 3 1", consejo: "Comparte dos notas con Do mayor: el Do y el Mi." },
  { id: "Dm", nombre: "Re menor", nivel: "blancas", notas: "D4 F4 A4", dcha: "1 3 5", izda: "5 3 1", consejo: "Suena triste. Compáralo con Re mayor: solo cambia la nota del medio." },
  { id: "Em", nombre: "Mi menor", nivel: "blancas", notas: "E4 G4 B4", dcha: "1 3 5", izda: "5 3 1", consejo: "Comparte dos notas con Sol mayor: el Sol y el Si." },

  { id: "D", nombre: "Re mayor", nivel: "negras", notas: "D4 F#4 A4", dcha: "1 3 5", izda: "5 3 1", consejo: "El dedo 3 va a la negra. Mete un poco la mano hacia dentro del teclado." },
  { id: "E", nombre: "Mi mayor", nivel: "negras", notas: "E4 G#4 B4", dcha: "1 3 5", izda: "5 3 1", consejo: "Misma forma que Re mayor: blanca, negra, blanca." },
  { id: "A", nombre: "La mayor", nivel: "negras", notas: "A4 C#5 E5", dcha: "1 3 5", izda: "5 3 1", consejo: "Otra vez blanca, negra, blanca." },
  { id: "Cm", nombre: "Do menor", nivel: "negras", notas: "C4 Eb4 G4", dcha: "1 3 5", izda: "5 3 1", consejo: "Es Do mayor con el dedo del medio una tecla más abajo, en la negra." },
  { id: "Gm", nombre: "Sol menor", nivel: "negras", notas: "G4 Bb4 D5", dcha: "1 3 5", izda: "5 3 1", consejo: "Sol mayor con el Si bajado a la negra." },
  { id: "Fm", nombre: "Fa menor", nivel: "negras", notas: "F4 Ab4 C5", dcha: "1 3 5", izda: "5 3 1", consejo: "Fa mayor con el La bajado a la negra." },
  { id: "Bm", nombre: "Si menor", nivel: "negras", notas: "B4 D5 F#5", dcha: "1 3 5", izda: "5 3 1", consejo: "Aquí la negra la toca el último dedo de la forma, no el del medio." },

  { id: "G7", nombre: "Sol séptima", nivel: "septimas", notas: "G4 B4 D5 F5", dcha: "1 2 3 5", izda: "5 3 2 1", consejo: "Tócalo y luego Do mayor: oirás cómo «vuelve a casa»." },
  { id: "C7", nombre: "Do séptima", nivel: "septimas", notas: "C4 E4 G4 Bb4", dcha: "1 2 3 5", izda: "5 3 2 1", consejo: "Lleva a Fa mayor." },
  { id: "D7", nombre: "Re séptima", nivel: "septimas", notas: "D4 F#4 A4 C5", dcha: "1 2 3 5", izda: "5 3 2 1", consejo: "Lleva a Sol mayor." },
  { id: "E7", nombre: "Mi séptima", nivel: "septimas", notas: "E4 G#4 B4 D5", dcha: "1 2 3 5", izda: "5 3 2 1", consejo: "Lleva a La menor." },
  { id: "A7", nombre: "La séptima", nivel: "septimas", notas: "A4 C#5 E5 G5", dcha: "1 2 3 5", izda: "5 3 2 1", consejo: "Lleva a Re, mayor o menor." }
];

// El mismo Do mayor en sus tres posiciones
window.INVERSIONES_PIANO = [
  { nombre: "Normal", notas: "C4 E4 G4", dcha: "1 3 5", izda: "5 3 1" },
  { nombre: "1ª inversión", notas: "E4 G4 C5", dcha: "1 2 5", izda: "5 3 1" },
  { nombre: "2ª inversión", notas: "G4 C5 E5", dcha: "1 3 5", izda: "5 2 1" }
];

// Ruedas de acordes para practicar los cambios (4 tiempos cada uno)
window.RUEDAS_PIANO = [
  { nombre: "La de tres acordes", acordes: "C F G C" },
  { nombre: "La del pop", acordes: "C G Am F" },
  { nombre: "La melancólica", acordes: "Am F C G" }
];
