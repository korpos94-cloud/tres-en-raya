/* ============================================================
   app.js — EL QUE LO CONECTA TODO
   ------------------------------------------------------------
   Al abrir el juego, este archivo:
     1. carga los ajustes guardados (la primera vez detecta
        el idioma del teléfono) y aplica idioma y tema,
     2. pone todos los textos desde src/idiomas/,
     3. conecta los botones del menú, ajustes y cómo se juega,
     4. arranca y para las partidas hablando con juego.js
        y practica.js,
     5. registra el service worker (jugar sin conexión).

   Al cambiar el idioma en Ajustes se repinta todo al
   momento —menú, ajustes, cómo se juega, Práctica y la
   partida si está en curso, sin perder su estado—,
   también en mitad de una partida.

   En un juego nuevo normalmente NO hay que tocar este
   archivo. Si añades un ajuste nuevo, se añade su fila en
   index.html y su valor en ajustes.js; aquí solo haría falta
   tocar si el ajuste hace algo especial al cambiar.
   ============================================================ */

(function () {
  'use strict';

  var partidaEnCurso = false;
  var enPartida = false; // hay pantalla de partida (también entre rondas)
  var enPractica = false; // la partida actual es del apartado Práctica
  // En el tres en raya una partida es una serie de rondas y
  // cada ronda terminada enseña su cartel una sola vez: por
  // eso la clave lleva el número de ronda.
  var rondasTerminadas = 0;

  function $(id) { return document.getElementById(id); }
  function t(clave, parametros) { return window.Idiomas.t(clave, parametros); }

  // Botones de la lista de situaciones, para repintar su
  // texto al cambiar de idioma.
  var botonesSituaciones = [];

  // --- Tema visual: se aplica poniendo data-tema en <html>;
  // los colores de cada tema están en base.css como variables.
  function aplicarTema(tema) {
    document.documentElement.setAttribute('data-tema', tema);
  }

  // Ayuda para daltonismo: solo cambia cómo se ve (símbolos y
  // bordes además de color), así que se puede tocar siempre,
  // también en mitad de partida.
  function aplicarDaltonismo(activa) {
    document.documentElement.setAttribute(
      'data-daltonismo', activa ? 'si' : 'no');
  }

  // --- Todos los textos, desde el idioma elegido ---
  function pintarTextos() {
    document.title = t('juego.titulo');
    if ($('metaDescripcion')) {
      $('metaDescripcion').setAttribute('content', t('juego.descripcion'));
    }
    if ($('metaTituloApp')) {
      $('metaTituloApp').setAttribute('content', t('juego.titulo'));
    }

    // Menú, Práctica, ajustes, botones, opciones de los
    // desplegables… todo lo que lleva data-i18n en index.html.
    window.Idiomas.aplicar(document);

    // «Cómo se juega»: una frase por línea, del archivo de
    // idioma (comoSeJuega.linea1, linea2…). Se para en la
    // primera que no exista, así cada juego pone las suyas.
    var lista = $('listaComoSeJuega');
    while (lista.firstChild) lista.removeChild(lista.firstChild);
    for (var i = 1; i <= 50; i++) {
      var clave = 'comoSeJuega.linea' + i;
      var frase = t(clave);
      if (frase === clave) break; // ya no hay más líneas
      var li = document.createElement('li');
      li.textContent = frase;
      lista.appendChild(li);
    }

    // Botones de situaciones: número y título en el idioma
    botonesSituaciones.forEach(function (boton, indice) {
      boton.textContent = t('situaciones.boton', {
        numero: indice + 1,
        titulo: window.Practica.tituloSituacion(indice)
      });
    });

    if (enPartida) {
      // La partida o la práctica en curso también se repinta
      // en el idioma nuevo, sin perder su estado. (Esto
      // corrige además lo que aplicar() haya dejado con su
      // texto de arranque: modo, marcador, turno, botones
      // dinámicos y nombres de casilla para el lector.)
      if (enPractica) window.Practica.repintar();
      else window.Juego.repintar();
    } else {
      // Sin partida, las casillas quedan nombradas como
      // vacías en el idioma elegido.
      for (var j = 0; j < 9; j++) {
        $('casilla' + j).setAttribute('aria-label',
          t('casilla.ariaVacia',
            { nombre: window.LogicaTresEnRaya.nombreCasilla(j) }));
      }
    }
  }

  // --- Ajustes en pantalla: la pantalla refleja lo que dice
  // Ajustes (la única fuente), nunca al revés.
  function pintarAjustes() {
    var a = window.Ajustes.obtener();
    $('ajIdioma').value = a.idioma;
    $('ajTema').value = a.tema;
    $('ajSonido').checked = a.sonido;
    $('ajDaltonismo').checked = a.daltonismo;
    $('ajVolumen').value = Math.round(a.volumen * 100);
    $('ajDificultad').value = a.dificultad;
    $('menuDificultad').value = a.dificultad;
    if ($('practicaDificultad')) $('practicaDificultad').value = a.dificultad;

    // Las reglas se bloquean durante la partida; el idioma,
    // el sonido, el tema y la ayuda para daltonismo se
    // pueden tocar siempre.
    $('ajIdioma').disabled = false;
    $('ajDificultad').disabled = partidaEnCurso;
    $('menuDificultad').disabled = partidaEnCurso;
    if ($('practicaDificultad')) {
      $('practicaDificultad').disabled = partidaEnCurso;
    }
    $('notaBloqueo').textContent = partidaEnCurso
      ? t('ajustes.notaBloqueo')
      : '';
  }

  function cambiarAjuste(clave, valor) {
    var resultado = window.Ajustes.cambiar(clave, valor, partidaEnCurso);
    if (resultado.ok && clave === 'idioma') {
      // Cambiar de idioma repinta todo al momento, también
      // en partida. Lo que aún no esté traducido sale en
      // español (caída al español del motor de idiomas).
      window.Idiomas.cambiar(valor);
      pintarTextos();
    }
    if (resultado.ok && clave === 'tema') aplicarTema(valor);
    if (resultado.ok && clave === 'daltonismo') aplicarDaltonismo(valor);
    if (resultado.ok && clave === 'sonido' && valor) window.Sonidos.clic();
    pintarAjustes(); // si no se pudo, la pantalla vuelve a lo guardado
  }

  // --- Partida ---
  function empezarPartida(modo) {
    partidaEnCurso = true;
    enPartida = true;
    enPractica = false;
    window.Pantallas.reiniciarCarteles();
    window.Pantallas.mostrar('pantallaJuego');
    pintarAjustes();

    window.Juego.iniciar(modo, window.Ajustes.obtener(), {
      fin: function (titulo, texto) {
        partidaEnCurso = false;
        pintarAjustes();
        rondasTerminadas++;
        window.Pantallas.cartelUnaVez(
          'fin-ronda-' + rondasTerminadas, titulo, texto);
      },
      // Al empezar cada ronda (también la primera), la
      // dificultad vuelve a bloquearse: el estado de «hay
      // partida» vive aquí y tiene que decir la verdad
      // durante todas las rondas, no solo la primera.
      nuevaRonda: function () {
        partidaEnCurso = true;
        pintarAjustes();
      },
      salir: salirAlMenu
    });
  }

  // --- Práctica: mismo tablero, marcador aparte ---
  function empezarPractica(tipo, opciones) {
    enPartida = true;
    enPractica = true;
    // La dificultad solo se bloquea durante cada ronda de
    // «Jugar con ayuda» (avisos.nuevaRonda); ver una partida
    // o resolver situaciones no bloquea nada.
    partidaEnCurso = false;
    window.Pantallas.reiniciarCarteles();
    window.Pantallas.mostrar('pantallaJuego');
    pintarAjustes();

    window.Practica.iniciar(tipo, window.Ajustes.obtener(), {
      nuevaRonda: function () {
        partidaEnCurso = true;
        pintarAjustes();
      },
      // Fin de ronda de práctica: se desbloquea la dificultad
      // sin cartel, para que el comentario se quede a la vista
      finRonda: function () {
        partidaEnCurso = false;
        pintarAjustes();
      },
      salir: salirAlMenu
    }, opciones || {});
  }

  function salirAlMenu() {
    window.Juego.detener();
    if (window.Practica) window.Practica.detener();
    partidaEnCurso = false;
    enPartida = false;
    pintarAjustes();
    // Desde Práctica se vuelve a su apartado, no al menú
    window.Pantallas.mostrar(enPractica ? 'pantallaPractica' : 'pantallaMenu');
    enPractica = false;
  }

  // --- Arranque ---
  function arrancar() {
    // Primero los ajustes: de ahí sale el idioma (guardado, o
    // detectado del teléfono la primera vez), el tema y la
    // ayuda para daltonismo.
    var ajustes = window.Ajustes.cargar();
    window.Idiomas.cambiar(ajustes.idioma);
    window.Idiomas.rellenarSelector($('ajIdioma'));
    aplicarTema(ajustes.tema);
    aplicarDaltonismo(ajustes.daltonismo);
    pintarAjustes();
    window.Pantallas.mostrar('pantallaMenu');

    // Botones del menú
    $('btnJugarMaquina').onclick = function () { empezarPartida('maquina'); };
    $('btnJugarLocal').onclick = function () { empezarPartida('local'); };
    $('btnPractica').onclick = function () {
      window.Pantallas.mostrar('pantallaPractica');
    };
    $('btnVolverPractica').onclick = function () {
      window.Pantallas.mostrar('pantallaMenu');
    };
    $('btnPracticaVer').onclick = function () {
      window.Pantallas.mostrar('pantallaPracticaVer');
    };
    $('btnVolverPracticaVer').onclick = function () {
      window.Pantallas.mostrar('pantallaPractica');
    };
    $('btnEmpezarVer').onclick = function () {
      empezarPractica('ver', {
        empieza: $('verEmpieza').value,
        casillaInicial: parseInt($('verCasillaInicial').value, 10)
      });
    };
    $('btnPracticaAyuda').onclick = function () {
      empezarPractica('ayuda', {});
    };
    $('btnPracticaSituaciones').onclick = function () {
      window.Pantallas.mostrar('pantallaSituaciones');
    };
    $('btnVolverSituaciones').onclick = function () {
      window.Pantallas.mostrar('pantallaPractica');
    };
    // Lista de situaciones: un botón por posición preparada
    // (su texto lo pone pintarTextos, en el idioma elegido)
    var listaSituaciones = $('listaSituaciones');
    window.Practica.SITUACIONES.forEach(function (situacion, indice) {
      var boton = document.createElement('button');
      boton.className = 'boton';
      boton.onclick = function () {
        empezarPractica('situacion', { indice: indice });
      };
      botonesSituaciones.push(boton);
      listaSituaciones.appendChild(boton);
    });
    // El botón online queda bloqueado «Próximamente» hasta que
    // se prepare de verdad (servidor, cuentas: decisiones tuyas).
    $('btnAjustes').onclick = function () { window.Pantallas.mostrar('pantallaAjustes'); };
    $('btnComoSeJuega').onclick = function () { window.Pantallas.mostrar('pantallaComoSeJuega'); };
    $('btnAjustesPartida').onclick = function () { window.Pantallas.mostrar('pantallaAjustes'); };
    $('btnVolverAjustes').onclick = function () {
      // Si venías de la partida, vuelves a ella sin perderla.
      window.Pantallas.mostrar(enPartida ? 'pantallaJuego' : 'pantallaMenu');
    };
    $('btnVolverComoSeJuega').onclick = function () { window.Pantallas.mostrar('pantallaMenu'); };
    $('btnSalirPartida').onclick = salirAlMenu;
    $('btnCerrarCartel').onclick = function () { window.Pantallas.cerrarCartel(); };

    // Ajustes: cada control escribe pasando por Ajustes
    $('ajIdioma').onchange = function () { cambiarAjuste('idioma', this.value); };
    $('ajTema').onchange = function () { cambiarAjuste('tema', this.value); };
    $('ajSonido').onchange = function () { cambiarAjuste('sonido', this.checked); };
    $('ajDaltonismo').onchange = function () { cambiarAjuste('daltonismo', this.checked); };
    $('ajVolumen').onchange = function () { cambiarAjuste('volumen', this.value / 100); };
    $('ajDificultad').onchange = function () { cambiarAjuste('dificultad', this.value); };
    $('menuDificultad').onchange = function () { cambiarAjuste('dificultad', this.value); };
    $('practicaDificultad').onchange = function () { cambiarAjuste('dificultad', this.value); };

    // Todos los textos, en el idioma que toque
    pintarTextos();
    pintarAjustes();
  }

  // Service worker: guarda el juego en el teléfono para poder
  // jugar sin conexión. Solo funciona servido por http(s),
  // no abriendo el archivo suelto; por eso va con su if.
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./service-worker.js',
        { updateViaCache: 'none' }).catch(function () {
        // Sin service worker el juego funciona igual, solo
        // que necesitará conexión. Nunca debe romper el arranque.
      });
    });
  }

  document.addEventListener('DOMContentLoaded', arrancar);
})();
