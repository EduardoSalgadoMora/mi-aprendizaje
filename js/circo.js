/* Portada de circo: una tarjeta por disciplina con su progreso */
(function () {
  const { $, esc, dominados, videos } = Guitarra;
  const fondos = ["fondo-coral", "fondo-ambar", "fondo-verde", "fondo-morado", "fondo-coral"];
  $("#area-circo").innerHTML = DISCIPLINAS.map((d, i) => {
    const ok = d.trucos.filter((t) => dominados.tiene(`${d.id}:${t.id}`)).length;
    const nv = videos.todos().filter((v) => v.tipo === "truco" && String(v.ref || "").startsWith(d.id + ":")).length;
    return `<a class="tarjeta acceso" href="${d.id}.html">
      <div class="icono ${fondos[i % fondos.length]}"><img src="img/iconos/${d.id}.svg" alt=""></div>
      <h3>${d.emoji} ${esc(d.nombre)}</h3>
      <p>${esc(d.intro.split(". ")[0])}.</p>
      <div class="barra"><i style="width:${Math.round((ok / d.trucos.length) * 100)}%"></i></div>
      <small style="font-weight:800;color:var(--suave)">${ok}/${d.trucos.length} trucos${nv ? ` · 🎬 ${nv}` : ""}</small>
    </a>`;
  }).join("") + `<a class="tarjeta acceso" href="numero.html">
      <div class="icono fondo-ambar"><img src="img/iconos/numero.svg" alt=""></div>
      <h3>🎪 Mi número</h3>
      <p>Monta tu rutina por secciones, con línea de tiempo, aplausos y modo ensayo.</p>
      <small style="font-weight:800;color:var(--suave)">${((n) => n === 0 ? "Aún no has montado ninguno" : n === 1 ? "1 número" : `${n} números`)(Guitarra.almacen.leer("numeros", []).length)}</small>
    </a>`;
})();
