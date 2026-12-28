/* ============================================================
   practica.js — EL APARTADO PRÁCTICA (aprender jugando)
   ------------------------------------------------------------
   Tres formas de practicar, sobre el mismo tablero de la
   partida normal:

   1. «Ver una partida»: dos máquinas juegan la partida
      entera delante de ti, jugada a jugada, con pausa, paso
      a paso y velocidad. Debajo se cuenta lo que pasa en
      una frase corta.
   2. «Jugar con ayuda»: juegas contra la máquina y, en tu
      turno, puedes pedir «Sugiéreme» (marca la mejor
      casilla con ★) o «¿Por qué?» (además lo explica en
      palabras sencillas). Juegues lo que juegues, después
      te dice si era buena jugada y por qué.
   3. «Situaciones para practicar»: posiciones preparadas
      (bloquear una amenaza, crear dos amenazas a la vez…)
      que resuelves con una jugada; al momento te dice si
      era la mejor y por qué.

   El marcador de práctica es SOLO de práctica: no se mezcla
   con el de las partidas normales. La accesibilidad es la
   misma que en el resto del juego: la casilla sugerida se
   marca con ★ además de color, el lector de pantalla
   anuncia sugerencias y explicaciones, y la ayuda para
   daltonismo y «menos movimiento» se respetan.

   Contrato con la base (parecido al de juego.js):
     Practica.iniciar(tipo, ajustes, avisos, opciones)
     Practica.detener()
   tipo: 'ver' | 'ayuda' | 'situacion'
   ============================================================ */

