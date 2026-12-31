/* ============================================================
   idiomas.js — EL MOTOR DE IDIOMAS
   ------------------------------------------------------------
   Los textos viven en archivos separados (src/idiomas/es.js,
   en.js, fr.js, ro.js, pt.js, it.js) y este archivo es el
   que los sirve. El resto del juego nunca escribe un texto
   suelto: pide Idiomas.t('menu.ajustes') y recibe el texto
   en el idioma elegido.

   Idiomas previstos: español, inglés, francés, rumano,
   portugués e italiano. De momento solo el español está
   relleno; los demás se irán rellenando por tandas. Si al
   idioma elegido le falta un texto, ese texto cae al
   español; y si tampoco está en español, se devuelve la
   propia clave (así el hueco se ve y se puede corregir,
   en vez de romperse el juego).

   Cómo se usa:
     Idiomas.detectar()     idioma del teléfono (1ª vez)
     Idiomas.cambiar('fr')  elegir idioma
     Idiomas.actual()       idioma elegido ahora
     Idiomas.t(clave, { nombre: valor })
                            texto con los huecos {nombre}
                            rellenados
     Idiomas.aplicar()      rellena todo lo que lleve
                            data-i18n en la página
     Idiomas.rellenarSelector(select)
                            pone los seis idiomas, cada uno
                            con su nombre nativo, en un
                            desplegable
   ============================================================ */

