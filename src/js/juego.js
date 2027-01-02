/* ============================================================
   juego.js — EL TRES EN RAYA (pantalla y turnos)
   ------------------------------------------------------------
   Las reglas puras están en logica.js. Aquí está lo que se
   ve y se toca: el tablero de 9 casillas, de quién es el
   turno, el marcador y el cartel de fin de ronda.

   Contrato con la base (igual que en la plantilla):
     Juego.iniciar(modo, ajustes, avisos)
     Juego.detener()
     Juego.repintar()  al cambiar de idioma en mitad de
                       partida: repinta los textos sin
                       perder el estado

   Una «partida» desde el menú es una serie de rondas: el
   marcador suma victorias y empates ronda a ronda, y quien
   abre alterna en cada ronda para que sea justo (abrir da
   ventaja). Salir al menú y volver a entrar empieza un
   marcador nuevo.

   Todos los textos salen de src/idiomas/ por clave. Los
   textos dinámicos (turno, anuncio para lector, cartel) se
   guardan como claves con sus datos, no como frase hecha:
   así repintar() los vuelve a componer en el idioma nuevo.
   ============================================================ */

(function () {
  'use strict';

  var Logica = window.LogicaTresEnRaya;

  function t(clave, parametros) {
    return window.Idiomas.t(clave, parametros);
  }

  // Un texto dinámico es una lista de trozos: cada trozo es
  // [clave, datos] o un literal corto (símbolo, espacio…).
  // También puede ser una función que devuelve los trozos,
  // para que los nombres que llevan dentro se vuelvan a
  // pedir en el idioma nuevo al repintar.
  function textoDe(trozos) {
    if (typeof trozos === 'function') trozos = trozos();
    return (trozos || []).map(function (trozo) {
      return Array.isArray(trozo) ? t(trozo[0], trozo[1]) : trozo;
    }).join('');
  }

  // --- Estado: todo en un solo sitio, como manda la base ---
  var activo = false;          // hay partida de este apartado
  var modo = 'maquina';        // 'maquina' | 'local'
  var variante = 'clasico';    // 'clasico' | 'tres-fichas'
  var seleccionada = -1;       // ficha elegida para mover (3 fichas)
  var historial = [];          // posiciones vistas (3 fichas)
  var dificultad = 'medio';    // la elegida al empezar: manda en todas las rondas
  var avisos = null;
  var tablero = Logica.tableroVacio();
  var turno = 'X';             // a quién le toca poner
  var abreRonda = 'X';         // quién abre la próxima ronda
  var rondaEnCurso = false;
  var marcador = { X: 0, O: 0, empates: 0 };
  var temporizadorMaquina = null;
  // Número de ronda: sirve para que una jugada de máquina
  // programada de una ronda vieja no se cuele en la nueva
  // (p. ej. si sales al menú y entras otra vez muy rápido).
  var numeroRonda = 0;
  // Para repintar en otro idioma sin perder nada:
  var lineaActual = null;      // línea ganadora señalada, o null
  var turnoTrozos = null;      // texto de turno en curso
  var anuncioTrozos = null;    // último anuncio para lector
  var ultimoFin = null;        // { titulo: trozos, texto: trozos }
  var pilaDeshacer = [];       // fotos antes de cada jugada humana
  var sugerida = -1;           // casilla de la pista (★)
  var ultimaPuesta = -1;       // para animar solo la ficha nueva

  function $(id) { return document.getElementById(id); }

  function nombreDe(ficha) {
    if (modo === 'local') {
      return t(ficha === 'X' ? 'jugador.uno' : 'jugador.dos');
    }
    return t(ficha === 'X' ? 'jugador.tu' : 'jugador.maquina');
  }

  function esTurnoMaquina() {
    return modo === 'maquina' && turno === 'O';
  }

  function pintarModo() {
    var texto = modo === 'local'
      ? t('partida.modoLocal')
      : t('partida.modoMaquina', { dificultad: t('dificultad.' + dificultad) });
    if (variante === 'tres-fichas') texto += ' · ' + t('variante.tresFichas');
    $('modoTexto').textContent = texto;
    pintarEstadisticas();
    if ($('textoOtraRonda')) {
      $('textoOtraRonda').textContent = t('partida.otraRonda');
    }
  }

  // --- Pintar: la pantalla refleja el estado, nunca al revés --
  function claveStats() { return 'tres-en-raya-stats-v1'; }
  function leerStats() {
    try { return JSON.parse(window.localStorage.getItem(claveStats())) || {}; }
    catch (e) { return {}; }
  }
  function pintarEstadisticas() {
    var el = $('estadisticasTexto'); if (!el) return;
    var st = (leerStats()[variante + '-' + modo]) || { X: 0, O: 0, empates: 0 };
    var total = (st.X || 0) + (st.O || 0) + (variante === 'tres-fichas' ? 0 : (st.empates || 0));
    el.textContent = t('estadisticas.rondas', { total: total });
  }
  function sumarEstadistica(ficha) {
    var todas = leerStats(), clave = variante + '-' + modo;
    todas[clave] = todas[clave] || { X: 0, O: 0, empates: 0 };
    todas[clave][ficha ? ficha : 'empates']++;
    try { window.localStorage.setItem(claveStats(), JSON.stringify(todas)); } catch (e) {}
  }
  function guardarPartida() {
    try {
      if (!rondaEnCurso) { window.localStorage.removeItem('tres-en-raya-partida-v1'); return; }
      window.localStorage.setItem('tres-en-raya-partida-v1', JSON.stringify({
        modo: modo, variante: variante, dificultad: dificultad,
        tablero: tablero, turno: turno, abreRonda: abreRonda,
        marcador: marcador, historial: historial
      }));
    } catch (e) {}
  }

  function centro(i) { return [50 + (i % 3) * 100, 50 + Math.floor(i / 3) * 100]; }
  function pintarLineas(lineaGanadora) {
    var svg = $('lineasVecindad');
    if (svg) {
      var mostrar = variante === 'tres-fichas';
      svg.classList.toggle('oculta', !mostrar);
      if (mostrar && !svg.firstChild) {
        var ns = 'http://www.w3.org/2000/svg';
        [[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8],[0,4],[4,8],[2,4],[4,6]].forEach(function (par) {
          var l = document.createElementNS ? document.createElementNS(ns,'line') : document.createElement('line');
          var a = centro(par[0]), b = centro(par[1]);
          l.setAttribute('x1',a[0]); l.setAttribute('y1',a[1]);
          l.setAttribute('x2',b[0]); l.setAttribute('y2',b[1]);
          svg.appendChild(l);
        });
      }
    }
    var win = $('lineaGanadoraSvg'), trazo = $('lineaGanadoraTrazo');
    if (win && trazo) {
      win.classList.toggle('oculta', !lineaGanadora);
      if (lineaGanadora) {
        var a2 = centro(lineaGanadora[0]), b2 = centro(lineaGanadora[2]);
        trazo.setAttribute('x1',a2[0]); trazo.setAttribute('y1',a2[1]);
        trazo.setAttribute('x2',b2[0]); trazo.setAttribute('y2',b2[1]);
      }
    }
  }

  function pintar(lineaGanadora) {
    lineaActual = lineaGanadora ? lineaGanadora.slice() : null;
    // Solo en «3 fichas» se arrastra: el CSS pone
    // touch-action:none en esas casillas para que el
    // navegador no se quede el gesto para hacer scroll.
    if ($('tableroEnvoltura')) {
      $('tableroEnvoltura').classList.toggle(
        'arrastrable', variante === 'tres-fichas');
    }
    for (var i = 0; i < 9; i++) {
      var casilla = $('casilla' + i);
      casilla.innerHTML = tablero[i]
        ? '<span class="ficha ficha-' + tablero[i].toLowerCase() + '">' + tablero[i] + '</span>' : '';
      var destinos = (variante === 'tres-fichas' && seleccionada >= 0)
        ? Logica.movimientos3(tablero, turno, historial)
            .filter(function (m) { return m.desde === seleccionada; })
            .map(function (m) { return m.hasta; }) : [];
      // En «3 fichas» con una ficha elegida, las casillas
      // vacías quedan tocables aunque no sean destino: así
      // tocar una que no vale avisa en vez de no hacer nada.
      casilla.disabled = !rondaEnCurso || esTurnoMaquina() ||
        (variante === 'tres-fichas'
          ? !(tablero[i] === turno && Logica.contar(tablero, turno) >= 3 ||
              tablero[i] === '' && (Logica.contar(tablero, turno) < 3 ||
                seleccionada >= 0))
          : tablero[i] !== '');
      casilla.classList.toggle('seleccionada', i === seleccionada);
      casilla.classList.toggle('destino', destinos.indexOf(i) !== -1);
      casilla.classList.toggle('ficha-x', tablero[i] === 'X');
      casilla.classList.toggle('ficha-o', tablero[i] === 'O');
      casilla.classList.toggle('sugerida', i === sugerida);
      casilla.classList.toggle('ganadora',
        !!lineaGanadora && lineaGanadora.indexOf(i) !== -1);
      casilla.setAttribute('aria-label',
        (tablero[i]
          ? t('casilla.ariaFicha',
              { nombre: Logica.nombreCasilla(i), ficha: tablero[i] })
          : t('casilla.ariaVacia', { nombre: Logica.nombreCasilla(i) })) +
        (lineaGanadora && lineaGanadora.indexOf(i) !== -1
          ? t('casilla.ariaGanadora') : '') +
        (i === seleccionada ? t('casilla.ariaSeleccionada') : '') +
        (destinos.indexOf(i) !== -1 ? t('casilla.ariaDestino') : ''));
    }

    $('marcadorXNombre').textContent =
      t(modo === 'local' ? 'jugador.uno' : 'jugador.tu');
    $('marcadorONombre').textContent =
      t(modo === 'local' ? 'jugador.dos' : 'jugador.maquinaMarcador');
    if ($('marcadorEmpatesNombre')) {
      $('marcadorEmpatesNombre').textContent = t('jugador.empates');
    }
    if ($('marcadorCajaEmpates')) $('marcadorCajaEmpates').classList.toggle('oculta', variante === 'tres-fichas');
    if ($('abreX')) $('abreX').classList.toggle('oculta', abreRonda !== 'X');
    if ($('abreO')) $('abreO').classList.toggle('oculta', abreRonda !== 'O');
    pintarLineas(lineaGanadora);
    $('marcadorX').textContent = String(marcador.X);
    $('marcadorO').textContent = String(marcador.O);
    $('marcadorEmpates').textContent = String(marcador.empates);

    // De quién es el turno también en el marcador: caja
    // señalada (con la ayuda para daltonismo, además con
    // borde distinto según sea X u O).
    $('marcadorCajaX').classList.toggle('activa',
      rondaEnCurso && turno === 'X');
    $('marcadorCajaX').classList.toggle('activa-x',
      rondaEnCurso && turno === 'X');
    $('marcadorCajaO').classList.toggle('activa',
      rondaEnCurso && turno === 'O');
    $('marcadorCajaO').classList.toggle('activa-o',
      rondaEnCurso && turno === 'O');

    $('btnOtraRonda').classList.toggle('oculta', rondaEnCurso);
  }

  // Anuncio para lector de pantalla (zona aria-live oculta):
  // cada jugada y el resultado se dicen en voz alta.
  function anunciar(trozos) {
    anuncioTrozos = trozos;
    $('anuncios').textContent = textoDe(trozos);
  }

  function decirTurno(prefijoTrozos) {
    var turnoActual = turno;
    var deMaquina = esTurnoMaquina();
    turnoTrozos = function () {
      var simbolo = turnoActual === 'X' ? '✕ ' : '○ ';
      if (deMaquina) return [simbolo, ['turno.maquinaCorto']];
      if (variante === 'tres-fichas') {
        return [simbolo, [Logica.contar(tablero, turnoActual) < 3
          ? 'turno.ponCorto' : 'turno.mueveCorto']];
      }
      if (modo === 'maquina') return [simbolo, ['turno.tuCorto']];
      return [simbolo, ['turno.deCorto', { nombre: nombreDe(turnoActual) }]];
    };
    $('turnoTexto').textContent = textoDe(turnoTrozos);
    anunciar(function () {
      var prefijo = typeof prefijoTrozos === 'function'
        ? prefijoTrozos() : prefijoTrozos;
      return (prefijo ? prefijo.concat([' ']) : [])
        .concat(turnoTrozos(), ['.']);
    });
  }

  // --- Flujo de una ronda ---
  function empezarRonda() {
    numeroRonda++;
    // Avisar a la base: sigue la misma partida, reglas bloqueadas.
    if (avisos && avisos.nuevaRonda) avisos.nuevaRonda();
    tablero = Logica.tableroVacio();
    seleccionada = -1;
    turno = abreRonda;
    historial = [Logica.clavePosicion(tablero, turno)];
    rondaEnCurso = true;
    ultimoFin = null;
    pilaDeshacer = []; sugerida = -1;
    pintar(null);
    var abre = turno;
    decirTurno(function () {
      return [['turno.nuevaRonda', { nombre: nombreDe(abre) }]];
    });
    guardarPartida();
    if (esTurnoMaquina()) programarMaquina();
  }

  function terminarRonda(ganadorInfo) {
    rondaEnCurso = false;
    seleccionada = -1;
    sumarEstadistica(ganadorInfo ? ganadorInfo.ficha : null);
    guardarPartida();
    var tituloTrozos, textoTrozos;

    if (ganadorInfo) {
      marcador[ganadorInfo.ficha]++;
      var fichaGanadora = ganadorInfo.ficha;
      if (modo === 'maquina') {
        tituloTrozos = [[fichaGanadora === 'X'
          ? 'fin.hasGanado' : 'fin.ganaMaquina']];
      } else {
        tituloTrozos = function () {
          return [['fin.ganaJugador', { nombre: nombreDe(fichaGanadora) }]];
        };
      }
      textoTrozos = [['fin.lineaSenalada', { ficha: fichaGanadora }]];
      // Al ganar suena el tema elegido (trompeta, ho ho ho,
      // riff, bocina); en Clásico, las notas de siempre.
      var ganoHumano = modo === 'local' || ganadorInfo.ficha === 'X';
      window.Sonidos.celebracion(ganoHumano);
      if (ganoHumano && window.Temas) {
        window.Temas.celebrar(window.Ajustes.obtener().tema);
      }
    } else {
      marcador.empates++;
      tituloTrozos = [['fin.empateTitulo']];
      textoTrozos = [['fin.empateTexto']];
      window.Sonidos.empate();
    }

    textoTrozos = textoTrozos.concat([' ', variante === 'tres-fichas'
      ? ['fin.marcador3', { x: marcador.X, o: marcador.O }]
      : ['fin.marcador', { x: marcador.X, empates: marcador.empates, o: marcador.O }]]);
    ultimoFin = { titulo: tituloTrozos, texto: textoTrozos };

    pintar(ganadorInfo ? ganadorInfo.linea : null);
    turnoTrozos = tituloTrozos;
    $('turnoTexto').textContent = textoDe(tituloTrozos);
    anunciar(function () {
      var titulo = typeof tituloTrozos === 'function'
        ? tituloTrozos() : tituloTrozos;
      return titulo.concat([' '], textoTrozos);
    });

    // La próxima ronda abre el otro: abrir da ventaja y
    // así se reparte.
    abreRonda = Logica.rivalDe(abreRonda);

    // Cartel de fin: la base lo enseña una sola vez por
    // ronda. La dificultad NO se desbloquea entre rondas:
    // solo al salir de la partida.
    avisos.fin(textoDe(tituloTrozos), textoDe(textoTrozos));
  }

  function fotoEstado() {
    return { tablero: tablero.slice(), turno: turno,
      historial: historial.slice(), marcador: Object.assign({}, marcador) };
  }
  function animarDeslizamiento(desde, hasta, ficha) {
    try {
      if (desde < 0 || typeof document === 'undefined' || !document.body) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var a = $('casilla' + desde).getBoundingClientRect();
      var b = $('casilla' + hasta).getBoundingClientRect();
      if (!a.width) return;
      var el = document.createElement('div');
      el.className = 'ficha-voladora ficha-' + ficha.toLowerCase();
      el.textContent = ficha;
      el.style.left = a.left + 'px'; el.style.top = a.top + 'px';
      el.style.width = a.width + 'px'; el.style.height = a.height + 'px';
      el.style.fontSize = (a.height * 0.55) + 'px';
      document.body.appendChild(el);
      requestAnimationFrame(function () {
        el.style.transform = 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px)';
      });
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 400);
    } catch (e) {}
  }

  function ponerFicha(i, desde) {
    if (!rondaEnCurso || tablero[i] !== '') return;
    var fichaPuesta = turno;
    if (!esTurnoMaquina()) pilaDeshacer.push(fotoEstado());
    sugerida = -1; ultimaPuesta = i;
    animarDeslizamiento(desde, i, fichaPuesta);
    if (desde >= 0) tablero[desde] = '';
    tablero[i] = turno;
    seleccionada = -1;
    if (desde >= 0) window.Sonidos.mover();
    else if (fichaPuesta === 'X') window.Sonidos.ponerX();
    else window.Sonidos.ponerO();

    var g = Logica.ganador(tablero);
    if (g) { terminarRonda(g); return; }
    if (variante === 'clasico' && Logica.esEmpate(tablero)) {
      terminarRonda(null); return;
    }

    turno = Logica.rivalDe(turno);
    historial.push(Logica.clavePosicion(tablero, turno));
    pintar(null);
    decirTurno(function () {
      return [[desde >= 0 ? 'turno.mueve' : 'turno.pone', {
        nombre: nombreDe(fichaPuesta),
        ficha: fichaPuesta,
        casilla: Logica.nombreCasilla(i),
        origen: desde >= 0 ? Logica.nombreCasilla(desde) : ''
      }]];
    });
    guardarPartida();
    if (esTurnoMaquina()) programarMaquina();
  }

  function programarMaquina() {
    var ronda = numeroRonda;
    // Una pequeña espera para que se vea tu jugada antes
    // de que responda la máquina (config.js: reglas.maquina).
    var reglas = window.CONFIG_JUEGO && window.CONFIG_JUEGO.reglas;
    var espera = (reglas && reglas.maquina &&
      typeof reglas.maquina.esperaMs === 'number')
      ? reglas.maquina.esperaMs : 450;
    temporizadorMaquina = setTimeout(function () {
      temporizadorMaquina = null;
      // Si la ronda ya no es esta (saliste, o empezó otra),
      // esta jugada programada se descarta.
      if (ronda !== numeroRonda || !rondaEnCurso || !esTurnoMaquina()) return;
      if (variante === 'tres-fichas') {
        var mov = Logica.elegirMovimiento3(tablero, 'O', dificultad, Math.random, historial);
        if (mov) ponerFicha(mov.hasta, mov.desde);
      } else {
        var jugada = Logica.elegirJugada(tablero, 'O', dificultad, Math.random);
        if (jugada !== -1) ponerFicha(jugada, -1);
      }
    }, espera);
  }

  // Tocar una casilla en «3 fichas» ya colocadas: tocar una
  // ficha propia la selecciona (tocarla otra vez la suelta),
  // tocar otra ficha propia cambia la selección, y tocar una
  // casilla vacía mueve si es vecina; si no lo es, se avisa y
  // la selección se queda, para poder probar otro destino.
  // OJO: aquí solo se entra por el clic. El pointerdown NO
  // selecciona (solo prepara el posible arrastre): si lo
  // hiciera, el clic que viene detrás soltaría la ficha y
  // nunca quedaría seleccionada (ese era el fallo de 0.7.1).
  function tocarCasilla(i) {
    if (esTurnoMaquina() || !rondaEnCurso) return;
    if (variante !== 'tres-fichas' || Logica.contar(tablero, turno) < 3) {
      ponerFicha(i, -1); return;
    }
    if (tablero[i] === turno) {
      seleccionada = seleccionada === i ? -1 : i;
      window.Sonidos.seleccionar(); pintar(null); decirTurno(null);
      if (seleccionada >= 0 && !Logica.movimientos3(tablero, turno, historial)
          .some(function (m) { return m.desde === seleccionada; })) {
        anunciar([['partida.sinDestinos']]);
      }
      return;
    }
    if (seleccionada >= 0 && tablero[i] === '') {
      var legal = Logica.movimientos3(tablero, turno, historial).some(
        function (m) { return m.desde === seleccionada && m.hasta === i; });
      if (legal) { ponerFicha(i, seleccionada); return; }
      window.Sonidos.bloqueado();
      anunciar([['partida.destinoNoValido']]);
    }
  }

  function pedirPista() {
    if (!rondaEnCurso || esTurnoMaquina()) {
      window.Sonidos.bloqueado();
      window.Pantallas.mostrarCartel(t('partida.pista'), t('partida.sinPista'));
      return;
    }
    var destino = -1;
    if (variante === 'tres-fichas') {
      var mov = Logica.elegirMovimiento3(tablero, turno, 'dificil', Math.random, historial);
      if (mov) { destino = mov.hasta; if (mov.desde >= 0) seleccionada = mov.desde; }
    } else {
      var mejores = Logica.mejoresJugadas(tablero, turno);
      if (mejores && mejores.length) destino = mejores[0];
    }
    if (destino < 0) return;
    sugerida = destino;
    window.Sonidos.pista();
    pintar(null);
    anunciar([['partida.pistaTexto', { casilla: Logica.nombreCasilla(destino) }]]);
  }
  function deshacer() {
    // Con la ronda terminada no se deshace: el marcador y
    // las estadísticas ya sumaron y quien abre ya cambió.
    if (!pilaDeshacer.length || esTurnoMaquina() || !rondaEnCurso) {
      window.Sonidos.bloqueado();
      window.Pantallas.mostrarCartel(t('partida.deshacer'), t('partida.sinDeshacer'));
      return;
    }
    if (temporizadorMaquina !== null) { clearTimeout(temporizadorMaquina); temporizadorMaquina = null; }
    var foto = pilaDeshacer.pop();
    tablero = foto.tablero; turno = foto.turno; historial = foto.historial;
    marcador = foto.marcador; rondaEnCurso = true; seleccionada = -1; sugerida = -1;
    numeroRonda++;
    window.Sonidos.deshacer();
    pintar(null); decirTurno(null); guardarPartida();
  }

  window.Juego = {
    iniciar: function (modoElegido, ajustes, avisosDeLaBase, opciones) {
      activo = true;
      modo = modoElegido;
      variante = (opciones && opciones.variante) || 'clasico';
      // Se captura una sola vez, al empezar la partida: los
      // cambios de Ajustes durante la serie no la alteran.
      dificultad = ajustes.dificultad || 'medio';
      avisos = avisosDeLaBase;
      marcador = { X: 0, O: 0, empates: 0 };
      abreRonda = 'X'; // la primera ronda la abres tú / Jugador 1

      // El panel de Práctica solo se ve en ese apartado, y
      // ninguna casilla queda marcada como sugerida (★)
      if ($('practicaPanel')) $('practicaPanel').classList.add('oculta');
      $('pantallaJuego').classList.remove('con-practica');
      for (var j = 0; j < 9; j++) {
        $('casilla' + j).classList.remove('sugerida');
      }

      pilaDeshacer = []; sugerida = -1;
      if ($('filaAyudaPartida')) $('filaAyudaPartida').classList.remove('oculta');
      if ($('btnPista')) $('btnPista').onclick = pedirPista;
      if ($('btnDeshacer')) $('btnDeshacer').onclick = deshacer;
      pintarModo();

      for (var i = 0; i < 9; i++) {
        (function (indice) {
          var celda = $('casilla' + indice);
          celda.onclick = function () {
            if (celda.dataset && celda.dataset.arrastrado === '1') {
              celda.dataset.arrastrado = ''; return;
            }
            tocarCasilla(indice);
          };
          // Arrastrar ficha (3 fichas) además de tocar.
          // El pointerdown solo anota dónde empieza el dedo
          // (NO selecciona: de eso se encarga el clic, ver
          // tocarCasilla). La captura se pide para el botón:
          // si quedara en el <span> de la ficha, al repintar
          // durante el arrastre ese span desaparece y el
          // navegador cancela el gesto (pointercancel).
          celda.onpointerdown = function (ev) {
            celda.dataset.arrastreX = ''; celda.dataset.arrastrando = '';
            if (variante !== 'tres-fichas' || esTurnoMaquina() || !rondaEnCurso) return;
            if (tablero[indice] !== turno || Logica.contar(tablero, turno) < 3) return;
            try {
              if (celda.setPointerCapture) celda.setPointerCapture(ev.pointerId);
            } catch (e) {}
            celda.dataset.arrastreX = ev.clientX; celda.dataset.arrastreY = ev.clientY;
          };
          celda.onpointermove = function (ev) {
            if (celda.dataset.arrastreX === '' || celda.dataset.arrastreX === undefined ||
                celda.dataset.arrastrando === '1') return;
            var dx = ev.clientX - Number(celda.dataset.arrastreX);
            var dy = ev.clientY - Number(celda.dataset.arrastreY);
            if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
            // Ya es arrastre, no toque: se elige esta ficha
            // y se señalan sus destinos mientras se arrastra.
            celda.dataset.arrastrando = '1';
            if (seleccionada !== indice) { seleccionada = indice; pintar(null); }
          };
          celda.onpointerup = function (ev) {
            if (celda.dataset.arrastreX === '' || celda.dataset.arrastreX === undefined) return;
            var eraArrastre = celda.dataset.arrastrando === '1';
            celda.dataset.arrastreX = ''; celda.dataset.arrastrando = '';
            if (!eraArrastre) return; // toque normal: actúa el clic
            celda.dataset.arrastrado = '1'; // que el clic no repita
            var destinoEl = document.elementFromPoint
              ? document.elementFromPoint(ev.clientX, ev.clientY) : null;
            var destino = destinoEl && destinoEl.closest
              ? destinoEl.closest('.casilla') : null;
            if (!destino || !destino.id) return; // fuera: queda elegida
            var destinoIndice = Number(destino.id.replace('casilla', ''));
            if (destinoIndice === indice) return; // volver: queda elegida
            tocarCasilla(destinoIndice);
          };
          celda.onpointercancel = function () {
            celda.dataset.arrastreX = ''; celda.dataset.arrastrando = '';
          };
        })(i);
      }
      $('btnOtraRonda').onclick = function () {
        if (!rondaEnCurso) empezarRonda();
      };

      if (opciones && opciones.guardada) {
        var g = opciones.guardada;
        tablero = g.tablero.slice(); turno = g.turno;
        abreRonda = g.abreRonda; marcador = g.marcador;
        historial = g.historial || [Logica.clavePosicion(tablero, turno)];
        rondaEnCurso = true; seleccionada = -1;
        numeroRonda++;
        pintar(null); decirTurno(null);
        if (esTurnoMaquina()) programarMaquina();
      } else {
        empezarRonda();
      }
    },

    // Cambiar de idioma en mitad de partida: se repintan
    // tablero, marcador, turno, anuncio y cartel (si está
    // enseñado) en el idioma nuevo, sin tocar el estado.
    repintar: function () {
      if (!activo) return;
      pintarModo();
      pintar(lineaActual);
      if (turnoTrozos) $('turnoTexto').textContent = textoDe(turnoTrozos);
      if (anuncioTrozos) $('anuncios').textContent = textoDe(anuncioTrozos);
      if (ultimoFin && !$('cartel').classList.contains('oculta')) {
        $('cartelTitulo').textContent = textoDe(ultimoFin.titulo);
        $('cartelTexto').textContent = textoDe(ultimoFin.texto);
      }
    },

    detener: function () {
      activo = false;
      rondaEnCurso = false;
      seleccionada = -1;
      if ($('tableroEnvoltura')) {
        $('tableroEnvoltura').classList.remove('arrastrable');
      }
      numeroRonda++; // invalida cualquier jugada programada
      if (temporizadorMaquina !== null) {
        clearTimeout(temporizadorMaquina);
        temporizadorMaquina = null;
      }
    }
  };
})();
