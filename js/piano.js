/* Página de piano: teclado de colores y canciones con partitura */
(function () {
  const { $, $$, esc, toast, almacen, dominio, videos, htmlBloqueVideos, activarBloqueVideos } = Guitarra;
  const P = Partitura;
  const clave = (c) => `piano:${c.id}`;
  const CANCIONES = CANCIONES_PIANO.map((c) => {
    const frases = c.frases.map((f) => ({ ...P.leerFrase(f), parte: f.parte }));
    return { ...c, frases, notas: frases.flatMap((f) => f.notas) };
  });
  const TIPOS = { todas: "Todas", clasica: "Clásica", mundo: "Del mundo", infantil: "Infantiles", villancico: "Villancicos" };
  let tipo = "todas";
  let modo = almacen.leer("piano-nombres", "letras");
  let actual = null;
  let sonando = null; // { t: temporizador }

  /* ---------- Teclado (de Sol3 a Sol5) ---------- */
  const BLANCAS = { 0: "C", 2: "D", 4: "E", 5: "F", 7: "G", 9: "A", 11: "B" };
  // Una canción más aguda alarga el teclado hasta su última nota
  function pintarTeclado() {
    const TECLAS = [], fin = Math.max(79, ...(actual ? actual.notas.map((n) => n.midi || 0) : []));
    for (let m = 55; m <= fin; m++) TECLAS.push(m);
    $("#teclado").classList.toggle("largo", fin > 79);
    const blancas = TECLAS.filter((m) => BLANCAS[m % 12]);
    const ancho = 100 / blancas.length;
    let k = 0;
    $("#teclado").innerHTML = TECLAS.map((m) => {
      const l = BLANCAS[m % 12];
      if (!l) return `<button type="button" class="tecla negra" data-midi="${m}" aria-label="Tecla negra" style="left:${k * ancho - ancho * 0.3}%;width:${ancho * 0.6}%"></button>`;
      const n = { letra: l, octava: Math.floor(m / 12) - 1 };
      return `<button type="button" class="tecla blanca${m === 60 ? " central" : ""}" data-midi="${m}" aria-label="${P.nombre(n, "solfeo")}" style="left:${k++ * ancho}%;width:${ancho}%;--c:${P.COLORES[l]};--t:${P.TINTA[l] || "#fff"}"><b>${modo === "solfeo" ? P.SOLFEO[l] : l}</b></button>`;
    }).join("");
  }
  function encender(midi, dedo) {
    $$("#teclado .on").forEach((t) => { t.classList.remove("on"); t.removeAttribute("data-dedo"); });
    const t = midi && $(`#teclado [data-midi="${midi}"]`);
    if (t) { t.classList.add("on"); if (dedo) t.dataset.dedo = dedo; }
  }
  let apagar = null;
  $("#teclado").addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".tecla");
    if (!t) return;
    Sonido.tocarPiano(+t.dataset.midi, 1.2);
    encender(+t.dataset.midi);
    clearTimeout(apagar); apagar = setTimeout(() => { if (!sonando) encender(null); }, 350);
  });
  // con el teclado del ordenador (Intro o espacio) no hay pointerdown
  $("#teclado").addEventListener("click", (e) => {
    const t = e.target.closest(".tecla");
    if (t && e.detail === 0) Sonido.tocarPiano(+t.dataset.midi, 1.2);
  });

  function pintarModo() {
    $$("[data-modo]").forEach((b) => { b.classList.toggle("activa", b.dataset.modo === modo); b.setAttribute("aria-pressed", b.dataset.modo === modo); });
  }
  $$("[data-modo]").forEach((b) => b.addEventListener("click", () => {
    modo = b.dataset.modo;
    almacen.guardar("piano-nombres", modo);
    pintarModo(); pintarTeclado();
    if (actual) { parar(); pintarHoja(); }
  }));

  /* ---------- Lista de canciones ---------- */
  function pintarLista() {
    $("#filtro").innerHTML = Object.entries(TIPOS).map(([id, t]) => `<button type="button" class="pestana${id === tipo ? " activa" : ""}" data-tipo="${id}" aria-pressed="${id === tipo}">${t}</button>`).join("");
    const visibles = CANCIONES.filter((c) => tipo === "todas" || c.tipo === tipo);
    $("#lista").innerHTML = NIVELES_PIANO.filter((n) => visibles.some((c) => c.nivel === n.id)).map((n) => `<section class="seccion">
        <header><div><h3 style="font-size:1.45rem">${esc(n.nombre)}</h3><p>${esc(n.texto)}</p></div></header>
        <div class="rejilla rejilla-3">${visibles.filter((c) => c.nivel === n.id).map((c) => {
          const nv = videos.de("piano", c.id).length;
          const usadas = [...P.LETRAS].filter((l) => c.notas.some((x) => x.letra === l));
          return `<article class="tarjeta truco" data-id="${c.id}">
            <h3 style="margin:0"><a href="#${c.id}" style="color:inherit;text-decoration:none">${esc(c.titulo)}</a></h3>
            <p style="margin:.3rem 0 .7rem;color:var(--suave);font-size:.95rem;flex:1">${esc(c.autor)}</p>
            <div class="notas-usadas" style="margin-bottom:.8rem">${usadas.map((l) => `<i style="background:${P.COLORES[l]};color:${P.TINTA[l] || "#fff"}">${modo === "solfeo" ? P.SOLFEO[l] : l}</i>`).join("")}</div>
            ${dominio.html(clave(c))}
            ${nv ? `<div style="margin-top:.6rem"><span class="etiqueta coral">🎬 ${nv}</span></div>` : ""}
          </article>`;
        }).join("")}</div>
      </section>`).join("");
  }
  $("#filtro").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tipo]");
    if (!b) return;
    tipo = b.dataset.tipo;
    pintarLista();
    $(`#filtro [data-tipo="${tipo}"]`).focus();
  });
  dominio.activar($("#lista"));
  $("#lista").addEventListener("click", (e) => {
    if (e.target.closest(".dominio, a")) return;
    const t = e.target.closest(".truco");
    if (t) location.hash = t.dataset.id;
  });

  /* ---------- Hoja de una canción ---------- */
  function pintarHoja() {
    let desde = 0;
    $("#hoja").innerHTML = `<header><h2>${esc(actual.titulo)}</h2><p>${esc(actual.autor)}</p></header>
      <div class="frases">${actual.frases.map((f, i) => {
        const h = P.svg(f, { modo, compas: i === 0 ? actual.compas : null, desde });
        desde += f.notas.length;
        return (actual.frases[i].parte ? `<h3 class="parte">${esc(actual.frases[i].parte)}</h3>` : "") + h;
      }).join("")}</div>`;
  }
  function mostrar() {
    parar();
    const id = decodeURIComponent(location.hash.slice(1));
    actual = CANCIONES.find((c) => c.id === id) || null;
    pintarTeclado();
    $("#zona-piano").classList.toggle("fija", !!actual);
    $("#zona-piano").style.top = `${$(".cabecera").offsetHeight + 6}px`;
    $("#vista-lista").hidden = !!actual;
    $("#vista-cancion").hidden = !actual;
    if (!actual) { document.title = "Piano · Mi aprendizaje"; pintarLista(); return; }
    document.title = `${actual.titulo} · Mi aprendizaje`;
    pintarHoja();
    document.fonts.load("700 45px Fredoka").catch(() => {});   // para que Ctrl+P también la tenga lista
    $("#consejo").textContent = `💡 ${actual.consejo}`;
    $("#dominio-cancion").innerHTML = dominio.html(clave(actual), true);
    pintarVideos();
    pintarVelocidad();
    // al entrar en una canción, dejar la hoja justo bajo el teclado fijo
    const y = $("#zona-piano").parentElement.getBoundingClientRect().top + scrollY - $(".cabecera").offsetHeight;
    scrollTo({ top: y, behavior: "instant" });
  }
  function pintarVideos() {
    $("#videos-cancion").innerHTML = htmlBloqueVideos("piano", actual.id);
    activarBloqueVideos($("#videos-cancion"));
  }
  dominio.activar($("#dominio-cancion"), (id, n) => { if (n === 10) toast(`¡${actual.titulo} al 10! 🎉`); });
  document.addEventListener("videos-cambiados", () => { if (actual) pintarVideos(); });
  window.addEventListener("hashchange", mostrar);

  /* ---------- Escuchar ---------- */
  const velocidad = () => +$("#velocidad").value / 100;
  function pintarVelocidad() { $("#velocidad-txt").textContent = `${$("#velocidad").value}%`; }
  $("#velocidad").addEventListener("input", pintarVelocidad);

  function marcar(i) {
    $$("#hoja .pt-nota.on").forEach((g) => g.classList.remove("on"));
    const g = i >= 0 && $(`#hoja .pt-nota[data-i="${i}"]`);
    if (!g) return;
    g.classList.add("on");
    // solo desplaza si la frase no se ve entera
    const r = g.closest("svg").getBoundingClientRect(), tapa = $("#zona-piano").getBoundingClientRect().bottom;
    if (r.bottom > innerHeight || r.top < tapa) scrollBy({ top: r.top - tapa - 12, behavior: "smooth" });
  }
  function parar() {
    if (sonando) clearTimeout(sonando.t);
    sonando = null;
    $("#escuchar").textContent = "▶ Escuchar";
    marcar(-1); encender(null);
  }
  function escuchar(desde) {
    parar();
    sonando = {};
    $("#escuchar").textContent = "■ Parar";
    let i = desde, cuando = performance.now();
    const paso = () => {
      const n = actual.notas[i];
      if (!n) { parar(); return; }
      const negra = 60 / (actual.bpm * velocidad()), seg = n.dur * negra;
      if (!n.silencio && !n.ligada) {
        let dur = n.dur;                                        // las notas ligadas suenan como una sola
        for (let k = i; actual.notas[k].liga && actual.notas[k + 1]; k++) dur += actual.notas[k + 1].dur;
        Sonido.tocarPiano(n.midi, dur * negra);
      }
      marcar(i);
      if (!n.ligada) encender(n.midi, n.dedo);
      // un parpadeo antes de la siguiente, para distinguir dos notas iguales seguidas
      if (!n.liga) setTimeout(() => { if (sonando) encender(null); }, seg * 850);
      i++; cuando += seg * 1000;
      sonando.t = setTimeout(paso, Math.max(0, cuando - performance.now()));
    };
    paso();
  }
  $("#escuchar").addEventListener("click", () => (sonando ? parar() : escuchar(0)));
  $("#hoja").addEventListener("click", (e) => {
    const g = e.target.closest(".pt-nota");
    if (!g) return;
    const i = +g.dataset.i;
    if (sonando) { escuchar(i); return; }
    const n = actual.notas[i];
    Sonido.tocarPiano(n.midi, 1);
    marcar(i); encender(n.midi, n.dedo);
  });
  // La ficha se prepara aparte (js/ficha-piano.js) y solo se ve al imprimir
  const FUENTES = ["400 18px Fredoka", "700 45px Fredoka"];
  const prepararFicha = () => { $("#ficha").innerHTML = actual ? FichaPiano.paginas(actual).join("") : ""; };
  window.addEventListener("beforeprint", prepararFicha);
  $("#imprimir").addEventListener("click", async () => {
    parar(); prepararFicha();
    await Promise.race([Promise.all(FUENTES.map((f) => document.fonts.load(f, "aA♯"))), new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
    print();
  });
  window.addEventListener("pagehide", parar);

  pintarModo();
  pintarTeclado();
  // la cabecera se pinta en DOMContentLoaded: esperar para calcular bien el desplazamiento
  document.addEventListener("DOMContentLoaded", mostrar);
})();
