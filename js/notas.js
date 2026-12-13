/* Página de notas personales y copia de seguridad */
(function () {
  const { $, esc, toast, almacen, irAlAncla } = Guitarra;
  const form = $("#form-nota");
  let editando = null;

  const lista = () => almacen.leer("notas", []);
  const fecha = (ms) => new Date(ms).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

  function pintar() {
    const q = $("#buscar").value.toLowerCase();
    const notas = lista().filter((n) => !q || `${n.titulo} ${n.texto}`.toLowerCase().includes(q));
    $("#lista-notas").innerHTML = notas.map((n) => `<article class="tarjeta nota c-${n.color || "ambar"}">
        <h3 style="margin:0">${esc(n.titulo || "Sin título")}</h3>
        <span class="fecha">${fecha(n.creada)}${n.editada ? " · editada" : ""}</span>
        <div class="texto">${esc(n.texto)}</div>
        <div class="acciones">
          <button class="btn btn-suave btn-peque" data-editar="${n.creada}">Editar</button>
          <button class="btn btn-suave btn-peque" data-borrar="${n.creada}">Borrar</button>
        </div>
      </article>`).join("") ||
      `<p class="vacio" style="grid-column:1/-1">${lista().length ? "Ninguna nota coincide con la búsqueda." : "Aquí irán tus apuntes: dudas, canciones pendientes, trucos de tu profe…"}</p>`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    if (!f.texto.value.trim() && !f.titulo.value.trim()) return;
    const datos = { titulo: f.titulo.value.trim(), texto: f.texto.value.trim(), color: f.color.value };
    let notas = lista();
    if (editando) notas = notas.map((n) => (n.creada === editando ? { ...n, ...datos, editada: Date.now() } : n));
    else notas.unshift({ ...datos, creada: Date.now() });
    almacen.guardar("notas", notas);
    toast(editando ? "Nota actualizada" : "📝 Nota guardada");
    cancelar();
    pintar();
  });

  function cancelar() {
    editando = null;
    form.reset();
    $("#btn-guardar-nota").textContent = "Guardar nota";
    $("#btn-cancelar").classList.add("oculto");
  }
  $("#btn-cancelar").addEventListener("click", cancelar);

  $("#lista-notas").addEventListener("click", (e) => {
    const ed = e.target.closest("[data-editar]"), bo = e.target.closest("[data-borrar]");
    if (ed) {
      const n = lista().find((x) => x.creada === +ed.dataset.editar);
      editando = n.creada;
      form.elements.titulo.value = n.titulo;
      form.elements.texto.value = n.texto;
      form.elements.color.value = n.color || "ambar";
      $("#btn-guardar-nota").textContent = "Guardar cambios";
      $("#btn-cancelar").classList.remove("oculto");
      form.scrollIntoView({ behavior: "smooth" });
      form.elements.texto.focus();
    }
    if (bo && confirm("¿Borrar esta nota?")) {
      almacen.guardar("notas", lista().filter((x) => x.creada !== +bo.dataset.borrar));
      pintar();
      toast("Nota borrada");
    }
  });
  $("#buscar").addEventListener("input", pintar);

  /* ---------- Copia de seguridad ---------- */
  $("#btn-exportar").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(almacen.todo(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `mi-guitarra-copia-${Guitarra.hoyISO()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Copia descargada");
  });
  $("#archivo-importar").addEventListener("change", async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    try {
      const datos = JSON.parse(await archivo.text());
      if (!confirm("Esto sustituirá tus notas, vídeos y progreso por los de la copia. ¿Seguir?")) return;
      almacen.restaurar(datos);
      toast("Copia restaurada");
      setTimeout(() => location.reload(), 800);
    } catch (err) {
      toast("Ese archivo no es una copia válida");
    }
    e.target.value = "";
  });

  pintar();
  irAlAncla();
})();
