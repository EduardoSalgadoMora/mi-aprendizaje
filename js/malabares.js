/* =========================================================
   Animación de malabares a partir de un siteswap (asíncrono, manos alternas)
   Uso: const a = new AnimacionMalabares(canvas, { siteswap: "3", objeto: "bola" }); a.iniciar();
   objeto: "bola" | "maza" | "aro"
   ========================================================= */
(function () {
  const COLORES = ["#df5b3f", "#e9a23b", "#2b8c80", "#6c4fa3", "#3d7dd8", "#c2407a", "#7a9a2e"];
  const DWELL = 0.6;     // tiempo (en pulsos) que el objeto pasa en la mano
  const G = 2.2;         // «gravedad» de la animación
  const R_INT = 0.32, R_EXT = 1.0; // posición de lanzar (dentro) y recoger (fuera)

  function AnimacionMalabares(canvas, opciones) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.op = Object.assign({ siteswap: "3", objeto: "bola", inversa: false, giros: 1, velocidad: 1 }, opciones);
    this.patron = [...String(this.op.siteswap)].map((c) => parseInt(c, 36));
    const maxV = Math.max(...this.patron);
    this.alturaMax = Math.max(0.6, (G * Math.pow(Math.max(maxV, 3) - DWELL, 2)) / 8);
    this.pulso = maxV >= 5 ? 0.22 : 0.27; // segundos por pulso
    this.reiniciar();
  }

  AnimacionMalabares.prototype.reiniciar = function () {
    this.lanzamientos = [];   // { prop, t, v }
    this.llegadas = new Map(); // pulso → prop
    this.numProps = 0;
    this.generadoHasta = -1;
    this.inicioProp = [];      // pulso en que aparece cada prop
    this.tiempo = -1.5;        // empieza un poco antes del primer lanzamiento
  };

  AnimacionMalabares.prototype.generar = function (hasta) {
    const L = this.patron.length;
    while (this.generadoHasta < hasta) {
      const b = ++this.generadoHasta;
      const v = this.patron[b % L];
      if (v <= 0) continue;
      let prop = this.llegadas.get(b);
      if (prop === undefined) { prop = this.numProps++; this.inicioProp[prop] = b; }
      this.llegadas.delete(b);
      this.lanzamientos.push({ prop, t: b, v });
      this.llegadas.set(b + v, prop);
    }
  };

  // posición (x, y) y fracción de vuelo de un prop en el instante tau (en pulsos)
  AnimacionMalabares.prototype.posicion = function (prop, tau) {
    const ladoMano = (pulso) => (pulso % 2 === 0 ? -1 : 1); // mano izquierda / derecha en pantalla
    const lanzX = (lado) => lado * (this.op.inversa ? R_EXT : R_INT);
    const recogeX = (lado) => lado * (this.op.inversa ? R_INT : R_EXT);
    // último lanzamiento de este prop antes de tau
    let ult = null, sig = null;
    for (const l of this.lanzamientos) {
      if (l.prop !== prop) continue;
      if (l.t <= tau) ult = l; else { sig = l; break; }
    }
    if (!ult) {
      // aún en la mano, esperando su primer lanzamiento
      const lado = ladoMano(this.inicioProp[prop]);
      return { x: lanzX(lado) + lado * 0.08 * (prop % 2), y: -0.05, vuelo: null };
    }
    const { t, v } = ult;
    const ladoA = ladoMano(t), ladoB = ladoMano(t + v);
    if (v === 2) { // se sujeta en la mano
      return { x: lanzX(ladoA) * 1.15, y: 0.05, vuelo: null };
    }
    const dur = v - DWELL;
    const s = tau - t;
    if (s < dur) { // en el aire
      const p = s / dur;
      const x0 = lanzX(ladoA), x1 = recogeX(ladoB);
      const h = (G * dur * dur) / 8;
      return { x: x0 + (x1 - x0) * p, y: 4 * h * p * (1 - p), vuelo: p };
    }
    // en la mano: de recoger (fuera) a lanzar (dentro), por abajo
    const q = Math.min(1, (s - dur) / DWELL);
    const xa = recogeX(ladoB), xb = lanzX(ladoB);
    return { x: xa + (xb - xa) * q, y: -0.28 * Math.sin(Math.PI * q), vuelo: null };
  };

  AnimacionMalabares.prototype.dibujar = function () {
    const c = this.ctx, cv = this.canvas;
    const dpr = window.devicePixelRatio || 1;
    const W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const esc = Math.min(W / 3.2, (H - 30) / (this.alturaMax + 0.9));
    const ox = W / 2, oy = H - 50;
    const P = (x, y) => [ox + x * esc, oy - y * esc];

    // manos
    c.fillStyle = "#f1d7b8";
    c.strokeStyle = "#c79b6d";
    c.lineWidth = 2;
    [-1, 1].forEach((lado) => {
      const [hx, hy] = P(lado * 0.66, -0.2);
      c.beginPath();
      c.ellipse(hx, hy + 6, esc * 0.42, esc * 0.14, 0, 0, Math.PI);
      c.fill(); c.stroke();
    });

    this.generar(Math.ceil(this.tiempo) + 12);
    for (let prop = 0; prop < this.numProps; prop++) {
      const pos = this.posicion(prop, this.tiempo);
      const [x, y] = P(pos.x, pos.y);
      const color = COLORES[prop % COLORES.length];
      if (this.op.objeto === "maza") {
        const ang = pos.vuelo === null ? 0 : pos.vuelo * Math.PI * 2 * (this.op.giros || 1);
        c.save(); c.translate(x, y); c.rotate(ang);
        const L = esc * 0.5;
        c.fillStyle = color;
        c.beginPath(); c.ellipse(0, -L * 0.25, L * 0.17, L * 0.42, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#f8f2e7";
        c.fillRect(-L * 0.06, L * 0.1, L * 0.12, L * 0.45);
        c.fillStyle = color;
        c.beginPath(); c.arc(0, L * 0.58, L * 0.08, 0, Math.PI * 2); c.fill();
        c.restore();
      } else if (this.op.objeto === "aro") {
        c.strokeStyle = color; c.lineWidth = Math.max(3, esc * 0.06);
        c.beginPath(); c.arc(x, y, esc * 0.26, 0, Math.PI * 2); c.stroke();
      } else {
        const r = esc * 0.12;
        const grad = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
        grad.addColorStop(0, "#fff"); grad.addColorStop(0.25, color); grad.addColorStop(1, color);
        c.fillStyle = grad;
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    }
    // limpiar lanzamientos viejos
    if (this.lanzamientos.length > 400) {
      const corte = this.tiempo - 20;
      const porProp = new Map();
      this.lanzamientos.forEach((l) => { if (l.t < corte) porProp.set(l.prop, l); });
      const guardar = new Set(porProp.values());
      this.lanzamientos = this.lanzamientos.filter((l) => l.t >= corte || guardar.has(l));
    }
  };

  AnimacionMalabares.prototype.iniciar = function () {
    if (this.activo) return;
    this.activo = true;
    let antes = performance.now();
    const paso = (ahora) => {
      if (!this.activo) return;
      const dt = Math.min(0.1, (ahora - antes) / 1000);
      antes = ahora;
      this.tiempo += (dt / this.pulso) * this.op.velocidad;
      this.dibujar();
      this.raf = requestAnimationFrame(paso);
    };
    this.raf = requestAnimationFrame(paso);
  };
  AnimacionMalabares.prototype.parar = function () {
    this.activo = false;
    cancelAnimationFrame(this.raf);
  };

  window.AnimacionMalabares = AnimacionMalabares;
})();
