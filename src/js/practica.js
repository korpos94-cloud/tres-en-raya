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

   Todos los textos salen de src/idiomas/ por clave (también
   el título y el objetivo de cada situación). Los textos
   dinámicos se guardan como claves o como función que los
   vuelve a componer, para que cambiar de idioma en mitad
   de la práctica repinte todo sin perder el estado:
   Practica.repintar().

   Contrato con la base (parecido al de juego.js):
     Practica.iniciar(tipo, ajustes, avisos, opciones)
     Practica.detener()
     Practica.repintar()
   tipo: 'ver' | 'ayuda' | 'situacion'
   ============================================================ */

(function () {
  'use strict';

  var Logica = window.LogicaTresEnRaya;

  function t(clave, parametros) {
    return window.Idiomas.t(clave, parametros);
  }

  // Un texto dinámico es una lista de trozos ([clave, datos]
  // o literal corto) o una función que devuelve los trozos,
  // para recomponerlo en el idioma nuevo al repintar.
  function textoDe(trozos) {
    if (typeof trozos === 'function') trozos = trozos();
    return (trozos || []).map(function (trozo) {
      return Array.isArray(trozo) ? t(trozo[0], trozo[1]) : trozo;
    }).join('');
  }

  function reglasPractica() {
    var reglas = window.CONFIG_JUEGO && window.CONFIG_JUEGO.reglas;
    return (reglas && reglas.practica) || {};
  }

  // --- Situaciones preparadas: te toca con X, una jugada ---
  // Solo el tablero vive aquí; el título y el objetivo de
  // cada una están en src/idiomas/ (situacion.1.titulo…).
  // Cada posición está comprobada en las pruebas: sin ganador
  // todavía y con una jugada claramente mejor (o varias igual
  // de buenas, como los lados que evitan la horquilla).
  var SITUACIONES = [
    { tablero: ['X', 'X', '', 'O', 'O', '', '', '', ''] },
    { tablero: ['X', 'O', 'X', '', 'O', '', '', '', ''] },
    { tablero: ['O', '', '', '', '', '', '', '', ''] },
    { tablero: ['', '', '', '', 'O', '', '', '', ''] },
    { tablero: ['O', '', '', '', 'X', '', '', '', 'O'] },
    { tablero: ['X', '', '', 'O', 'O', 'X', '', '', ''] },
    { tablero: ['O', 'O', '', '', 'X', '', '', '', 'X'] }
  ];

  function tituloSituacion(indice) {
    return t('situacion.' + (indice + 1) + '.titulo');
  }

  // --- Estado: todo en un solo sitio ---
  var activo = false;           // hay práctica en pantalla
  var tipo = 'ayuda';           // 'ver' | 'ayuda' | 'situacion'
  var avisos = null;
  var tablero = Logica.tableroVacio();
  var turno = 'X';
  var enCurso = false;
  var sugerida = -1;            // casilla marcada con ★, o -1
  var temporizador = null;
  var numeroSesion = 0;         // invalida jugadas programadas viejas
  // Para repintar en otro idioma sin perder nada:
  var lineaActual = null;
  var turnoTrozos = null;
  var practicaTrozos = null;
  var anuncioTrozos = null;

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
  // El comentario de tu última jugada, como función que lo
  // vuelve a componer (en el idioma que toque) desde la
  // posición de antes de jugarla. Null si aún no hay.
  var ultimoComentario = null;

  // «Situaciones»: el marcador se conserva mientras practicas
  var situacionIndice = 0;
  var situacionContada = false; // el primer intento es el que cuenta
  var marcadorSituaciones = { aciertos: 0, intentos: 0, fallos: 0 };

  function $(id) { return document.getElementById(id); }

  function menosMovimiento() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // --- Pintar: la pantalla refleja el estado, nunca al revés --
  function esTurnoJugador() {
    if (!enCurso) return false;
    if (tipo === 'ayuda') return turno === 'X';
    if (tipo === 'situacion') return turno === 'X';
    return false; // en «ver» juegan las máquinas
  }

  function pintarModo() {
    if (tipo === 'ver') {
      $('modoTexto').textContent = t('practica.modoVer');
    } else if (tipo === 'situacion') {
      $('modoTexto').textContent = t('practica.modoSituaciones');
    } else {
      $('modoTexto').textContent = t('practica.modoAyuda',
        { dificultad: t('dificultad.' + dificultad) });
    }
  }

  function pintar(lineaGanadora) {
    lineaActual = lineaGanadora ? lineaGanadora.slice() : null;
    pintarModo();
    for (var i = 0; i < 9; i++) {
      var casilla = $('casilla' + i);
      casilla.innerHTML = tablero[i] ? '<span class="ficha ficha-' + tablero[i].toLowerCase() + '">' + tablero[i] + '</span>' : '';
      casilla.disabled = !esTurnoJugador() || tablero[i] !== '';
      casilla.classList.toggle('ficha-x', tablero[i] === 'X');
      casilla.classList.toggle('ficha-o', tablero[i] === 'O');
      casilla.classList.toggle('ganadora',
        !!lineaGanadora && lineaGanadora.indexOf(i) !== -1);
      casilla.classList.toggle('sugerida', i === sugerida);
      casilla.setAttribute('aria-label',
        (tablero[i]
          ? t('casilla.ariaFicha',
              { nombre: Logica.nombreCasilla(i), ficha: tablero[i] })
          : t('casilla.ariaVacia', { nombre: Logica.nombreCasilla(i) })) +
        (i === sugerida ? t('casilla.ariaSugerida') : '') +
        (lineaGanadora && lineaGanadora.indexOf(i) !== -1
          ? t('casilla.ariaGanadora') : ''));
    }

    // Marcador de práctica, con sus nombres según el apartado
    if (tipo === 'situacion') {
      $('marcadorXNombre').textContent = t('practica.aciertos');
      $('marcadorONombre').textContent = t('practica.fallos');
      $('marcadorX').textContent = String(marcadorSituaciones.aciertos);
      $('marcadorEmpates').textContent = String(marcadorSituaciones.intentos);
      $('marcadorO').textContent = String(marcadorSituaciones.fallos);
    } else if (tipo === 'ver') {
      $('marcadorXNombre').textContent = t('practicaVer.maquinaX');
      $('marcadorONombre').textContent = t('practicaVer.maquinaO');
      $('marcadorX').textContent = String(marcadorVer.X);
      $('marcadorEmpates').textContent = String(marcadorVer.empates);
      $('marcadorO').textContent = String(marcadorVer.O);
    } else {
      $('marcadorXNombre').textContent = t('jugador.tu');
      $('marcadorONombre').textContent = t('jugador.maquinaMarcador');
      $('marcadorX').textContent = String(marcadorAyuda.X);
      $('marcadorEmpates').textContent = String(marcadorAyuda.empates);
      $('marcadorO').textContent = String(marcadorAyuda.O);
    }
    // El nombre del centro también cambia en situaciones
    if ($('marcadorEmpatesNombre')) {
      $('marcadorEmpatesNombre').textContent =
        t(tipo === 'situacion' ? 'practica.intentos' : 'jugador.empates');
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
    if ($('textoPausaVer')) {
      $('textoPausaVer').textContent =
        t(verPausada ? 'practica.reanudar' : 'practica.pausa');
    }
    if ($('iconoPausaVer')) {
      $('iconoPausaVer').textContent = verPausada ? '▶️' : '⏸️';
    }
    $('btnPausaVer').disabled = !enCurso;
    $('btnPasoVer').disabled = !enCurso;
    $('btnReintentarSituacion').classList.toggle('oculta', tipo !== 'situacion');
    $('btnSiguienteSituacion').classList.toggle('oculta', tipo !== 'situacion');
    $('btnReiniciarPractica').classList.toggle('oculta', tipo === 'situacion');

    // «Otra ronda» solo al terminar, y con su nombre
    $('btnOtraRonda').classList.toggle('oculta', enCurso || tipo === 'situacion');
    if ($('textoOtraRonda')) {
      $('textoOtraRonda').textContent =
        t(tipo === 'ver' ? 'practica.verOtra' : 'partida.otraRonda');
    }
  }

  function anunciar(trozos) {
    anuncioTrozos = trozos;
    $('anuncios').textContent = textoDe(trozos);
  }

  // Texto visible bajo el tablero + anuncio para lector
  function decir(trozos, anunciarTambien) {
    practicaTrozos = trozos;
    $('practicaTexto').textContent = textoDe(trozos);
    if (anunciarTambien !== false) anunciar(trozos);
  }

  function decirTurno(prefijoTrozos) {
    var tipoActual = tipo;
    var turnoActual = turno;
    var pausada = verPausada;
    turnoTrozos = function () {
      var simbolo = turnoActual === 'X' ? '✕ ' : '○ ';
      if (tipoActual === 'ver') {
        return [simbolo, [pausada
          ? 'practica.turnoVerPausa' : 'practica.turnoVer',
          { ficha: turnoActual }]];
      }
      if (tipoActual === 'situacion') {
        return [simbolo, ['practica.teTocaX']];
      }
      return turnoActual === 'X'
        ? [simbolo, ['practica.tuTurno']]
        : [simbolo, ['turno.maquina']];
    };
    $('turnoTexto').textContent = textoDe(turnoTrozos);
    anunciar(function () {
      var prefijo = typeof prefijoTrozos === 'function'
        ? prefijoTrozos() : prefijoTrozos;
      return (prefijo ? prefijo.concat([' ']) : [])
        .concat(turnoTrozos(), ['.']);
    });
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
    var velocidades = reglasPractica().velocidadesMs ||
      { lenta: 1700, normal: 1100, rapida: 600 };
    return velocidades[verVelocidad] || velocidades.normal || 1100;
  }

  function empezarVer() {
    numeroSesion++;
    tablero = Logica.tableroVacio();
    turno = verEmpieza;
    enCurso = true;
    sugerida = -1;

    // Si el teléfono pide menos movimiento, la partida
    // empieza en pausa y se avanza paso a paso o reanudando.
    verPausada = menosMovimiento();

    if (verCasillaInicial !== -1) {
      // Primera jugada elegida por ti; el resto, las máquinas
      var ficha = turno;
      var casillaInicial = verCasillaInicial;
      tablero[casillaInicial] = ficha;
      window.Sonidos.clic();
      turno = Logica.rivalDe(turno);
      pintar(null);
      decir(function () {
        return [['practica.empiezaEnCasilla', {
          ficha: ficha, casilla: Logica.nombreCasilla(casillaInicial)
        }]];
      });
      decirTurno();
    } else {
      pintar(null);
      decir([[verPausada
        ? 'practica.menosMovimiento' : 'practica.dosMaquinas']]);
      decirTurno();
    }
    if (!verPausada) programar(jugadaVer, esperaVer());
  }

  function jugadaVer() {
    if (!enCurso || tipo !== 'ver') return;
    // Las dos máquinas juegan perfecto: así se ve el mejor
    // juego posible y por qué lo normal es empatar.
    var nivel = reglasPractica().nivelVer || 'dificil';
    var jugada = Logica.elegirJugada(tablero, turno, nivel, Math.random);
    if (jugada === -1) return;
    var ficha = turno;
    var tableroAntes = tablero.slice();
    var frase = function () {
      return Logica.describirJugada(tableroAntes, ficha, jugada);
    };
    tablero[jugada] = ficha;
    window.Sonidos.clic();

    var g = Logica.ganador(tablero);
    if (g || Logica.esEmpate(tablero)) {
      terminarVer(g, frase);
      return;
    }
    turno = Logica.rivalDe(turno);
    pintar(null);
    decir(function () { return [frase()]; });
    decirTurno(function () { return [frase()]; });
    if (!verPausada) programar(jugadaVer, esperaVer());
  }

  function terminarVer(ganadorInfo, frase) {
    enCurso = false;
    cancelarTemporizador();
    var tituloTrozos;
    if (ganadorInfo) {
      marcadorVer[ganadorInfo.ficha]++;
      var fichaGanadora = ganadorInfo.ficha;
      tituloTrozos = [['practica.ganaMaquinaFicha', { ficha: fichaGanadora }]];
      decir(function () {
        return [frase() + ' ' +
          t('practica.ganaMaquinaFicha', { ficha: fichaGanadora }) + '.'];
      });
    } else {
      marcadorVer.empates++;
      tituloTrozos = [['fin.empateTitulo']];
      decir(function () {
        return [frase() + ' ' + t('practica.empatePerfecto')];
      });
    }
    window.Sonidos.fin();
    pintar(ganadorInfo ? ganadorInfo.linea : null);
    turnoTrozos = tituloTrozos;
    $('turnoTexto').textContent = textoDe(tituloTrozos);
  }

  // ==========================================================
  // 2. JUGAR CON AYUDA: sugerencia, explicación y comentario
  // ==========================================================
  function empezarRondaAyuda() {
    numeroSesion++;
    // La dificultad NO se relee: es la capturada al entrar
    // en «Jugar con ayuda» y manda en todas sus rondas,
    // también tras reiniciar una. Solo cambia al salir y
    // volver a entrar con otra elegida.
    if (avisos && avisos.nuevaRonda) avisos.nuevaRonda();
    tablero = Logica.tableroVacio();
    turno = abreRonda;
    enCurso = true;
    sugerida = -1;
    ultimoComentario = null;
    pintar(null);
    decir([[turno === 'X'
      ? 'practica.tuTurnoAyuda' : 'practica.abreMaquina']]);
    decirTurno([['practica.nuevaRonda']]);
    if (turno === 'O') programarMaquinaAyuda();
  }

  function pedirSugerencia(conExplicacion) {
    if (tipo !== 'ayuda' || !esTurnoJugador()) return;
    var analisis = Logica.analizar(tablero, 'X');
    sugerida = analisis.sugerida;
    var casillaSugerida = sugerida;
    var tableroAntes = tablero.slice();
    pintar(null);
    if (conExplicacion) {
      decir(function () {
        return ['★ ' + Logica.explicacion(tableroAntes, 'X', casillaSugerida)];
      });
    } else {
      decir(function () {
        return [['practica.sugerencia',
          { casilla: Logica.nombreCasilla(casillaSugerida) }]];
      });
    }
  }

  function tocarAyuda(i) {
    if (!esTurnoJugador() || tablero[i] !== '') return;
    // El comentario se prepara con la posición de antes de
    // jugar: después ya no se podría saber qué era mejor.
    var tableroAntes = tablero.slice();
    ultimoComentario = function () {
      return Logica.comentarJugada(tableroAntes, 'X', i);
    };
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
    var comentario = ultimoComentario;
    decir(function () { return [comentario()]; });
    decirTurno(function () { return [comentario()]; });
    programarMaquinaAyuda();
  }

  function programarMaquinaAyuda() {
    // Una espera un poco mayor que en el modo normal, para
    // dar tiempo a leer el comentario de tu jugada
    // (config.js: reglas.practica.esperaMaquinaAyudaMs).
    var espera = reglasPractica().esperaMaquinaAyudaMs;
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
      var comentario = ultimoComentario;
      var texto = function () {
        return [(comentario ? comentario() + ' ' : '') +
          t('practica.maquinaJuega',
            { casilla: Logica.nombreCasilla(jugada) })];
      };
      decir(texto);
      decirTurno(texto);
    }, typeof espera === 'number' ? espera : 1000);
  }

  function terminarRondaAyuda(ganadorInfo) {
    enCurso = false;
    cancelarTemporizador();
    var tituloTrozos;
    if (ganadorInfo) {
      marcadorAyuda[ganadorInfo.ficha]++;
      tituloTrozos = [[ganadorInfo.ficha === 'X'
        ? 'fin.hasGanado' : 'fin.ganaMaquina']];
      window.Sonidos.celebracion(ganadorInfo.ficha === 'X');
    } else {
      marcadorAyuda.empates++;
      tituloTrozos = [['fin.empateTitulo']];
      window.Sonidos.fin();
    }
    abreRonda = Logica.rivalDe(abreRonda);
    pintar(ganadorInfo ? ganadorInfo.linea : null);
    turnoTrozos = tituloTrozos;
    $('turnoTexto').textContent = textoDe(tituloTrozos);
    var comentario = ultimoComentario;
    var marcadorFinal = {
      x: marcadorAyuda.X, empates: marcadorAyuda.empates, o: marcadorAyuda.O
    };
    decir(function () {
      return [(comentario ? comentario() + ' ' : '') +
        textoDe(tituloTrozos) + ' ' +
        t('practica.marcador', marcadorFinal)];
    });
    // Entre rondas la dificultad sigue bloqueada (sin cartel:
    // en práctica el comentario tiene que quedarse a la vista).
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
    var indiceActual = situacionIndice;
    tablero = SITUACIONES[indiceActual].tablero.slice();
    turno = 'X';
    enCurso = true;
    sugerida = -1;
    pintar(null);
    decir(function () {
      return [tituloSituacion(indiceActual) + '. ' +
        t('situacion.' + (indiceActual + 1) + '.objetivo')];
    });
    decirTurno(function () {
      return [tituloSituacion(indiceActual) + '.'];
    });
  }

  function tocarSituacion(i) {
    if (!esTurnoJugador() || tablero[i] !== '') return;
    var tableroAntes = tablero.slice();
    var analisis = Logica.analizar(tablero, 'X');
    var acierto = analisis.mejores.indexOf(i) !== -1;
    var comentario = function () {
      return Logica.comentarJugada(tableroAntes, 'X', i);
    };

    // Solo el primer intento de cada situación cuenta en el
    // marcador; reintentar es para aprender, no para sumar.
    var esReintento = situacionContada;
    if (!situacionContada) {
      situacionContada = true;
      marcadorSituaciones.intentos++;
      if (acierto) marcadorSituaciones.aciertos++;
      else marcadorSituaciones.fallos++;
    }

    tablero[i] = 'X';
    enCurso = false;
    // Si fallaste, se marca con ★ la casilla que era mejor
    sugerida = acierto ? -1 : analisis.sugerida;
    if (acierto) window.Sonidos.acierto();
    else window.Sonidos.error();

    var g = Logica.ganador(tablero);
    pintar(g ? g.linea : null);
    turnoTrozos = [[acierto ? 'practica.bienVisto' : 'practica.miraMarcada']];
    $('turnoTexto').textContent = textoDe(turnoTrozos);
    decir(function () {
      return [comentario() +
        (esReintento ? ' ' + t('practica.reintentoNoCuenta') : '') +
        ' ' + t('practica.siguienteOReintentar')];
    });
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
        pintar(lineaActual);
        decirTurno([['practica.enPausa']]);
      } else {
        pintar(lineaActual);
        decirTurno([['practica.sigue']]);
        programar(jugadaVer, esperaVer());
      }
    };
    $('btnPasoVer').onclick = function () {
      if (tipo !== 'ver' || !enCurso) return;
      // Paso a paso: se pausa y se avanza una sola jugada
      verPausada = true;
      cancelarTemporizador();
      jugadaVer();
      // Con la línea actual: si ese paso terminó la partida,
      // la línea ganadora tiene que seguir señalada.
      pintar(lineaActual);
      if (enCurso) decirTurno([['practica.pausaPaso']]);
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
        // y se empieza otra con la MISMA dificultad y marcador.
        enCurso = false;
        cancelarTemporizador();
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
    tituloSituacion: tituloSituacion,

    iniciar: function (tipoElegido, ajustes, avisosDeLaBase, opciones) {
      activo = true;
      tipo = tipoElegido;
      avisos = avisosDeLaBase;
      opciones = opciones || {};
      // Capturada al entrar: manda en toda la sesión de ayuda.
      dificultad = (ajustes && ajustes.dificultad) || 'medio';
      $('practicaPanel').classList.remove('oculta');
      if ($('filaAyudaPartida')) $('filaAyudaPartida').classList.add('oculta');
      if ($('marcadorCajaEmpates')) $('marcadorCajaEmpates').classList.remove('oculta');
      if ($('lineasVecindad')) $('lineasVecindad').classList.add('oculta');
      if ($('estadisticasTexto')) $('estadisticasTexto').textContent = '';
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

    // Cambiar de idioma en mitad de la práctica: se
    // repintan tablero, marcador, turno, explicación y
    // anuncio en el idioma nuevo, sin tocar el estado.
    repintar: function () {
      if (!activo) return;
      pintar(lineaActual);
      if (turnoTrozos) $('turnoTexto').textContent = textoDe(turnoTrozos);
      if (practicaTrozos) {
        $('practicaTexto').textContent = textoDe(practicaTrozos);
      }
      if (anuncioTrozos) $('anuncios').textContent = textoDe(anuncioTrozos);
    },

    detener: function () {
      activo = false;
      enCurso = false;
      numeroSesion++; // invalida cualquier jugada programada
      cancelarTemporizador();
      sugerida = -1;
      $('practicaPanel').classList.add('oculta');
      $('pantallaJuego').classList.remove('con-practica');
    }
  };
})();
