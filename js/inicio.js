/* Portada: Mi aprendizaje (música y circo) */
(function () {
  const { $, esc, dominados, registro, videos, hoyISO } = Guitarra;
  const D = window.DISCIPLINAS || [];
  const trucosOk = (d) => d.trucos.filter((t) => dominados.tiene(`${d.id}:${t.id}`)).length;
  const totalTrucos = D.reduce((n, d) => n + d.trucos.length, 0);
  const okTrucos = D.reduce((n, d) => n + trucosOk(d), 0);
  const guitarraOk = ACORDES.filter((a) => dominados.tiene(a.id)).length;
  const ukeOk = (window.ACORDES_UKE || []).filter((a) => dominados.tiene("uke:" + a.id)).length;

  const pianoOk = CANCIONES_PIANO.filter((c) => dominados.tiene("piano:" + c.id)).length;

  $("#stats").innerHTML = `
    <div class="tarjeta stat"><b>${registro.racha()}</b><span>días seguidos 🔥</span></div>
    <div class="tarjeta stat"><b>${registro.dias()[hoyISO()] || 0}</b><span>minutos hoy</span></div>
    <div class="tarjeta stat"><b>${guitarraOk + ukeOk}</b><span>acordes dominados</span></div>
    <div class="tarjeta stat"><b>${okTrucos}</b><span>trucos de circo</span></div>
    <div class="tarjeta stat"><b>${videos.todos().length}</b><span>vídeos guardados</span></div>`;

  const tarjeta = (href, icono, fondo, titulo, texto, ok, total, unidad) => `
    <a class="tarjeta acceso" href="${href}">
      <div class="icono ${fondo}"><img src="img/iconos/${icono}.svg" alt=""></div>
      <h3>${esc(titulo)}</h3><p>${esc(texto)}</p>
      <div class="barra"><i style="width:${total ? Math.round((ok / total) * 100) : 0}%"></i></div>
      <small style="font-weight:800;color:var(--suave)">${ok}/${total} ${unidad}</small>
    </a>`;

  $("#area-musica").innerHTML =
    tarjeta("guitarra.html", "guitarra", "fondo-ambar", "Guitarra", "Acordes, rasgueos, canciones, afinador y plan de 8 semanas.", guitarraOk, ACORDES.length, "acordes") +
    tarjeta("ukelele.html", "ukelele", "fondo-morado", "Ukelele", "Acordes de ukelele con diagramas de 4 cuerdas y sonido.", ukeOk, (window.ACORDES_UKE || []).length, "acordes") +
    tarjeta("piano.html", "piano", "fondo-verde", "Piano", "Canciones con notas de colores, dedos y letra. Con sonido.", pianoOk, CANCIONES_PIANO.length, "canciones");

  const fondos = ["fondo-coral", "fondo-ambar", "fondo-verde", "fondo-morado", "fondo-coral"];
  $("#area-circo").innerHTML = D.map((d, i) =>
    tarjeta(`${d.id}.html`, d.id, fondos[i % fondos.length], d.nombre, d.intro.split(". ")[0] + ".", trucosOk(d), d.trucos.length, "trucos")).join("");
})();
