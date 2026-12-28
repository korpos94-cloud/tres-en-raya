/* ============================================================
   juego.js — EL TRES EN RAYA (pantalla y turnos)
   ------------------------------------------------------------
   Las reglas puras están en logica.js. Aquí está lo que se
   ve y se toca: el tablero de 9 casillas, de quién es el
   turno, el marcador y el cartel de fin de ronda.

   Contrato con la base (igual que en la plantilla):
     Juego.iniciar(modo, ajustes, avisos)
     Juego.detener()

   Una «partida» desde el menú es una serie de rondas: el
   marcador suma victorias y empates ronda a ronda, y quien
   abre alterna en cada ronda para que sea justo (abrir da
   ventaja). Salir al menú y volver a entrar empieza un
   marcador nuevo.
   ============================================================ */

(function () {
  'use strict';

  var Logica = window.LogicaTresEnRaya;

  // --- Estado: todo en un solo sitio, como manda la base ---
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

  function $(id) { return document.getElementById(id); }

  function nombreDe(ficha) {
    if (modo === 'local') {
      return ficha === 'X' ? 'Jugador 1 (X)' : 'Jugador 2 (O)';
    }
    return ficha === 'X' ? 'Tú (X)' : 'La máquina (O)';
  }

  // Nombre de cada casilla en palabras, para lector de
  // pantalla: «Casilla central, X» se entiende mejor que «2-2».
  var NOMBRES_CASILLA = [
    'superior izquierda', 'superior central', 'superior derecha',
    'central izquierda', 'central', 'central derecha',
    'inferior izquierda', 'inferior central', 'inferior derecha'
  ];

  function esTurnoMaquina() {
    return modo === 'maquina' && turno === 'O';
  }

  // --- Pintar: la pantalla refleja el estado, nunca al revés ---
  function pintar(lineaGanadora) {
    for (var i = 0; i < 9; i++) {
      var casilla = $('casilla' + i);
      casilla.textContent = tablero[i];
      casilla.disabled = !rondaEnCurso || tablero[i] !== '' || esTurnoMaquina();
      casilla.classList.toggle('ficha-x', tablero[i] === 'X');
      casilla.classList.toggle('ficha-o', tablero[i] === 'O');
      casilla.classList.toggle('ganadora',
        !!lineaGanadora && lineaGanadora.indexOf(i) !== -1);
      casilla.setAttribute('aria-label',
        'Casilla ' + NOMBRES_CASILLA[i] +
        (tablero[i] ? ', ' + tablero[i] : ', vacía') +
        (lineaGanadora && lineaGanadora.indexOf(i) !== -1
          ? ', línea ganadora' : ''));
    }

    $('marcadorXNombre').textContent = modo === 'local' ? 'Jugador 1 (X)' : 'Tú (X)';
    $('marcadorONombre').textContent = modo === 'local' ? 'Jugador 2 (O)' : 'Máquina (O)';
    if ($('marcadorEmpatesNombre')) {
      $('marcadorEmpatesNombre').textContent = 'Empates';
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
  function anunciar(texto) {
    $('anuncios').textContent = texto;
  }

  function decirTurno(prefijo) {
    var simbolo = turno === 'X' ? '✕ ' : '○ ';
    var texto = esTurnoMaquina()
      ? simbolo + 'Turno de la máquina…'
      : simbolo + 'Turno de ' + nombreDe(turno);
    $('turnoTexto').textContent = texto;
    anunciar((prefijo ? prefijo + ' ' : '') + texto + '.');
  }

  // --- Flujo de una ronda ---
  function empezarRonda() {
    numeroRonda++;
    // Avisar a la base: hay ronda en curso, reglas bloqueadas.
    if (avisos && avisos.nuevaRonda) avisos.nuevaRonda();
    tablero = Logica.tableroVacio();
    turno = abreRonda;
    rondaEnCurso = true;
    pintar(null);
    decirTurno('Nueva ronda. Abre ' + nombreDe(turno) + '.');
    if (esTurnoMaquina()) programarMaquina();
  }

  function terminarRonda(ganadorInfo) {
    rondaEnCurso = false;
    var titulo, texto;

    if (ganadorInfo) {
      marcador[ganadorInfo.ficha]++;
      if (modo === 'maquina') {
        titulo = ganadorInfo.ficha === 'X' ? '¡Has ganado! 🎉' : 'Gana la máquina 🤖';
      } else {
        titulo = '¡Gana ' + nombreDe(ganadorInfo.ficha) + '! 🎉';
      }
      texto = 'Línea de ' + ganadorInfo.ficha + ' señalada en el tablero.';
      if (modo === 'maquina' && ganadorInfo.ficha === 'X') {
        window.Sonidos.acierto();
      } else {
        window.Sonidos.fin();
      }
    } else {
      marcador.empates++;
      titulo = 'Empate 🤝';
      texto = 'Tablero lleno y nadie ha hecho línea.';
      window.Sonidos.fin();
    }

    texto += ' Marcador: ' + marcador.X + ' – ' + marcador.empates +
      ' empates – ' + marcador.O + '.';

    pintar(ganadorInfo ? ganadorInfo.linea : null);
    $('turnoTexto').textContent = titulo;
    anunciar(titulo + ' ' + texto);

    // La próxima ronda abre el otro: abrir da ventaja y
    // así se reparte.
    abreRonda = Logica.rivalDe(abreRonda);

    // Cartel de fin: la base lo enseña una sola vez por
    // ronda y desbloquea la dificultad entre rondas.
    avisos.fin(titulo, texto);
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
    decirTurno(nombreDe(fichaPuesta) + ' pone ' + fichaPuesta +
      ' en la casilla ' + NOMBRES_CASILLA[i] + '.');
    if (esTurnoMaquina()) programarMaquina();
  }

  function programarMaquina() {
    var ronda = numeroRonda;
    // Una pequeña espera para que se vea tu jugada antes
    // de que responda la máquina.
    temporizadorMaquina = setTimeout(function () {
      temporizadorMaquina = null;
      // Si la ronda ya no es esta (saliste, o empezó otra),
      // esta jugada programada se descarta.
      if (ronda !== numeroRonda || !rondaEnCurso || !esTurnoMaquina()) return;
      var jugada = Logica.elegirJugada(tablero, 'O', dificultad, Math.random);
      if (jugada !== -1) ponerFicha(jugada);
    }, 450);
  }

  function tocarCasilla(i) {
    // En modo máquina, tu dedo solo juega en tu turno.
    if (esTurnoMaquina()) return;
    ponerFicha(i);
  }

  window.Juego = {
    iniciar: function (modoElegido, ajustes, avisosDeLaBase) {
      modo = modoElegido;
      dificultad = ajustes.dificultad || 'medio';
      avisos = avisosDeLaBase;
      marcador = { X: 0, O: 0, empates: 0 };
      abreRonda = 'X'; // la primera ronda la abres tú / Jugador 1

      // El panel de Práctica solo se ve en ese apartado, y
      // ninguna casilla queda marcada como sugerida (★)
      if ($('practicaPanel')) $('practicaPanel').classList.add('oculta');
      $('pantallaJuego').classList.remove('con-practica');
      $('btnOtraRonda').textContent = '🔄 Jugar otra ronda';
      for (var j = 0; j < 9; j++) {
        $('casilla' + j).classList.remove('sugerida');
      }

      $('modoTexto').textContent = modo === 'local'
        ? '👥 1 contra 1 local'
        : '🤖 Contra la máquina · ' +
          { facil: 'Fácil', medio: 'Medio', dificil: 'Difícil' }[dificultad];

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

    detener: function () {
      rondaEnCurso = false;
      numeroRonda++; // invalida cualquier jugada programada
      if (temporizadorMaquina !== null) {
        clearTimeout(temporizadorMaquina);
        temporizadorMaquina = null;
      }
    }
  };
})();
