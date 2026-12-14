/* Página de ukelele */
(function () {
  const { $, $$, esc, dominados, videos, abrirAcorde, buscarAcordeUke, htmlBloqueVideos, activarBloqueVideos, htmlReproductor } = Guitarra;
  const NIVELES = window.NIVELES_UKE;
  const ACORDES = window.ACORDES_UKE;
  const dominado = (id) => dominados.tiene("uke:" + id);
  let filtro = "todos";

  /* ---------- Afinación ---------- */
  const CUERDAS = [[4, "G", "Sol", 67], [3, "C", "Do", 60], [2, "E", "Mi", 64], [1, "A", "La", 69]];
  $("#afinador-uke").innerHTML = CUERDAS.map(([n, letra, nombre, midi]) =>
    `<button class="btn ${n === 4 ? "btn-ambar" : "btn-suave"}" data-midi="${midi}">${n}ª · ${letra}<small>${nombre}</small></button>`).join("");
  $("#afinador-uke").addEventListener("click", (e) => {
    const b = e.target.closest("[data-midi]");
    if (b) Sonido.tocarMidi(+b.dataset.midi, 0, 0.6, 3);
  });

  /* ---------- Acordes ---------- */
  function pintarPestanas() {
    const cuenta = (id) => ACORDES.filter((a) => a.nivel === id).length;
    $("#pestanas").innerHTML =
      `<button class="pestana" data-f="todos">Todos <small>${ACORDES.length}</small></button>` +
      NIVELES.map((n) => `<button class="pestana" data-f="${n.id}">${esc(n.corto)} <small>${cuenta(n.id)}</small></button>`).join("") +
      `<button class="pestana" data-f="dominados">✓ Dominados <small>${ACORDES.filter((a) => dominado(a.id)).length}</small></button>`;
    $$("#pestanas .pestana").forEach((b) => {
      b.classList.toggle("activa", b.dataset.f === filtro);
      b.onclick = () => { filtro = b.dataset.f; pintar(); };
    });
  }

  function tarjeta(a) {
    const nv = videos.de("ukelele", a.id).length;
    return `<article class="acorde${dominado(a.id) ? " dominado" : ""}" id="uke-${esc(a.id)}" data-id="${esc(a.id)}" tabindex="0">
      ${nv ? `<span class="chip-video">🎬 ${nv}</span>` : ""}
      <div class="simbolo">${esc(a.id)}</div>
      <div class="nombre">${esc(a.nombre)}</div>
      ${diagramaSVG(a)}
    </article>`;
  }

  function pintar() {
    pintarPestanas();
    let html;
    if (filtro === "todos") {
      html = NIVELES.map((n) => `<section class="seccion" id="${n.id}">
          <header><div><h3 style="font-size:1.5rem">${esc(n.nombre)}</h3><p>${esc(n.texto)}</p></div></header>
          <div class="rejilla rejilla-acordes">${ACORDES.filter((a) => a.nivel === n.id).map(tarjeta).join("")}</div>
        </section>`).join("");
    } else {
      const n = NIVELES.find((x) => x.id === filtro);
      const lista = filtro === "dominados" ? ACORDES.filter((a) => dominado(a.id)) : ACORDES.filter((a) => a.nivel === filtro);
      html = (n ? `<div class="nivel-intro"><img src="img/iconos/ukelele.svg" alt="" width="32"><p><b>${esc(n.nombre)}.</b> ${esc(n.texto)}</p></div>` : "") +
        (lista.length ? `<div class="rejilla rejilla-acordes">${lista.map(tarjeta).join("")}</div>`
          : `<p class="vacio">Todavía no has marcado ningún acorde de ukelele como dominado.</p>`);
    }
    $("#lista-uke").innerHTML = html;
  }

  const abrir = (id) => abrirAcorde(id, pintar, "ukelele");
  $("#lista-uke").addEventListener("click", (e) => {
    const t = e.target.closest(".acorde");
    if (t) abrir(t.dataset.id);
  });
  $("#lista-uke").addEventListener("keydown", (e) => {
    const t = e.target.closest(".acorde");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrir(t.dataset.id); }
  });

  /* ---------- Canciones que se pueden tocar con estos acordes ---------- */
  const compases = (s) => s.split("|").map((c) => c.trim().split(/\s+/).filter(Boolean)).filter((c) => c.length);
  const acordesDe = (c) => [...new Set(c.secciones.flatMap((s) => compases(s.acordes).flat()))];
  const tocables = CANCIONES.filter((c) => !c.villancico && acordesDe(c).every((id) => buscarAcordeUke(id)));
  $("#canciones-uke").innerHTML = tocables.map((c) => `<article class="tarjeta cancion">
      <div class="cabeza"><div><h3>${esc(c.titulo)}</h3><div class="artista">${esc(c.artista || "")}</div></div>
        <span class="estrellas">${"★".repeat(c.nivel || 1)}${"☆".repeat(3 - (c.nivel || 1))}</span></div>
      <div class="mini-acordes">${acordesDe(c).map((id) => `<figure data-acorde="${esc(id)}">${diagramaSVG(buscarAcordeUke(id))}<figcaption>${esc(id)}</figcaption></figure>`).join("")}</div>
      <div class="botones" style="margin-top:auto">
        <a class="btn btn-coral btn-peque" href="canciones.html?instrumento=ukelele#${encodeURIComponent(c.id)}">▶ Practicar con ukelele</a>
      </div>
    </article>`).join("") || `<p class="vacio">Ninguna canción usa solo acordes de ukelele de la lista.</p>`;
  $("#canciones-uke").addEventListener("click", (e) => {
    const f = e.target.closest("[data-acorde]");
    if (f) abrir(f.dataset.acorde);
  });

  /* ---------- Villancicos: vídeo + acordes + rasgueo ---------- */
  const VILLANCICOS = CANCIONES.filter((c) => c.villancico);
  const sabido = (id) => dominados.tiene("villancico:" + id);
  const miniAcorde = (id) => {
    const a = buscarAcordeUke(id);
    return a ? `<figure data-acorde="${esc(id)}">${diagramaSVG(a)}<figcaption>${esc(id)}</figcaption></figure>` : "";
  };
  function tarjetaVillancico(c) {
    const v = videos.de("cancion", c.id)[0];
    const r = (window.RASGUEOS || []).find((x) => x.id === c.rasgueo);
    const si = sabido(c.id);
    return `<article class="tarjeta cancion villancico${si ? " dominado" : ""}" id="villancico-${esc(c.id)}">
      ${v ? htmlReproductor(v) : ""}
      <div class="cuerpo">
        <div class="cabeza"><div><span class="etiqueta morado">${esc(c.etiqueta || "Villancico")}</span>
          <h3>${esc(c.titulo)}</h3><div class="artista">${esc(c.artista || "")}</div></div>
          <span class="estrellas">${"★".repeat(c.nivel || 1)}${"☆".repeat(3 - (c.nivel || 1))}</span></div>
        <h4>🎵 Acordes</h4>
        <div class="mini-acordes">${acordesDe(c).map(miniAcorde).join("")}</div>
        <div class="secciones-villancico">${c.secciones.map((s) => `<p><b>${esc(s.nombre)}:</b> <span>${esc(s.acordes)}</span></p>`).join("")}</div>
        ${r ? `<h4>✋ Rasgueo: ${esc(r.nombre)} <small>(${r.tiempos}/4)</small></h4>${Ritmo.htmlPatron(r)}` : ""}
        ${c.consejo ? `<p class="consejo">💡 ${esc(c.consejo)}</p>` : ""}
        <div class="botones">
          <a class="btn btn-coral btn-peque" href="canciones.html?instrumento=ukelele#${encodeURIComponent(c.id)}">▶ Practicar con ukelele</a>
          <button class="btn ${si ? "btn-verde" : "btn-suave"} btn-peque" data-sabido="${esc(c.id)}">${si ? "✓ Me lo sé" : "☐ Me lo sé"}</button>
          ${v ? `<a class="btn btn-suave btn-peque" href="https://www.youtube.com/watch?v=${Guitarra.idYouTube(v.url)}" target="_blank" rel="noopener">YouTube ↗</a>` : ""}
        </div>
      </div>
    </article>`;
  }
  function pintarVillancicos() {
    $("#playlist-villancicos").href = window.PLAYLIST_VILLANCICOS || "#";
    $("#lista-villancicos").innerHTML = VILLANCICOS.map(tarjetaVillancico).join("");
  }
  $("#lista-villancicos").addEventListener("click", (e) => {
    const f = e.target.closest("[data-acorde]");
    if (f) { abrir(f.dataset.acorde); return; }
    const b = e.target.closest("[data-sabido]");
    if (!b) return;
    const si = dominados.alternar("villancico:" + b.dataset.sabido);
    Guitarra.toast(si ? "🎄 ¡Villancico aprendido!" : "Desmarcado");
    pintarVillancicos();
  });

  /* ---------- Vídeos generales de ukelele ---------- */
  function pintarVideos() {
    $("#videos-uke").innerHTML = htmlBloqueVideos("ukelele", "");
    activarBloqueVideos($("#videos-uke"));
  }
  document.addEventListener("videos-cambiados", () => {
    if (!$("#modal[open]")) { pintar(); pintarVillancicos(); pintarVideos(); }
  });

  /* ---------- Arranque ---------- */
  const ancla = decodeURIComponent(location.hash.slice(1));
  if (NIVELES.some((n) => n.id === ancla)) filtro = ancla;
  pintar();
  pintarVillancicos();
  pintarVideos();
  Guitarra.irAlAncla();
  if (ancla.startsWith("uke-") && buscarAcordeUke(ancla.slice(4))) setTimeout(() => abrir(ancla.slice(4)), 350);
})();
