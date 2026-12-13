/* Página de acordes */
(function () {
  const { $, esc, dominados, videos, abrirAcorde, irAlAncla } = Guitarra;
  const NIVELES = window.NIVELES_ACORDES;
  let filtro = "todos";

  function pintarPestanas() {
    const cuenta = (id) => ACORDES.filter((a) => a.nivel === id).length;
    $("#pestanas").innerHTML =
      `<button class="pestana" data-f="todos">Todos <small>${ACORDES.length}</small></button>` +
      NIVELES.map((n) => `<button class="pestana" data-f="${n.id}">${esc(n.corto)} <small>${cuenta(n.id)}</small></button>`).join("") +
      `<button class="pestana" data-f="dominados">✓ Dominados <small>${ACORDES.filter((a) => dominados.tiene(a.id)).length}</small></button>`;
    $("#pestanas").querySelectorAll(".pestana").forEach((b) => {
      b.classList.toggle("activa", b.dataset.f === filtro);
      b.onclick = () => { filtro = b.dataset.f; pintar(); };
    });
  }

  function tarjeta(a) {
    const nv = videos.de("acorde", a.id).length;
    return `<article class="acorde${dominados.tiene(a.id) ? " dominado" : ""}" id="${esc(a.id)}" data-id="${esc(a.id)}" tabindex="0">
      ${nv ? `<span class="chip-video">🎬 ${nv}</span>` : ""}
      <div class="simbolo">${esc(a.id)}</div>
      <div class="nombre">${esc(a.nombre)}</div>
      ${diagramaSVG(a)}
    </article>`;
  }

  function pintar() {
    pintarPestanas();
    const intro = $("#intro-nivel");
    let html = "";
    if (filtro === "todos") {
      intro.classList.add("oculto");
      html = NIVELES.map((n) => {
        const lista = ACORDES.filter((a) => a.nivel === n.id);
        return `<section class="seccion" id="${n.id}">
          <header><div><h2>${esc(n.nombre)}</h2><p>${esc(n.texto)}</p></div></header>
          <div class="rejilla rejilla-acordes">${lista.map(tarjeta).join("")}</div>
        </section>`;
      }).join("");
    } else {
      const n = NIVELES.find((x) => x.id === filtro);
      intro.classList.toggle("oculto", !n);
      if (n) intro.innerHTML = `<img src="img/iconos/acordes.svg" alt="" width="32"><p><b>${esc(n.nombre)}.</b> ${esc(n.texto)}</p>`;
      const lista = filtro === "dominados" ? ACORDES.filter((a) => dominados.tiene(a.id)) : ACORDES.filter((a) => a.nivel === filtro);
      html = lista.length
        ? `<div class="rejilla rejilla-acordes">${lista.map(tarjeta).join("")}</div>`
        : `<p class="vacio">Todavía no has marcado ningún acorde como dominado. Abre uno y pulsa «Marcar como dominado».</p>`;
    }
    $("#lista-acordes").innerHTML = html;
  }

  $("#lista-acordes").addEventListener("click", (e) => {
    const t = e.target.closest(".acorde");
    if (t) abrirAcorde(t.dataset.id, pintar);
  });
  $("#lista-acordes").addEventListener("keydown", (e) => {
    const t = e.target.closest(".acorde");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirAcorde(t.dataset.id, pintar); }
  });
  document.addEventListener("videos-cambiados", () => { if (!$("#modal[open]")) pintar(); });

  // #septimas abre esa pestaña; #Em abre el acorde
  const ancla = decodeURIComponent(location.hash.slice(1));
  if (NIVELES.some((n) => n.id === ancla)) filtro = ancla;
  pintar();
  if (ancla && Guitarra.buscarAcorde(ancla)) {
    irAlAncla();
    setTimeout(() => abrirAcorde(ancla, pintar), 350);
  }
})();