(function () {
  'use strict';

  // Los seis idiomas previstos, en el orden del selector.
  var CODIGOS = ['es', 'en', 'fr', 'ro', 'pt', 'it'];

  // Idioma elegido por el jugador. Empieza en español y
  // app.js lo pone al arrancar según los ajustes guardados
  // (o la detección del teléfono la primera vez).
  var codigoActual = 'es';

  function registro() {
    return window.IDIOMAS_JUEGO || {};
  }

  function esValido(codigo) {
    return CODIGOS.indexOf(codigo) !== -1;
  }

  // ¿Ese idioma ya tiene textos rellenos de verdad? Con solo
  // unos pocos textos sueltos (p. ej. la explicación del
  // bloqueo de la dificultad, traducida a los seis), casi
  // todo lo que se ve sigue siendo español: el idioma
  // efectivo solo pasa a ser el suyo cuando tiene al menos
  // la mitad de los textos del español.
  function tieneTextos(codigo) {
    var idioma = registro()[codigo];
    var espanol = registro().es;
    if (!idioma || !idioma.textos || !espanol || !espanol.textos) {
      return false;
    }
    return Object.keys(idioma.textos).length * 2 >=
      Object.keys(espanol.textos).length;
  }

  // Idioma del teléfono, para la primera vez (sin nada
  // guardado). Se miran los idiomas preferidos del navegador
  // en orden y se toma el primero que sea de los seis,
  // comparando solo la parte principal: 'fr-FR' cuenta como
  // francés, 'ro-MD' como rumano… Si ninguno es de los seis,
  // español.
  function detectar() {
    var nav = window.navigator ||
      (typeof navigator !== 'undefined' ? navigator : null);
    var preferidos = [];
    if (nav) {
      if (nav.languages && nav.languages.length) {
        preferidos = nav.languages;
      } else if (nav.language) {
        preferidos = [nav.language];
      }
    }
    for (var i = 0; i < preferidos.length; i++) {
      var principal = String(preferidos[i] || '')
        .toLowerCase().split(/[-_]/)[0];
      if (esValido(principal)) return principal;
    }
    return 'es';
  }

  function actual() {
    return codigoActual;
  }

  // Elige idioma. Devuelve true si el código es de los seis.
  // También pone el lang de la página, que le dice al lector
  // de pantalla en qué idioma leer: refleja el idioma
  // EFECTIVO de los textos. Si el idioma elegido aún no
  // tiene textos, los textos que se ven son español, así que
  // lang queda en 'es' hasta que ese idioma se rellene; en
  // cuanto tenga textos, lang pasa a ser el suyo.
  function cambiar(codigo) {
    if (!esValido(codigo)) return false;
    codigoActual = codigo;
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang =
        tieneTextos(codigo) ? codigo : 'es';
    }
    return true;
  }

  // El texto de una clave en el idioma elegido. Si falta,
  // cae al español; si falta también ahí, devuelve la clave.
  // Los huecos {nombre} se rellenan con parametros.nombre;
  // un hueco sin valor se deja tal cual, para que se vea.
  function t(clave, parametros) {
    var texto = null;
    var elegido = registro()[codigoActual];
    if (elegido && elegido.textos &&
        typeof elegido.textos[clave] === 'string' &&
        elegido.textos[clave] !== '') {
      texto = elegido.textos[clave];
    } else {
      var espanol = registro().es;
      if (espanol && espanol.textos &&
          typeof espanol.textos[clave] === 'string' &&
          espanol.textos[clave] !== '') {
        texto = espanol.textos[clave];
      }
    }
    if (texto === null) return clave;
    if (parametros) {
      texto = texto.replace(/\{(\w+)\}/g, function (hueco, nombre) {
        return parametros[nombre] !== undefined
          ? String(parametros[nombre])
          : hueco;
      });
    }
    return texto;
  }

  // Rellena los textos marcados en la página (o dentro de
  // raiz, si se pasa una zona concreta):
  //   data-i18n="clave"            → texto visible
  //   data-i18n-title="clave"      → title (ayuda al pasar
  //                                  el dedo/ratón por encima)
  //   data-i18n-aria-label="clave" → nombre para el lector
  //                                  de pantalla
  //   data-i18n-placeholder="clave"→ texto de fondo de un
  //                                  campo de escritura
  function aplicar(raiz) {
    var zona = raiz || document;
    var marcas = [
      ['data-i18n', function (el, texto) { el.textContent = texto; }],
      ['data-i18n-title', function (el, texto) { el.title = texto; }],
      ['data-i18n-aria-label', function (el, texto) {
        el.setAttribute('aria-label', texto);
      }],
      ['data-i18n-placeholder', function (el, texto) {
        el.placeholder = texto;
      }]
    ];
    marcas.forEach(function (marca) {
      var atributo = marca[0];
      var poner = marca[1];
      var elementos = [];
      // La propia raíz también puede llevar la marca.
      if (zona.getAttribute && zona.getAttribute(atributo)) {
        elementos.push(zona);
      }
      if (zona.querySelectorAll) {
        zona.querySelectorAll('[' + atributo + ']')
          .forEach(function (el) { elementos.push(el); });
      }
      elementos.forEach(function (el) {
        // {numero} es la versión del juego (version.js),
        // para la etiqueta del indicador de la esquina.
        poner(el, t(el.getAttribute(atributo),
          { numero: window.VERSION_JUEGO }));
      });
    });
  }

  // Pone los seis idiomas en un desplegable, cada uno con su
  // nombre en su propio idioma (Español, English, Français…)
  // para que cada jugador reconozca el suyo. Conserva el
  // idioma que estuviera elegido en el desplegable.
  function rellenarSelector(select) {
    if (!select) return;
    var elegido = select.value;
    while (select.firstChild) select.removeChild(select.firstChild);
    CODIGOS.forEach(function (codigo) {
      var idioma = registro()[codigo];
      var opcion = document.createElement('option');
      opcion.value = codigo;
      opcion.textContent =
        (idioma && idioma.nombre) ? idioma.nombre : codigo;
      select.appendChild(opcion);
    });
    if (esValido(elegido)) select.value = elegido;
  }

  window.Idiomas = {
    CODIGOS: CODIGOS.slice(),
    esValido: esValido,
    detectar: detectar,
    actual: actual,
    cambiar: cambiar,
    t: t,
    aplicar: aplicar,
    rellenarSelector: rellenarSelector
  };
})();
