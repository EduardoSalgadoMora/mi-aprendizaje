/* =========================================================
   VÍDEOS FIJOS DE YOUTUBE

   Hay dos maneras de añadir vídeos:

   1) Desde la web (página «Vídeos» o el botón «+ Vídeo» de cualquier acorde,
      rasgueo o canción). Se guardan en este navegador.
      Con el botón «Copiar para videos.js» de esa página obtienes el texto
      listo para pegar aquí abajo y dejarlos fijos para siempre.

   2) Escribiéndolos aquí directamente. Copia este modelo dentro de la lista:

      { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
        titulo: "Cómo hacer el acorde de Do",
        tipo: "acorde",        // "acorde" | "ukelele" | "rasgueo" | "cancion" | "suelto"
        ref: "C",              // id del acorde, rasgueo o canción (vacío si es suelto)
        nota: "Mirar a partir del minuto 2" },

   Vale cualquier enlace de YouTube: watch?v=, youtu.be/, shorts/, embed/…
   Si el enlace lleva «&t=90» o «?t=1m30s», el vídeo empezará en ese segundo.
   ========================================================= */

window.VIDEOS_FIJOS = [
  /* Villancicos de ukelele (lista «Villancicos Ukelele Fácil» de Marta Burgos) */
  { url: "https://www.youtube.com/watch?v=cfnFzzvEJEA", titulo: "Día 1 · Los peces en el río (ukelele)", tipo: "cancion", ref: "peces-rio", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=VUUF6Q8z4i0", titulo: "Día 2 · Feliz Navidad (ukelele)", tipo: "cancion", ref: "feliz-navidad", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=hS2vhronzOE", titulo: "Día 3 · Navidad, Navidad (ukelele)", tipo: "cancion", ref: "navidad-navidad", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=Hj01RfK_uT4", titulo: "Día 4 · Campana sobre campana (ukelele)", tipo: "cancion", ref: "campana", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=e6Ykl-4R3L4", titulo: "Día 5 · Ande, ande, ande (ukelele)", tipo: "cancion", ref: "ande-ande", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=P1xKK-g21wo", titulo: "Día 6 · Hacia Belén va una burra (ukelele)", tipo: "cancion", ref: "burra-belen", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=LGz7Ex6fdYU", titulo: "Día 7 · Noche de paz (ukelele)", tipo: "cancion", ref: "noche-paz", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=u8bw_ZutuUU", titulo: "Happy Xmas · versión fácil (ukelele)", tipo: "cancion", ref: "happy-xmas", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
  { url: "https://www.youtube.com/watch?v=_W2fhxK8d_w", titulo: "Ay del Chiquirritín (ukelele)", tipo: "cancion", ref: "chiquirritin", nota: "Marta Burgos · Villancicos Ukelele Fácil" },
];
