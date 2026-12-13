/* Página de práctica: plan, registro, cronómetro, cambios de un minuto y metrónomo */
(function () {
  const { $, $$, esc, toast, hoyISO, almacen, dominados, registro, irAlAncla } = Guitarra;

  /* ---------- Resumen ---------- */
  function hechas() { return almacen.leer("plan", {}); }
  function pintarResumen() {
    const h = hechas();
    const total = PLAN.reduce((n, s) => n + s.tareas.length, 0);
    const ok = PLAN.reduce((n, s) => n + s.tareas.filter((t) => h[t.id]).length, 0);
    const pct = total ? Math.round((ok / total) * 100) : 0;
    $("#resumen").innerHTML = `
      <div class="tarjeta stat"><b>${pct}%</b><span>del plan</span></div>
      <div class="tarjeta stat"><b>${registro.racha()}</b><span>días seguidos</span></div>
      <div class="tarjeta stat"><b>${registro.dias()[hoyISO()] || 0}</b><span>minutos hoy</span></div>
      <div class="tarjeta stat"><b>${registro.total()}</b><span>minutos en total</span></div>
      <div class="tarjeta stat"><b>${dominados.lista().length}/${ACORDES.length}</b><span>acordes dominados</span></div>`;
    $("#barra-plan").style.width = pct + "%";
    $("#texto-plan").textContent = `${ok} de ${total} tareas`;
  }

  /* ---------- Plan por semanas ---------- */
  function pintarPlan() {
    const h = hechas();
    const primeraPendiente = PLAN.find((s) => s.tareas.some((t) => !h[t.id]));
    $("#plan").innerHTML = PLAN.map((s) => {
      const ok = s.tareas.filter((t) => h[t.id]).length;
      const pct = Math.round((ok / s.tareas.length) * 100);
      return `<details class="tarjeta semana"${s === primeraPendiente ? " open" : ""}>
        <summary>
          <span class="flechita">▸</span>
          <h3>Semana ${s.semana} · ${esc(s.titulo)} ${ok === s.tareas.length ? "✅" : ""}</h3>
          <div class="barra"><i style="width:${pct}%"></i></div>
          <small style="font-weight:800;color:var(--suave)">${ok}/${s.tareas.length}</small>
        </summary>
        <p style="margin:.6rem 0 0;color:var(--suave)">${esc(s.objetivo)}</p>
        <ul class="tareas">${s.tareas.map((t) => `<li><label>
          <input type="checkbox" data-tarea="${t.id}"${h[t.id] ? " checked" : ""}>
          <span>${esc(t.texto)} ${t.enlace ? `<a href="${t.enlace}" title="Ir">→</a>` : ""}</span>
          <span class="min">${t.min} min</span></label></li>`).join("")}</ul>
      </details>`;
    }).join("");
  }
  $("#plan").addEventListener("change", (e) => {
    const id = e.target.dataset.tarea;
    if (!id) return;
    const h = hechas();
    if (e.target.checked) h[id] = hoyISO(); else delete h[id];
    almacen.guardar("plan", h);
    const abiertas = $$("#plan details").map((d) => d.open);
    pintarPlan();
    $$("#plan details").forEach((d, i) => (d.open = abiertas[i]));
    pintarResumen();
    if (e.target.checked) toast("¡Bien hecho! 💪");
  });

  /* ---------- Calendario (últimas 5 semanas) ---------- */
  function pintarCalendario() {
    const r = registro.dias();
    // 5 semanas empezando en lunes; la última es la actual
    const hoy = new Date();
    const inicio = new Date(hoy);
    inicio.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7) - 28);
    const celdas = ["L", "M", "X", "J", "V", "S", "D"].map((x) => `<div class="dia" style="background:none">${x}</div>`);
    for (let i = 0; i < 35; i++) {
      const f = new Date(inicio);
      f.setDate(inicio.getDate() + i);
      const k = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}-${String(f.getDate()).padStart(2, "0")}`;
      const m = r[k] || 0;
      const n = m === 0 ? "" : m < 10 ? "n1" : m < 25 ? "n2" : "n3";
      const futuro = f > hoy;
      celdas.push(`<div class="dia ${n}${k === hoyISO() ? " hoy" : ""}" title="${k}: ${m} min" style="${futuro ? "opacity:.35" : ""}">${f.getDate()}</div>`);
    }
    $("#calendario").innerHTML = celdas.join("");
  }

  /* ---------- Registro manual y cronómetro ---------- */
  $$("[data-sumar]").forEach((b) => b.addEventListener("click", () => {
    registro.sumar(+b.dataset.sumar);
    toast(`+${b.dataset.sumar} minutos 🎸`);
    refrescar();
  }));
  let crono = null, segundos = 0;
  const pintarCrono = () => {
    $("#crono").textContent = `${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
  };
  $("#crono-iniciar").addEventListener("click", (e) => {
    if (crono) { clearInterval(crono); crono = null; e.target.textContent = "▶ Seguir"; return; }
    crono = setInterval(() => { segundos++; pintarCrono(); }, 1000);
    e.target.textContent = "⏸ Pausa";
  });
  $("#crono-guardar").addEventListener("click", () => {
    const min = Math.round(segundos / 60);
    if (crono) { clearInterval(crono); crono = null; }
    $("#crono-iniciar").textContent = "▶ Empezar";
    if (min < 1) { toast("Practica al menos un minuto 😉"); return; }
    registro.sumar(min);
    segundos = 0; pintarCrono();
    toast(`Guardados ${min} minutos de práctica`);
    refrescar();
  });

  /* ---------- Cambios de un minuto ---------- */
  const opciones = ACORDES.map((a) => `<option value="${esc(a.id)}">${esc(a.id)}</option>`).join("");
  $("#cambio-a").innerHTML = opciones; $("#cambio-b").innerHTML = opciones;
  $("#cambio-a").value = "G"; $("#cambio-b").value = "C";
  function pintarParejaDiagramas() {
    $("#cambio-diagramas").innerHTML = [$("#cambio-a").value, $("#cambio-b").value].map((id) => {
      const a = Guitarra.buscarAcorde(id);
      return `<figure style="margin:0;text-align:center;width:110px"><figcaption style="font-family:var(--f-titulo);font-weight:700;font-size:1.3rem">${esc(id)}</figcaption>${diagramaSVG(a)}</figure>`;
    }).join(`<span style="font-size:2rem;color:var(--suave)">⇄</span>`);
  }
  ["#cambio-a", "#cambio-b"].forEach((s) => $(s).addEventListener("change", pintarParejaDiagramas));
  pintarParejaDiagramas();

  let cuentaAtras = null;
  $("#cambio-empezar").addEventListener("click", (e) => {
    if (cuentaAtras) return;
    let s = 60;
    $("#cambio-reloj").textContent = s;
    Sonido.click(0, true);
    e.target.disabled = true;
    cuentaAtras = setInterval(() => {
      s--;
      $("#cambio-reloj").textContent = s;
      if (s <= 3 && s > 0) Sonido.click(0, false);
      if (s <= 0) {
        clearInterval(cuentaAtras); cuentaAtras = null;
        Sonido.click(0, true); setTimeout(() => Sonido.click(0, true), 150);
        e.target.disabled = false;
        $("#cambio-reloj").textContent = "¡Tiempo!";
        $("#cambio-num").focus();
      }
    }, 1000);
  });
  $("#cambio-guardar").addEventListener("click", () => {
    const n = +$("#cambio-num").value;
    if (!n) { toast("Escribe cuántos cambios has hecho"); return; }
    const par = `${$("#cambio-a").value} ⇄ ${$("#cambio-b").value}`;
    const marcas = almacen.leer("cambios", {});
    const anterior = marcas[par] ? marcas[par].mejor : 0;
    marcas[par] = { mejor: Math.max(anterior, n), ultimo: n, fecha: hoyISO() };
    almacen.guardar("cambios", marcas);
    $("#cambio-num").value = "";
    toast(n > anterior ? `🏆 ¡Nuevo récord en ${par}: ${n}!` : `Guardado: ${n} cambios`);
    pintarMarcas();
  });
  function pintarMarcas() {
    const m = Object.entries(almacen.leer("cambios", {})).sort((a, b) => b[1].fecha.localeCompare(a[1].fecha));
    $("#cambio-marcas").innerHTML = m.length
      ? `<table style="width:100%;border-collapse:collapse;font-size:.95rem">
          <tr style="text-align:left;color:var(--suave)"><th>Pareja</th><th>Último</th><th>Récord</th></tr>
          ${m.map(([par, v]) => `<tr style="border-top:1px solid var(--borde)"><td style="padding:.35rem 0"><b>${esc(par)}</b></td><td>${v.ultimo}</td><td>🏆 ${v.mejor}</td></tr>`).join("")}
        </table>`
      : `<p style="color:var(--suave);margin:0">Tus marcas aparecerán aquí. Meta: 30 cambios por minuto o más.</p>`;
  }

  /* ---------- Metrónomo ---------- */
  let metro = null;
  const luces = $$(".metronomo-luz");
  $("#metro-bpm").addEventListener("input", (e) => {
    $("#metro-valor").textContent = e.target.value + " bpm";
    if (metro) metro.op.bpm = +e.target.value;
  });
  $("#metro-btn").addEventListener("click", (e) => {
    if (metro) { metro.parar(); metro = null; e.target.textContent = "▶ Iniciar"; luces.forEach((l) => l.className = "metronomo-luz"); return; }
    const tiempos = +$("#metro-compas").value;
    luces.forEach((l, i) => l.classList.toggle("oculto", i >= tiempos));
    metro = new Sonido.Metronomo({
      bpm: +$("#metro-bpm").value, tiempos, porTiempo: 1,
      alPaso: (i, cuando) => setTimeout(() => {
        luces.forEach((l, k) => l.className = "metronomo-luz" + (k === i ? " on" + (i === 0 ? " uno" : "") : "") + (k >= tiempos ? " oculto" : ""));
      }, metro.retrasoMs(cuando))
    });
    metro.iniciar();
    e.target.textContent = "■ Parar";
  });

  /* ---------- Acordes dominados por nivel ---------- */
  function pintarNiveles() {
    $("#niveles").innerHTML = NIVELES_ACORDES.map((n) => {
      const lista = ACORDES.filter((a) => a.nivel === n.id);
      const ok = lista.filter((a) => dominados.tiene(a.id)).length;
      return `<div style="display:flex;align-items:center;gap:.8rem;margin-bottom:.6rem">
        <a href="acordes.html#${n.id}" style="width:120px;font-weight:800;color:var(--texto);text-decoration:none">${esc(n.corto)}</a>
        <div class="barra grande"><i style="width:${Math.round((ok / lista.length) * 100)}%"></i></div>
        <small style="font-weight:800;width:40px;text-align:right">${ok}/${lista.length}</small></div>`;
    }).join("");
  }

  function refrescar() { pintarResumen(); pintarCalendario(); }
  pintarPlan(); refrescar(); pintarMarcas(); pintarNiveles(); pintarCrono();
  irAlAncla();
})();
