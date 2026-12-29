/* =========================================================
   Ficha de piano para imprimir: una hoja A4 con teclado,
   pentagramas a lo ancho y dibujos para colorear.
   ========================================================= */
(function () {
  const P = Partitura;
  const W = 924, H = 1307, X0 = 47, X1 = 876, NEGRO = "#222";
  const COLOR = { C: "#e2402b", D: "#f08a1c", E: "#f2c21a", F: "#4b9c33", G: "#1f7db5", A: "#6a3d8f", B: "#ef8b9b" };
  const PASO = 7, MI4 = 4 * 7 + 2;
  const COMPAS = { "4/4": 4, "3/4": 3, "6/8": 3, "3/8": 1.5, "2/4": 2 };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const nom = (n) => P.nombre(n, "solfeo").toUpperCase();
  const texto = (x, y, t, tam, op = {}) => `<text x="${x}" y="${y}" font-size="${tam}" font-weight="${op.peso || 400}" text-anchor="${op.ancla || "middle"}" fill="${op.color || NEGRO}">${esc(t)}</text>`;
  const partir = (t, max) => t.split(" ").reduce((l, p) => {
    if (l.length && (l[l.length - 1] + " " + p).length <= max) l[l.length - 1] += " " + p; else l.push(p);
    return l;
  }, []);

  /* ---------- Cabecera ---------- */
  function cabecera(c) {
    let tam = 45, lineas = [c.titulo];
    if (c.titulo.length > 19) { lineas = partir(c.titulo, 22); tam = 36; }
    let y = lineas.length > 1 ? 68 : 82, s = "";
    lineas.forEach((l, i) => { s += texto(X0, y + i * 38, l, tam, { peso: 700, ancla: "start" }); });
    y += (lineas.length - 1) * 38 + 33;
    s += texto(X0, y, c.autor, 21, { ancla: "start" });
    s += texto(X0, y + 36, "El número es el dedo: el 1 es el pulgar.", 18, { ancla: "start" });
    s += texto(X0, y + 61, "Si está rodeado, coloca ahí la mano.", 18, { ancla: "start" });
    return s + teclado(c);
  }
  function teclado(c) {
    const notas = c.notas.filter((n) => !n.silencio);
    let a = Math.min(...notas.map((n) => n.grado)), b = Math.max(...notas.map((n) => n.grado));
    while (b - a < 7) { if (a > 28) a--; else b++; }
    const x0 = 519, ancho = 354, y0 = 40, alto = 120, w = ancho / (b - a + 1), r = Math.min(12, w * 0.27);
    let s = "", negras = "";
    for (let g = a; g <= b; g++) {
      const x = x0 + (g - a) * w, letra = P.LETRAS[g % 7], n = { letra, alt: 0, octava: Math.floor(g / 7) };
      s += `<rect x="${x}" y="${y0}" width="${w}" height="${alto}" rx="4" fill="#fff" stroke="${NEGRO}" stroke-width="2.5"/>
        <circle cx="${x + w / 2}" cy="${y0 + 97}" r="${r}" fill="${COLOR[letra]}"/>`;
      s += texto(x + w / 2, y0 + alto + 21, nom(n), Math.min(16, w * 0.4), { peso: 600 });
      if (g < b && !"EB".includes(letra)) {
        const usada = notas.find((m) => m.alt && ((m.grado === g && m.alt === 1) || (m.grado === g + 1 && m.alt === -1)));
        negras += `<rect x="${x + w * 0.7}" y="${y0}" width="${w * 0.6}" height="71" rx="2" fill="${NEGRO}"/>`;
        if (usada) negras += `<circle cx="${x + w}" cy="${y0 + 54}" r="${w * 0.24}" fill="${COLOR[usada.letra]}"/>` +
          texto(x + w, y0 + 54 + w * 0.13, usada.alt === 1 ? "♯" : "♭", w * 0.38, { peso: 700, color: "#fff" });
      }
    }
    return s + negras;
  }

  /* ---------- Líneas de música ---------- */
  // Posición de cada nota dentro del compás, para unir las corcheas de cada tiempo
  function preparar(c) {
    const total = COMPAS[c.compas] || 4, largo = /8$/.test(c.compas) ? 1.5 : 1;
    const lista = [];
    let compas = 0;
    c.frases.forEach((f) => f.notas.forEach((n, i) => {
      if (f.barras.includes(i)) compas++;
      lista.push({ n, compas });
      if (i === f.notas.length - 1 && f.barras.includes(f.notas.length)) compas++;
    }));
    const primero = lista.filter((x) => x.compas === 0).reduce((s, x) => s + x.n.dur, 0);
    let pos = Math.max(0, total - primero), ant = 0;
    lista.forEach((x) => {
      if (x.compas !== ant) { pos = 0; ant = x.compas; }
      x.n.tiempo = `${x.compas}:${Math.floor(pos / largo + 1e-6)}`;
      pos += x.n.dur;
    });
  }
  function juntar(c, max) {
    const filas = [];
    c.frases.forEach((f) => {
      const u = filas[filas.length - 1];
      if (u && !f.parte && u.notas.length + f.notas.length <= max) {
        const d = u.notas.length;
        f.barras.forEach((b) => u.barras.push(b + d));
        u.notas.push(...f.notas);
      } else filas.push({ notas: [...f.notas], barras: [...f.barras], parte: f.parte });
    });
    return filas;
  }
  const abajo = (n) => n.grado >= 4 * 7 + 6;

  // Devuelve { alto, dibujar(y) }: el alto depende de lo agudas y graves que sean las notas
  function fila(f, op) {
    const { notas, barras } = f;
    const y = (g) => 56 - (g - MI4) * PASO;                       // 0 = línea de arriba, 56 = la de abajo
    const x0 = X0 + (op.compas ? 82 : 66), x1 = X1 - (op.ultima ? 22 : 10);
    const pesos = notas.map((n) => 1 + 0.14 * n.dur + (n.alt ? 0.25 : 0));
    const suma = pesos.reduce((a, b) => a + b, 0) + barras.length * 0.25;
    const u = (x1 - x0) / suma, xs = [], xb = {};
    let x = x0;
    notas.forEach((n, i) => {
      if (barras.includes(i)) { xb[i] = x + 0.125 * u; x += 0.25 * u; }
      xs.push(x + (pesos[i] * u) / 2 + (n.alt ? 0.1 * u : 0)); x += pesos[i] * u;
    });
    if (barras.includes(notas.length)) xb[notas.length] = X1;

    // corcheas unidas
    const grupos = [];
    notas.forEach((n, i) => {
      const g = grupos[grupos.length - 1];
      if (n.silencio || n.dur >= 1) return;
      if (g && g[g.length - 1] === i - 1 && notas[g[0]].tiempo === n.tiempo) g.push(i); else grupos.push([i]);
    });
    const punta = notas.map((n) => n.silencio ? 28 : y(n.grado) + (abajo(n) ? 50 : -50)), baja = notas.map((n) => !n.silencio && abajo(n));
    const unidas = grupos.filter((g) => g.length > 1);
    unidas.forEach((g) => {
      const media = g.reduce((s, i) => s + notas[i].grado, 0) / g.length, d = media >= 4 * 7 + 6;
      const py = d ? Math.max(...g.map((i) => y(notas[i].grado))) + 42 : Math.min(...g.map((i) => y(notas[i].grado))) - 42;
      g.forEach((i) => { baja[i] = d; punta[i] = py; });
    });

    const tocadas = notas.map((n, i) => ({ n, i })).filter((q) => !q.n.silencio);
    const arriba = Math.min(0, ...tocadas.map(({ n, i }) => Math.min(y(n.grado) - 9, punta[i] - (n.tres && !baja[i] ? 18 : 0))));
    const fondo = Math.max(56, ...tocadas.map(({ n, i }) => Math.max(y(n.grado) + 9, punta[i] + (n.tres && baja[i] ? 20 : 0))));
    const conLetra = notas.some((n) => n.silaba);
    const yDedo = arriba - 14, yNombre = Math.max(fondo + 24, 88), yLetra = yNombre + 20;
    const techo = yDedo - 22 - (f.parte ? 30 : 0), suelo = (conLetra ? yLetra : yNombre) + 5;
    const hueco = u * 1.05, largoNom = Math.max(...tocadas.map(({ n }) => nom(n).length)), tamNombre = Math.min(17, hueco * 0.42, (hueco * 1.5) / largoNom), tamLetra = Math.min(14, hueco * 0.32);

    function dibujar(arr) {
      let s = f.parte ? texto(X0, techo + 16, f.parte, 19, { peso: 700, ancla: "start" }) : "";
      for (let k = 0; k < 5; k++) s += `<line x1="${X0}" x2="${X1}" y1="${k * 14}" y2="${k * 14}" stroke="${NEGRO}" stroke-width="1.6"/>`;
      s += `<text x="${X0 + 5}" y="42" font-size="56" class="fp-musica">𝄞</text>`;
      if (op.compas) { const [a, b] = op.compas.split("/"); s += texto(X0 + 60, 26, a, 32, { peso: 700 }) + texto(X0 + 60, 54, b, 32, { peso: 700 }); }
      Object.entries(xb).forEach(([i, q]) => {
        if (op.ultima && +i === notas.length) return;
        s += `<line x1="${q}" x2="${q}" y1="0" y2="56" stroke="${NEGRO}" stroke-width="2"/>`;
      });
      if (op.ultima) s += `<line x1="${X1 - 12}" x2="${X1 - 12}" y1="0" y2="56" stroke="${NEGRO}" stroke-width="2"/><rect x="${X1 - 6}" y="0" width="6" height="56" fill="${NEGRO}"/>`;
      notas.forEach((n, i) => {
        const cx = xs[i];
        if (n.silencio) {
          s += `<text x="${cx}" y="42" font-size="50" text-anchor="middle" class="fp-musica">${{ 0.5: "𝄾", 1: "𝄽", 2: "𝄼" }[n.dur]}</text>`;
          return;
        }
        const cy = y(n.grado), col = COLOR[n.letra], px = cx + (baja[i] ? -8 : 8);
        for (let g = MI4 - 2; g >= n.grado; g -= 2) s += `<line x1="${cx - 18}" x2="${cx + 18}" y1="${y(g)}" y2="${y(g)}" stroke="${NEGRO}" stroke-width="1.6"/>`;
        for (let g = MI4 + 10; g <= n.grado; g += 2) s += `<line x1="${cx - 18}" x2="${cx + 18}" y1="${y(g)}" y2="${y(g)}" stroke="${NEGRO}" stroke-width="1.6"/>`;
        if (n.dur < 4) s += `<line x1="${px}" x2="${px}" y1="${cy}" y2="${punta[i]}" stroke="${col}" stroke-width="7"/>`;
        if (n.dur >= 2) s += `<ellipse cx="${cx}" cy="${cy}" rx="10" ry="6.5" fill="#fff" stroke="${col}" stroke-width="3.6"/>`;
        else s += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="8.5" fill="${col}"/>`;
        for (let c = 0; c < (n.dur >= 1 || unidas.some((g) => g.includes(i)) ? 0 : n.dur === 0.25 ? 2 : 1); c++) {
          const d = baja[i] ? -1 : 1;
          s += `<path d="M${px + 2} ${punta[i] + 11 * d * c} q2 ${10 * d} 9 ${16 * d} q8 ${8 * d} 2 ${17 * d}" fill="none" stroke="${NEGRO}" stroke-width="3.4" stroke-linecap="round"/>`;
        }
        if (n.tres) s += texto(px, baja[i] ? punta[i] + 17 : punta[i] - 6, "3", 14, { peso: 600 });
        if ([0.75, 1.5, 3].includes(n.dur)) s += `<circle cx="${cx + 19}" cy="${cy - 5}" r="3.2" fill="${NEGRO}"/>`;
        if (n.alt) s += `<text x="${cx - 19}" y="${cy + 8}" font-size="25" text-anchor="middle" class="fp-musica">${n.alt === 1 ? "♯" : "♭"}</text>`;
        if (n.liga) {
          const fin = i + 1 < notas.length ? xs[i + 1] : X1, d = baja[i] ? -1 : 1, ya = cy + 13 * d;
          s += `<path d="M${cx + 4} ${ya} Q${(cx + fin) / 2} ${ya + 13 * d} ${fin - 4} ${ya}" fill="none" stroke="${NEGRO}" stroke-width="2.4"/>`;
        }
        if (n.ligada) return;
        if (n.colocar) s += `<circle cx="${cx}" cy="${yDedo - 6}" r="14" fill="none" stroke="${NEGRO}" stroke-width="2"/>`;
        s += texto(cx, yDedo, n.dedo, 19, { peso: 500 });
        s += texto(cx, yNombre, nom(n), tamNombre, { peso: 600 });
        if (n.silaba) s += texto(cx, yLetra, n.silaba, tamLetra, { color: "#555" });
      });
      unidas.forEach((g) => {
        const lado = baja[g[0]] ? -8 : 8, k = baja[g[0]] ? -6 : 0;
        s += `<rect x="${xs[g[0]] + lado - 3.5}" y="${punta[g[0]] + k}" width="${xs[g[g.length - 1]] - xs[g[0]] + 7}" height="6" fill="${NEGRO}"/>`;
        // segunda barra de las semicorcheas
        g.forEach((i, j) => {
          if (notas[i].dur !== 0.25) return;
          const sig = j + 1 < g.length && notas[g[j + 1]].dur === 0.25, ant = j && notas[g[j - 1]].dur === 0.25;
          const x2 = sig ? xs[g[j + 1]] : ant ? null : xs[i] + (j ? -14 : 14);
          if (x2 !== null) s += `<rect x="${Math.min(xs[i], x2) + lado - 3.5}" y="${punta[g[0]] + k + (lado < 0 ? -10 : 10)}" width="${Math.abs(x2 - xs[i]) + (sig ? 7 : 0)}" height="5" fill="${NEGRO}"/>`;
        });
      });
      return `<g transform="translate(0 ${arr - techo})">${s}</g>`;
    }
    return { alto: suelo - techo, dibujar };
  }

  /* ---------- Dibujos para colorear ---------- */
  function dibujos() {
    const tr = `fill="#fff" stroke="${NEGRO}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
    const poli = (cx, cy, n, r1, r2) => `<polygon points="${Array.from({ length: n * 2 }, (_, i) => {
      const r = i % 2 ? r2 : r1, a = (i * Math.PI) / n - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ")}" ${tr}/>`;
    const cara = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" ${tr}><path d="M-24 -6 q8 -12 16 0 M8 -6 q8 -12 16 0" fill="none"/><path d="M-22 11 h44 q-22 26 -44 0z"/></g>`;
    return `${poli(157, 1165, 12, 106, 76)}<circle cx="157" cy="1165" r="54" ${tr}/>${cara(157, 1163, 1)}
      <text x="462" y="1096" font-size="43" font-weight="700" text-anchor="middle" fill="#fff" stroke="${NEGRO}" stroke-width="2.6" letter-spacing="3">¡Colorea!</text>
      <path d="M414 1240 V1137 L538 1118 V1221 H519 V1157 L433 1169 V1240z" ${tr}/>
      <ellipse cx="396" cy="1238" rx="40" ry="31" ${tr}/><ellipse cx="500" cy="1220" rx="40" ry="31" ${tr}/>${cara(396, 1236, 0.7)}${cara(500, 1218, 0.7)}
      ${poli(342, 1173, 5, 22, 10)}${poli(577, 1238, 5, 22, 10)}
      <path d="M767 1254 C735 1222 671 1192 671 1136 C671 1080 745 1070 767 1117 C789 1070 863 1080 863 1136 C863 1192 799 1222 767 1254z" ${tr}/>
      ${cara(767, 1160, 1)}<circle cx="714" cy="1170" r="11" ${tr}/><circle cx="819" cy="1170" r="11" ${tr}/>`;
  }

  /* ---------- Página ---------- */
  function paginas(c) {
    preparar(c);
    const Y0 = 222, FIN = 1270, consejo = partir(c.consejo, 92), hConsejo = consejo.length * 23 + 18;
    const intento = (max) => {
      const g = juntar(c, max);
      return g.map((f, i) => fila(f, { compas: i === 0 ? c.compas : null, ultima: i === g.length - 1 }));
    };
    const alto = (fs) => fs.reduce((s, f) => s + f.alto, 0) + (fs.length - 1) * 12;
    const cabe = { true: 1040 - Y0 - hConsejo, false: FIN - Y0 - hConsejo };
    let filas, conDibujos;
    for (const [max, d] of [[1, true], [17, true], [20, true], [17, false], [20, false], [24, false]]) {
      filas = intento(max); conDibujos = d;
      if (alto(filas) <= cabe[d]) break;
      filas = null;
    }
    let hojas = filas ? [filas] : [[]];
    if (!filas) {                                               // muy larga: varias hojas
      conDibujos = false;
      intento(24).forEach((f) => {
        const h = hojas[hojas.length - 1];
        if (h.length && alto([...h, f]) > (hojas.length === 1 ? cabe.false : FIN - 90 - hConsejo)) hojas.push([f]); else h.push(f);
      });
    }
    return hojas.map((fs, p) => {
      const y0 = p ? 90 : Y0, ult = p === hojas.length - 1;
      const hueco = Math.min(46, 12 + ((conDibujos ? 1040 : FIN) - y0 - hConsejo - alto(fs)) / fs.length);
      let y = y0, s = p ? texto(X0, 60, `${c.titulo} · hoja ${p + 1}`, 24, { peso: 700, ancla: "start" }) : cabecera(c);
      fs.forEach((f) => { s += f.dibujar(y); y += f.alto + hueco; });
      if (ult) consejo.forEach((l, i) => { s += texto(W / 2, Math.min(y + 14, (conDibujos ? 1040 : FIN) - hConsejo + 26) + i * 23, l, 18); });
      if (ult && conDibujos) s += dibujos();
      return `<svg class="ficha-a4" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
    });
  }
  window.FichaPiano = { paginas, COMPAS };
})();
