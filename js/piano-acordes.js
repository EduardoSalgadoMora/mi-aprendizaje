/* Piano: pestañas «Las manos» y «Acordes» (los datos, en data/piano-acordes.js) */
(function () {
  const { $, $$, esc, toast, almacen, dominados, abrirModal } = Guitarra;
  const P = Partitura;
  const SEMITONOS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const leer = (txt) => txt.split(" ").map((x) => {
    const m = x.match(/^([A-G])([#b]?)(\d)$/), alt = { "#": 1, b: -1 }[m[2]] || 0;
    return { letra: m[1], alt, octava: +m[3], midi: 12 * (+m[3] + 1) + SEMITONOS[m[1]] + alt };
  });
  const ACORDES = ACORDES_PIANO.map((a) => ({ ...a, lista: leer(a.notas) }));
  const buscar = (id) => ACORDES.find((a) => a.id === id);
  const clave = (id) => `acorde-piano:${id}`;
  let mano = "dcha", filtro = "blancas";

  const modo = () => almacen.leer("piano-nombres", "letras");
  const nombre = (n) => (modo() === "solfeo" ? P.SOLFEO[n.letra] : n.letra) + (n.alt === 1 ? "♯" : n.alt === -1 ? "♭" : "");
  const chip = (n, txt) => `<i style="background:${P.COLORES[n.letra]};color:${P.TINTA[n.letra] || "#fff"}">${txt || nombre(n)}</i>`;

  /* ---------- Teclado pequeño con los dedos puestos ---------- */
  function mini(notas, dedos) {
    // empieza en Do o en Fa, lo que deje el acorde dentro de nueve teclas blancas
    const base = notas[0].midi >= 65 ? 65 : 60;
    const A = 24, H = 92, blancas = [], negras = [];
    for (let m = base; blancas.length < 9; m++) {
      if ([1, 3, 6, 8, 10].includes(m % 12)) negras.push({ m, x: blancas.length * A - 7.5 });
      else blancas.push({ m, x: blancas.length * A });
    }
    const punto = (m, x, y) => {
      const i = notas.findIndex((n) => n.midi === m);
      if (i < 0) return "";
      const n = notas[i];
      return `<circle cx="${x}" cy="${y}" r="10.5" fill="${P.COLORES[n.letra]}" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${y + 5.5}" fill="${P.TINTA[n.letra] || "#fff"}">${dedos[i]}</text>`;
    };
    return `<svg class="mini-teclado" viewBox="-1 -1 ${9 * A + 2} ${H + 2}" role="img" aria-label="${notas.map((n, i) => `${nombre(n)} con el dedo ${dedos[i]}`).join(", ")}">
      ${blancas.map((b) => `<rect x="${b.x}" y="0" width="${A}" height="${H}" rx="3" fill="#fff" stroke="#bdb2a2"/>`).join("")}
      ${negras.map((b) => `<rect x="${b.x}" y="0" width="15" height="56" rx="2.5" fill="#221b30"/>`).join("")}
      ${blancas.map((b) => punto(b.m, b.x + A / 2, 76)).join("")}${negras.map((b) => punto(b.m, b.x + 7.5, 43)).join("")}
    </svg>`;
  }

  /* ---------- Sonido ---------- */
  let turnos = [];
  const parar = () => { turnos.forEach(clearTimeout); turnos = []; $$(".rueda .on").forEach((x) => x.classList.remove("on")); $$("[data-rueda]").forEach((b) => { b.textContent = "▶ Escuchar"; }); };
  const baja = () => (mano === "izda" ? -12 : 0);   // la izquierda toca una octava más grave
  const juntas = (notas) => notas.forEach((n) => Sonido.tocarPiano(n.midi + baja(), 1.6, 0.5));
  const sueltas = (midis, ms = 450) => midis.forEach((m, i) => turnos.push(setTimeout(() => Sonido.tocarPiano(m, 0.6), i * ms)));

  /* ---------- Pestaña «Las manos» ---------- */
  function dibujoManos() {
    const A = 50, TINTA = "#221b30", PIEL = "#f4cba8", BORDE = "#b9805a";
    let teclas = "";
    for (let i = 0; i < 12; i++) teclas += `<rect x="${i * A}" y="0" width="${A}" height="190" rx="5" fill="#fff" stroke="#bdb2a2" stroke-width="1.5"/>`;
    [1, 2, 4, 5, 6, 8, 9, 11].forEach((i) => { teclas += `<rect x="${i * A - 15}" y="0" width="30" height="100" rx="4" fill="${TINTA}"/>`; });
    // mano derecha; la izquierda es su reflejo
    const dedos = ["M436 322 Q392 268 376 176", "M434 268 Q424 205 425 142", "M466 262 Q474 195 475 130", "M498 266 Q520 200 525 138", "M528 284 Q566 230 575 162"];
    const palma = "M424 262 Q480 236 540 272 Q556 316 528 352 L526 400 L448 400 L444 356 Q414 320 424 262 Z";
    const mano = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${dedos.map((d) => `<path d="${d}" stroke="${BORDE}" stroke-width="35"/>`).join("")}<path d="${palma}" fill="${BORDE}" stroke="${BORDE}" stroke-width="5"/>
      ${dedos.map((d) => `<path d="${d}" stroke="${PIEL}" stroke-width="30"/>`).join("")}<path d="${palma}" fill="${PIEL}"/></g>`;
    const ys = [176, 142, 130, 138, 162], letras = "CDEFG";
    const num = (x, y, l, d) => `<circle cx="${x}" cy="${y}" r="15.5" fill="${P.COLORES[l]}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 7}" fill="${P.TINTA[l] || "#fff"}" font-size="20">${d}</text>`;
    const nom = (i, l) => `<text x="${i * A + 25}" y="-9" fill="${TINTA}" font-size="17">${modo() === "solfeo" ? P.SOLFEO[l] : l}</text>`;
    return `<svg class="dibujo-manos" viewBox="-2 -30 604 432" role="img" aria-label="Las dos manos sobre el teclado. Izquierda: meñique en Do y pulgar en Sol. Derecha: pulgar en el Do central y meñique en Sol.">
      ${teclas}<rect x="350" y="0" width="50" height="6" fill="${TINTA}"/>
      <g transform="translate(600 0) scale(-1 1)">${mano}</g>${mano}
      ${[...letras].map((l, i) => nom(i, l) + nom(i + 7, l) + num(i * A + 25, ys[4 - i], l, 5 - i) + num((i + 7) * A + 25, ys[i], l, i + 1)).join("")}
      <text x="112" y="376" fill="${TINTA}" font-size="15">Izquierda</text><text x="488" y="376" fill="${TINTA}" font-size="15">Derecha</text>
    </svg>`;
  }
  const perfil = (bien) => `<svg class="perfil-mano" viewBox="0 0 240 130" role="img" aria-label="${bien ? "Bien: muñeca a la altura del teclado y dedos redondeados" : "Mal: muñeca hundida y dedos estirados"}">
      <rect x="128" y="100" width="110" height="24" rx="4" fill="#fff" stroke="#bdb2a2" stroke-width="2"/>
      ${[["#b9805a", 27], ["#f4cba8", 22]].map(([c, w]) => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">
        <path d="${bien ? "M8 66 L92 62 L134 46" : "M8 74 L92 108 L138 78"}" stroke-width="${w + 7}"/><path d="${bien ? "M134 46 Q186 38 184 88" : "M138 78 L206 88"}" stroke-width="${w - 4}"/></g>`).join("")}
    </svg>`;
  const ESCALA = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"].map((x) => leer(x)[0]);
  const filaEscala = (titulo, dedos, paso) => `<div class="fila-escala"><b>${titulo}</b><div class="notas-usadas">${ESCALA.map((n, i) =>
    `<span class="${i === paso ? "paso" : ""}"><em>${dedos[i]}</em>${chip(n)}</span>`).join("")}</div></div>`;

  function pintarManos() {
    $("#panel-manos").innerHTML = `
      <section class="seccion tarjeta">
        <h2>Dónde va cada dedo</h2>
        <p>Los dedos se numeran igual en las dos manos: <b>1 es el pulgar</b> y 5 el meñique. Esta es la posición de Do, la de partida. La raya negra marca el Do central.</p>
        ${dibujoManos()}
        <div class="botones"><button type="button" class="btn btn-ambar btn-peque" data-sonar="dcha">▶ Derecha: 1 2 3 4 5</button>
        <button type="button" class="btn btn-suave btn-peque" data-sonar="izda">▶ Izquierda: 5 4 3 2 1</button></div>
      </section>
      <section class="seccion tarjeta">
        <h2>Cómo colocar las manos</h2>
        <div class="perfiles"><figure>${perfil(true)}<figcaption><b style="color:var(--verde)">✓ Así sí.</b> Muñeca a la altura de las teclas y dedos redondeados.</figcaption></figure>
        <figure>${perfil(false)}<figcaption><b style="color:var(--coral)">✗ Así no.</b> Muñeca hundida y dedos estirados.</figcaption></figure></div>
        <ul class="consejos-lista">
          <li><b>Siéntate</b> frente al centro del teclado, en la mitad delantera de la banqueta y con los pies en el suelo.</li>
          <li><b>Altura:</b> los antebrazos quedan más o menos horizontales, a la altura de las teclas.</li>
          <li><b>Mano redonda,</b> como si sujetaras una pelota pequeña. Tocas con la yema, cerca de la punta.</li>
          <li><b>El pulgar</b> se apoya de lado, no plano.</li>
          <li><b>Todo suelto:</b> hombros bajos y muñeca blanda. Si algo duele o se carga, para y descansa.</li>
        </ul>
      </section>
      <section class="seccion tarjeta">
        <h2>Cuando se acaban los dedos</h2>
        <p>Para tocar las ocho notas seguidas hay que cruzar. El círculo marca dónde.</p>
        ${filaEscala("Derecha", [1, 2, 3, 1, 2, 3, 4, 5], 3)}
        <p class="pie-escala">Después del 3, el <b>pulgar pasa por debajo</b> y cae en el Fa.</p>
        ${filaEscala("Izquierda", [5, 4, 3, 2, 1, 3, 2, 1], 5)}
        <p class="pie-escala">Después del pulgar, el <b>dedo 3 pasa por encima</b> y cae en el La.</p>
        <button type="button" class="btn btn-ambar btn-peque" data-sonar="escala">▶ Escuchar la escala</button>
      </section>`;
  }
  $("#panel-manos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sonar]");
    if (!b) return;
    parar();
    const m = ESCALA.map((n) => n.midi);
    sueltas(b.dataset.sonar === "escala" ? m : m.slice(0, 5).map((x) => x - (b.dataset.sonar === "izda" ? 12 : 0)));
  });

  /* ---------- Pestaña «Acordes» ---------- */
  const dedosDe = (a, m = mano) => a[m].split(" ");
  const chips = (notas) => `<div class="notas-usadas">${notas.map((n) => chip(n)).join("")}</div>`;
  const tarjeta = (a) => `<article class="acorde acorde-piano${dominados.tiene(clave(a.id)) ? " dominado" : ""}" data-id="${a.id}" tabindex="0" role="button" aria-label="${esc(a.nombre)}">
      <div class="simbolo">${a.id}</div><div class="nombre">${esc(a.nombre)}</div>${mini(a.lista, dedosDe(a))}${chips(a.lista)}</article>`;
  const botonesMano = () => `<div class="pestanas" role="group" aria-label="Mano">${[["izda", "Mano izquierda"], ["dcha", "Mano derecha"]].map(([m, t]) =>
    `<button type="button" class="pestana${m === mano ? " activa" : ""}" data-mano="${m}" aria-pressed="${m === mano}">${t}</button>`).join("")}</div>`;

  function pintarAcordes() {
    parar();
    const nivel = NIVELES_ACORDES_PIANO.find((n) => n.id === filtro);
    $("#panel-acordes").innerHTML = `
      <section class="seccion tarjeta">
        <h2>Qué es un acorde</h2>
        <p>Varias notas que suenan <b>a la vez</b>. Casi todos se montan igual: pon un dedo en la nota que le da nombre, salta una tecla blanca, pon otro, salta otra y pon el tercero.</p>
        <ul class="consejos-lista">
          <li><b>Mayor</b> (C, F, G) suena alegre y <b>menor</b> (Am, Dm, Em, con una «m») suena triste. Solo cambia la nota del medio, que en el menor está una tecla más abajo, contando las negras.</li>
          <li><b>Los dedos:</b> 1, 3 y 5 en la derecha; 5, 3 y 1 en la izquierda. El 2 y el 4 se quedan en el aire, relajados.</li>
          <li><b>Lo habitual</b> es hacer los acordes con la izquierda y la melodía con la derecha.</li>
        </ul>
        <p style="margin:1rem 0 0">C = Do · D = Re · E = Mi · F = Fa · G = Sol · A = La · B = Si</p>
      </section>
      <section class="seccion">
        <header><div><h2>Acordes</h2><p>El número es el dedo. Toca uno para oírlo y verlo en grande.</p></div>${botonesMano()}</header>
        <div class="pestanas" role="group" aria-label="Nivel">${NIVELES_ACORDES_PIANO.map((n) => `<button type="button" class="pestana${n.id === filtro ? " activa" : ""}" data-nivel="${n.id}" aria-pressed="${n.id === filtro}">${esc(n.corto)} <small>${ACORDES.filter((a) => a.nivel === n.id).length}</small></button>`).join("")}</div>
        <p><b>${esc(nivel.nombre)}.</b> ${esc(nivel.texto)}</p>
        <div class="rejilla rejilla-acordes">${ACORDES.filter((a) => a.nivel === filtro).map(tarjeta).join("")}</div>
      </section>
      <section class="seccion tarjeta">
        <h2>Practica los cambios</h2>
        <p>Cuenta hasta cuatro en cada acorde y cambia sin pararte. Empieza muy despacio.</p>
        ${RUEDAS_PIANO.map((r, i) => `<div class="rueda" data-i="${i}"><b>${esc(r.nombre)}</b><div>${r.acordes.split(" ").map((id) => `<button type="button" class="paso-rueda" data-id="${id}">${id}</button>`).join("")}</div>
          <button type="button" class="btn btn-ambar btn-peque" data-rueda="${i}">▶ Escuchar</button></div>`).join("")}
      </section>
      <section class="seccion tarjeta">
        <h2>El mismo acorde, en otro orden</h2>
        <p>Do, Mi y Sol forman Do mayor en cualquier orden. Cambiarlo se llama <b>inversión</b> y sirve para no dar saltos grandes al pasar de un acorde a otro.</p>
        <div class="rejilla rejilla-acordes">${INVERSIONES_PIANO.map((v, i) => `<article class="acorde acorde-piano" data-inv="${i}" tabindex="0" role="button" aria-label="Do mayor, ${esc(v.nombre)}"><div class="nombre">${esc(v.nombre)}</div>${mini(leer(v.notas), dedosDe(v))}${chips(leer(v.notas))}</article>`).join("")}</div>
      </section>`;
  }

  function abrir(a) {
    parar(); juntas(a.lista);
    const bloque = (m, t) => `<div><h3 style="font-size:1.05rem;margin:0 0 .3rem">${t}</h3>${mini(a.lista, dedosDe(a, m))}</div>`;
    const si = dominados.tiene(clave(a.id));
    const dlg = abrirModal(`${a.id} <small style="font-weight:400;color:var(--suave);font-size:.6em">${esc(a.nombre)} · piano</small>`,
      `<div class="rejilla dos-manos">${bloque("izda", "Mano izquierda")}${bloque("dcha", "Mano derecha")}</div>
       <div style="margin:1rem 0">${chips(a.lista)}</div><p style="font-size:1.05rem">${esc(a.consejo)} <span style="color:var(--suave)">La izquierda suele tocarlo una octava más abajo.</span></p>
       <div class="botones"><button class="btn btn-ambar" data-juntas>🔊 Escuchar</button><button class="btn btn-suave" data-sueltas>Nota a nota</button>
       <button class="btn ${si ? "btn-verde" : "btn-suave"}" data-dominar>${si ? "✓ Lo domino" : "Marcar como dominado"}</button></div>`, pintarAcordes);
    $("[data-juntas]", dlg).onclick = () => { parar(); juntas(a.lista); };
    $("[data-sueltas]", dlg).onclick = () => { parar(); sueltas(a.lista.map((n) => n.midi + baja())); };
    $("[data-dominar]", dlg).onclick = (e) => {
      const ya = dominados.alternar(clave(a.id));
      e.currentTarget.className = "btn " + (ya ? "btn-verde" : "btn-suave");
      e.currentTarget.textContent = ya ? "✓ Lo domino" : "Marcar como dominado";
      if (ya) toast(`¡${a.id} dominado! 🎉`);
    };
  }

  function rueda(i) {
    const fila = $(`.rueda[data-i="${i}"]`), pasos = $$(".paso-rueda", fila), T = 750;
    $("[data-rueda]", fila).textContent = "■ Parar";
    pasos.forEach((b, k) => [0, 1, 2, 3].forEach((t) => turnos.push(setTimeout(() => {
      if (!t) { pasos.forEach((x) => x.classList.remove("on")); b.classList.add("on"); }
      buscar(b.dataset.id).lista.forEach((n) => Sonido.tocarPiano(n.midi + baja(), 0.5, t ? 0.3 : 0.5));
    }, (k * 4 + t) * T))));
    turnos.push(setTimeout(parar, pasos.length * 4 * T));
  }

  const panel = $("#panel-acordes");
  panel.addEventListener("click", (e) => {
    const q = (s) => e.target.closest(s);
    let b;
    if ((b = q("[data-mano]"))) { mano = b.dataset.mano; pintarAcordes(); $(`[data-mano="${mano}"]`, panel).focus(); }
    else if ((b = q("[data-nivel]"))) { filtro = b.dataset.nivel; pintarAcordes(); $(`[data-nivel="${filtro}"]`, panel).focus(); }
    else if ((b = q("[data-rueda]"))) { const suena = b.textContent.startsWith("■"); parar(); if (!suena) rueda(+b.dataset.rueda); }
    else if ((b = q("[data-inv]"))) { parar(); juntas(leer(INVERSIONES_PIANO[+b.dataset.inv].notas)); }
    else if ((b = q("[data-id]"))) abrir(buscar(b.dataset.id));
  });
  panel.addEventListener("keydown", (e) => {
    const t = e.target.closest(".acorde-piano");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); t.click(); }
  });

  /* ---------- Cambio de pestaña: #canciones, #manos y #acordes ---------- */
  function mostrarPestana() {
    parar();
    const h = location.hash.slice(1), cual = ["manos", "acordes"].includes(h) ? h : "canciones";
    ["canciones", "manos", "acordes"].forEach((id) => { $(`#panel-${id}`).hidden = id !== cual; });
    $$("#pestanas-piano a").forEach((a) => {
      const si = a.hash === `#${cual}`;
      a.classList.toggle("activa", si);
      if (si) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  // al cambiar entre C D E y Do Re Mi, piano.js ya ha guardado la elección
  $$("[data-modo]").forEach((b) => b.addEventListener("click", () => { pintarManos(); pintarAcordes(); }));
  window.addEventListener("hashchange", mostrarPestana);
  window.addEventListener("pagehide", parar);
  pintarManos(); pintarAcordes(); mostrarPestana();
})();
