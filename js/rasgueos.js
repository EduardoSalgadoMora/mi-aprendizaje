/* Página de rasgueos */
(function () {
  const { $, $$, esc, videos, abrirModal, htmlBloqueVideos, activarBloqueVideos, irAlAncla } = Guitarra;
  let sonando = null; // { metro, tarjeta }

  const opcionesAcorde = (sel) => ACORDES.filter((a) => a.nivel !== "quintas")
    .map((a) => `<option value="${esc(a.id)}"${a.id === sel ? " selected" : ""}>${esc(a.id)}</option>`).join("");

  function tarjeta(r) {
    const nv = videos.de("rasgueo", r.id).length;
    const acordeInicial = r.estilo === "Rock / punk" ? "E" : r.estilo === "Arpegio" ? "Am" : "G";
    return `<article class="tarjeta rasgueo" id="${esc(r.id)}" data-id="${esc(r.id)}">
      <h3>${esc(r.nombre)}</h3>
      <div class="meta">
        <span class="etiqueta ${r.nivel === "Inicial" ? "verde" : "ambar"}">${esc(r.nivel)}</span>
        <span class="etiqueta">${esc(r.estilo)}</span>
        <span class="etiqueta coral">${r.tiempos}/4</span>
      </div>
      ${Ritmo.htmlPatron(r)}
      <p style="font-size:.95rem">${esc(r.descripcion)}</p>
      <div class="controles-tempo">
        <label style="flex-direction:row;align-items:center;gap:.4rem">Acorde
          <select class="sel-acorde" style="width:auto;padding:.3rem .5rem">${opcionesAcorde(acordeInicial)}</select></label>
        <input type="range" class="tempo" min="40" max="160" value="${r.bpm}" aria-label="Velocidad">
        <output>${r.bpm} bpm</output>
      </div>
      <div class="botones" style="margin-top:.8rem">
        <button class="btn btn-coral btn-tocar">▶ Practicar</button>
        <label style="flex-direction:row;align-items:center;gap:.35rem;font-weight:700"><input type="checkbox" class="con-guitarra" checked> con guitarra</label>
        <button class="btn btn-suave btn-videos" style="margin-left:auto">🎬 Vídeos${nv ? ` (${nv})` : ""}</button>
      </div>
    </article>`;
  }

  function parar() {
    if (!sonando) return;
    sonando.metro.parar();
    $$(".golpe.sonando", sonando.tarjeta).forEach((g) => g.classList.remove("sonando"));
    $(".btn-tocar", sonando.tarjeta).textContent = "▶ Practicar";
    sonando = null;
  }

  function tocar(t) {
    const r = RASGUEOS.find((x) => x.id === t.dataset.id);
    const yaEra = sonando && sonando.tarjeta === t;
    parar();
    if (yaEra) return;
    const lista = Ritmo.golpes(r);
    const celdas = $$(".golpe", t);
    const metro = new Sonido.Metronomo({
      bpm: +$(".tempo", t).value, tiempos: r.tiempos, porTiempo: r.porTiempo,
      alPaso: (i, cuando) => {
        if ($(".con-guitarra", t).checked) Ritmo.sonarGolpe(lista[i], Guitarra.buscarAcorde($(".sel-acorde", t).value), cuando, i === 0);
        setTimeout(() => {
          celdas.forEach((c, k) => c.classList.toggle("sonando", k === i));
        }, metro.retrasoMs(cuando));
      }
    });
    sonando = { metro, tarjeta: t };
    $(".btn-tocar", t).textContent = "■ Parar";
    metro.iniciar();
  }

  function pintar() {
    $("#lista-rasgueos").innerHTML = RASGUEOS.map(tarjeta).join("");
  }

  $("#lista-rasgueos").addEventListener("click", (e) => {
    const t = e.target.closest(".rasgueo");
    if (!t) return;
    if (e.target.closest(".btn-tocar")) tocar(t);
    if (e.target.closest(".btn-videos")) {
      parar();
      const r = RASGUEOS.find((x) => x.id === t.dataset.id);
      const dlg = abrirModal(`🎬 ${esc(r.nombre)}`, htmlBloqueVideos("rasgueo", r.id), pintar);
      activarBloqueVideos(dlg);
    }
  });
  $("#lista-rasgueos").addEventListener("input", (e) => {
    if (!e.target.classList.contains("tempo")) return;
    const t = e.target.closest(".rasgueo");
    e.target.nextElementSibling.textContent = e.target.value + " bpm";
    if (sonando && sonando.tarjeta === t) sonando.metro.op.bpm = +e.target.value;
  });

  pintar();
  irAlAncla();
})();
