/* ============================================================
   sonidos.js — SONIDOS SIN ARCHIVOS
   ------------------------------------------------------------
   Los sonidos se fabrican al momento con el altavoz del
   navegador (WebAudio): no hay archivos de audio que cargar,
   así el juego pesa poco y funciona sin conexión.

   Los navegadores no dejan sonar nada hasta que el jugador
   toca algo (para que las webs no hagan ruido solas), por
   eso el «altavoz» se crea en el primer toque, no al cargar.
   ============================================================ */

(function () {
  'use strict';

  var contexto = null; // el «altavoz», creado al primer uso

  function altavoz() {
    if (!contexto) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      contexto = new AudioCtx();
    }
    if (contexto.state === 'suspended') contexto.resume();
    return contexto;
  }

  // Una nota: frecuencia (tono), cuánto dura y cuándo empieza.
  function nota(frecuencia, duracion, retraso) {
    var ajustes = window.Ajustes ? window.Ajustes.obtener() : { sonido: true, volumen: 0.7 };
    if (!ajustes.sonido || ajustes.volumen <= 0) return;

    var ctx = altavoz();
    if (!ctx) return;

    var inicio = ctx.currentTime + (retraso || 0);
    var oscilador = ctx.createOscillator();
    var volumen = ctx.createGain();

    oscilador.type = 'sine';
    oscilador.frequency.value = frecuencia;

    // Volumen que baja poco a poco: suena suave, sin chasquido.
    volumen.gain.setValueAtTime(ajustes.volumen * 0.25, inicio);
    volumen.gain.exponentialRampToValueAtTime(0.001, inicio + duracion);

    oscilador.connect(volumen);
    volumen.connect(ctx.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + duracion);
  }

  // Los sonidos con nombre que usa el juego. Al crear un juego
  // nuevo, añade aquí los tuyos (p. ej. 'ficha', 'dado', 'oca').
  window.Sonidos = {
    clic:   function () { nota(600, 0.08, 0); },
    acierto: function () { nota(880, 0.12, 0); nota(1320, 0.16, 0.09); },
    error:  function () { nota(200, 0.2, 0); },
    fin:    function () { nota(523, 0.15, 0); nota(659, 0.15, 0.14); nota(784, 0.3, 0.28); }
  };
})();
