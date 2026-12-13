/* =========================================================
   Patrones de rasgueo: dibujo (flechas) y sonido de cada golpe
   ========================================================= */
(function () {
  const flechaAbajo = `<svg viewBox="0 0 26 46"><path d="M13 3v36M4 29l9 11 9-11" fill="none" stroke="#221b30" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const flechaArriba = `<svg viewBox="0 0 26 46"><path d="M13 43V7M4 17l9-11 9 11" fill="none" stroke="#df5b3f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const apagado = `<svg viewBox="0 0 26 46"><path d="M5 15l16 16M21 15L5 31" stroke="#6c4fa3" stroke-width="4" stroke-linecap="round"/></svg>`;
  const silencio = `<svg viewBox="0 0 26 46"><circle cx="13" cy="23" r="3" fill="#c9bca8"/></svg>`;

  const golpes = (r) => r.patron.trim().split(/\s+/);

  function cuenta(r, i) {
    if (r.porTiempo === 1) return String(i + 1);
    if (i % r.porTiempo === 0) return String(i / r.porTiempo + 1);
    return "y";
  }

  function htmlPatron(r) {
    return `<div class="patron" aria-label="Patrón: ${r.patron}">${golpes(r).map((g, i) => {
      let dibujo;
      if (g === "B") dibujo = flechaAbajo;
      else if (g === "S") dibujo = flechaArriba;
      else if (g === "X") dibujo = apagado;
      else if (g === "-") dibujo = silencio;
      else dibujo = `<span class="letra-arpegio ${g}">${g}</span>`;
      return `<div class="golpe${i % r.porTiempo === 0 ? " fuerte" : ""}" data-i="${i}"><div class="flecha">${dibujo}</div><span class="cuenta">${cuenta(r, i)}</span></div>`;
    }).join("")}</div>`;
  }

  // Cuerda grave (bajo) del acorde para el pulgar
  function cuerdaBajo(acorde) {
    if (acorde.raiz) return acorde.raiz;
    const i = acorde.trastes.findIndex((t) => t !== "x");
    return acorde.trastes.length - i;
  }

  function sonarGolpe(g, acorde, cuando, acento) {
    if (!acorde) return;
    const vol = acento ? 0.42 : 0.3;
    if (g === "B") Sonido.rasguear(acorde, { cuando, direccion: "abajo", volumen: vol, duracion: 1.6 });
    else if (g === "S") Sonido.rasguear(acorde, { cuando, direccion: "arriba", volumen: vol * 0.85, duracion: 1.2, separacion: 0.02 });
    else if (g === "X") Sonido.golpeApagado(cuando);
    else if (g === "p") Sonido.pulsarCuerda(acorde, cuerdaBajo(acorde), cuando);
    else if (g === "i") Sonido.pulsarCuerda(acorde, 3, cuando);
    else if (g === "m") Sonido.pulsarCuerda(acorde, 2, cuando);
    else if (g === "a") Sonido.pulsarCuerda(acorde, 1, cuando);
  }

  window.Ritmo = { golpes, htmlPatron, sonarGolpe, cuenta };
})();
