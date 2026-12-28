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
  var dificultad = 'medio';    // solo para el modo máquina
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
    $('modoTexto').textContent = modo === 'local'
      ? t('partida.modoLocal')
      : t('partida.modoMaquina', { dificultad: t('dificultad.' + dificultad) });
    if ($('textoOtraRonda')) {
      $('textoOtraRonda').textContent = t('partida.otraRonda');
    }
  }

  // --- Pintar: la pantalla refleja el estado, nunca al revés --
  function pintar(lineaGanadora) {
    lineaActual = lineaGanadora ? lineaGanadora.slice() : null;
    for (var i = 0; i < 9; i++) {
      var casilla = $('casilla' + i);
      casilla.textContent = tablero[i];
      casilla.disabled = !rondaEnCurso || tablero[i] !== '' || esTurnoMaquina();
      casilla.classList.toggle('ficha-x', tablero[i] === 'X');
      casilla.classList.toggle('ficha-o', tablero[i] === 'O');
      casilla.classList.toggle('ganadora',
        !!lineaGanadora && lineaGanadora.indexOf(i) !== -1);
      casilla.setAttribute('aria-label',
        (tablero[i]
          ? t('casilla.ariaFicha',
              { nombre: Logica.nombreCasilla(i), ficha: tablero[i] })
          : t('casilla.ariaVacia', { nombre: Logica.nombreCasilla(i) })) +
        (lineaGanadora && lineaGanadora.indexOf(i) !== -1
          ? t('casilla.ariaGanadora') : ''));
    }

    $('marcadorXNombre').textContent =
      t(modo === 'local' ? 'jugador.uno' : 'jugador.tu');
    $('marcadorONombre').textContent =
      t(modo === 'local' ? 'jugador.dos' : 'jugador.maquinaMarcador');
    if ($('marcadorEmpatesNombre')) {
      $('marcadorEmpatesNombre').textContent = t('jugador.empates');
    }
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
      return deMaquina
        ? [simbolo, ['turno.maquina']]
        : [simbolo, ['turno.de', { nombre: nombreDe(turnoActual) }]];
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
    // Avisar a la base: hay ronda en curso, reglas bloqueadas.
    if (avisos && avisos.nuevaRonda) avisos.nuevaRonda();
    tablero = Logica.tableroVacio();
    turno = abreRonda;
    rondaEnCurso = true;
    ultimoFin = null;
    pintar(null);
    var abre = turno;
    decirTurno(function () {
      return [['turno.nuevaRonda', { nombre: nombreDe(abre) }]];
    });
    if (esTurnoMaquina()) programarMaquina();
  }

  function terminarRonda(ganadorInfo) {
    rondaEnCurso = false;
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
      if (modo === 'maquina' && ganadorInfo.ficha === 'X') {
        window.Sonidos.acierto();
      } else {
        window.Sonidos.fin();
      }
    } else {
      marcador.empates++;
      tituloTrozos = [['fin.empateTitulo']];
      textoTrozos = [['fin.empateTexto']];
      window.Sonidos.fin();
    }

    textoTrozos = textoTrozos.concat([' ', ['fin.marcador', {
      x: marcador.X, empates: marcador.empates, o: marcador.O
    }]]);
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
    // ronda y desbloquea la dificultad entre rondas.
    avisos.fin(textoDe(tituloTrozos), textoDe(textoTrozos));
  }

  function ponerFicha(i) {
    if (!rondaEnCurso || tablero[i] !== '') return;
    var fichaPuesta = turno;
    tablero[i] = turno;
    window.Sonidos.clic();

    var g = Logica.ganador(tablero);
    if (g) { terminarRonda(g); return; }
    if (Logica.esEmpate(tablero)) { terminarRonda(null); return; }

    turno = Logica.rivalDe(turno);
    pintar(null);
    decirTurno(function () {
      return [['turno.pone', {
        nombre: nombreDe(fichaPuesta),
        ficha: fichaPuesta,
        casilla: Logica.nombreCasilla(i)
      }]];
    });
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
      var jugada = Logica.elegirJugada(tablero, 'O', dificultad, Math.random);
      if (jugada !== -1) ponerFicha(jugada);
    }, espera);
  }

  function tocarCasilla(i) {
    // En modo máquina, tu dedo solo juega en tu turno.
    if (esTurnoMaquina()) return;
    ponerFicha(i);
  }

  window.Juego = {
    iniciar: function (modoElegido, ajustes, avisosDeLaBase) {
      activo = true;
      modo = modoElegido;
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

      pintarModo();

      for (var i = 0; i < 9; i++) {
        (function (indice) {
          $('casilla' + indice).onclick = function () { tocarCasilla(indice); };
        })(i);
      }
      $('btnOtraRonda').onclick = function () {
        if (!rondaEnCurso) empezarRonda();
      };

      empezarRonda();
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
      numeroRonda++; // invalida cualquier jugada programada
      if (temporizadorMaquina !== null) {
        clearTimeout(temporizadorMaquina);
        temporizadorMaquina = null;
      }
    }
  };
})();
