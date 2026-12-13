/* Página de una disciplina de circo (bolas, mazas, aros, contact, monociclo) */
(function () {
  const { $, $$, esc, toast, dominados, dominio, videos, abrirModal, htmlBloqueVideos, activarBloqueVideos, irAlAncla } = Guitarra;
  const D = DISCIPLINAS.find((d) => d.id === document.body.dataset.disciplina);
  const clave = (t) => `${D.id}:${t.id}`;
  const animable = D.objeto === "bola" || D.objeto === "maza" || D.objeto === "aro";
  let filtro = "todos";
  let animPrincipal = null;

  /* ---------- Cabecera de la disciplina ---------- */
  $("#intro").textContent = D.intro;
  $("#consejos").innerHTML = D.consejos.map((c) => `<li>${esc(c)}</li>`).join("");

  // animación principal (la cascada) o ilustración
  const principal = D.trucos.find((t) => t.siteswap === "3") || D.trucos.find((t) => t.siteswap);
  if (animable && principal) {
    $("#escaparate").innerHTML = `<canvas class="lienzo-malabares" aria-label="Animación: ${esc(principal.nombre)}"></canvas>
      <p style="text-align:center;margin:.4rem 0 0;color:var(--suave);font-weight:700">${esc(principal.nombre)} · siteswap ${principal.siteswap}</p>`;
    animPrincipal = new AnimacionMalabares($("#escaparate canvas"), { siteswap: principal.siteswap, objeto: D.objeto });
    animPrincipal.iniciar();
  } else {
    $("#escaparate").innerHTML = `<img src="img/${D.id}.svg" alt="" style="width:100%;max-width:260px;margin:0 auto">`;
  }

  /* ---------- Progreso ---------- */
  function pintarProgreso() {
    const total = D.trucos.length;
    const ok = D.trucos.filter((t) => dominados.tiene(clave(t))).length;
    $("#progreso").innerHTML = `<div style="display:flex;align-items:center;gap:1rem;margin-bottom:.8rem">
        <b style="font-family:var(--f-titulo);font-size:2rem;color:var(--madera)">${ok}/${total}</b>
        <span style="color:var(--suave);font-weight:700">trucos dominados<br><small>(con ${8} o más de 10) · barras: dominio medio</small></span></div>` +
      D.niveles.map((n) => {
        const l = D.trucos.filter((t) => t.nivel === n.id);
        const suma = l.reduce((a, t) => a + dominio.de(clave(t)), 0);
        const media = l.length ? suma / l.length : 0;
        return `<div style="display:flex;align-items:center;gap:.8rem;margin-bottom:.5rem" title="Dominio medio ${media.toFixed(1)}/10">
          <span style="width:130px;font-weight:800;font-size:.9rem">${esc(n.nombre)}</span>
          <div class="barra grande"><i style="width:${Math.round(media * 10)}%"></i></div>
          <small style="font-weight:800;width:42px;text-align:right">${media.toFixed(1)}</small></div>`;
      }).join("");
  }

  /* ---------- Trucos ---------- */
  function tarjeta(t) {
    const nv = videos.de("truco", clave(t)).length;
    const hecho = dominados.tiene(clave(t));
    return `<article class="tarjeta truco${hecho ? " dominado" : ""}" id="${esc(t.id)}" data-id="${esc(t.id)}" tabindex="0">
      <div style="display:flex;justify-content:space-between;gap:.5rem;align-items:start">
        <h3 style="margin:0">${esc(t.nombre)}</h3>
        ${hecho ? `<span class="etiqueta verde">✓</span>` : ""}
      </div>
      <p style="margin:.4rem 0 .8rem;color:var(--suave);font-size:.95rem;flex:1">${esc(t.descripcion)}</p>
      ${dominio.html(clave(t))}
      <div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.6rem">
        <span class="etiqueta ambar">${esc((D.niveles.find((n) => n.id === t.nivel) || {}).nombre || t.nivel)}</span>
        ${t.siteswap && animable ? `<span class="etiqueta">▶ animación · ${esc(t.siteswap)}</span>` : ""}
        ${nv ? `<span class="etiqueta coral">🎬 ${nv}</span>` : ""}
      </div>
    </article>`;
  }

  function pintarPestanas() {
    const cuenta = (id) => D.trucos.filter((t) => t.nivel === id).length;
    $("#pestanas").innerHTML = `<button class="pestana" data-f="todos">Todos <small>${D.trucos.length}</small></button>` +
      D.niveles.map((n) => `<button class="pestana" data-f="${n.id}">${esc(n.nombre)} <small>${cuenta(n.id)}</small></button>`).join("") +
      `<button class="pestana" data-f="pendientes">Por mejorar <small>${D.trucos.filter((t) => !dominados.tiene(clave(t))).length}</small></button>`;
    $$("#pestanas .pestana").forEach((b) => {
      b.classList.toggle("activa", b.dataset.f === filtro);
      b.onclick = () => { filtro = b.dataset.f; pintar(); };
    });
  }

  function pintar() {
    pintarPestanas();
    pintarProgreso();
    let html;
    if (filtro === "todos") {
      html = D.niveles.map((n) => `<section class="seccion">
          <header><div><h3 style="font-size:1.45rem">${esc(n.nombre)}</h3><p>${esc(n.texto)}</p></div></header>
          <div class="rejilla rejilla-3">${D.trucos.filter((t) => t.nivel === n.id).map(tarjeta).join("")}</div>
        </section>`).join("");
    } else {
      const lista = filtro === "pendientes" ? D.trucos.filter((t) => !dominados.tiene(clave(t))) : D.trucos.filter((t) => t.nivel === filtro);
      html = `<div class="rejilla rejilla-3">${lista.map(tarjeta).join("")}</div>` || "";
      if (!lista.length) html = `<p class="vacio">¡No te queda ninguno! 🎉</p>`;
    }
    $("#lista-trucos").innerHTML = html;
  }

  /* ---------- Ficha de un truco ---------- */
  function abrirTruco(id) {
    const t = D.trucos.find((x) => x.id === id);
    if (!t) return;
    const conAnim = t.siteswap && animable;
    let anim = null;
    const html = `<div class="${conAnim ? "detalle-truco" : ""}">
        ${conAnim ? `<div>
          <canvas class="lienzo-malabares" style="height:300px" aria-label="Animación"></canvas>
          <div class="botones" style="justify-content:center;margin-top:.4rem">
            <button class="btn btn-suave btn-peque" data-vel="1">Normal</button>
            <button class="btn btn-suave btn-peque" data-vel="0.4">Cámara lenta</button>
          </div>
          <p style="text-align:center;color:var(--suave);font-size:.85rem;margin:.4rem 0 0">Siteswap <b>${esc(t.siteswap)}</b></p>
        </div>` : ""}
        <div>
          <p style="margin:0 0 .4rem"><span class="etiqueta ambar">${esc((D.niveles.find((n) => n.id === t.nivel) || {}).nombre || "")}</span></p>
          <p style="font-size:1.05rem">${esc(t.descripcion)}</p>
          ${t.pasos ? `<h3>Pasos</h3><ol class="lista-pasos" style="margin-bottom:1rem">${t.pasos.map((p) => `<li><span>${esc(p)}</span></li>`).join("")}</ol>` : ""}
          ${t.consejo ? `<p class="aviso">💡 ${esc(t.consejo)}</p>` : ""}
          <h3 style="margin-bottom:.3rem">¿Cuánto lo dominas?</h3>
          <p style="margin:0 0 .5rem;color:var(--suave);font-size:.9rem">0 = nada · 10 = totalmente. Con 8 o más cuenta como dominado.</p>
          ${dominio.html(clave(t), true)}
        </div>
      </div>
      ${htmlBloqueVideos("truco", clave(t))}`;
    if (animPrincipal) animPrincipal.parar();
    const dlg = abrirModal(`${D.emoji} ${esc(t.nombre)}`, html, () => {
      if (anim) anim.parar();
      if (animPrincipal) animPrincipal.iniciar();
      pintar();
    });
    if (conAnim) {
      anim = new AnimacionMalabares($("canvas", dlg), { siteswap: t.siteswap, objeto: D.objeto, inversa: !!t.inversa, giros: t.giros || 1 });
      anim.iniciar();
      $$("[data-vel]", dlg).forEach((b) => b.addEventListener("click", () => { anim.op.velocidad = +b.dataset.vel; }));
    }
    dominio.activar(dlg, (id, n) => { if (n === 10) toast(`¡${t.nombre} al 10! 🎉`); });
    activarBloqueVideos(dlg);
  }

  dominio.activar($("#lista-trucos"), () => pintar());
  $("#lista-trucos").addEventListener("click", (e) => {
    if (e.target.closest(".dominio")) return;
    const t = e.target.closest(".truco");
    if (t) abrirTruco(t.dataset.id);
  });
  $("#lista-trucos").addEventListener("keydown", (e) => {
    const t = e.target.closest(".truco");
    if (e.target.closest(".dominio")) return;
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirTruco(t.dataset.id); }
  });

  /* ---------- Vídeos generales de la disciplina ---------- */
  function pintarVideos() {
    $("#videos-disciplina").innerHTML = htmlBloqueVideos("truco", `${D.id}:`);
    activarBloqueVideos($("#videos-disciplina"));
  }
  document.addEventListener("videos-cambiados", () => { if (!$("#modal[open]")) { pintar(); pintarVideos(); } });

  pintar();
  pintarVideos();
  const ancla = decodeURIComponent(location.hash.slice(1));
  irAlAncla();
  if (D.trucos.some((t) => t.id === ancla)) setTimeout(() => abrirTruco(ancla), 350);
})();
