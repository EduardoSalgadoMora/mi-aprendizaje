/* Página de vídeos */
(function () {
  const { $, $$, esc, toast, videos, htmlFormVideo, activarFormVideo, htmlTarjetaVideo } = Guitarra;
  let filtro = "todos";
  let texto = "";

  $("#hueco-form").innerHTML = htmlFormVideo();
  activarFormVideo($("#hueco-form form"));

  function pintar() {
    const todos = videos.todos();
    const cuenta = (t) => todos.filter((v) => v.tipo === t).length;
    const pest = [["todos", "Todos", todos.length], ["acorde", "Acordes", cuenta("acorde")], ["rasgueo", "Rasgueos", cuenta("rasgueo")],
      ["cancion", "Canciones", cuenta("cancion")], ["ukelele", "Ukelele", cuenta("ukelele")], ["piano", "Piano", cuenta("piano")], ["truco", "Circo", cuenta("truco")], ["suelto", "Sueltos", cuenta("suelto")]];
    $("#pestanas").innerHTML = pest.map(([f, t, n]) =>
      `<button class="pestana${f === filtro ? " activa" : ""}" data-f="${f}">${t} <small>${n}</small></button>`).join("");
    const q = texto.toLowerCase();
    const lista = todos.filter((v) => (filtro === "todos" || v.tipo === filtro) &&
      (!q || `${v.titulo} ${v.nota} ${Guitarra.nombreRef(v.tipo, v.ref)}`.toLowerCase().includes(q)));
    $("#lista-videos").innerHTML = lista.map((v) => htmlTarjetaVideo(v)).join("") ||
      `<div class="vacio" style="grid-column:1/-1">
        <p style="font-size:2rem;margin:0">🎬</p>
        <p>${todos.length ? "No hay vídeos con este filtro." : "Aún no tienes vídeos. Pega arriba el enlace de uno de YouTube y aparecerá aquí."}</p>
      </div>`;
    $("#num-propios").textContent = videos.propios().length;
  }

  $("#pestanas").addEventListener("click", (e) => {
    const b = e.target.closest(".pestana");
    if (b) { filtro = b.dataset.f; pintar(); }
  });
  $("#buscar").addEventListener("input", (e) => { texto = e.target.value; pintar(); });
  document.addEventListener("videos-cambiados", pintar);

  // Exportar los vídeos guardados al formato de data/videos.js
  $("#btn-exportar").addEventListener("click", async () => {
    const propios = videos.propios();
    if (!propios.length) { toast("No tienes vídeos guardados en el navegador"); return; }
    const txt = propios.map((v) => `  { url: ${JSON.stringify(v.url)},\n    titulo: ${JSON.stringify(v.titulo || "")},\n    tipo: ${JSON.stringify(v.tipo)}, ref: ${JSON.stringify(v.ref || "")},\n    nota: ${JSON.stringify(v.nota || "")} },`).join("\n");
    $("#exportado").textContent = txt;
    $("#exportado").classList.remove("oculto");
    try { await navigator.clipboard.writeText(txt); toast("📋 Copiado. Pégalo dentro de la lista de data/videos.js"); }
    catch (e) { toast("Selecciona el texto de abajo y cópialo"); }
  });

  pintar();
})();
