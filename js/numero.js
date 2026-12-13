/* Mi número: montar una rutina de circo por secciones, con línea de tiempo y aplausos */
(function () {
  const { $, $$, esc, toast, almacen, dominio, buscarTruco } = Guitarra;
  const COLORES = ["#df5b3f", "#2b8c80", "#6c4fa3", "#3d7dd8", "#c2407a", "#7a9a2e", "#b8742a"];
  const uid = () => Math.random().toString(36).slice(2, 9);
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  const leerMmss = (txt) => {
    const m = String(txt).trim().match(/^(\d+)(?::(\d{1,2}))?$/);
    return m ? (+m[1]) * (m[2] !== undefined ? 60 : 1) + (m[2] !== undefined ? +m[2] : 0) : null;
  };

  /* ---------- Datos ---------- */
  function nuevoNumero(nombre) {
    return {
      id: uid(), nombre: nombre || "Mi número", objetivo: 180,
      secciones: [
        { id: uid(), nombre: "Entrada", aplauso: 0, bloques: [{ id: uid(), texto: "Entrar, mirar al público y saludar", seg: 10 }] },
        { id: uid(), nombre: "Primer momento", aplauso: 5, bloques: [] },
        { id: uid(), nombre: "Final", aplauso: 8, bloques: [{ id: uid(), texto: "Pose final y saludo", seg: 6 }] }
      ]
    };
  }
  let numeros = almacen.leer("numeros", []);
  if (!numeros.length) numeros = [nuevoNumero("Mi primer número")];
  let actualId = almacen.leer("numero-actual", numeros[0].id);
  const N = () => numeros.find((n) => n.id === actualId) || numeros[0];
  const guardar = () => { almacen.guardar("numeros", numeros); almacen.guardar("numero-actual", N().id); };

  const segSeccion = (s) => s.bloques.reduce((a, b) => a + (+b.seg || 0), 0) + (+s.aplauso || 0);
  const total = (n) => n.secciones.reduce((a, s) => a + segSeccion(s), 0);

  function infoBloque(b) {
    if (b.ref) {
      const [d, t] = buscarTruco(b.ref);
      if (d && t) return { nombre: t.nombre, sub: `${d.emoji} ${d.nombre}`, nivel: dominio.de(b.ref), href: `${d.id}.html#${t.id}` };
    }
    return { nombre: b.texto || "Momento", sub: "✨ Momento libre", nivel: null };
  }

  // la rutina «aplanada» en tramos para la línea de tiempo y el ensayo
  function tramos(n) {
    const l = [];
    let t = 0;
    n.secciones.forEach((s, i) => {
      s.bloques.forEach((b) => { const seg = +b.seg || 0; if (seg > 0) { l.push({ tipo: "bloque", s, i, b, ini: t, seg }); t += seg; } });
      if (+s.aplauso > 0) { l.push({ tipo: "aplauso", s, i, ini: t, seg: +s.aplauso }); t += +s.aplauso; }
    });
    return l;
  }

  /* ---------- Pintar ---------- */
  function pintarSelector() {
    $("#selector-numero").innerHTML = numeros.map((n) => `<option value="${n.id}"${n.id === N().id ? " selected" : ""}>${esc(n.nombre)}</option>`).join("");
  }

  function pintarResumen() {
    const n = N(), tot = total(n), dif = tot - n.objetivo;
    const trucos = n.secciones.flatMap((s) => s.bloques.filter((b) => b.ref));
    const flojos = trucos.filter((b) => dominio.de(b.ref) < 6).length;
    $("#resumen").innerHTML = `<div class="total-numero">
        <span><b>${mmss(tot)}</b> duración</span>
        <span>Objetivo <input id="objetivo" type="text" value="${mmss(n.objetivo)}" style="width:80px" aria-label="Duración objetivo (minutos:segundos)"></span>
        <span style="font-weight:800;color:${Math.abs(dif) <= 10 ? "var(--verde)" : dif > 0 ? "var(--coral)" : "var(--suave)"}">
          ${Math.abs(dif) <= 10 ? "✓ ¡Justo de tiempo!" : dif > 0 ? `Te pasas ${mmss(dif)}` : `Te faltan ${mmss(-dif)}`}</span>
        <span style="color:var(--suave);font-weight:700">${n.secciones.length} secciones · ${trucos.length} trucos${flojos ? ` · <span style="color:var(--coral)">⚠ ${flojos} con dominio bajo (menos de 6)</span>` : ""}</span>
      </div>`;
    $("#objetivo").addEventListener("change", (e) => {
      const v = leerMmss(e.target.value);
      if (v === null || v <= 0) { toast("Escribe el tiempo como 3:30"); e.target.value = mmss(n.objetivo); return; }
      n.objetivo = v; guardar(); pintar();
    });
  }

  function pintarLinea() {
    const n = N(), tot = total(n), l = tramos(n);
    const escala = Math.max(tot, n.objetivo, 1);
    const ancho = (s) => `${(s / escala) * 100}%`;
    $("#linea").innerHTML = `<div class="linea-tiempo" id="barra-tiempo">
        ${l.map((x, k) => x.tipo === "aplauso"
          ? `<div class="bl aplauso" data-k="${k}" style="width:${ancho(x.seg)}" title="Aplauso · ${x.seg} s">👏</div>`
          : `<div class="bl" data-k="${k}" data-bloque="${x.b.id}" style="width:${ancho(x.seg)};background:${COLORES[x.i % COLORES.length]}" title="${esc(infoBloque(x.b).nombre)} · ${x.seg} s"><span>${esc(infoBloque(x.b).nombre)}</span></div>`).join("")}
        ${n.objetivo < escala ? `<div class="objetivo" style="left:${ancho(n.objetivo)}" title="Objetivo ${mmss(n.objetivo)}"></div>` : ""}
        <div class="cabezal" id="cabezal" style="display:none"></div>
      </div>
      <div class="regla">${Array.from({ length: Math.floor(escala / 30) + 1 }, (_, i) => i * 30)
        .filter((s) => s <= escala).map((s) => `<span style="left:${ancho(s)}">${mmss(s)}</span>`).join("")}</div>
      <div class="leyenda-secciones">${n.secciones.map((s, i) =>
        `<span><i style="background:${COLORES[i % COLORES.length]}"></i>${esc(s.nombre)} · ${mmss(segSeccion(s))}</span>`).join("")}
        <span><i style="background:#f6d48b"></i>👏 Aplauso</span>
        ${n.objetivo < escala ? `<span>┆ Objetivo</span>` : ""}</div>`;
    $$("#barra-tiempo .bl[data-bloque]").forEach((el) => el.addEventListener("click", () => {
      const fila = document.querySelector(`.bloque-numero[data-id="${el.dataset.bloque}"]`);
      if (fila) { fila.scrollIntoView({ behavior: "smooth", block: "center" }); fila.classList.add("actual"); setTimeout(() => fila.classList.remove("actual"), 1500); }
    }));
  }

  function opcionesTrucos() {
    return (window.DISCIPLINAS || []).map((d) => `<optgroup label="${d.emoji} ${esc(d.nombre)}">${d.trucos.map((t) => {
      const v = dominio.de(`${d.id}:${t.id}`);
      return `<option value="${d.id}:${t.id}">${esc(t.nombre)} · dominio ${v}/10</option>`;
    }).join("")}</optgroup>`).join("");
  }

  function pintarSecciones() {
    const n = N();
    $("#secciones").innerHTML = n.secciones.map((s, i) => `
      <section class="tarjeta seccion-numero" data-sec="${s.id}" style="border-left-color:${COLORES[i % COLORES.length]};margin-bottom:1rem">
        <div class="cab-sec">
          <input type="text" data-campo="nombre-sec" value="${esc(s.nombre)}" aria-label="Nombre de la sección">
          <span style="font-weight:800;color:var(--suave)">${mmss(segSeccion(s))}</span>
          <button class="btn-icono" data-acc="sec-subir" ${i === 0 ? "disabled" : ""} title="Subir sección">↑</button>
          <button class="btn-icono" data-acc="sec-bajar" ${i === n.secciones.length - 1 ? "disabled" : ""} title="Bajar sección">↓</button>
          <button class="btn-icono peligro" data-acc="sec-borrar" title="Borrar sección" style="width:auto;padding:0 .6rem;font-weight:800;font-size:.8rem">Borrar</button>
        </div>
        ${s.bloques.length ? "" : `<p class="vacio" style="margin:.2rem 0 .6rem">Aún no hay nada en esta sección. Añade un truco o un momento.</p>`}
        ${s.bloques.map((b, j) => {
          const info = infoBloque(b);
          return `<div class="bloque-numero" data-id="${b.id}">
            <div class="nombre">${b.ref ? `<a href="${info.href}" style="color:inherit">${esc(info.nombre)}</a>` : `<input type="text" data-campo="texto" value="${esc(b.texto)}" aria-label="Texto del momento" style="width:100%">`}<small>${esc(info.sub)}</small></div>
            ${info.nivel !== null ? `<span class="mini-dominio" style="background:${dominio.color(info.nivel)}" title="Dominio de este truco">${info.nivel < 6 ? "⚠ " : ""}${info.nivel}/10</span>` : ""}
            <label style="display:flex;align-items:center;gap:.3rem;font-weight:700;font-size:.9rem">
              <input class="seg-input" type="number" min="1" max="600" step="5" data-campo="seg" value="${+b.seg || 0}"> s</label>
            <button class="btn-icono" data-acc="subir" ${i === 0 && j === 0 ? "disabled" : ""} title="Subir">↑</button>
            <button class="btn-icono" data-acc="bajar" ${i === n.secciones.length - 1 && j === s.bloques.length - 1 ? "disabled" : ""} title="Bajar">↓</button>
            <button class="btn-icono" data-acc="quitar" title="Quitar">✕</button>
          </div>`;
        }).join("")}
        <div class="anadir-bloque">
          <select data-campo="nuevo" aria-label="Truco o momento para añadir">
            <option value="">+ Añadir un truco…</option>
            <option value="__libre">✨ Momento libre (entrada, baile, pose, texto…)</option>
            ${opcionesTrucos()}
          </select>
          <label style="display:flex;align-items:center;gap:.3rem;font-weight:700;font-size:.9rem">
            <input class="seg-input" type="number" min="1" max="600" step="5" data-campo="nuevo-seg" value="20"> s</label>
          <button class="btn btn-ambar btn-peque" data-acc="anadir">Añadir</button>
        </div>
        <div class="aplauso-fila">
          👏 Pausa para el aplauso al final de la sección
          <label style="display:flex;align-items:center;gap:.3rem;margin-left:auto">
            <input class="seg-input" type="number" min="0" max="60" step="1" data-campo="aplauso" value="${+s.aplauso || 0}"> s</label>
          <small style="width:100%;font-weight:600;color:var(--suave)">0 = sin aplauso. Remata con un truco fuerte y una pose clara: el público sabe que es su momento.</small>
        </div>
      </section>`).join("");
  }

  function pintar() {
    pintarSelector(); pintarResumen(); pintarLinea(); pintarSecciones();
  }

  /* ---------- Editar ---------- */
  function localizar(el) {
    const sec = el.closest("[data-sec]");
    const s = sec && N().secciones.find((x) => x.id === sec.dataset.sec);
    const fila = el.closest(".bloque-numero");
    const b = fila && s && s.bloques.find((x) => x.id === fila.dataset.id);
    return { s, b };
  }

  // mueve un bloque una posición; si está en el borde pasa a la sección vecina
  function moverBloque(s, b, dir) {
    const secs = N().secciones, i = secs.indexOf(s), j = s.bloques.indexOf(b);
    s.bloques.splice(j, 1);
    if (dir < 0 && j === 0) secs[i - 1].bloques.push(b);
    else if (dir > 0 && j === s.bloques.length) secs[i + 1].bloques.unshift(b);
    else s.bloques.splice(j + dir, 0, b);
  }

  $("#secciones").addEventListener("change", (e) => {
    const el = e.target, campo = el.dataset.campo;
    if (!campo || campo === "nuevo" || campo === "nuevo-seg") return;
    const { s, b } = localizar(el);
    if (campo === "nombre-sec") s.nombre = el.value.trim() || "Sección";
    if (campo === "texto") b.texto = el.value.trim() || "Momento";
    if (campo === "seg") b.seg = Math.max(1, Math.min(600, Math.round(+el.value || 1)));
    if (campo === "aplauso") s.aplauso = Math.max(0, Math.min(60, Math.round(+el.value || 0)));
    guardar(); pintar();
  });

  $("#secciones").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-acc]");
    if (!btn) return;
    const { s, b } = localizar(btn);
    const secs = N().secciones, i = secs.indexOf(s);
    switch (btn.dataset.acc) {
      case "subir": moverBloque(s, b, -1); break;
      case "bajar": moverBloque(s, b, 1); break;
      case "quitar": s.bloques = s.bloques.filter((x) => x !== b); break;
      case "sec-subir": secs.splice(i - 1, 0, secs.splice(i, 1)[0]); break;
      case "sec-bajar": secs.splice(i + 1, 0, secs.splice(i, 1)[0]); break;
      case "sec-borrar":
        if (s.bloques.length && !confirm(`¿Borrar la sección «${s.nombre}» con todo lo que tiene?`)) return;
        secs.splice(i, 1); break;
      case "anadir": {
        const caja = btn.closest(".anadir-bloque");
        const v = $("[data-campo=nuevo]", caja).value;
        const seg = Math.max(1, Math.round(+$("[data-campo=nuevo-seg]", caja).value || 20));
        if (!v) { toast("Elige primero un truco o un momento libre"); return; }
        if (v === "__libre") s.bloques.push({ id: uid(), texto: "Momento libre", seg });
        else s.bloques.push({ id: uid(), ref: v, seg });
        break;
      }
      default: return;
    }
    guardar(); pintar();
  });

  $("#nueva-seccion").addEventListener("click", () => {
    N().secciones.push({ id: uid(), nombre: `Sección ${N().secciones.length + 1}`, aplauso: 5, bloques: [] });
    guardar(); pintar();
    const ultima = $$("#secciones .seccion-numero").pop();
    ultima.scrollIntoView({ behavior: "smooth", block: "center" });
    $("input", ultima).select();
  });

  /* ---------- Varios números ---------- */
  $("#selector-numero").addEventListener("change", (e) => { pararEnsayo(); actualId = e.target.value; guardar(); pintar(); });
  $("#nuevo-numero").addEventListener("click", () => {
    const nombre = prompt("Nombre del número nuevo:", "Número nuevo");
    if (nombre === null) return;
    const n = nuevoNumero(nombre.trim() || "Número nuevo");
    numeros.push(n); actualId = n.id; pararEnsayo(); guardar(); pintar();
  });
  $("#renombrar-numero").addEventListener("click", () => {
    const nombre = prompt("Nuevo nombre:", N().nombre);
    if (nombre && nombre.trim()) { N().nombre = nombre.trim(); guardar(); pintar(); }
  });
  $("#duplicar-numero").addEventListener("click", () => {
    const copia = JSON.parse(JSON.stringify(N()));
    copia.id = uid(); copia.nombre = N().nombre + " (copia)";
    copia.secciones.forEach((s) => { s.id = uid(); s.bloques.forEach((b) => { b.id = uid(); }); });
    numeros.push(copia); actualId = copia.id; guardar(); pintar(); toast("Número duplicado");
  });
  $("#borrar-numero").addEventListener("click", () => {
    if (!confirm(`¿Borrar el número «${N().nombre}»? No se puede deshacer.`)) return;
    pararEnsayo();
    numeros = numeros.filter((n) => n !== N());
    if (!numeros.length) numeros = [nuevoNumero("Mi primer número")];
    actualId = numeros[0].id; guardar(); pintar();
  });

  /* ---------- Copiar el guion ---------- */
  $("#copiar-guion").addEventListener("click", async () => {
    const n = N();
    let t = 0;
    const lineas = [`${n.nombre} — ${mmss(total(n))} (objetivo ${mmss(n.objetivo)})`, ""];
    n.secciones.forEach((s) => {
      lineas.push(`## ${s.nombre} (${mmss(segSeccion(s))})`);
      s.bloques.forEach((b) => { lineas.push(`${mmss(t)}  ${infoBloque(b).nombre} · ${b.seg} s`); t += +b.seg || 0; });
      if (+s.aplauso > 0) { lineas.push(`${mmss(t)}  👏 Aplauso · ${s.aplauso} s`); t += +s.aplauso; }
      lineas.push("");
    });
    try { await navigator.clipboard.writeText(lineas.join("\n")); toast("Guion copiado: pégalo en Notas o en el móvil"); }
    catch (e) { prompt("Copia el guion:", lineas.join(" | ")); }
  });

  /* ---------- Ensayar ---------- */
  let ensayo = null; // { inicio, pausadoEn, timer }
  function pararEnsayo() {
    if (!ensayo) return;
    clearInterval(ensayo.timer);
    ensayo = null;
    $("#ensayo").hidden = true;
    $("#ensayar").textContent = "▶ Ensayar";
    $$(".bl.actual, .bloque-numero.actual").forEach((x) => x.classList.remove("actual"));
    const c = $("#cabezal"); if (c) c.style.display = "none";
  }
  function pitido(frec) {
    try {
      const ctx = pitido.ctx || (pitido.ctx = new (window.AudioContext || window.webkitAudioContext)());
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = frec; g.gain.setValueAtTime(0.25, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.26);
    } catch (e) { /* sin sonido */ }
  }
  function tic() {
    const n = N(), l = tramos(n), tot = total(n);
    const t = ensayo.pausadoEn !== null ? ensayo.pausadoEn : (performance.now() - ensayo.inicio) / 1000;
    if (t >= tot) { pitido(880); setTimeout(() => pitido(1100), 200); toast("¡Número terminado! 👏👏👏"); pararEnsayo(); return; }
    const k = l.findIndex((x) => t >= x.ini && t < x.ini + x.seg);
    const x = l[k], sig = l[k + 1];
    if (k !== ensayo.k) {
      if (ensayo.k !== undefined) pitido(x.tipo === "aplauso" ? 520 : 760);
      ensayo.k = k;
      $$(".bl.actual, .bloque-numero.actual").forEach((e) => e.classList.remove("actual"));
      const bl = $(`#barra-tiempo .bl[data-k="${k}"]`); if (bl) bl.classList.add("actual");
      if (x.b) { const f = document.querySelector(`.bloque-numero[data-id="${x.b.id}"]`); if (f) f.classList.add("actual"); }
    }
    const nombre = (y) => y.tipo === "aplauso" ? "👏 ¡Aplauso!" : infoBloque(y.b).nombre;
    $("#ensayo-ahora").textContent = nombre(x);
    $("#ensayo-luego").textContent = `${x.s.nombre} · después: ${sig ? nombre(sig) : "fin 🎉"}`;
    $("#ensayo-reloj").textContent = mmss(Math.ceil(x.ini + x.seg - t));
    $("#ensayo-total").textContent = `${mmss(t)} / ${mmss(tot)}`;
    const c = $("#cabezal"); c.style.display = "block"; c.style.left = `${(t / Math.max(tot, n.objetivo)) * 100}%`;
  }
  $("#ensayar").addEventListener("click", () => {
    if (ensayo) { pararEnsayo(); return; }
    if (!tramos(N()).length) { toast("Añade algo al número para ensayarlo"); return; }
    ensayo = { inicio: performance.now(), pausadoEn: null, k: undefined };
    $("#ensayo").hidden = false;
    $("#ensayar").textContent = "■ Parar";
    $("#pausa-ensayo").textContent = "⏸ Pausa";
    ensayo.timer = setInterval(tic, 200);
    tic();
    $("#ensayo").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#pausa-ensayo").addEventListener("click", () => {
    if (!ensayo) return;
    if (ensayo.pausadoEn === null) { ensayo.pausadoEn = (performance.now() - ensayo.inicio) / 1000; $("#pausa-ensayo").textContent = "▶ Seguir"; }
    else { ensayo.inicio = performance.now() - ensayo.pausadoEn * 1000; ensayo.pausadoEn = null; $("#pausa-ensayo").textContent = "⏸ Pausa"; }
  });

  guardar();
  pintar();
})();
