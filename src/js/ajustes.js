/* ============================================================
   ajustes.js — LOS AJUSTES GUARDADOS
   ------------------------------------------------------------
   Guarda las preferencias del jugador en el propio teléfono
   (localStorage), para que al cerrar y volver sigan ahí.

   La regla de oro aprendida con el dominó: el estado vive en
   UN SOLO SITIO. Aquí, ese sitio es este archivo. La pantalla
   no guarda su propia copia: lee y escribe siempre pasando
   por Ajustes. Así no pasa lo de «la pantalla busca el dato
   donde no está» que dejó a la máquina sin jugar en Brave.

   Otra regla de tus juegos: los ajustes de REGLAS (los que
   cambian la partida, como la dificultad) se bloquean
   durante toda la partida, también entre rondas, hasta
   salir: la elegida al empezar manda en todas las rondas.
   La comodidad (idioma, tema, sonido, volumen y ayuda para
   daltonismo) se puede cambiar en cualquier momento,
   también en partida: no son reglas.
   ============================================================ */

(function () {
  'use strict';

  // Valores de fábrica: los que se usan la primera vez.
  // El idioma es la excepción: la primera vez, sin nada
  // guardado, se detecta el idioma del teléfono (ver cargar).
  var POR_DEFECTO = {
    idioma: 'es',         // 'es' | 'en' | 'fr' | 'ro' | 'pt' | 'it'
    // Tema visual (se elige solo en «Diseño», como en el
    // dominó; Navidad es gratis aquí, sin código oculto).
    // Los temas viejos 'oscuro'/'claro' ya no existen: si
    // llegan guardados de antes, caen a 'clasico'.
    tema: 'clasico',      // 'clasico'|'zoo'|'navidad'|'rock'|'coches'
    avatar: 'clasico-x',  // avatar del jugador (ver temas.js)
    sonido: true,         // sonidos sí / no (interruptor general)
    musica: false,        // música de fondo del tema (apagada de fábrica)
    daltonismo: false,    // ayuda para daltonismo: símbolos además de color
    volumen: 0.7,         // volumen de EFECTOS, de 0 a 1
    volumenMusica: 0.5,   // volumen de la MÚSICA, de 0 a 1
    dificultad: 'medio',  // 'facil' | 'medio' | 'dificil'  (es una REGLA)
    pantallaCompleta: false // opcional, apagada de fábrica
  };

  // Ajustes que son reglas del juego: bloqueados en partida.
  // La lista la define cada juego en config.js
  // (reglas.clavesBloqueadas); si no está, se usa la
  // dificultad, que es la regla de la plantilla.
  var reglasConfig = window.CONFIG_JUEGO && window.CONFIG_JUEGO.reglas;
  var REGLAS = (reglasConfig &&
    Array.isArray(reglasConfig.clavesBloqueadas) &&
    reglasConfig.clavesBloqueadas.length)
    ? reglasConfig.clavesBloqueadas.slice()
    : ['dificultad'];

  // Valores válidos de cada ajuste de lista. Si llega algo
  // raro (un dato viejo o corrupto), se ignora y se usa el
  // de fábrica, en vez de romper el juego. El idioma solo
  // puede ser uno de los seis previstos.
  var VALIDOS = {
    idioma: window.Idiomas
      ? window.Idiomas.CODIGOS.slice()
      : ['es', 'en', 'fr', 'ro', 'pt', 'it'],
    tema: ['clasico', 'zoo', 'navidad', 'rock', 'coches'],
    avatar: ['clasico-x', 'clasico-o', 'clasico-estrella',
      'zoo-elefante', 'zoo-leon', 'zoo-jirafa', 'zoo-panda',
      'navidad-papa-noel', 'navidad-muneco', 'navidad-reno',
      'navidad-arbol', 'rock-guitarra', 'rock-mano', 'rock-vinilo',
      'coches-volante', 'coches-dos-caballos', 'coches-escarabajo',
      'coches-mini'],
    dificultad: ['facil', 'medio', 'dificil']
  };

  var actuales = Object.assign({}, POR_DEFECTO);

  function claveGuardado() {
    // Cada juego guarda con su propio nombre (config.js),
    // para que los ajustes de un juego no pisen los de otro.
    var id = (window.CONFIG_JUEGO && window.CONFIG_JUEGO.id) || 'juego';
    return id + '-ajustes-v1';
  }

  function esValido(clave, valor) {
    if (!(clave in POR_DEFECTO)) return false;
    if (VALIDOS[clave]) return VALIDOS[clave].indexOf(valor) !== -1;
    if (clave === 'sonido' || clave === 'daltonismo' ||
        clave === 'musica' || clave === 'pantallaCompleta') {
      return typeof valor === 'boolean';
    }
    if (clave === 'volumen' || clave === 'volumenMusica') {
      return typeof valor === 'number' && valor >= 0 && valor <= 1;
    }
    return true;
  }

  // Lee los ajustes guardados. Se llama una vez al arrancar.
  function cargar() {
    var idiomaGuardado = false;
    try {
      var texto = window.localStorage.getItem(claveGuardado());
      if (texto) {
        var guardados = JSON.parse(texto);
        Object.keys(POR_DEFECTO).forEach(function (clave) {
          if (esValido(clave, guardados[clave])) {
            actuales[clave] = guardados[clave];
            if (clave === 'idioma') idiomaGuardado = true;
          }
        });
      }
    } catch (e) {
      // Si el guardado falla (modo privado, etc.), el juego
      // sigue con los valores de fábrica. Nunca se rompe.
    }
    // Primera vez (o guardado viejo sin idioma): se detecta
    // el idioma del teléfono. En cuanto el jugador elige un
    // idioma en Ajustes, queda guardado y manda lo guardado.
    if (!idiomaGuardado && window.Idiomas) {
      actuales.idioma = window.Idiomas.detectar();
    }
    return obtener();
  }

  function guardar() {
    try {
      window.localStorage.setItem(claveGuardado(), JSON.stringify(actuales));
    } catch (e) { /* sin guardado, pero el juego sigue */ }
  }

  // Copia de los ajustes actuales (copia, para que nadie
  // cambie el original sin pasar por cambiar()).
  function obtener() {
    return Object.assign({}, actuales);
  }

  // Cambia un ajuste. Devuelve { ok: true } o
  // { ok: false, motivo: '...' } si no se puede:
  //  - valor no válido, o
  //  - es una regla y hay partida en curso (también entre rondas).
  // La comodidad no son reglas: se
  // pueden cambiar también en partida, y quedan guardados
  // como los demás ajustes.
  function cambiar(clave, valor, partidaEnCurso) {
    if (!esValido(clave, valor)) {
      return { ok: false, motivo: 'valor-no-valido' };
    }
    if (partidaEnCurso && REGLAS.indexOf(clave) !== -1) {
      return { ok: false, motivo: 'regla-bloqueada-en-partida' };
    }
    actuales[clave] = valor;
    guardar();
    return { ok: true };
  }

  window.Ajustes = {
    cargar: cargar,
    obtener: obtener,
    cambiar: cambiar,
    REGLAS: REGLAS.slice(),
    POR_DEFECTO: Object.assign({}, POR_DEFECTO)
  };
})();
