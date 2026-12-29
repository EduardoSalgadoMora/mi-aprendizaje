/* =========================================================
   Partitura de colores: pentagrama con un color por nota,
   el dedo encima, la sílaba debajo y el nombre de la nota.
   ========================================================= */
(function () {
  const LETRAS = "CDEFGAB";
  const SEMITONOS = [0, 2, 4, 5, 7, 9, 11];
  const SOLFEO = { C: "Do", D: "Re", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
  // Los de la ficha de Edu; el Si (rosa) no salía en ella
  const COLORES = { C: "#e2402b", D: "#f08a1c", E: "#f2c200", F: "#86b81c", G: "#1585a5", A: "#6b3fa0", B: "#e0559b" };
  const TINTA = { E: "#221b30", F: "#221b30", D: "#221b30" }; // texto oscuro sobre colores claros
  const DURACIONES = { "": 1, "-": 2, "--": 3, "---": 4, ".": 1.5, "_": 0.5, "_.": 0.75, "=": 0.25, "t": 1 / 3 };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function leerNota(txt) {
    const r = txt.match(/^R(--?|_)?$/);
    if (r) return { silencio: true, dur: DURACIONES[r[1] || ""] };
    const m = txt.match(/^([A-G])([#b]?)(\d?)(-{0,3}|\.|_\.?|=|t)(~?)$/);
    if (!m) throw new Error(`Nota no válida: ${txt}`);
    const i = LETRAS.indexOf(m[1]), alt = { "#": 1, b: -1 }[m[2]] || 0, octava = m[3] ? +m[3] : 4;
    return { letra: m[1], alt, octava, figura: m[4], dur: DURACIONES[m[4]], liga: !!m[5], grado: octava * 7 + i, midi: 12 * (octava + 1) + SEMITONOS[i] + alt };
  }

  // Convierte una frase de data/piano.js en { notas, barras } (barras: índice de nota tras la que va)
  function leerFrase(f) {
    const notas = [], barras = [];
    f.notas.trim().split(/\s+/).forEach((x) => { if (x === "|") barras.push(notas.length); else notas.push(leerNota(x)); });
    const dedos = (f.dedos || "").trim().split(/\s+/), letra = (f.letra || "").trim().split(/\s+/);
    // tresillos: la nota del medio lleva el 3
    let k = 0;
    notas.forEach((n) => { k = n.figura === "t" ? k + 1 : 0; n.tres = k % 3 === 2; });
    // tras una ligadura (~) la nota se mantiene: ni dedo ni sílaba
    notas.forEach((n, i) => { n.ligada = !!(i && notas[i - 1].liga); });
    notas.filter((n) => !n.silencio && !n.ligada).forEach((n, i) => {
      const d = dedos[i] || "";
      n.dedo = d.replace(/[()]/g, "");
      n.colocar = d.startsWith("(");
      n.silaba = letra[i] || "";
    });
    return { notas, barras };
  }

  function nombre(n, modo) {
    const marca = (n.octava > 4 ? "↑" : "↓").repeat(Math.abs(n.octava - 4));
    const alt = n.alt === 1 ? "♯" : n.alt === -1 ? "♭" : "";
    return (modo === "solfeo" ? SOLFEO[n.letra] : n.letra) + alt + marca;
  }

  /* op: { modo: "letras"|"solfeo", compas (solo en la primera frase), desde: índice de la primera nota } */
  function svg(frase, op) {
    const { notas, barras } = frase;
    const W = 600, PASO = 6, MI4 = 4 * 7 + 2;     // BASE: línea de abajo (Mi)
    // las notas muy agudas necesitan más sitio encima del pentagrama
    const extra = Math.max(0, ...notas.map((n) => (n.silencio ? 0 : (n.grado - 39) * PASO))), BASE = 140 + extra;
    const x0 = op.compas ? 98 : 72, x1 = W - 16;
    const y = (g) => BASE - (g - MI4) * PASO;
    const pesos = notas.map((n) => 1 + 0.12 * n.dur);
    const suma = pesos.reduce((a, b) => a + b, 0);
    let acum = 0;
    const xs = pesos.map((p) => { const x = x0 + ((acum + p / 2) / suma) * (x1 - x0); acum += p; return x; });
    const lim = (i) => (i <= 0 ? x0 : i >= notas.length ? W - 4 : (xs[i - 1] + xs[i]) / 2);
    const conLetra = notas.some((n) => n.silaba);
    const yLetra = 196 + extra, yNombre = (conLetra ? 228 : 204) + extra, H = yNombre + 18;

    let s = "";
    for (let k = 0; k < 5; k++) s += `<line x1="4" x2="${W - 4}" y1="${BASE - k * 12}" y2="${BASE - k * 12}" class="pt-linea"/>`;
    s += `<text x="10" y="${BASE - 12}" class="pt-clave">𝄞</text>`;
    if (op.compas) {
      const [a, b] = op.compas.split("/");
      s += `<text x="78" y="${BASE - 26}" class="pt-compas">${a}</text><text x="78" y="${BASE - 2}" class="pt-compas">${b}</text>`;
    }
    barras.forEach((b) => { s += `<line x1="${lim(b)}" x2="${lim(b)}" y1="${BASE - 48}" y2="${BASE}" class="pt-linea"/>`; });

    notas.forEach((n, i) => {
      if (n.silencio) {
        const signo = { 0.5: "𝄾", 1: "𝄽", 2: "𝄼" }[n.dur];
        s += `<text x="${xs[i]}" y="${BASE - 12}" class="pt-silencio">${signo}</text>`;
        return;
      }
      const x = xs[i], yy = y(n.grado), color = COLORES[n.letra];
      const abajo = n.grado >= 4 * 7 + 6;                       // del Si hacia arriba, plica hacia abajo
      const px = abajo ? x - 7 : x + 7, py = abajo ? yy + 42 : yy - 42;
      let g = `<rect x="${x - 20}" y="34" width="40" height="${H - 34}" class="pt-zona"/>`;
      // líneas adicionales
      for (let q = MI4 + 10; q <= n.grado; q += 2) g += `<line x1="${x - 14}" x2="${x + 14}" y1="${y(q)}" y2="${y(q)}" class="pt-linea"/>`;
      for (let q = MI4 - 2; q >= n.grado; q -= 2) g += `<line x1="${x - 14}" x2="${x + 14}" y1="${y(q)}" y2="${y(q)}" class="pt-linea"/>`;
      if (n.dur < 4) g += `<line x1="${px}" x2="${px}" y1="${yy}" y2="${py}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
      for (let c = 0; c < (n.dur >= 1 ? 0 : n.dur === 0.25 ? 2 : 1); c++) {
        const d = abajo ? -1 : 1;
        g += `<path d="M${px} ${py + 10 * d * c} q3 ${10 * d} 11 ${14 * d} q5 ${6 * d} 1 ${15 * d}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
      }
      if (n.tres) g += `<text x="${px}" y="${abajo ? py + 18 : py - 7}" class="pt-tres">3</text>`;
      const hueca = n.dur >= 2;
      g += `<ellipse cx="${x}" cy="${yy}" rx="8.5" ry="6" transform="rotate(-20 ${x} ${yy})" class="${hueca ? "pt-hueca" : "pt-llena"}"${n.dur === 4 ? ` style="stroke:${color};stroke-width:4"` : ""}/>`;
      if ([".", "--", "_."].includes(n.figura)) g += `<circle cx="${x + 17}" cy="${yy - 4}" r="2.6" class="pt-llena"/>`;
      if (n.alt) g += `<text x="${x - 16}" y="${yy + 7}" class="pt-alteracion">${n.alt === 1 ? "♯" : "♭"}</text>`;
      if (n.liga) {
        const fin = i + 1 < notas.length ? xs[i + 1] : W - 4, d = abajo ? -1 : 1, ya = yy + 11 * d;
        g += `<path d="M${x + 3} ${ya} Q${(x + fin) / 2} ${ya + 11 * d} ${fin - 3} ${ya}" class="pt-ligadura"/>`;
      }
      if (n.ligada) { s += `<g class="pt-nota" data-i="${op.desde + i}">${g}</g>`; return; }
      // dedo
      if (n.colocar) g += `<circle cx="${x}" cy="52" r="14" class="pt-circulo"/>`;
      g += `<text x="${x}" y="59" class="pt-dedo">${esc(n.dedo)}</text>`;
      if (conLetra) g += `<text x="${x}" y="${yLetra}" class="pt-letra">${esc(n.silaba)}</text>`;
      // nombre de la nota
      const nom = nombre(n, op.modo), ancho = Math.max(24, nom.length * 9.5 + 10);
      g += `<rect x="${x - ancho / 2}" y="${yNombre - 12}" width="${ancho}" height="24" rx="8" fill="${color}"/>
        <text x="${x}" y="${yNombre + 6}" class="pt-nombre" fill="${TINTA[n.letra] || "#fff"}">${nom}</text>`;
      if (i < notas.length - 1 && !notas[i + 1].silencio && !notas[i + 1].ligada && !barras.includes(i + 1) && xs[i + 1] - x > ancho + 8) {
        g += `<text x="${(x + xs[i + 1]) / 2}" y="${yNombre + 5}" class="pt-guion">-</text>`;
      }
      s += `<g class="pt-nota" data-i="${op.desde + i}"><title>${nombre(n, "solfeo")} (${nombre(n)}) · dedo ${esc(n.dedo)}</title>${g}</g>`;
    });
    return `<svg class="partitura" viewBox="0 30 ${W} ${H - 30}" role="img" aria-label="${esc(notas.filter((n) => !n.silencio && !n.ligada).map((n) => nombre(n, op.modo)).join(" - "))}">${s}</svg>`;
  }

  window.Partitura = { leerFrase, svg, nombre, COLORES, TINTA, SOLFEO, LETRAS };
})();
