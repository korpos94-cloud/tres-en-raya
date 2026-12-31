/* ============================================================
   sonidos.js — SONIDOS Y MÚSICA
   ------------------------------------------------------------
   Los sonidos de siempre se fabrican al momento con el
   altavoz del navegador (WebAudio): no hay archivos que
   cargar. Cada tema trae además SU sonido (la trompeta del
   elefante, el «ho ho ho», un riff, la bocina) y su música
   de fondo, incrustados en los archivos perezosos del tema
   (src/js/temas/): solo se descargan si el tema se elige
   (y la música, solo si se enciende en Ajustes; viene
   apagada). Volúmenes separados: efectos y música, y el
   interruptor general de sonidos manda sobre los dos.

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

  function ajustesActuales() {
    return window.Ajustes ? window.Ajustes.obtener()
      : { sonido: true, volumen: 0.7, volumenMusica: 0.5,
          musica: false, tema: 'clasico' };
  }

  // --- El sonido propio de cada tema (efecto) ---
  var reproductorTema = null;
  function sonidoTema() {
    var ajustes = ajustesActuales();
    if (!ajustes.sonido || ajustes.volumen <= 0) return false;
    var datos = window.TEMAS_JUEGO &&
      window.TEMAS_JUEGO[ajustes.tema];
    if (!datos || !datos.sonido || typeof Audio === 'undefined') {
      return false;
    }
    if (!reproductorTema) reproductorTema = new Audio();
    reproductorTema.src = datos.sonido;
    reproductorTema.volume = Math.min(1, ajustes.volumen);
    var promesa = reproductorTema.play();
    if (promesa && promesa.catch) promesa.catch(function () {});
    return true;
  }

  // --- Música de fondo del tema (bucle, apagada de fábrica) ---
  var reproductorMusica = null;
  var musicaTemaActual = null;

  // Enciende, apaga o cambia la música según los ajustes.
  // Se llama al tocar el interruptor, al cambiar de tema y
  // en el primer toque del jugador (sin toque, el navegador
  // no deja sonar: si play() falla, se reintenta al tocar).
  function actualizarMusica() {
    var ajustes = ajustesActuales();
    var debeSonar = ajustes.sonido && ajustes.musica &&
      ajustes.volumenMusica > 0 && ajustes.tema !== 'clasico';
    if (!debeSonar) {
      if (reproductorMusica) reproductorMusica.pause();
      return;
    }
    var datos = window.MUSICA_TEMAS &&
      window.MUSICA_TEMAS[ajustes.tema];
    if (!datos) {
      // Aún no descargada: se pide y, al llegar, se reintenta
      // solo si sigue tocando sonar (ajustes de ese momento).
      if (window.Temas) {
        window.Temas.cargarMusica(ajustes.tema).then(function (ok) {
          if (ok) actualizarMusica();
        });
      }
      return;
    }
    if (typeof Audio === 'undefined') return;
    if (!reproductorMusica) {
      reproductorMusica = new Audio();
      reproductorMusica.loop = true;
    }
    if (musicaTemaActual !== ajustes.tema) {
      musicaTemaActual = ajustes.tema;
      reproductorMusica.src = datos;
    }
    reproductorMusica.volume = Math.min(1, ajustes.volumenMusica);
    if (reproductorMusica.paused) {
      var promesa = reproductorMusica.play();
      if (promesa && promesa.catch) promesa.catch(function () {});
    }
  }

  // Los sonidos con nombre que usa el juego. Al crear un juego
  // nuevo, añade aquí los tuyos (p. ej. 'ficha', 'dado', 'oca').
  window.Sonidos = {
    clic:   function () { nota(600, 0.08, 0); },
    acierto: function () { nota(880, 0.12, 0); nota(1320, 0.16, 0.09); },
    error:  function () { nota(200, 0.2, 0); },
    fin:    function () { nota(523, 0.15, 0); nota(659, 0.15, 0.14); nota(784, 0.3, 0.28); },
    // Al ganar (o al tocar tu avatar en el menú): suena el
    // tema; en Clásico o sin descargar, las notas de siempre.
    celebracion: function (ganoJugador) {
      if (sonidoTema()) return;
      if (ganoJugador) window.Sonidos.acierto();
      else window.Sonidos.fin();
    },
    sonidoTema: function () {
      if (!sonidoTema()) window.Sonidos.acierto();
    },
    actualizarMusica: actualizarMusica
  };
})();
