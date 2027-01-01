/* ============================================================
   temas.js — TEMAS Y AVATARES (como en el dominó)
   ------------------------------------------------------------
   Cinco temas: Clásico, Zoo, Navidad (gratis aquí, sin
   código oculto), Rock de los 90 y Coches clásicos. El
   selector vive en UN solo sitio: la pantalla «Diseño».

   El arte y el sonido de cada tema van en su propio archivo
   (src/js/temas/tema-zoo.js, tema-navidad.js…) y se cargan
   SOLO cuando el tema se elige, viene guardado o el avatar
   guardado es de ese tema: la primera descarga del juego
   sigue ligera. La música va en otro archivo por tema
   (tema-zoo-musica.js) que solo se descarga si la música
   de fondo está encendida en Ajustes.

   Una vez abierto, cada tema queda en la memoria sin
   conexión (service-worker.js). Si nunca se abrió y no hay
   conexión, el tema se ve con sus colores (base.css) y sin
   dibujos: el tablero nunca se encoge por la decoración,
   que va en una capa por debajo, y las X y O se quedan
   siempre legibles (no se cambian por dibujos).
   ============================================================ */

(function () {
  'use strict';

  // Cada tema: su símbolo (para el botón de Diseño, sin
  // descargar arte), sus avatares y el orden de las piezas
  // de decoración (claves del arte de su archivo).
  var TEMAS = [
    { id: 'clasico', simbolo: '✕○', avatares: [
        { id: 'clasico-x', simbolo: '✕', nombre: 'avatar.clasicoX' },
        { id: 'clasico-o', simbolo: '○', nombre: 'avatar.clasicoO' },
        { id: 'clasico-estrella', simbolo: '★', nombre: 'avatar.clasicoEstrella' }
      ], decoracion: [] },
    { id: 'zoo', simbolo: '🦁', avatares: [
        { id: 'zoo-elefante', simbolo: '🐘', arte: 'elefante', nombre: 'avatar.elefante' },
        { id: 'zoo-leon', simbolo: '🦁', arte: 'leon', nombre: 'avatar.leon' },
        { id: 'zoo-jirafa', simbolo: '🦒', arte: 'jirafa', nombre: 'avatar.jirafa' },
        { id: 'zoo-panda', simbolo: '🐼', arte: 'panda', nombre: 'avatar.panda' }
      ], decoracion: ['elefante', 'jirafa', 'flamenco', 'leon', 'panda'] },
    { id: 'navidad', simbolo: '🎄', avatares: [
        { id: 'navidad-papa-noel', simbolo: '🎅', arte: 'papaNoel', nombre: 'avatar.papaNoel' },
        { id: 'navidad-muneco', simbolo: '⛄', arte: 'muneco', nombre: 'avatar.muneco' },
        { id: 'navidad-reno', simbolo: '🦌', arte: 'reno', nombre: 'avatar.reno' },
        { id: 'navidad-arbol', simbolo: '🎄', arte: 'arbol', nombre: 'avatar.arbol' }
      ], decoracion: ['papaNoel', 'arbol', 'regalos', 'reno', 'muneco'] },
    { id: 'rock', simbolo: '🎸', avatares: [
        { id: 'rock-guitarra', simbolo: '🎸', arte: 'guitarra', nombre: 'avatar.guitarra' },
        { id: 'rock-mano', simbolo: '🤘', arte: 'mano', nombre: 'avatar.mano' },
        { id: 'rock-vinilo', simbolo: '💿', arte: 'vinilo', nombre: 'avatar.vinilo' }
      ], decoracion: ['guitarra', 'rayo', 'casete', 'mano', 'vinilo'] },
    { id: 'coches', simbolo: '🚗', avatares: [
        { id: 'coches-volante', simbolo: '🛞', arte: 'volante', nombre: 'avatar.volante' },
        { id: 'coches-dos-caballos', simbolo: '🚗', arte: 'dosCaballos', nombre: 'avatar.dosCaballos' },
        { id: 'coches-escarabajo', simbolo: '🚙', arte: 'escarabajo', nombre: 'avatar.escarabajo' },
        { id: 'coches-mini', simbolo: '🚘', arte: 'mini', nombre: 'avatar.mini' }
      ], decoracion: ['dosCaballos', 'senal', 'escarabajo', 'mini', 'volante'] }
  ];

  function temaPorId(id) {
    for (var i = 0; i < TEMAS.length; i++) {
      if (TEMAS[i].id === id) return TEMAS[i];
    }
    return TEMAS[0];
  }

  // Un avatar sabe de qué tema es: si tu avatar es el volante
  // y cambias al tema Zoo, el volante se queda en tu marcador
  // (y solo se descarga el archivo de coches para enseñarlo).
  function avatarPorId(id) {
    for (var i = 0; i < TEMAS.length; i++) {
      for (var j = 0; j < TEMAS[i].avatares.length; j++) {
        if (TEMAS[i].avatares[j].id === id) {
          var copia = Object.assign({}, TEMAS[i].avatares[j]);
          copia.tema = TEMAS[i].id;
          copia.simboloTema = TEMAS[i].simbolo;
          return copia;
        }
      }
    }
    var clasico = Object.assign({}, TEMAS[0].avatares[0]);
    clasico.tema = 'clasico';
    clasico.simboloTema = TEMAS[0].simbolo;
    return clasico;
  }

  function arteDe(tema) {
    var datos = window.TEMAS_JUEGO && window.TEMAS_JUEGO[tema];
    return datos && datos.arte ? datos.arte : null;
  }

  function cargado(tema) {
    return tema === 'clasico' || !!arteDe(tema);
  }

  // Descargas en curso, para no pedir el mismo archivo dos
  // veces si se toca rápido.
  var enCurso = {};

  // Carga el archivo de un tema (o de su música, con
  // esMusica). Devuelve una promesa que se resuelve con
  // true si el arte quedó disponible y false si no se pudo
  // (sin conexión y nunca abierto: se sigue con colores).
  // Sin conexión y sin copia guardada ni se intenta, para
  // no llenar la consola de errores ni gastar datos.
  function cargarArchivo(tema, esMusica) {
    if (tema === 'clasico') return Promise.resolve(true);
    if (esMusica) {
      if (window.MUSICA_TEMAS && window.MUSICA_TEMAS[tema]) {
        return Promise.resolve(true);
      }
    } else if (cargado(tema)) {
      return Promise.resolve(true);
    }
    var clave = tema + (esMusica ? '-musica' : '');
    if (enCurso[clave]) return enCurso[clave];

    var ruta = 'src/js/temas/tema-' + clave + '.js';
    enCurso[clave] = puedeDescargarse(ruta).then(function (puede) {
      if (!puede) { delete enCurso[clave]; return false; }
      return new Promise(function (resolver) {
        if (typeof document === 'undefined' || !document.head ||
            !document.createElement) {
          delete enCurso[clave];
          resolver(false);
          return;
        }
        var script = document.createElement('script');
        script.src = ruta;
        script.onload = function () { delete enCurso[clave]; resolver(true); };
        script.onerror = function () { delete enCurso[clave]; resolver(false); };
        document.head.appendChild(script);
      });
    });
    return enCurso[clave];
  }

  // ¿Está guardado sin conexión o hay red para bajarlo?
  function puedeDescargarse(ruta) {
    var sinRed = typeof navigator !== 'undefined' &&
      navigator.onLine === false;
    if (!sinRed) return Promise.resolve(true);
    if (typeof caches === 'undefined' || !caches.match) {
      return Promise.resolve(false);
    }
    return caches.match(ruta).then(function (guardado) {
      return !!guardado;
    }).catch(function () { return false; });
  }

  function cargar(tema) { return cargarArchivo(tema, false); }
  function cargarMusica(tema) { return cargarArchivo(tema, true); }

  // Pinta la capa de decoración por DEBAJO de las pantallas:
  // un fondo tenue y piezas en las esquinas. Nunca captura
  // toques ni encoge el tablero o la tarjeta.
  function pintarDecoracion(tema) {
    if (typeof document === 'undefined') return;
    var capa = document.getElementById('decoracionTema');
    if (!capa) return;
    while (capa.firstChild) capa.removeChild(capa.firstChild);
    var arte = arteDe(tema);
    if (!arte) return; // clásico o sin descargar: solo colores
    if (arte.fondo) {
      var fondo = document.createElement('img');
      fondo.className = 'decor-fondo';
      fondo.alt = '';
      fondo.src = arte.fondo;
      capa.appendChild(fondo);
    }
    temaPorId(tema).decoracion.forEach(function (clave, indice) {
      if (!arte[clave]) return;
      var pieza = document.createElement('img');
      pieza.className = 'decor-pieza decor-pos' + (indice + 1);
      pieza.alt = '';
      pieza.src = arte[clave];
      capa.appendChild(pieza);
    });
  }

  // La imagen de un avatar, si su tema ya está descargado;
  // si no, null y quien pinta enseña el símbolo del tema.
  function imagenAvatar(avatar) {
    if (!avatar.arte) return null;
    var arte = arteDe(avatar.tema);
    return arte && arte[avatar.arte] ? arte[avatar.arte] : null;
  }

  // Pieza que cruza la pantalla al ganar / tocar el avatar
  // (pieza entera, como en el dominó; null en Clásico).
  function imagenCelebracion(tema) {
    var arte = arteDe(tema); if (!arte) return null;
    var claves = temaPorId(tema).decoracion;
    for (var i = 0; i < claves.length; i++) if (arte[claves[i]]) return arte[claves[i]];
    return null;
  }
  function celebrar(tema) {
    if (typeof document === 'undefined') return;
    var capa = document.getElementById('celebracionTema');
    var img = imagenCelebracion(tema);
    if (!capa || !img) return;
    while (capa.firstChild) capa.removeChild(capa.firstChild);
    var el = document.createElement('img');
    el.className = 'celebracion-pieza'; el.alt = ''; el.src = img;
    capa.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2800);
  }

  window.Temas = {
    imagenCelebracion: imagenCelebracion,
    celebrar: celebrar,
    LISTA: TEMAS,
    temaPorId: temaPorId,
    avatarPorId: avatarPorId,
    cargado: cargado,
    cargar: cargar,
    cargarMusica: cargarMusica,
    pintarDecoracion: pintarDecoracion,
    imagenAvatar: imagenAvatar
  };
})();
