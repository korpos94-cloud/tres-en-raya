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

   Desde la 0.8.0 las acciones comunes intentan primero su
   clip real del registro retirable (recursos.js, CC0 de
   Kenney, pico ≈ −14 dBFS × volumen de efectos); si la
   entrada vale null o el archivo falla, suena el
   sintetizado. El sonido de cada tema sigue mandando en
   la celebración y al tocar el avatar.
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
  function nota(frecuencia, duracion, retraso, tipo) {
    var ajustes = window.Ajustes ? window.Ajustes.obtener() : { sonido: true, volumen: 0.7 };
    if (!ajustes.sonido || ajustes.volumen <= 0) return;

    var ctx = altavoz();
    if (!ctx) return;

    var inicio = ctx.currentTime + (retraso || 0);
    var oscilador = ctx.createOscillator();
    var volumen = ctx.createGain();

    oscilador.type = tipo || 'sine';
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
      ajustes.volumenMusica > 0;
    if (!debeSonar) {
      if (reproductorMusica) reproductorMusica.pause();
      pararMusicaClasica();
      return;
    }
    if (ajustes.tema === 'clasico') {
      if (reproductorMusica) reproductorMusica.pause();
      arrancarMusicaClasica(ajustes);
      return;
    }
    pararMusicaClasica();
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

  // Música clásica: arpegio suave sintetizado en bucle
  // (sin archivo; respeta interruptor y volumen de música).
  var temporizadorClasica = null, pasoClasica = 0;
  function pararMusicaClasica() {
    if (temporizadorClasica) { clearInterval(temporizadorClasica); temporizadorClasica = null; }
  }
  function arrancarMusicaClasica(ajustes) {
    if (temporizadorClasica) return;
    var notas = [262, 330, 392, 523, 392, 330, 294, 349, 440, 587, 440, 349];
    function tocar() {
      var a = ajustesActuales();
      if (!a.sonido || !a.musica || a.tema !== 'clasico' || a.volumenMusica <= 0) { pararMusicaClasica(); return; }
      var ctx = altavoz(); if (!ctx) return;
      var osc = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime;
      osc.type = 'triangle'; osc.frequency.value = notas[pasoClasica++ % notas.length];
      g.gain.setValueAtTime(a.volumenMusica * 0.12, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.9);
      osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.95);
    }
    tocar();
    temporizadorClasica = setInterval(tocar, 620);
  }

  // Clip real del registro, si existe; si no, false y el
  // llamador usa su sintetizado. Creado en el primer uso.
  var clips = {};
  function clip(nombre) {
    var ajustes = ajustesActuales();
    if (!ajustes.sonido || ajustes.volumen <= 0) return true;
    var entrada = (window.REGISTRO_RECURSOS || {})['sonido-' + nombre];
    if (!entrada || !(entrada.datos || entrada.ruta) || typeof Audio === 'undefined') {
      return false;
    }
    try {
      var audio = clips[nombre];
      if (!audio) {
        audio = new Audio(entrada.datos || entrada.ruta);
        audio.preload = 'auto';
        clips[nombre] = audio;
      }
      audio.volume = Math.min(1,
        ajustes.volumen * (entrada.ganancia || 0.6));
      audio.currentTime = 0;
      var promesa = audio.play();
      if (promesa && promesa.catch) promesa.catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  function efecto(nombre, sintetizado) {
    if (!clip(nombre)) sintetizado();
  }

  // Los sonidos con nombre que usa el juego. Al crear un juego
  // nuevo, añade aquí los tuyos (p. ej. 'ficha', 'dado', 'oca').
  window.Sonidos = {
    clic:   function () { efecto('clic', function () { nota(600, 0.08, 0); }); },
    ponerX: function () { efecto('poner-x', function () { nota(520, 0.1, 0, 'triangle'); nota(780, 0.12, 0.05, 'triangle'); }); },
    ponerO: function () { efecto('poner-o', function () { nota(392, 0.12, 0, 'sine'); nota(587, 0.14, 0.06, 'sine'); }); },
    seleccionar: function () { efecto('seleccionar', function () { nota(880, 0.07, 0, 'square'); }); },
    mover: function () { efecto('mover', function () { nota(440, 0.09, 0, 'triangle'); nota(660, 0.11, 0.07, 'triangle'); }); },
    ganar: function () { efecto('ganar', function () { [523,659,784,1047].forEach(function(f,i){nota(f,0.22,i*0.11,'triangle');}); }); },
    perder: function () { efecto('perder', function () { [392,330,262].forEach(function(f,i){nota(f,0.24,i*0.14,'sine');}); }); },
    empate: function () { efecto('empate', function () { nota(440,0.16,0); nota(440,0.2,0.18); }); },
    bloqueado: function () { efecto('bloqueado', function () { nota(180,0.14,0,'square'); }); },
    pista: function () { efecto('pista', function () { nota(988,0.1,0,'sine'); nota(1319,0.14,0.08,'sine'); }); },
    deshacer: function () { efecto('deshacer', function () { nota(660,0.09,0,'triangle'); nota(440,0.12,0.07,'triangle'); }); },
    acierto: function () { efecto('acierto', function () { nota(880, 0.12, 0); nota(1320, 0.16, 0.09); }); },
    error:  function () { nota(200, 0.2, 0); },
    fin:    function () { nota(523, 0.15, 0); nota(659, 0.15, 0.14); nota(784, 0.3, 0.28); },
    // Al ganar (o al tocar tu avatar en el menú): suena el
    // tema; en Clásico o sin descargar, las notas de siempre.
    celebracion: function (ganoJugador) {
      if (ganoJugador) { if (!sonidoTema()) window.Sonidos.ganar(); }
      else window.Sonidos.perder();
    },
    sonidoTema: function () {
      if (!sonidoTema()) window.Sonidos.acierto();
    },
    actualizarMusica: actualizarMusica
  };
})();
