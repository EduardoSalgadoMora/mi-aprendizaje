/* =========================================================
   PLAN DE PRÁCTICA (8 semanas, unos 15-20 minutos al día)
   Cada tarea: texto, minutos y (opcional) enlace a una página de la web.
   Puedes cambiar, quitar o añadir semanas y tareas: las marcas que hagas
   en la web se guardan por «id», así que no cambies el id de una tarea ya marcada.
   ========================================================= */

window.PLAN = [
  { semana: 1, titulo: "Primer contacto", objetivo: "Afinar, sujetar la guitarra y sacar tus dos primeros acordes.",
    tareas: [
      { id: "s1-afinar", texto: "Afina la guitarra con los tonos de referencia o una app", min: 5, enlace: "guitarra.html#afinar" },
      { id: "s1-partes", texto: "Aprende las partes de la guitarra y cómo se leen los diagramas", min: 5, enlace: "guitarra.html#partes" },
      { id: "s1-em", texto: "Mi menor (Em): que suenen las 6 cuerdas limpias", min: 5, enlace: "acordes.html#Em" },
      { id: "s1-em7", texto: "Mi menor séptima (Em7) y alternar Em ↔ Em7", min: 5, enlace: "acordes.html#Em7" },
      { id: "s1-negras", texto: "Rasgueo «Cuatro abajo» con metrónomo a 60", min: 5, enlace: "rasgueos.html#negras" }
    ] },
  { semana: 2, titulo: "Los tres primeros", objetivo: "Mi, La y Re mayor y tus primeros cambios.",
    tareas: [
      { id: "s2-e", texto: "Mi mayor (E)", min: 5, enlace: "acordes.html#E" },
      { id: "s2-a", texto: "La mayor (A)", min: 5, enlace: "acordes.html#A" },
      { id: "s2-d", texto: "Re mayor (D)", min: 5, enlace: "acordes.html#D" },
      { id: "s2-cambios", texto: "Cambios de un minuto: A ↔ D y E ↔ A", min: 5, enlace: "practica.html#cambios" },
      { id: "s2-corcheas", texto: "Rasgueo «Abajo-arriba» sobre un solo acorde", min: 5, enlace: "rasgueos.html#corcheas" }
    ] },
  { semana: 3, titulo: "Sol, Do y La menor", objetivo: "Completar los acordes abiertos más usados.",
    tareas: [
      { id: "s3-g", texto: "Sol mayor (G)", min: 5, enlace: "acordes.html#G" },
      { id: "s3-c", texto: "Do mayor (C)", min: 5, enlace: "acordes.html#C" },
      { id: "s3-am", texto: "La menor (Am)", min: 5, enlace: "acordes.html#Am" },
      { id: "s3-cambios", texto: "Cambios de un minuto: G ↔ C y C ↔ Am", min: 5, enlace: "practica.html#cambios" },
      { id: "s3-dylan", texto: "Primera canción: Knockin' on Heaven's Door", min: 10, enlace: "canciones.html#heavens-door" }
    ] },
  { semana: 4, titulo: "Rasgueo con alma", objetivo: "El rasgueo pop y tu primer repertorio.",
    tareas: [
      { id: "s4-folk", texto: "Rasgueo «El de toda la vida» a 70 bpm", min: 5, enlace: "rasgueos.html#folk" },
      { id: "s4-dm", texto: "Re menor (Dm)", min: 5, enlace: "acordes.html#Dm" },
      { id: "s4-zombie", texto: "Zombie completa (Em C G D)", min: 10, enlace: "canciones.html#zombie" },
      { id: "s4-riptide", texto: "Riptide (Am G C)", min: 10, enlace: "canciones.html#riptide" }
    ] },
  { semana: 5, titulo: "Séptimas y 3/4", objetivo: "Acordes de séptima y el compás de vals.",
    tareas: [
      { id: "s5-7", texto: "A7, D7, E7 y G7", min: 10, enlace: "acordes.html#septimas" },
      { id: "s5-vals", texto: "Rasgueo de vals (3/4)", min: 5, enlace: "rasgueos.html#vals" },
      { id: "s5-cumple", texto: "Cumpleaños feliz", min: 5, enlace: "canciones.html#cumpleanos" },
      { id: "s5-cielito", texto: "Cielito lindo", min: 10, enlace: "canciones.html#cielito-lindo" }
    ] },
  { semana: 6, titulo: "Blues y color", objetivo: "El blues de 12 compases y los acordes sus/add.",
    tareas: [
      { id: "s6-b7", texto: "Si séptima (B7)", min: 5, enlace: "acordes.html#B7" },
      { id: "s6-blues", texto: "Blues de 12 compases en La", min: 10, enlace: "canciones.html#blues-la" },
      { id: "s6-sus", texto: "Dsus2, Dsus4 y Asus4: adornar Re y La", min: 5, enlace: "acordes.html#color" },
      { id: "s6-apagado", texto: "Rasgueo «Con golpe apagado»", min: 5, enlace: "rasgueos.html#apagado" }
    ] },
  { semana: 7, titulo: "La cejilla", objetivo: "Empezar la cejilla sin agobios: pocos minutos, cada día.",
    tareas: [
      { id: "s7-fmaj7", texto: "Fmaj7 como paso previo", min: 5, enlace: "acordes.html#Fmaj7" },
      { id: "s7-mini", texto: "Mini-cejilla: Dm7 (índice en dos cuerdas)", min: 5, enlace: "acordes.html#Dm7" },
      { id: "s7-f", texto: "Fa mayor (F): cuerda a cuerda, buscando que suenen todas", min: 5, enlace: "acordes.html#F" },
      { id: "s7-letitbe", texto: "Let It Be (con Fmaj7 o F)", min: 10, enlace: "canciones.html#let-it-be" }
    ] },
  { semana: 8, titulo: "Repertorio", objetivo: "Unir todo y tocar canciones de principio a fin.",
    tareas: [
      { id: "s8-bm", texto: "Si menor (Bm) y Fa# menor (F#m)", min: 10, enlace: "acordes.html#cejilla" },
      { id: "s8-arpegio", texto: "Arpegio p-i-m-a sobre C, Am, F y G", min: 5, enlace: "rasgueos.html#arpegio-pima" },
      { id: "s8-standby", texto: "Stand By Me", min: 10, enlace: "canciones.html#stand-by-me" },
      { id: "s8-libre", texto: "Elige una canción tuya y añádele un vídeo", min: 10, enlace: "videos.html" }
    ] }
];
