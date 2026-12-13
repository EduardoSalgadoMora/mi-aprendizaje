/* Página de canciones */
(function () {
  const { $, $$, esc, toast, videos, abrirModal, abrirAcorde, buscarAcorde, htmlBloqueVideos, activarBloqueVideos, cancionesPropias, irAlAncla, buscarAcordeUke } = Guitarra;
  // Instrumento de los diagramas y del sonido: guitarra o ukelele (?instrumento=ukelele)
  let instrumento = new URLSearchParams(location.search).get("instrumento") === "ukelele" ? "ukelele" : "guitarra";
  const buscar = (id) => (instrumento === "ukelele" ? buscarAcordeUke(id) : buscarAcorde(id));
  let filtro = "todas";
  let texto = "";

  const compases = (s) => s.split("|").map((c) => c.trim().split(/\s+/).filter(Boolean)).filter((c) => c.length);
  const acordesDe = (c) => [...new Set(c.secciones.flatMap((s) => compases(s.acordes).flat()))];
  const estrellas = (n) => "★".repeat(n) + "☆".repeat(3 - n);
  const nombreNivel = { 1: "Fácil", 2: "Medio", 3: "Reto" };

  function htmlProgresion(c, conIndices) {
    let k = 0;
    return `<div class="progresion">${c.secciones.map((s) => `<div><b>${esc(s.nombre)}</b>${compases(s.acordes).map((comp) =>
      comp.map((a) => `<span class="acorde-chip" data-acorde="${esc(a)}"${conIndices ? ` data-k="${k++}"` : ""}>${esc(a)}</span>`).join("")
    ).join('<span class="barra-compas">|</span>')}</div>`).join("")}</div>`;
  }

  function tarjeta(c) {
    const r = RASGUEOS.find((x) => x.id === c.rasgueo);
    const nv = videos.de("cancion", c.id).length;
    const busqueda = encodeURIComponent(`${c.titulo} ${c.artista} acordes guitarra tutorial`);
    return `<article class="tarjeta cancion" id="${esc(c.id)}" data-id="${esc(c.id)}">
      <div class="cabeza">
        <div><h3>${esc(c.titulo)}</h3><div class="artista">${esc(c.artista || "")}</div></div>
        <span class="estrellas" title="${nombreNivel[c.nivel] || ""}">${estrellas(c.nivel || 1)}</span>
      </div>
      <div class="meta" style="display:flex;flex-wrap:wrap;gap:.4rem">
        ${r ? `<a class="etiqueta verde" style="text-decoration:none" href="rasgueos.html#${r.id}">🥁 ${esc(r.nombre)}</a>` : ""}
        ${c.bpm ? `<span class="etiqueta">${c.bpm} bpm</span>` : ""}
        ${c.capo ? `<span class="etiqueta coral">Capo traste ${c.capo}</span>` : ""}
        ${c.propia ? `<span class="etiqueta ambar">Mía</span>` : ""}
      </div>
      ${htmlProgresion(c)}
      <div class="mini-acordes">${acordesDe(c).map((id) => {
        const a = buscar(id);
        return a ? `<figure data-acorde="${esc(id)}">${diagramaSVG(a)}<figcaption>${esc(id)}</figcaption></figure>` : "";
      }).join("")}</div>
      ${c.consejo ? `<p style="margin:0;font-size:.95rem;color:var(--suave)">💡 ${esc(c.consejo)}</p>` : ""}
      <div class="botones" style="margin-top:auto">
        <button class="btn btn-coral btn-peque" data-accion="practicar">▶ Practicar</button>
        <button class="btn btn-suave btn-peque" data-accion="videos">🎬 Vídeos${nv ? ` (${nv})` : ""}</button>
        <a class="btn btn-suave btn-peque" href="https://www.youtube.com/results?search_query=${busqueda}" target="_blank" rel="noopener">Buscar en YouTube ↗</a>
        ${c.propia ? `<button class="btn btn-suave btn-peque" data-accion="borrar">Borrar</button>` : ""}
      </div>
    </article>`;
  }

  function pintar() {
    const t = texto.toLowerCase();
    const lista = CANCIONES.filter((c) =>
      (filtro === "todas" || (filtro === "mias" ? c.propia : String(c.nivel) === filtro)) &&
      (!t || `${c.titulo} ${c.artista} ${acordesDe(c).join(" ")}`.toLowerCase().includes(t)));
    $$("#pestanas .pestana").forEach((b) => b.classList.toggle("activa", b.dataset.f === filtro));
    $("#lista-canciones").innerHTML = lista.map(tarjeta).join("") ||
      `<p class="vacio" style="grid-column:1/-1">No hay canciones con ese filtro.</p>`;
  }

  /* ----- Modo práctica: la progresión suena y se ilumina ----- */
  function practicar(c) {
    const r = RASGUEOS.find((x) => x.id === c.rasgueo) || RASGUEOS[0];
    const secuencia = c.secciones.flatMap((s) => compases(s.acordes));
    const html = `
      <p style="color:var(--suave);margin-top:-.4rem">${esc(c.artista || "")} · rasgueo «${esc(r.nombre)}» · ${r.tiempos}/4 · ${instrumento === "ukelele" ? "🌺 ukelele" : "🎸 guitarra"}</p>
      <div class="practica-ahora tarjeta" style="margin-bottom:1rem">
        <div class="diag-actual"></div>
        <div>
          <div class="compas-actual">—</div>
          <p style="text-align:center;margin:.4rem 0 0;color:var(--suave)">Siguiente: <b class="siguiente-acorde">—</b></p>
          ${Ritmo.htmlPatron(r)}
        </div>
      </div>
      ${htmlProgresion(c, true)}
      <div class="controles-tempo" style="margin-top:1rem">
        <button class="btn btn-coral btn-play">▶ Empezar</button>
        <input type="range" class="tempo" min="40" max="160" value="${Math.min(c.bpm || 80, 90)}" aria-label="Velocidad">
        <output>${Math.min(c.bpm || 80, 90)} bpm</output>
        <label style="flex-direction:row;align-items:center;gap:.35rem;font-weight:700"><input type="checkbox" class="con-guitarra" checked> con sonido</label>
      </div>
      <p class="aviso" style="margin-top:1rem">Si no llegas a tiempo a los cambios, baja el tempo: la velocidad llega sola. Con la música parada, pulsa un acorde para escucharlo.</p>`;
    let metro = null;
    const dlg = abrirModal(`▶ ${esc(c.titulo)}`, html, () => metro && metro.parar());
    const chips = $$(".progresion .acorde-chip", dlg);
    const celdas = $$(".golpe", dlg);
    const lista = Ritmo.golpes(r);
    // posición (compás, acorde) → índice del chip
    const indices = [];
    let k = 0;
    secuencia.forEach((comp) => indices.push(comp.map(() => k++)));
    const mostrar = (ci, ai) => {
      const id = secuencia[ci][ai];
      const a = buscar(id);
      $(".compas-actual", dlg).textContent = id;
      $(".diag-actual", dlg).innerHTML = a ? diagramaSVG(a) : "";
      const sig = ai + 1 < secuencia[ci].length ? secuencia[ci][ai + 1] : secuencia[(ci + 1) % secuencia.length][0];
      $(".siguiente-acorde", dlg).textContent = sig;
      chips.forEach((ch) => ch.classList.toggle("sonando", +ch.dataset.k === indices[ci][ai]));
    };
    mostrar(0, 0);

    $(".btn-play", dlg).addEventListener("click", (e) => {
      if (metro) { metro.parar(); metro = null; e.target.textContent = "▶ Empezar"; celdas.forEach((x) => x.classList.remove("sonando")); return; }
      let compas = -1;
      const pasosPorCompas = r.tiempos * r.porTiempo;
      metro = new Sonido.Metronomo({
        bpm: +$(".tempo", dlg).value, tiempos: r.tiempos, porTiempo: r.porTiempo,
        alPaso: (i, cuando) => {
          if (i === 0) compas = (compas + 1) % secuencia.length;
          const comp = secuencia[compas];
          const ai = Math.min(comp.length - 1, Math.floor(i / (pasosPorCompas / comp.length)));
          const ci = compas;
          if ($(".con-guitarra", dlg).checked) Ritmo.sonarGolpe(lista[i], buscar(comp[ai]), cuando, i === 0);
          setTimeout(() => {
            if (!metro) return;
            mostrar(ci, ai);
            celdas.forEach((x, n) => x.classList.toggle("sonando", n === i));
          }, metro.retrasoMs(cuando));
        }
      });
      e.target.textContent = "■ Parar";
      metro.iniciar();
    });
    $(".tempo", dlg).addEventListener("input", (e) => {
      e.target.nextElementSibling.textContent = e.target.value + " bpm";
      if (metro) metro.op.bpm = +e.target.value;
    });
    $(".progresion", dlg).addEventListener("click", (e) => {
      const ch = e.target.closest(".acorde-chip");
      if (ch && !metro) { const a = buscar(ch.dataset.acorde); if (a) Sonido.rasguear(a); }
    });
  }

  /* ----- Eventos ----- */
  $("#lista-canciones").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-acorde]");
    if (chip) { abrirAcorde(chip.dataset.acorde, null, instrumento); return; }
    const b = e.target.closest("[data-accion]");
    if (!b) return;
    const c = CANCIONES.find((x) => x.id === b.closest(".cancion").dataset.id);
    if (b.dataset.accion === "practicar") practicar(c);
    if (b.dataset.accion === "videos") {
      const dlg = abrirModal(`🎬 ${esc(c.titulo)}`, htmlBloqueVideos("cancion", c.id), pintar);
      activarBloqueVideos(dlg);
    }
    if (b.dataset.accion === "borrar" && confirm(`¿Borrar «${c.titulo}» de tus canciones?`)) {
      cancionesPropias.borrar(c.id);
      CANCIONES.splice(CANCIONES.indexOf(c), 1);
      pintar();
      toast("Canción borrada");
    }
  });
  $$("#pestanas .pestana").forEach((b) => b.addEventListener("click", () => { filtro = b.dataset.f; pintar(); }));
  $("#buscar").addEventListener("input", (e) => { texto = e.target.value; pintar(); });
  function pintarInstrumento() {
    $$("#instrumento .pestana").forEach((b) => b.classList.toggle("activa", b.dataset.i === instrumento));
  }
  $$("#instrumento .pestana").forEach((b) => b.addEventListener("click", () => {
    instrumento = b.dataset.i;
    const u = new URL(location.href);
    if (instrumento === "ukelele") u.searchParams.set("instrumento", "ukelele");
    else u.searchParams.delete("instrumento");
    history.replaceState(null, "", u);
    pintarInstrumento();
    pintar();
  }));
  pintarInstrumento();

  // Añadir canción propia
  $("#form-cancion [name=rasgueo]").innerHTML = RASGUEOS.map((r) => `<option value="${r.id}">${esc(r.nombre)}</option>`).join("");
  $("#form-cancion").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target.elements;
    const secciones = f.acordes.value.split("\n").map((l) => l.trim()).filter(Boolean).map((l, i) => {
      const m = l.match(/^([^:]{1,25}):\s*(.+)$/);
      return m ? { nombre: m[1].trim(), acordes: m[2] } : { nombre: i ? `Parte ${i + 1}` : "Toda", acordes: l };
    });
    if (!secciones.length) { toast("Escribe al menos una línea de acordes"); return; }
    const desconocidos = [...new Set(secciones.flatMap((s) => compases(s.acordes).flat()))].filter((a) => !buscarAcorde(a));
    const c = {
      id: "mia-" + Date.now(), titulo: f.titulo.value.trim(), artista: f.artista.value.trim(),
      nivel: +f.nivel.value, rasgueo: f.rasgueo.value, bpm: +f.bpm.value || 80, capo: +f.capo.value || 0,
      secciones, consejo: f.consejo.value.trim()
    };
    cancionesPropias.anadir(c);
    CANCIONES.push({ ...c, propia: true });
    e.target.reset();
    e.target.closest("details").open = false;
    filtro = "mias";
    pintar();
    toast(desconocidos.length ? `Guardada. Sin diagrama: ${desconocidos.join(", ")}` : "🎵 Canción guardada");
    document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth" });
  });

  pintar();
  irAlAncla();
})();
