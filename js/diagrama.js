/* =========================================================
   Diagrama de acorde en SVG (6 cuerdas)
   Cuerdas en vertical: 6ª (Mi grave) a la izquierda, 1ª (Mi agudo) a la derecha.
   ========================================================= */
(function () {
  const NOTAS_AFINACION = ["Mi", "La", "Re", "Sol", "Si", "Mi"];

  function diagramaSVG(acorde, opciones = {}) {
    const conNotas = !!opciones.notas;
    const W = 130, X0 = 22, DX = 17.2, Y0 = 34, DY = 24, FILAS = 5;
    const H = Y0 + DY * FILAS + (conNotas ? 26 : 10);
    const trastes = acorde.trastes;
    const pisados = trastes.filter((t) => typeof t === "number" && t > 0);
    const max = pisados.length ? Math.max(...pisados) : 0;
    const min = pisados.length ? Math.min(...pisados) : 0;
    // con cejilla por encima del traste 1, el diagrama empieza en la cejilla (más fácil de leer)
    const base = acorde.cejilla && acorde.cejilla.traste > 1 ? acorde.cejilla.traste : max <= FILAS ? 1 : min;
    const xCuerda = (i) => X0 + i * DX;
    const yFila = (traste) => Y0 + (traste - base + 0.5) * DY;
    const partes = [];

    // trastes horizontales
    for (let f = 0; f <= FILAS; f++) {
      partes.push(`<line class="traste" x1="${X0}" x2="${xCuerda(5)}" y1="${Y0 + f * DY}" y2="${Y0 + f * DY}" stroke-width="${f === 0 ? 1.5 : 1.5}"/>`);
    }
    // cejuela o número de traste
    if (base === 1) {
      partes.push(`<rect class="cejuela" x="${X0 - 1.5}" y="${Y0 - 5}" width="${xCuerda(5) - X0 + 3}" height="6" rx="1.5"/>`);
    } else {
      partes.push(`<text class="fr" x="${X0 - 6}" y="${Y0 + DY * 0.5 + 4}" text-anchor="end">${base}</text>`);
    }
    // cuerdas verticales (más gruesas las graves)
    for (let i = 0; i < 6; i++) {
      partes.push(`<line class="cuerda" x1="${xCuerda(i)}" x2="${xCuerda(i)}" y1="${Y0}" y2="${Y0 + DY * FILAS}" stroke-width="${(2.2 - i * 0.28).toFixed(2)}"/>`);
    }
    // cejilla
    const cej = acorde.cejilla;
    if (cej) {
      const iDesde = 6 - cej.desde, iHasta = 6 - cej.hasta;
      const y = yFila(cej.traste);
      partes.push(`<rect class="cejilla" x="${xCuerda(iDesde) - 8}" y="${y - 8}" width="${xCuerda(iHasta) - xCuerda(iDesde) + 16}" height="16" rx="8"/>`);
      partes.push(`<text class="num" x="${(xCuerda(iDesde) + xCuerda(iHasta)) / 2}" y="${y + 4}" text-anchor="middle">1</text>`);
    }
    // marcas encima: x y o
    trastes.forEach((t, i) => {
      const x = xCuerda(i), y = Y0 - 17;
      const esRaiz = acorde.raiz === 6 - i;
      if (t === "x") {
        partes.push(`<path class="marca-x" d="M${x - 4.5} ${y - 4.5} L${x + 4.5} ${y + 4.5} M${x + 4.5} ${y - 4.5} L${x - 4.5} ${y + 4.5}" stroke="#df5b3f" stroke-width="2.4" stroke-linecap="round"/>`);
      } else if (t === 0) {
        partes.push(`<circle class="marca-o" cx="${x}" cy="${y}" r="5"${esRaiz ? ' style="stroke:#df5b3f"' : ""}/>`);
      }
    });
    // dedos
    trastes.forEach((t, i) => {
      if (typeof t !== "number" || t <= 0) return;
      const dedo = acorde.dedos ? acorde.dedos[i] : 0;
      if (cej && t === cej.traste && dedo === 1 && (6 - i) <= cej.desde && (6 - i) >= cej.hasta) return;
      const x = xCuerda(i), y = yFila(t);
      const esRaiz = acorde.raiz === 6 - i;
      partes.push(`<circle class="punto${esRaiz ? " raiz" : ""}" cx="${x}" cy="${y}" r="7.6"/>`);
      if (dedo) partes.push(`<text class="num" x="${x}" y="${y + 4}" text-anchor="middle">${dedo}</text>`);
    });
    // notas de las cuerdas al aire
    if (conNotas) {
      NOTAS_AFINACION.forEach((n, i) => {
        partes.push(`<text class="nota-cuerda" x="${xCuerda(i)}" y="${Y0 + DY * FILAS + 18}" text-anchor="middle">${n}</text>`);
      });
    }

    const titulo = `Diagrama de ${acorde.nombre || acorde.id}`;
    return `<svg class="diagrama" viewBox="0 0 ${W} ${H}" role="img" aria-label="${titulo}" xmlns="http://www.w3.org/2000/svg">${partes.join("")}</svg>`;
  }

  window.diagramaSVG = diagramaSVG;
})();