(function () {
  'use strict';

  var Logica = window.LogicaTresEnRaya;
  var NOMBRES = Logica.NOMBRES_CASILLA;

  // --- Situaciones preparadas: te toca con X, una jugada ---
  // Cada posición está comprobada en las pruebas: sin ganador
  // todavía y con una jugada claramente mejor (o varias igual
  // de buenas, como los lados que evitan la horquilla).
  var SITUACIONES = [
    {
      titulo: 'Gana ya',
      objetivo: 'Te toca con X y puedes ganar en esta jugada. ¿Dónde?',
      tablero: ['X', 'X', '', 'O', 'O', '', '', '', '']
    },
    {
      titulo: 'Bloquea la amenaza',
      objetivo: 'La O está a punto de hacer tres en raya. Te toca con X: tápala.',
      tablero: ['X', 'O', 'X', '', 'O', '', '', '', '']
    },
    {
      titulo: 'Responde a una esquina',
      objetivo: 'La O ha empezado en una esquina. Te toca con X: ¿cuál es la mejor respuesta?',
      tablero: ['O', '', '', '', '', '', '', '', '']
    },
    {
      titulo: 'Responde al centro',
      objetivo: 'La O se ha quedado con el centro. Te toca con X: ¿dónde juegas?',
      tablero: ['', '', '', '', 'O', '', '', '', '']
    },
    {
      titulo: 'Evita la horquilla',
      objetivo: 'La O tiene dos esquinas opuestas y quiere crear dos amenazas a la vez. Te toca con X: impídeselo.',
      tablero: ['O', '', '', '', 'X', '', '', '', 'O']
    },
    {
      titulo: 'Crea dos amenazas',
      objetivo: 'Te toca con X y puedes crear dos amenazas a la vez, para que la O solo pueda tapar una.',
      tablero: ['X', '', '', 'O', 'O', 'X', '', '', '']
    },
    {
      titulo: 'Bloquea y contraataca',
      objetivo: 'La O amenaza con ganar, pero te toca con X y hay una jugada que tapa y contraataca a la vez.',
      tablero: ['O', 'O', '', '', 'X', '', '', '', 'X']
    }
  ];

  // --- Estado: todo en un solo sitio ---
  var tipo = 'ayuda';           // 'ver' | 'ayuda' | 'situacion'
  var avisos = null;
  var tablero = Logica.tableroVacio();
  var turno = 'X';
  var enCurso = false;
  var sugerida = -1;            // casilla marcada con ★, o -1
  var temporizador = null;
  var numeroSesion = 0;         // invalida jugadas programadas viejas

  // «Ver una partida»
  var verEmpieza = 'X';
  var verCasillaInicial = -1;   // -1 = la elige la máquina
  var verPausada = false;
  var verVelocidad = 'normal';  // 'lenta' | 'normal' | 'rapida'
  var marcadorVer = { X: 0, O: 0, empates: 0 };

  // «Jugar con ayuda»
  var dificultad = 'medio';
  var abreRonda = 'X';
  var marcadorAyuda = { X: 0, O: 0, empates: 0 };
  var ultimoComentario = '';

  // «Situaciones»: el marcador se conserva mientras practicas
  var situacionIndice = 0;
  var situacionContada = false; // el primer intento es el que cuenta
  var marcadorSituaciones = { aciertos: 0, intentos: 0, fallos: 0 };

  function $(id) { return document.getElementById(id); }

  function nombreDificultad(d) {
    return { facil: 'Fácil', medio: 'Medio', dificil: 'Difícil' }[d] || d;
  }

  function menosMovimiento() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // --- Pintar: la pantalla refleja el estado, nunca al revés ---
  function esTurnoJugador() {
    if (!enCurso) return false;
    if (tipo === 'ayuda') return turno === 'X';
    if (tipo === 'situacion') return turno === 'X';
    return false; // en «ver» juegan las máquinas
  }

  function pintar(lineaGanadora) {
    for (var i = 0; i < 9; i++) {
      var casilla = $('casilla' + i);
      casilla.textContent = tablero[i];
      casilla.disabled = !esTurnoJugador() || tablero[i] !== '';
      casilla.classList.toggle('ficha-x', tablero[i] === 'X');
      casilla.classList.toggle('ficha-o', tablero[i] === 'O');
      casilla.classList.toggle('ganadora',
        !!lineaGanadora && lineaGanadora.indexOf(i) !== -1);
      casilla.classList.toggle('sugerida', i === sugerida);
      casilla.setAttribute('aria-label',
        'Casilla ' + NOMBRES[i] +
        (tablero[i] ? ', ' + tablero[i] : ', vacía') +
        (i === sugerida ? ', casilla sugerida' : '') +
        (lineaGanadora && lineaGanadora.indexOf(i) !== -1
          ? ', línea ganadora' : ''));
    }

    // Marcador de práctica, con sus nombres según el apartado
    if (tipo === 'situacion') {
      $('marcadorXNombre').textContent = 'Aciertos';
      $('marcadorONombre').textContent = 'Fallos';
      $('marcadorX').textContent = String(marcadorSituaciones.aciertos);
      $('marcadorEmpates').textContent = String(marcadorSituaciones.intentos);
      $('marcadorO').textContent = String(marcadorSituaciones.fallos);
    } else if (tipo === 'ver') {
      $('marcadorXNombre').textContent = 'Máquina X';
      $('marcadorONombre').textContent = 'Máquina O';
      $('marcadorX').textContent = String(marcadorVer.X);
      $('marcadorEmpates').textContent = String(marcadorVer.empates);
      $('marcadorO').textContent = String(marcadorVer.O);
    } else {
      $('marcadorXNombre').textContent = 'Tú (X)';
      $('marcadorONombre').textContent = 'Máquina (O)';
      $('marcadorX').textContent = String(marcadorAyuda.X);
      $('marcadorEmpates').textContent = String(marcadorAyuda.empates);
      $('marcadorO').textContent = String(marcadorAyuda.O);
    }
    // El nombre del centro también cambia en situaciones
    if ($('marcadorEmpatesNombre')) {
      $('marcadorEmpatesNombre').textContent =
        tipo === 'situacion' ? 'Intentos' : 'Empates';
    }

    $('marcadorCajaX').classList.toggle('activa', enCurso && turno === 'X');
    $('marcadorCajaX').classList.toggle('activa-x', enCurso && turno === 'X');
    $('marcadorCajaO').classList.toggle('activa', enCurso && turno === 'O');
    $('marcadorCajaO').classList.toggle('activa-o', enCurso && turno === 'O');

    // Botones del panel según el apartado
    var miTurno = esTurnoJugador();
    $('btnSugerir').classList.toggle('oculta', tipo !== 'ayuda');
    $('btnPorQue').classList.toggle('oculta', tipo !== 'ayuda');
    $('btnSugerir').disabled = !miTurno;
    $('btnPorQue').disabled = !miTurno;
    $('btnPausaVer').classList.toggle('oculta', tipo !== 'ver');
    $('btnPasoVer').classList.toggle('oculta', tipo !== 'ver');
    $('filaVelocidadVer').classList.toggle('oculta', tipo !== 'ver');
    $('btnPausaVer').textContent = verPausada ? '▶️ Reanudar' : '⏸️ Pausa';
    $('btnPausaVer').disabled = !enCurso;
    $('btnPasoVer').disabled = !enCurso;
    $('btnReintentarSituacion').classList.toggle('oculta', tipo !== 'situacion');
    $('btnSiguienteSituacion').classList.toggle('oculta', tipo !== 'situacion');
    $('btnReiniciarPractica').classList.toggle('oculta', tipo === 'situacion');

    // «Otra ronda» solo al terminar, y con su nombre
    $('btnOtraRonda').classList.toggle('oculta', enCurso || tipo === 'situacion');
    $('btnOtraRonda').textContent = tipo === 'ver'
      ? '🔄 Ver otra partida'
      : '🔄 Jugar otra ronda';
  }

  function anunciar(texto) {
    $('anuncios').textContent = texto;
  }

  // Texto visible bajo el tablero + anuncio para lector
  function decir(texto, anunciarTambien) {
    $('practicaTexto').textContent = texto;
    if (anunciarTambien !== false) anunciar(texto);
  }

  function decirTurno(prefijo) {
    var simbolo = turno === 'X' ? '✕ ' : '○ ';
    var texto;
    if (tipo === 'ver') {
      texto = simbolo + 'Turno de la máquina ' + turno +
        (verPausada ? ' (en pausa)' : '…');
    } else if (tipo === 'situacion') {
      texto = simbolo + 'Te toca con X';
    } else {
      texto = turno === 'X'
        ? simbolo + 'Tu turno (X)'
        : simbolo + 'Turno de la máquina…';
    }
    $('turnoTexto').textContent = texto;
    anunciar((prefijo ? prefijo + ' ' : '') + texto + '.');
  }

  function cancelarTemporizador() {
    if (temporizador !== null) {
      clearTimeout(temporizador);
      temporizador = null;
    }
  }

  function programar(fn, espera) {
    cancelarTemporizador();
    var sesion = numeroSesion;
    temporizador = setTimeout(function () {
      temporizador = null;
      if (sesion !== numeroSesion) return; // sesión vieja: se descarta
      fn();
    }, espera);
  }

  // ==========================================================
  // 1. VER UNA PARTIDA: dos máquinas, jugada a jugada
  // ==========================================================
  function esperaVer() {
    return { lenta: 1700, normal: 1100, rapida: 600 }[verVelocidad] || 1100;
  }

  function empezarVer() {
    numeroSesion++;
    tablero = Logica.tableroVacio();
    turno = verEmpieza;
    enCurso = true;
    sugerida = -1;
    $('modoTexto').textContent = '🎓 Práctica · Ver una partida';

    // Si el teléfono pide menos movimiento, la partida
    // empieza en pausa y se avanza paso a paso o reanudando.
    verPausada = menosMovimiento();

    if (verCasillaInicial !== -1) {
      // Primera jugada elegida por ti; el resto, las máquinas
      var ficha = turno;
      tablero[verCasillaInicial] = ficha;
      window.Sonidos.clic();
      turno = Logica.rivalDe(turno);
      pintar(null);
      decir('La ' + ficha + ' empieza en la casilla ' +
        NOMBRES[verCasillaInicial] + ', como has elegido.');
      decirTurno();
    } else {
      pintar(null);
      decir(verPausada
        ? 'Tu teléfono pide menos movimiento: la partida empieza en ' +
          'pausa. Avanza con «Paso a paso» o pulsa «Reanudar».'
        : 'Dos máquinas juegan la partida entera. Mira cómo se ' +
          'bloquean y se evitan las trampas.');
      decirTurno();
    }
    if (!verPausada) programar(jugadaVer, esperaVer());
  }

  function jugadaVer() {
    if (!enCurso || tipo !== 'ver') return;
    // Las dos máquinas juegan perfecto: así se ve el mejor
    // juego posible y por qué lo normal es empatar.
    var jugada = Logica.elegirJugada(tablero, turno, 'dificil', Math.random);
    if (jugada === -1) return;
    var ficha = turno;
    var frase = Logica.describirJugada(tablero, ficha, jugada);
    tablero[jugada] = ficha;
    window.Sonidos.clic();

    var g = Logica.ganador(tablero);
    if (g || Logica.esEmpate(tablero)) {
      terminarVer(g, frase);
      return;
    }
    turno = Logica.rivalDe(turno);
    pintar(null);
    decir(frase);
    decirTurno(frase);
    if (!verPausada) programar(jugadaVer, esperaVer());
  }

  function terminarVer(ganadorInfo, frase) {
    enCurso = false;
    cancelarTemporizador();
    var titulo;
    if (ganadorInfo) {
      marcadorVer[ganadorInfo.ficha]++;
      titulo = 'Gana la máquina ' + ganadorInfo.ficha + ' 🎉';
      frase += ' ' + titulo + '.';
      window.Sonidos.fin();
    } else {
      marcadorVer.empates++;
      titulo = 'Empate 🤝';
      frase += ' Empate: jugando perfecto, lo mejor que se puede ' +
        'sacar en el tres en raya es empatar.';
      window.Sonidos.fin();
    }
    pintar(ganadorInfo ? ganadorInfo.linea : null);
    $('turnoTexto').textContent = titulo;
    decir(frase);
  }

  // ==========================================================
  // 2. JUGAR CON AYUDA: sugerencia, explicación y comentario
  // ==========================================================
  function empezarRondaAyuda() {
    numeroSesion++;
    // La dificultad se lee al empezar cada ronda: entre
    // rondas se puede cambiar en Ajustes, como en el modo
    // normal, y durante la ronda queda bloqueada.
    dificultad = (window.Ajustes
      ? window.Ajustes.obtener().dificultad
      : dificultad) || 'medio';
    if (avisos && avisos.nuevaRonda) avisos.nuevaRonda();
    tablero = Logica.tableroVacio();
    turno = abreRonda;
    enCurso = true;
    sugerida = -1;
    ultimoComentario = '';
    $('modoTexto').textContent =
      '🎓 Práctica · Con ayuda · ' + nombreDificultad(dificultad);
    pintar(null);
    decir(turno === 'X'
      ? 'Tu turno. Si quieres, pulsa «Sugiéreme» o «¿Por qué?» ' +
        'antes de jugar.'
      : 'Abre la máquina esta ronda. En tu turno podrás pedir ayuda.');
    decirTurno('Nueva ronda de práctica.');
    if (turno === 'O') programarMaquinaAyuda();
  }

  function pedirSugerencia(conExplicacion) {
    if (tipo !== 'ayuda' || !esTurnoJugador()) return;
    var analisis = Logica.analizar(tablero, 'X');
    sugerida = analisis.sugerida;
    pintar(null);
    if (conExplicacion) {
      decir('★ ' + Logica.explicacion(tablero, 'X', sugerida));
    } else {
      decir('★ Te sugiero la casilla ' + NOMBRES[sugerida] + '.');
    }
  }

  function tocarAyuda(i) {
    if (!esTurnoJugador() || tablero[i] !== '') return;
    // El comentario se prepara con la posición de antes de
    // jugar: después ya no se podría saber qué era mejor.
    ultimoComentario = Logica.comentarJugada(tablero, 'X', i);
    sugerida = -1;
    tablero[i] = 'X';
    window.Sonidos.clic();

    var g = Logica.ganador(tablero);
    if (g || Logica.esEmpate(tablero)) {
      terminarRondaAyuda(g);
      return;
    }
    turno = 'O';
    pintar(null);
    decir(ultimoComentario);
    decirTurno(ultimoComentario);
    programarMaquinaAyuda();
  }

  function programarMaquinaAyuda() {
    // Una espera un poco mayor que en el modo normal, para
    // dar tiempo a leer el comentario de tu jugada.
    programar(function () {
      if (!enCurso || tipo !== 'ayuda' || turno !== 'O') return;
      var jugada = Logica.elegirJugada(tablero, 'O', dificultad, Math.random);
      if (jugada === -1) return;
      tablero[jugada] = 'O';
      window.Sonidos.clic();
      var g = Logica.ganador(tablero);
      if (g || Logica.esEmpate(tablero)) {
        terminarRondaAyuda(g);
        return;
      }
      turno = 'X';
      pintar(null);
      var texto = (ultimoComentario ? ultimoComentario + ' ' : '') +
        'La máquina juega en la casilla ' + NOMBRES[jugada] +
        '. Tu turno: pide ayuda si la quieres.';
      decir(texto);
      decirTurno(texto);
    }, 1000);
  }

  function terminarRondaAyuda(ganadorInfo) {
    enCurso = false;
    cancelarTemporizador();
    var titulo;
    if (ganadorInfo) {
      marcadorAyuda[ganadorInfo.ficha]++;
      titulo = ganadorInfo.ficha === 'X'
        ? '¡Has ganado! 🎉'
        : 'Gana la máquina 🤖';
      if (ganadorInfo.ficha === 'X') window.Sonidos.acierto();
      else window.Sonidos.fin();
    } else {
      marcadorAyuda.empates++;
      titulo = 'Empate 🤝';
      window.Sonidos.fin();
    }
    abreRonda = Logica.rivalDe(abreRonda);
    pintar(ganadorInfo ? ganadorInfo.linea : null);
    $('turnoTexto').textContent = titulo;
    decir((ultimoComentario ? ultimoComentario + ' ' : '') + titulo +
      ' Marcador de práctica: ' + marcadorAyuda.X + ' – ' +
      marcadorAyuda.empates + ' empates – ' + marcadorAyuda.O + '.');
    // Entre rondas, la dificultad se desbloquea (sin cartel:
    // en práctica el comentario tiene que quedarse a la vista)
    if (avisos && avisos.finRonda) avisos.finRonda();
  }

  // ==========================================================
  // 3. SITUACIONES PARA PRACTICAR: una jugada y su porqué
  // ==========================================================
  function empezarSituacion(indice, esReintento) {
    numeroSesion++;
    cancelarTemporizador();
    situacionIndice = ((indice % SITUACIONES.length) + SITUACIONES.length) %
      SITUACIONES.length;
    if (!esReintento) situacionContada = false;
    var situacion = SITUACIONES[situacionIndice];
    tablero = situacion.tablero.slice();
    turno = 'X';
    enCurso = true;
    sugerida = -1;
    $('modoTexto').textContent = '🎓 Práctica · Situaciones';
    pintar(null);
    decir(situacion.titulo + '. ' + situacion.objetivo);
    decirTurno(situacion.titulo + '.');
  }

  function tocarSituacion(i) {
    if (!esTurnoJugador() || tablero[i] !== '') return;
    var analisis = Logica.analizar(tablero, 'X');
    var acierto = analisis.mejores.indexOf(i) !== -1;
    var comentario = Logica.comentarJugada(tablero, 'X', i);

    // Solo el primer intento de cada situación cuenta en el
    // marcador; reintentar es para aprender, no para sumar.
    var notaMarcador = '';
    if (!situacionContada) {
      situacionContada = true;
      marcadorSituaciones.intentos++;
      if (acierto) marcadorSituaciones.aciertos++;
      else marcadorSituaciones.fallos++;
    } else {
      notaMarcador = ' (Este reintento no cuenta en el marcador.)';
    }

    tablero[i] = 'X';
    enCurso = false;
    // Si fallaste, se marca con ★ la casilla que era mejor
    sugerida = acierto ? -1 : analisis.sugerida;
    if (acierto) window.Sonidos.acierto();
    else window.Sonidos.error();

    var g = Logica.ganador(tablero);
    pintar(g ? g.linea : null);
    $('turnoTexto').textContent = acierto
      ? '✅ ¡Bien visto!'
      : '★ Mira la casilla marcada';
    decir(comentario + notaMarcador +
      ' Pulsa «Siguiente situación» o «Reintentar».');
  }

  // --- Entrada y salida del apartado ---
  function conectarBotones() {
    for (var i = 0; i < 9; i++) {
      (function (indice) {
        $('casilla' + indice).onclick = function () {
          if (tipo === 'ayuda') tocarAyuda(indice);
          else if (tipo === 'situacion') tocarSituacion(indice);
          // en «ver» las casillas están desactivadas
        };
      })(i);
    }
    $('btnSugerir').onclick = function () { pedirSugerencia(false); };
    $('btnPorQue').onclick = function () { pedirSugerencia(true); };
    $('btnPausaVer').onclick = function () {
      if (tipo !== 'ver' || !enCurso) return;
      verPausada = !verPausada;
      if (verPausada) {
        cancelarTemporizador();
        pintar(null);
        decirTurno('Partida en pausa.');
      } else {
        pintar(null);
        decirTurno('La partida sigue.');
        programar(jugadaVer, esperaVer());
      }
    };
    $('btnPasoVer').onclick = function () {
      if (tipo !== 'ver' || !enCurso) return;
      // Paso a paso: se pausa y se avanza una sola jugada
      verPausada = true;
      cancelarTemporizador();
      jugadaVer();
      pintar(null);
      if (enCurso) decirTurno('En pausa, paso a paso.');
    };
    $('verVelocidad').onchange = function () {
      verVelocidad = this.value;
      if (tipo === 'ver' && enCurso && !verPausada) {
        programar(jugadaVer, esperaVer());
      }
    };
    $('btnReintentarSituacion').onclick = function () {
      if (tipo === 'situacion') empezarSituacion(situacionIndice, true);
    };
    $('btnSiguienteSituacion').onclick = function () {
      if (tipo === 'situacion') empezarSituacion(situacionIndice + 1, false);
    };
    $('btnReiniciarPractica').onclick = function () {
      if (tipo === 'ver') empezarVer();
      else if (tipo === 'ayuda' && !enCurso) empezarRondaAyuda();
      else if (tipo === 'ayuda') {
        // Reiniciar a mitad: se abandona la ronda sin contar
        // y se desbloquea la dificultad antes de empezar otra
        enCurso = false;
        cancelarTemporizador();
        if (avisos && avisos.finRonda) avisos.finRonda();
        empezarRondaAyuda();
      }
    };
    $('btnOtraRonda').onclick = function () {
      if (enCurso) return;
      if (tipo === 'ver') empezarVer();
      else if (tipo === 'ayuda') empezarRondaAyuda();
    };
  }

  window.Practica = {
    SITUACIONES: SITUACIONES,

    iniciar: function (tipoElegido, ajustes, avisosDeLaBase, opciones) {
      tipo = tipoElegido;
      avisos = avisosDeLaBase;
      opciones = opciones || {};
      dificultad = (ajustes && ajustes.dificultad) || 'medio';
      $('practicaPanel').classList.remove('oculta');
      $('pantallaJuego').classList.add('con-practica');
      conectarBotones();

      if (tipo === 'ver') {
        verEmpieza = opciones.empieza === 'O' ? 'O' : 'X';
        verCasillaInicial = typeof opciones.casillaInicial === 'number'
          ? opciones.casillaInicial : -1;
        marcadorVer = { X: 0, O: 0, empates: 0 };
        empezarVer();
      } else if (tipo === 'situacion') {
        empezarSituacion(opciones.indice || 0, false);
      } else {
        tipo = 'ayuda';
        marcadorAyuda = { X: 0, O: 0, empates: 0 };
        abreRonda = 'X';
        empezarRondaAyuda();
      }
    },

    detener: function () {
      enCurso = false;
      numeroSesion++; // invalida cualquier jugada programada
      cancelarTemporizador();
      sugerida = -1;
      $('practicaPanel').classList.add('oculta');
      $('pantallaJuego').classList.remove('con-practica');
    }
  };
})();
