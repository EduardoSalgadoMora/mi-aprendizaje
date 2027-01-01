/* =========================================================
   Sonido: cuerda pulsada sintetizada (Karplus-Strong),
   acordes, notas de afinación y metrónomo. Sin archivos de audio.
   ========================================================= */
(function () {
  const MIDI_AIRE = [40, 45, 50, 55, 59, 64]; // guitarra: Mi2 La2 Re3 Sol3 Si3 Mi4
  const MIDI_UKE = [67, 60, 64, 69];          // ukelele: Sol4 Do4 Mi4 La4 (el Sol va agudo)
  const afinacion = (acorde) => acorde.afinacion || (acorde.trastes.length === 4 ? MIDI_UKE : MIDI_AIRE);
  let ctx = null;
  let salida = null;
  const cache = new Map();

  function contexto() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      salida = ctx.createGain();
      salida.gain.value = 0.55;
      salida.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  const frecuencia = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

  // Genera (y guarda) el sonido de una cuerda pulsada
  function bufferCuerda(midi, duracion = 2.6, brillo = 0.5) {
    const clave = midi + ":" + duracion + ":" + brillo;
    if (cache.has(clave)) return cache.get(clave);
    const c = contexto();
    const sr = c.sampleRate;
    const n = Math.floor(sr * duracion);
    const buf = c.createBuffer(1, n, sr);
    const d = buf.getChannelData(0);
    const periodo = sr / frecuencia(midi);
    const N = Math.max(2, Math.round(periodo));
    // ruido inicial algo filtrado (más cálido)
    let ant = 0;
    for (let i = 0; i < N; i++) {
      const r = Math.random() * 2 - 1;
      ant = ant + brillo * (r - ant);
      d[i] = ant;
    }
    const caida = 0.996 - (midi - 40) * 0.00004;
    for (let i = N; i < n; i++) {
      d[i] = caida * 0.5 * (d[i - N] + d[i - N + 1 < i ? i - N + 1 : i - N]);
    }
    cache.set(clave, buf);
    return buf;
  }

  function tocarMidi(midi, cuando = 0, volumen = 0.5, duracion = 2.6) {
    const c = contexto();
    const t = cuando || c.currentTime;
    const src = c.createBufferSource();
    src.buffer = bufferCuerda(midi, duracion);
    const g = c.createGain();
    g.gain.setValueAtTime(volumen, t);
    g.gain.setTargetAtTime(0, t + duracion * 0.7, 0.15);
    src.connect(g).connect(salida);
    src.start(t);
    src.stop(t + duracion);
  }

  // Nota de piano: varios armónicos que se apagan, los agudos antes
  function tocarPiano(midi, duracion = 1, volumen = 1) {
    const c = contexto();
    const t = c.currentTime + 0.01, f = frecuencia(midi), cola = Math.max(0.5, duracion) + 0.5;
    [1, 0.45, 0.22, 0.1, 0.05].forEach((vol, k) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f * (k + 1) * (1 + 0.0004 * k * k);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.38 * vol * volumen, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + cola / (1 + k * 0.35));
      o.connect(g).connect(salida);
      o.start(t); o.stop(t + cola + 0.05);
    });
  }

  // Midi de cada cuerda que suena en un acorde (de la cuerda más alta en número a la 1ª)
  function notasAcorde(acorde) {
    const af = afinacion(acorde);
    return acorde.trastes.map((t, i) => (t === "x" ? null : af[i] + t));
  }

  /* direccion: "abajo" (grave → agudo) o "arriba" (agudo → grave) */
  function rasguear(acorde, opciones = {}) {
    const c = contexto();
    const t0 = opciones.cuando || c.currentTime;
    const dir = opciones.direccion || "abajo";
    const separacion = opciones.separacion ?? 0.028;
    const volumen = opciones.volumen ?? 0.38;
    const duracion = opciones.duracion ?? 2.6;
    let notas = notasAcorde(acorde).filter((m) => m !== null);
    if (dir === "arriba") notas = notas.reverse().slice(0, 4);
    notas.forEach((m, k) => tocarMidi(m, t0 + k * separacion, volumen * (dir === "arriba" ? 0.8 : 1), duracion));
  }

  // Una sola cuerda del acorde (para arpegios). cuerda: 1..6
  function pulsarCuerda(acorde, cuerda, cuando) {
    const i = acorde.trastes.length - cuerda;
    const t = acorde.trastes[i];
    if (t === undefined || t === "x") return;
    tocarMidi(afinacion(acorde)[i] + t, cuando, 0.5, 2.2);
  }

  // Golpe apagado: ruido corto y seco
  function golpeApagado(cuando) {
    const c = contexto();
    const t = cuando || c.currentTime;
    const n = Math.floor(c.sampleRate * 0.06);
    const buf = c.createBuffer(1, n, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const src = c.createBufferSource();
    src.buffer = buf;
    const filtro = c.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.frequency.value = 1800;
    const g = c.createGain();
    g.gain.value = 0.9;
    src.connect(filtro).connect(g).connect(salida);
    src.start(t);
  }

  function click(cuando, fuerte) {
    const c = contexto();
    const t = cuando || c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.frequency.value = fuerte ? 1600 : 1000;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(fuerte ? 0.5 : 0.3, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    osc.connect(g).connect(salida);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  /* Metrónomo con programación anticipada (preciso aunque la página vaya lenta)
     opciones: bpm, porTiempo, tiempos, alPaso(indice, cuandoAudio), click (bool) */
  function Metronomo(opciones) {
    this.op = Object.assign({ bpm: 80, porTiempo: 1, tiempos: 4, click: true }, opciones);
    this.activo = false;
  }
  Metronomo.prototype.iniciar = function () {
    const c = contexto();
    this.activo = true;
    this.paso = 0;
    this.siguiente = c.currentTime + 0.12;
    const programar = () => {
      if (!this.activo) return;
      const dur = 60 / this.op.bpm / this.op.porTiempo;
      while (this.siguiente < c.currentTime + 0.12) {
        const total = this.op.tiempos * this.op.porTiempo;
        const idx = this.paso % total;
        const enTiempo = idx % this.op.porTiempo === 0;
        if (this.op.click && enTiempo) click(this.siguiente, idx === 0);
        if (this.op.alPaso) {
          const cuando = this.siguiente;
          this.op.alPaso(idx, cuando);
        }
        this.siguiente += dur;
        this.paso++;
      }
      this.timer = setTimeout(programar, 25);
    };
    programar();
  };
  Metronomo.prototype.parar = function () {
    this.activo = false;
    clearTimeout(this.timer);
  };
  Metronomo.prototype.retrasoMs = function (cuandoAudio) {
    return Math.max(0, (cuandoAudio - contexto().currentTime) * 1000);
  };

  window.Sonido = {
    MIDI_AIRE, MIDI_UKE, contexto, tocarMidi, tocarPiano, rasguear, pulsarCuerda, golpeApagado, click, Metronomo,
    tocarCuerdaAlAire: (cuerda) => tocarMidi(MIDI_AIRE[6 - cuerda], 0, 0.6, 3.5)
  };
})();
