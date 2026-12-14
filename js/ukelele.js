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
  const tocables = CANCIONES.filter((c) => acordesDe(c).every((id) => buscarAcordeUke(id)));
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

  /* ---------- Villancicos ---------- */
  const VILLANCICOS = window.VILLANCICOS_UKE || [];
  const sabido = (id) => dominados.tiene("villancico:" + id);
  function pintarVillancicos() {
    $("#playlist-villancicos").href = window.PLAYLIST_VILLANCICOS || "#";
    $("#lista-villancicos").innerHTML = VILLANCICOS.map((v) => `<article class="tarjeta video villancico${sabido(v.id) ? " dominado" : ""}" id="villancico-${esc(v.id)}">
        ${htmlReproductor(v)}
        <div class="cuerpo">
          <div><span class="etiqueta morado">${esc(v.etiqueta || "Villancico")}</span></div>
          <h3>${esc(v.titulo)}</h3>
          <div class="acciones">
            <button class="btn ${sabido(v.id) ? "btn-verde" : "btn-suave"} btn-peque" data-sabido="${esc(v.id)}">${sabido(v.id) ? "✓ Me lo sé" : "☐ Me lo sé"}</button>
            <a class="btn btn-suave btn-peque" href="${esc(v.url)}" target="_blank" rel="noopener">Ver en YouTube ↗</a>
          </div>
        </div>
      </article>`).join("");
  }
  $("#lista-villancicos").addEventListener("click", (e) => {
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
    if (!$("#modal[open]")) { pintar(); pintarVideos(); }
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
