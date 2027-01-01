/* =========================================================
   Código común a todas las páginas:
   cabecera y pie, guardado en el navegador, vídeos de YouTube,
   ventana de detalle de acorde y pequeñas utilidades.
   ========================================================= */
(function () {
  /* ---------- Utilidades ---------- */
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hoyISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  function toast(texto) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = texto;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2400);
  }

  /* ---------- Guardado en el navegador ---------- */
  const PREFIJO = "miguitarra:";
  const almacen = {
    leer(clave, porDefecto) {
      try {
        const v = localStorage.getItem(PREFIJO + clave);
        return v === null ? porDefecto : JSON.parse(v);
      } catch (e) { return porDefecto; }
    },
    guardar(clave, valor) {
      localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
    },
    todo() {
      const datos = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith(PREFIJO)) datos[k.slice(PREFIJO.length)] = JSON.parse(localStorage.getItem(k));
      }
      return datos;
    },
    restaurar(datos) {
      Object.entries(datos).forEach(([k, v]) => almacen.guardar(k, v));
    }
  };

  /* ---------- Canciones propias (añadidas desde la web) ---------- */
  const cancionesPropias = {
    lista: () => almacen.leer("canciones", []),
    anadir(c) { const l = cancionesPropias.lista(); l.push(c); almacen.guardar("canciones", l); },
    borrar(id) { almacen.guardar("canciones", cancionesPropias.lista().filter((c) => c.id !== id)); }
  };
  window.CANCIONES = [...(window.CANCIONES || []), ...cancionesPropias.lista().map((c) => ({ ...c, propia: true }))];

  /* ---------- Acordes dominados ---------- */
  const dominados = {
    lista: () => almacen.leer("dominados", []),
    tiene: (id) => dominados.lista().includes(id),
    alternar(id) {
      const l = dominados.lista();
      const i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else l.push(id);
      almacen.guardar("dominados", l);
      return i < 0;
    },
    poner(id, si) {
      const l = dominados.lista().filter((x) => x !== id);
      if (si) l.push(id);
      almacen.guardar("dominados", l);
    }
  };

  /* ---------- Dominio de 0 a 10 (trucos de circo) ----------
     Con 8 o más cuenta como «dominado». Si un truco estaba marcado como dominado antes
     de existir la escala, empieza en 10. */
  const DOMINADO_DESDE = 8;
  const dominio = {
    de(id) {
      const m = almacen.leer("dominio", {});
      if (id in m) return m[id];
      return dominados.tiene(id) ? 10 : 0;
    },
    poner(id, n) {
      n = Math.max(0, Math.min(10, Math.round(n)));
      const m = almacen.leer("dominio", {});
      m[id] = n;
      almacen.guardar("dominio", m);
      dominados.poner(id, n >= DOMINADO_DESDE);
      return n;
    },
    color(n) { return n >= DOMINADO_DESDE ? "var(--verde)" : n >= 5 ? "var(--ambar)" : n > 0 ? "var(--coral)" : "#d8cdbb"; },
    // barra de 10 segmentos que se puede pulsar
    html(id, grande) {
      const n = dominio.de(id);
      return `<div class="dominio${grande ? " grande" : ""}" data-dominio="${esc(id)}" role="group" aria-label="Dominio de 0 a 10">
        <span class="dominio-txt">Dominio</span>
        <span class="dominio-seg">${Array.from({ length: 10 }, (_, i) =>
          `<button type="button" data-n="${i + 1}" aria-label="${i + 1} de 10" class="${i < n ? "on" : ""}" style="${i < n ? `background:${dominio.color(n)}` : ""}"></button>`).join("")}</span>
        <b class="dominio-num" style="color:${dominio.color(n)}">${n}<small>/10</small></b>
      </div>`;
    },
    // activa todas las barras dentro de «raiz»; alCambiar(id, n)
    activar(raiz, alCambiar) {
      raiz.addEventListener("click", (e) => {
        const b = e.target.closest(".dominio button");
        if (!b) return;
        e.stopPropagation();
        const caja = b.closest(".dominio");
        const id = caja.dataset.dominio;
        let n = +b.dataset.n;
        if (n === dominio.de(id)) n -= 1; // pulsar el último encendido lo baja uno (así llegas a 0)
        n = dominio.poner(id, n);
        caja.outerHTML = dominio.html(id, caja.classList.contains("grande"));
        if (alCambiar) alCambiar(id, n);
      });
    }
  };

  /* ---------- Registro de práctica (minutos por día) ---------- */
  const registro = {
    dias: () => almacen.leer("registro", {}),
    sumar(min, fecha = hoyISO()) {
      const r = registro.dias();
      r[fecha] = Math.max(0, (r[fecha] || 0) + min);
      almacen.guardar("registro", r);
    },
    racha() {
      const r = registro.dias();
      let n = 0;
      const d = new Date();
      if (!r[hoyISO()]) d.setDate(d.getDate() - 1); // si hoy aún no has tocado, la racha sigue viva
      for (;;) {
        const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        if (r[k] > 0) { n++; d.setDate(d.getDate() - 1); } else break;
      }
      return n;
    },
    total: () => Object.values(registro.dias()).reduce((a, b) => a + b, 0)
  };

  /* ---------- YouTube ---------- */
  function idYouTube(url) {
    if (!url) return null;
    url = url.trim();
    if (/^[\w-]{11}$/.test(url)) return url;
    const m = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/i);
    return m ? m[1] : null;
  }
  function inicioYouTube(url) {
    const m = String(url || "").match(/[?&#](?:t|start)=([\dhms]+)/i);
    if (!m) return 0;
    const v = m[1];
    if (/^\d+$/.test(v)) return +v;
    const h = +(v.match(/(\d+)h/) || [0, 0])[1], mi = +(v.match(/(\d+)m/) || [0, 0])[1], s = +(v.match(/(\d+)s/) || [0, 0])[1];
    return h * 3600 + mi * 60 + s;
  }

  const videos = {
    propios: () => almacen.leer("videos", []),
    todos() {
      const fijos = (window.VIDEOS_FIJOS || []).map((v, i) => ({ ...v, origen: "fijo", clave: "fijo-" + i }));
      // si un vídeo guardado ya se copió a videos.js, se muestra solo el fijo
      const firma = (v) => `${idYouTube(v.url)}|${v.tipo}|${v.ref || ""}`;
      const yaFijos = new Set(fijos.map(firma));
      const propios = videos.propios().filter((v) => !yaFijos.has(firma(v))).map((v) => ({ ...v, origen: "mio", clave: v.creado }));
      return [...propios, ...fijos].filter((v) => idYouTube(v.url));
    },
    de: (tipo, ref) => videos.todos().filter((v) => v.tipo === tipo && v.ref === ref),
    anadir(v) {
      const l = videos.propios();
      l.unshift({ url: v.url.trim(), titulo: v.titulo || "", tipo: v.tipo || "suelto", ref: v.tipo === "suelto" ? "" : (v.ref || ""), nota: v.nota || "", creado: Date.now() });
      almacen.guardar("videos", l);
    },
    actualizar(creado, cambios) {
      const l = videos.propios().map((v) => (v.creado === creado ? { ...v, ...cambios } : v));
      almacen.guardar("videos", l);
    },
    borrar(creado) {
      almacen.guardar("videos", videos.propios().filter((v) => v.creado !== creado));
    }
  };

  // Nombre legible de aquello a lo que va asociado un vídeo
  function nombreRef(tipo, ref) {
    if (tipo === "acorde") { const a = buscarAcorde(ref); return a ? `Acorde ${a.id} · ${a.nombre}` : `Acorde ${ref}`; }
    if (tipo === "truco") {
      const [d, t] = buscarTruco(ref);
      if (!d) return `Circo ${ref}`;
      return t ? `${d.nombre} · ${t.nombre}` : `${d.nombre} (general)`;
    }
    if (tipo === "ukelele") { const a = buscarAcordeUke(ref); return a ? `Ukelele ${a.id} · ${a.nombre}` : ref ? `Ukelele ${ref}` : "Ukelele"; }
    if (tipo === "piano") { const c = (window.CANCIONES_PIANO || []).find((x) => x.id === ref); return c ? `Piano · ${c.titulo}` : ref ? `Piano ${ref}` : "Piano"; }
    if (tipo === "rasgueo") { const r = (window.RASGUEOS || []).find((x) => x.id === ref); return r ? `Rasgueo · ${r.nombre}` : `Rasgueo ${ref}`; }
    if (tipo === "cancion") { const c = (window.CANCIONES || []).find((x) => x.id === ref); return c ? `Canción · ${c.titulo}` : `Canción ${ref}`; }
    return "Vídeo suelto";
  }
  function enlaceRef(tipo, ref) {
    if (tipo === "acorde") return `acordes.html#${encodeURIComponent(ref)}`;
    if (tipo === "ukelele") return ref ? `ukelele.html#uke-${encodeURIComponent(ref)}` : "ukelele.html";
    if (tipo === "truco") { const [d, t] = buscarTruco(ref); return d ? `${d.id}.html${t ? "#" + encodeURIComponent(t.id) : ""}` : null; }
    if (tipo === "piano") return ref ? `piano.html#${encodeURIComponent(ref)}` : "piano.html";
    if (tipo === "rasgueo") return `rasgueos.html#${encodeURIComponent(ref)}`;
    if (tipo === "cancion") return `canciones.html#${encodeURIComponent(ref)}`;
    return null;
  }

  // Reproductor «ligero»: miniatura hasta que pulsas, luego el vídeo incrustado
  function htmlReproductor(v) {
    const id = idYouTube(v.url);
    const ini = inicioYouTube(v.url);
    return `<div class="reproductor" data-yt="${id}" data-inicio="${ini}">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">
      <button type="button" aria-label="Reproducir ${esc(v.titulo || "vídeo")}"><span class="play"></span></button>
    </div>`;
  }
  function urlVerEnYouTube(v) {
    const ini = inicioYouTube(v.url);
    return `https://www.youtube.com/watch?v=${idYouTube(v.url)}${ini ? "&t=" + ini + "s" : ""}`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".reproductor button");
    if (!b) return;
    const caja = b.parentElement;
    const id = caja.dataset.yt, ini = +caja.dataset.inicio || 0;
    caja.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${ini ? "&start=" + ini : ""}"
      title="Vídeo de YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    // Abierta como archivo (file://) YouTube a veces se niega a reproducir incrustado
    if (location.protocol === "file:" && !caja.nextElementSibling?.classList.contains("aviso-file")) {
      caja.insertAdjacentHTML("afterend", `<p class="aviso aviso-file" style="margin:0;border-radius:0">¿Sale un error en el vídeo? Pulsa «Ver en YouTube ↗»: algunos vídeos no se dejan ver incrustados al abrir la web como archivo.</p>`);
    }
  });

  function htmlTarjetaVideo(v, opciones = {}) {
    const enlace = enlaceRef(v.tipo, v.ref);
    const asociado = opciones.sinAsociado ? "" :
      `<span class="etiqueta ${v.tipo === "acorde" ? "ambar" : v.tipo === "ukelele" || v.tipo === "piano" ? "morado" : v.tipo === "truco" ? "verde" : v.tipo === "rasgueo" ? "verde" : v.tipo === "cancion" ? "coral" : ""}">${
        enlace ? `<a href="${enlace}" style="color:inherit;text-decoration:none">${esc(nombreRef(v.tipo, v.ref))}</a>` : esc(nombreRef(v.tipo, v.ref))}</span>`;
    return `<article class="tarjeta video" data-clave="${esc(v.clave)}">
      ${htmlReproductor(v)}
      <div class="cuerpo">
        <h3>${esc(v.titulo || "Vídeo sin título")}</h3>
        <div>${asociado} <span class="origen">${v.origen === "fijo" ? "📌 fijo (videos.js)" : "💾 guardado en el navegador"}</span></div>
        ${v.nota ? `<p style="margin:0;color:var(--suave)">${esc(v.nota)}</p>` : ""}
        <div class="acciones">
          <a class="btn btn-suave btn-peque" href="${urlVerEnYouTube(v)}" target="_blank" rel="noopener">Ver en YouTube ↗</a>
          ${v.origen === "mio" ? `<button class="btn btn-suave btn-peque" data-borrar-video="${v.creado}">Borrar</button>` : ""}
        </div>
      </div>
    </article>`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-borrar-video]");
    if (!b) return;
    if (!confirm("¿Borrar este vídeo de tu lista?")) return;
    videos.borrar(+b.dataset.borrarVideo);
    toast("Vídeo borrado");
    document.dispatchEvent(new CustomEvent("videos-cambiados"));
  });

  /* Formulario de vídeo reutilizable.
     Si se pasan tipo y ref, el vídeo queda asociado a eso y no se pregunta. */
  function htmlFormVideo(tipo, ref) {
    const fijo = !!tipo;
    return `<form class="formulario form-video" data-tipo="${esc(tipo || "")}" data-ref="${esc(ref || "")}">
      <label>Enlace de YouTube
        <input type="url" name="url" required placeholder="https://www.youtube.com/watch?v=… o https://youtu.be/…">
      </label>
      <div class="fila">
        <label>Título <small>(opcional)</small><input type="text" name="titulo" placeholder="Ej.: Cambio rápido de G a C"></label>
        <label>Nota <small>(opcional)</small><input type="text" name="nota" placeholder="Ej.: a partir del minuto 3"></label>
      </div>
      ${fijo ? "" : `<div class="fila">
        <label>Asociar a
          <select name="tipo">
            <option value="suelto">Suelto (sin asociar)</option>
            <option value="acorde">Un acorde de guitarra</option>
            <option value="ukelele">Ukelele (un acorde o general)</option>
            <option value="piano">Piano (una canción o general)</option>
            <option value="truco">Circo: malabares, contact o monociclo</option>
            <option value="rasgueo">Un rasgueo</option>
            <option value="cancion">Una canción</option>
          </select>
        </label>
        <label class="campo-ref oculto">¿Cuál?<select name="ref"></select></label>
      </div>`}
      <div class="aviso vista-previa oculto"></div>
      <div class="botones"><button class="btn btn-coral" type="submit">＋ Guardar vídeo</button></div>
    </form>`;
  }

  function opcionesRef(tipo) {
    if (tipo === "acorde") return (window.ACORDES || []).map((a) => [a.id, `${a.id} · ${a.nombre}`]);
    if (tipo === "truco") return (window.DISCIPLINAS || []).flatMap((d) => [[`${d.id}:`, `${d.nombre} (general)`], ...d.trucos.map((t) => [`${d.id}:${t.id}`, `${d.nombre} · ${t.nombre}`])]);
    if (tipo === "ukelele") return [["", "General (sin acorde concreto)"], ...(window.ACORDES_UKE || []).map((a) => [a.id, `${a.id} · ${a.nombre}`])];
    if (tipo === "piano") return [["", "General (sin canción concreta)"], ...(window.CANCIONES_PIANO || []).map((c) => [c.id, c.titulo])];
    if (tipo === "rasgueo") return (window.RASGUEOS || []).map((r) => [r.id, r.nombre]);
    if (tipo === "cancion") return (window.CANCIONES || []).map((c) => [c.id, `${c.titulo} (${c.artista})`]);
    return [];
  }

  function activarFormVideo(form, alGuardar) {
    const selTipo = form.elements.tipo, selRef = form.elements.ref;
    if (selTipo) {
      selTipo.addEventListener("change", () => {
        const ops = opcionesRef(selTipo.value);
        $(".campo-ref", form).classList.toggle("oculto", !ops.length);
        selRef.innerHTML = ops.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("");
      });
    }
    const previa = $(".vista-previa", form);
    form.elements.url.addEventListener("input", () => {
      const v = form.elements.url.value;
      const id = idYouTube(v);
      if (!v.trim()) { previa.classList.add("oculto"); return; }
      previa.classList.remove("oculto");
      previa.classList.toggle("error", !id);
      previa.innerHTML = id
        ? `<div style="display:flex;gap:.8rem;align-items:center"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" style="width:120px;border-radius:8px"> <span>✓ Vídeo reconocido (${id})${inicioYouTube(v) ? ` · empieza en el segundo ${inicioYouTube(v)}` : ""}</span></div>`
        : "Ese enlace no parece de YouTube. Copia la dirección del vídeo o usa «Compartir → Copiar enlace».";
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const url = form.elements.url.value;
      if (!idYouTube(url)) { toast("El enlace no es de YouTube"); return; }
      const tipo = form.dataset.tipo || (selTipo ? selTipo.value : "suelto");
      const ref = form.dataset.ref || (selRef ? selRef.value : "");
      videos.anadir({ url, titulo: form.elements.titulo.value.trim(), nota: form.elements.nota.value.trim(), tipo, ref });
      form.reset();
      previa.classList.add("oculto");
      if (selTipo) selTipo.dispatchEvent(new Event("change"));
      toast("🎬 Vídeo guardado");
      document.dispatchEvent(new CustomEvent("videos-cambiados"));
      if (alGuardar) alGuardar();
    });
  }

  // Bloque «Vídeos» para las ventanas de acorde / rasgueo / canción
  function htmlBloqueVideos(tipo, ref) {
    const lista = videos.de(tipo, ref);
    return `<section class="bloque-videos" data-tipo="${esc(tipo)}" data-ref="${esc(ref)}">
      <h3 style="margin-top:1.4rem">🎬 Vídeos ${lista.length ? `<small style="color:var(--suave)">(${lista.length})</small>` : ""}</h3>
      <div class="rejilla rejilla-2 lista">${lista.map((v) => htmlTarjetaVideo(v, { sinAsociado: true })).join("") ||
        `<p class="vacio" style="grid-column:1/-1;margin:0">Aún no hay vídeos aquí. Pega abajo un enlace de YouTube.</p>`}</div>
      <details style="margin-top:1rem" ${lista.length ? "" : "open"}>
        <summary class="btn btn-suave btn-peque">＋ Añadir vídeo</summary>
        <div style="margin-top:.8rem">${htmlFormVideo(tipo, ref)}</div>
      </details>
    </section>`;
  }
  function activarBloqueVideos(raiz) {
    const bloque = $(".bloque-videos", raiz);
    if (!bloque) return;
    activarFormVideo($(".form-video", bloque), () => {
      const nuevo = document.createElement("div");
      nuevo.innerHTML = htmlBloqueVideos(bloque.dataset.tipo, bloque.dataset.ref);
      bloque.replaceWith(nuevo.firstElementChild);
      activarBloqueVideos(raiz);
    });
  }

  /* ---------- Ventana modal ---------- */
  function abrirModal(titulo, html, alCerrar) {
    let dlg = $("#modal");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "modal";
      dlg.className = "modal";
      document.body.appendChild(dlg);
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    }
    dlg.innerHTML = `<div class="modal-cabeza"><h2>${titulo}</h2>
      <button class="btn btn-suave btn-icono" aria-label="Cerrar" onclick="this.closest('dialog').close()">✕</button></div>
      <div class="modal-cuerpo">${html}</div>`;
    dlg.onclose = () => {
      dlg.innerHTML = ""; // para que pare cualquier vídeo
      if (alCerrar) alCerrar();
    };
    dlg.showModal();
    return dlg;
  }

  /* ---------- Acordes ---------- */
  function buscarAcorde(id) {
    return (window.ACORDES || []).find((a) => a.id === id);
  }
  // ref de un truco: "bolas:cascada-3" (o "bolas:" para la disciplina en general)
  function buscarTruco(ref) {
    const [did, tid] = String(ref || "").split(":");
    const d = (window.DISCIPLINAS || []).find((x) => x.id === did);
    return [d, d && tid ? d.trucos.find((t) => t.id === tid) : null];
  }
  function buscarAcordeUke(id) {
    return (window.ACORDES_UKE || []).find((a) => a.id === id);
  }

  /* instrumento: "guitarra" (por defecto) o "ukelele" */
  function abrirAcorde(id, alCerrar, instrumento = "guitarra") {
    const uke = instrumento === "ukelele";
    const a = uke ? buscarAcordeUke(id) : buscarAcorde(id);
    if (!a) { toast(`El acorde ${id} no está en ${uke ? "data/ukelele.js" : "data/acordes.js"}`); return; }
    const nivel = (uke ? window.NIVELES_UKE || [] : window.NIVELES_ACORDES || []).find((n) => n.id === a.nivel);
    const claveDominado = uke ? "uke:" + a.id : a.id;
    const n = a.trastes.length;
    const cuerdas = a.trastes.map((t, i) => `<b>${n - i}ª</b> ${t === "x" ? "no se toca" : t === 0 ? "al aire" : `traste ${t}${a.dedos[i] ? ` · dedo ${a.dedos[i]}` : ""}`}`).join("<br>");
    const html = `<div class="detalle-acorde">
        <div>${diagramaSVG(a, { notas: true })}</div>
        <div>
          <p style="margin:0 0 .3rem"><span class="etiqueta ambar">${esc(nivel ? nivel.nombre : a.nivel)}</span></p>
          <p style="font-size:1.05rem">${esc(a.consejo || "")}</p>
          <p style="font-size:.92rem;color:var(--suave);line-height:1.7">${cuerdas}</p>
          <div class="botones">
            <button class="btn btn-ambar" data-escuchar="abajo">🔊 Escuchar</button>
            <button class="btn btn-suave" data-escuchar="lento">Cuerda a cuerda</button>
            <button class="btn ${dominados.tiene(claveDominado) ? "btn-verde" : "btn-suave"}" data-dominar>${dominados.tiene(claveDominado) ? "✓ Lo domino" : "Marcar como dominado"}</button>
          </div>
        </div>
      </div>
      ${htmlBloqueVideos(uke ? "ukelele" : "acorde", a.id)}`;
    const dlg = abrirModal(`${uke ? "🌺 " : ""}${esc(a.id)} <small style="font-weight:400;color:var(--suave);font-size:.6em">${esc(a.nombre)}${uke ? " · ukelele" : ""}</small>`, html, alCerrar);
    $$("[data-escuchar]", dlg).forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.escuchar === "lento") Sonido.rasguear(a, { separacion: 0.45, volumen: 0.45, duracion: 3 });
      else Sonido.rasguear(a);
    }));
    $("[data-dominar]", dlg).addEventListener("click", (e) => {
      const si = dominados.alternar(claveDominado);
      e.currentTarget.className = "btn " + (si ? "btn-verde" : "btn-suave");
      e.currentTarget.textContent = si ? "✓ Lo domino" : "Marcar como dominado";
      toast(si ? `¡${a.id} dominado! 🎉` : `${a.id} vuelve a la lista de práctica`);
    });
    activarBloqueVideos(dlg);
  }

  /* ---------- Cabecera y pie ----------
     Menú principal por áreas; las áreas con varias páginas tienen un submenú. */
  const AREAS = [
    { id: "inicio", texto: "Inicio", href: "index.html", icono: "inicio", paginas: ["inicio"] },
    { id: "guitarra", texto: "Guitarra", href: "guitarra.html", icono: "guitarra", paginas: ["guitarra", "acordes", "rasgueos", "canciones"],
      sub: [["guitarra.html", "Guitarra", "guitarra"], ["acordes.html", "Acordes", "acordes"], ["rasgueos.html", "Rasgueos", "rasgueos"], ["canciones.html", "Canciones", "canciones"]] },
    { id: "ukelele", texto: "Ukelele", href: "ukelele.html", icono: "ukelele", paginas: ["ukelele"] },
    { id: "piano", texto: "Piano", href: "piano.html", icono: "piano", paginas: ["piano"] },
    { id: "circo", texto: "Circo", href: "circo.html", icono: "circo", paginas: ["circo", "bolas", "mazas", "aros", "contact", "monociclo", "numero"],
      sub: [["circo.html", "Circo", "circo"], ["bolas.html", "Bolas", "bolas"], ["mazas.html", "Mazas", "mazas"], ["aros.html", "Aros", "aros"],
        ["contact.html", "Contact ball", "contact"], ["monociclo.html", "Monociclo", "monociclo"], ["numero.html", "Mi número", "numero"]] },
    { id: "videos", texto: "Vídeos", href: "videos.html", icono: "videos", paginas: ["videos"] },
    { id: "practica", texto: "Práctica", href: "practica.html", icono: "practica", paginas: ["practica"] },
    { id: "notas", texto: "Notas", href: "notas.html", icono: "notas", paginas: ["notas"] }
  ];
  function centrarActivo(nav) {
    const a = nav && nav.querySelector("a.activo");
    if (a) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
  }
  function pintarCabecera() {
    const actual = document.body.dataset.pagina;
    const area = AREAS.find((x) => x.paginas.includes(actual));
    const cab = document.createElement("header");
    cab.className = "cabecera";
    cab.innerHTML = `<div class="contenedor">
      <a class="marca" href="index.html"><img src="img/logo.svg" alt=""><span>Mi <em>aprendizaje</em></span></a>
      <nav class="nav" aria-label="Áreas">${AREAS.map((x) =>
        `<a href="${x.href}" class="${x === area ? "activo" : ""}"><img src="img/iconos/${x.icono}.svg" alt="">${x.texto}</a>`).join("")}</nav>
    </div>
    ${area && area.sub ? `<div class="subnav"><nav class="contenedor" aria-label="${area.texto}">${area.sub.map(([href, txt, ico]) =>
      `<a href="${href}" class="${ico === actual ? "activo" : ""}"><img src="img/iconos/${ico}.svg" alt="">${txt}</a>`).join("")}</nav></div>` : ""}`;
    document.body.prepend(cab);
    centrarActivo(cab.querySelector(".nav"));
    centrarActivo(cab.querySelector(".subnav nav"));
    const pie = document.createElement("footer");
    pie.className = "pie";
    pie.innerHTML = `<div class="contenedor">✨ Mi aprendizaje · tus vídeos, notas y progreso se guardan en este navegador ·
      <a href="notas.html#copia">copia de seguridad</a></div>`;
    document.body.appendChild(pie);
  }

  // Si la dirección lleva #algo, desplazarse hasta ello cuando ya esté pintado
  function irAlAncla() {
    if (!location.hash) return;
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("destacado");
      setTimeout(() => el.classList.remove("destacado"), 3400);
    }, 80);
  }

  /* Una tarea del plan: el texto entra en la sección; la casilla «Hecha» es aparte */
  function htmlTarea(t, hecha, conCasilla) {
    const dentro = `<span class="texto">${esc(t.texto)}</span><span class="min">${t.min} min</span>${t.enlace ? `<span class="ir">Ir ›</span>` : ""}`;
    return `<li class="tarea${hecha ? " hecha" : ""}">
      ${t.enlace ? `<a class="tarea-ir" href="${esc(t.enlace)}" title="Ir a esta parte de la web">${dentro}</a>` : `<div class="tarea-ir">${dentro}</div>`}
      ${conCasilla ? `<label class="tarea-check" title="Márcala cuando ya te salga"><input type="checkbox" data-tarea="${esc(t.id)}"${hecha ? " checked" : ""}>Hecha</label>` : ""}
    </li>`;
  }

  // Si vienes desde el plan, un botón para volver a él
  function botonVolverAlPlan() {
    if (document.body.dataset.pagina === "practica") return;
    if (!/practica\.html/.test(document.referrer || "")) return;
    const b = document.createElement("a");
    b.href = "practica.html";
    b.className = "btn btn-ambar";
    b.style.cssText = "position:fixed;left:1.2rem;bottom:1.2rem;z-index:60;box-shadow:var(--sombra-fuerte)";
    b.textContent = "← Volver al plan";
    document.body.appendChild(b);
  }

  /* ---------- Pantalla encendida ----------
     Mientras la web está a la vista, el móvil no se bloquea solo. Al salir o cambiar de
     aplicación el navegador lo suelta, así que se vuelve a pedir al regresar.
     Solo funciona en https (no al abrir el archivo con doble clic en algunos navegadores). */
  let pantalla = null, pidiendo = false;
  async function mantenerPantalla() {
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible" || pidiendo || (pantalla && !pantalla.released)) return;
    pidiendo = true;
    try { pantalla = await navigator.wakeLock.request("screen"); } catch (e) { /* ahorro de batería o sin permiso: se reintenta al tocar */ }
    pidiendo = false;
  }
  document.addEventListener("visibilitychange", mantenerPantalla);
  document.addEventListener("click", mantenerPantalla);
  mantenerPantalla();

  document.addEventListener("DOMContentLoaded", () => { pintarCabecera(); botonVolverAlPlan(); });

  window.Guitarra = {
    $, $$, esc, toast, hoyISO, almacen, dominados, dominio, registro, videos, cancionesPropias,
    idYouTube, inicioYouTube, htmlReproductor, htmlTarjetaVideo, htmlFormVideo, activarFormVideo,
    htmlBloqueVideos, activarBloqueVideos, nombreRef, abrirModal, buscarAcorde, abrirAcorde, irAlAncla, htmlTarea, buscarAcordeUke, buscarTruco
  };
})();
