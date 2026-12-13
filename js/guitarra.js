/* Página de guitarra: hoy toca, afinador y diagrama de ejemplo */
(function () {
  const { $, esc, almacen, irAlAncla } = Guitarra;
  const h = almacen.leer("plan", {});

  // Tarea de hoy: la primera pendiente del plan
  const semana = PLAN.find((s) => s.tareas.some((t) => !h[t.id]));
  if (semana) {
    const tareas = semana.tareas.filter((t) => !h[t.id]).slice(0, 3);
    $("#hoy").innerHTML = `<p style="margin:0 0 .6rem"><b>Semana ${semana.semana}: ${esc(semana.titulo)}.</b> ${esc(semana.objetivo)}</p>
      <ul class="tareas" style="margin:0">${tareas.map((t) => Guitarra.htmlTarea(t, false, false)).join("")}</ul>`;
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
