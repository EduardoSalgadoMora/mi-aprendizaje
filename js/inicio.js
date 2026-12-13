/* Página de inicio */
(function () {
  const { $, esc, almacen, dominados, registro, videos, hoyISO, irAlAncla } = Guitarra;

  // Estadísticas
  const h = almacen.leer("plan", {});
  const total = PLAN.reduce((n, s) => n + s.tareas.length, 0);
  const ok = PLAN.reduce((n, s) => n + s.tareas.filter((t) => h[t.id]).length, 0);
  $("#stats").innerHTML = `
    <div class="tarjeta stat"><b>${registro.racha()}</b><span>días seguidos 🔥</span></div>
    <div class="tarjeta stat"><b>${registro.dias()[hoyISO()] || 0}</b><span>minutos hoy</span></div>
    <div class="tarjeta stat"><b>${dominados.lista().length}</b><span>acordes dominados</span></div>
    <div class="tarjeta stat"><b>${Math.round((ok / total) * 100)}%</b><span>del plan</span></div>
    <div class="tarjeta stat"><b>${videos.todos().length}</b><span>vídeos guardados</span></div>`;

  // Tarea de hoy: la primera pendiente del plan
  const semana = PLAN.find((s) => s.tareas.some((t) => !h[t.id]));
  if (semana) {
    const tareas = semana.tareas.filter((t) => !h[t.id]).slice(0, 3);
    $("#hoy").innerHTML = `<p style="margin:0 0 .6rem"><b>Semana ${semana.semana}: ${esc(semana.titulo)}.</b> ${esc(semana.objetivo)}</p>
      <ul class="tareas" style="margin:0">${tareas.map((t) => `<li><label style="cursor:default"><span>${esc(t.texto)} ${t.enlace ? `<a href="${t.enlace}">→</a>` : ""}</span><span class="min">${t.min} min</span></label></li>`).join("")}</ul>`;
  } else {
    $("#hoy").innerHTML = `<p>🎉 ¡Has terminado el plan! Repasa canciones y añade las tuyas.</p>`;
  }

  // Diagrama de ejemplo (Do mayor)
  $("#ejemplo-diagrama").innerHTML = diagramaSVG(Guitarra.buscarAcorde("C"), { notas: true });

  // Afinador: notas de referencia
  const CUERDAS = [[6, "E", "Mi grave"], [5, "A", "La"], [4, "D", "Re"], [3, "G", "Sol"], [2, "B", "Si"], [1, "E", "Mi agudo"]];
  $("#afinador").innerHTML = CUERDAS.map(([n, letra, nombre]) =>
    `<button class="btn ${n === 6 || n === 1 ? "btn-ambar" : "btn-suave"}" data-cuerda="${n}">${n}ª · ${letra}<small>${nombre}</small></button>`).join("");
  $("#afinador").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cuerda]");
    if (b) Sonido.tocarCuerdaAlAire(+b.dataset.cuerda);
  });

  irAlAncla();
})();
