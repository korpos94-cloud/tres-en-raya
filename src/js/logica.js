/* ============================================================
   logica.js — LAS REGLAS PURAS DEL TRES EN RAYA
   ------------------------------------------------------------
   Aquí no hay pantalla ni botones: solo el tablero como
   lista de 9 casillas ('' vacía, 'X' o 'O') y las reglas.

   Separarlo así tiene una ventaja práctica: las reglas se
   pueden probar solas, miles de veces, sin abrir el juego.
   Eso es lo que hace pruebas.mjs: comprueba las 8 líneas,
   el empate y que la máquina difícil no pierde nunca.

   Los valores de las reglas (preferencia de casillas, cómo
   juega cada nivel) salen de config.js. Y las frases de
   Práctica que compone este archivo salen de src/idiomas/
   por clave, nunca escritas aquí sueltas: así se traducen
   rellenando el archivo de cada idioma.

   Las casillas se numeran como se lee, de izquierda a
   derecha y de arriba abajo:

        0 | 1 | 2
        ---------
        3 | 4 | 5
        ---------
        6 | 7 | 8
   ============================================================ */

(function (global) {
  'use strict';

  // Las 8 formas de ganar: 3 filas, 3 columnas, 2 diagonales.
  var LINEAS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
    [0, 4, 8], [2, 4, 6]             // diagonales
  ];

  // Texto de una clave en el idioma elegido (src/idiomas/).
  function t(clave, parametros) {
    return global.Idiomas ? global.Idiomas.t(clave, parametros) : clave;
  }

  // Nombre de una casilla en palabras, en el idioma elegido.
  function nombreCasilla(i) {
    return t('casilla.nombre' + i);
  }

  // Valores de las reglas desde config.js, con los de
  // siempre si la configuración no estuviera.
  function reglasMaquina() {
    var reglas = global.CONFIG_JUEGO && global.CONFIG_JUEGO.reglas;
    return (reglas && reglas.maquina) || {};
  }

  function tableroVacio() {
    return ['', '', '', '', '', '', '', '', ''];
  }

  function casillasLibres(tablero) {
    var libres = [];
    for (var i = 0; i < 9; i++) {
      if (tablero[i] === '') libres.push(i);
    }
    return libres;
  }

  // ¿Quién ha ganado? Devuelve { ficha: 'X'|'O', linea: [a,b,c] }
  // o null si todavía no ha ganado nadie. La línea se devuelve
  // para poder señalarla en pantalla.
  function ganador(tablero) {
    for (var i = 0; i < LINEAS.length; i++) {
      var l = LINEAS[i];
      var f = tablero[l[0]];
      if (f !== '' && f === tablero[l[1]] && f === tablero[l[2]]) {
        return { ficha: f, linea: l.slice() };
      }
    }
    return null;
  }

  // Empate: tablero lleno y nadie ha hecho línea.
  function esEmpate(tablero) {
    return !ganador(tablero) && casillasLibres(tablero).length === 0;
  }

  function rivalDe(ficha) {
    return ficha === 'X' ? 'O' : 'X';
  }

  // La jugada que completa una línea de `ficha`, si existe.
  // Sirve para dos cosas: ganar si se puede, y bloquear si
  // el rival está a punto de ganar (es la misma búsqueda
  // con la ficha contraria).
  function jugadaQueGana(tablero, ficha) {
    var libres = casillasLibres(tablero);
    for (var i = 0; i < libres.length; i++) {
      tablero[libres[i]] = ficha;
      var gana = ganador(tablero) !== null;
      tablero[libres[i]] = '';
      if (gana) return libres[i];
    }
    return -1;
  }

  /* ----------------------------------------------------------
     Nivel difícil: pensar todas las jugadas posibles.
     Como el tablero es pequeño, la máquina puede mirar el
     árbol entero de partidas (esto se llama minimax):
     prueba cada casilla, luego cada respuesta del rival,
     y así hasta el final, y se queda con la jugada que
     mejor resultado le garantiza. Por eso no pierde nunca:
     en el tres en raya, jugando perfecto, lo peor que te
     puede pasar es empatar.

     Puntuación: ganar vale más cuanto antes (10 - jugadas),
     perder duele menos cuanto más se retrasa, empate 0.
     ---------------------------------------------------------- */
  // Memoria de posiciones ya calculadas: la misma posición
  // se puede alcanzar por caminos distintos y en rondas
  // distintas, y su puntuación no cambia. Guardarla hace
  // que pensar la jugada sea casi instantáneo.
  var MEMORIA = {};

  function puntuar(tablero, fichaMaquina, profundidad) {
    var clave = fichaMaquina + '|' +
      tablero.map(function (c) { return c || '-'; }).join('') +
      '|' + profundidad;
    if (clave in MEMORIA) return MEMORIA[clave];

    var g = ganador(tablero);
    var resultado;
    if (g) {
      resultado = g.ficha === fichaMaquina
        ? 10 - profundidad
        : profundidad - 10;
    } else if (casillasLibres(tablero).length === 0) {
      resultado = 0;
    } else {
      var turno = profundidad % 2 === 0 ? fichaMaquina : rivalDe(fichaMaquina);
      var libres = casillasLibres(tablero);
      var mejor = turno === fichaMaquina ? -Infinity : Infinity;

      for (var i = 0; i < libres.length; i++) {
        tablero[libres[i]] = turno;
        var puntos = puntuar(tablero, fichaMaquina, profundidad + 1);
        tablero[libres[i]] = '';
        if (turno === fichaMaquina) {
          if (puntos > mejor) mejor = puntos;
        } else {
          if (puntos < mejor) mejor = puntos;
        }
      }
      resultado = mejor;
    }

    MEMORIA[clave] = resultado;
    return resultado;
  }

  // Todas las jugadas con la mejor puntuación posible.
  // Devolverlas todas (y no solo una) permite elegir al azar
  // entre las buenas para que la máquina no juegue siempre
  // igual, sin dejar de jugar perfecto.
  function mejoresJugadas(tablero, ficha) {
    var libres = casillasLibres(tablero);
    var mejorPuntuacion = -Infinity;
    var mejores = [];

    for (var i = 0; i < libres.length; i++) {
      tablero[libres[i]] = ficha;
      var puntos = puntuar(tablero, ficha, 1);
      tablero[libres[i]] = '';
      if (puntos > mejorPuntuacion) {
        mejorPuntuacion = puntos;
        mejores = [libres[i]];
      } else if (puntos === mejorPuntuacion) {
        mejores.push(libres[i]);
      }
    }
    return mejores;
  }

  function alAzar(lista, azar) {
    return lista[Math.floor(azar() * lista.length)];
  }

  /* ----------------------------------------------------------
     Análisis para el apartado Práctica.
     La máquina difícil ya sabe cuál es la mejor jugada; aquí
     se traduce ese saber a palabras sencillas: qué amenaza
     hay, si una jugada crea dos amenazas a la vez (una
     «horquilla»: el rival solo puede tapar una) y qué se
     consigue jugando bien después. Nada de tecnicismos en
     los textos que ve el jugador.
     ---------------------------------------------------------- */

  // Casillas donde `ficha` ganaría en su próxima jugada.
  function amenazas(tablero, ficha) {
    var lista = [];
    var libres = casillasLibres(tablero);
    for (var i = 0; i < libres.length; i++) {
      tablero[libres[i]] = ficha;
      if (ganador(tablero)) lista.push(libres[i]);
      tablero[libres[i]] = '';
    }
    return lista;
  }

  // Jugadas que dejan dos amenazas a la vez. Ganar ya no
  // cuenta como horquilla: la partida se acaba antes.
  function horquillas(tablero, ficha) {
    var lista = [];
    var libres = casillasLibres(tablero);
    for (var i = 0; i < libres.length; i++) {
      tablero[libres[i]] = ficha;
      var crea = !ganador(tablero) && amenazas(tablero, ficha).length >= 2;
      tablero[libres[i]] = '';
      if (crea) lista.push(libres[i]);
    }
    return lista;
  }

  // Qué vale una jugada si después los dos juegan perfecto:
  // positivo = se gana, 0 = empate, negativo = se pierde.
  // Ganar antes vale más que ganar después.
  function valorJugada(tablero, ficha, casilla) {
    tablero[casilla] = ficha;
    var valor = puntuar(tablero, ficha, 1);
    tablero[casilla] = '';
    return valor;
  }

  // Orden de preferencia para desempatar entre jugadas igual
  // de buenas al sugerir: centro, esquinas y luego lados,
  // que son las que más caminos abren.
  function preferencia() {
    var lista = reglasMaquina().preferenciaCasillas;
    return (Array.isArray(lista) && lista.length === 9)
      ? lista : [4, 0, 2, 6, 8, 1, 3, 5, 7];
  }

  // Análisis completo de un turno: la jugada sugerida, todas
  // las igual de buenas y el valor de cada casilla libre.
  function analizar(tablero, ficha) {
    var mejores = mejoresJugadas(tablero, ficha);
    var sugerida = -1;
    var orden = preferencia();
    for (var i = 0; i < orden.length; i++) {
      if (mejores.indexOf(orden[i]) !== -1) {
        sugerida = orden[i];
        break;
      }
    }
    var valores = {};
    casillasLibres(tablero).forEach(function (casilla) {
      valores[casilla] = valorJugada(tablero, ficha, casilla);
    });
    return {
      sugerida: sugerida,
      mejores: mejores,
      valorMejor: sugerida === -1 ? 0 : valores[sugerida],
      valores: valores
    };
  }

  function esEsquina(casilla) {
    return casilla === 0 || casilla === 2 || casilla === 6 || casilla === 8;
  }

  // Clave de la frase de cierre según lo que garantiza la
  // jugada (o null si la jugada ya gana y no hace falta).
  function claveResultado(valor, ganaYa) {
    if (ganaYa) return null;
    if (valor > 0) return 'explicacion.resultadoGana';
    if (valor === 0) return 'explicacion.resultadoEmpate';
    return 'explicacion.resultadoDefensa';
  }

  // El motivo de por qué una jugada es buena, como clave de
  // idioma: se mira la posición ANTES de jugarla. Devolver
  // la clave (y no la frase hecha) permite componer la
  // explicación y el comentario en el idioma elegido.
  function motivoExplicacion(tablero, ficha, casilla) {
    var rival = rivalDe(ficha);
    var amenazasRival = amenazas(tablero, rival);
    var horquillasRival = horquillas(tablero, rival);

    tablero[casilla] = ficha;
    var ganaYa = ganador(tablero) !== null;
    var misAmenazas = ganaYa ? [] : amenazas(tablero, ficha);
    var horquillasDespues = ganaYa ? [] : horquillas(tablero, rival);
    tablero[casilla] = '';
    // La horquilla rival queda evitada si ya no puede crearla,
    // o si nuestra amenaza le obliga a tapar y su horquilla no
    // tapa esa amenaza (si la intentara, ganaríamos nosotros).
    var evitaHorquilla = horquillasRival.length > 0 &&
      (horquillasDespues.length === 0 ||
        (misAmenazas.length > 0 && horquillasDespues.every(function (h) {
          return misAmenazas.indexOf(h) === -1;
        })));

    var clave;
    var parametros = {};
    if (ganaYa) {
      clave = 'explicacion.motivoGanaYa';
    } else if (amenazasRival.indexOf(casilla) !== -1 && misAmenazas.length >= 2) {
      clave = 'explicacion.motivoTapaYcreaDos';
    } else if (amenazasRival.length >= 2 &&
        amenazasRival.indexOf(casilla) !== -1) {
      clave = 'explicacion.motivoTapaUnaDeDos';
    } else if (amenazasRival.indexOf(casilla) !== -1) {
      clave = 'explicacion.motivoTapaAmenaza';
    } else if (misAmenazas.length >= 2) {
      clave = 'explicacion.motivoCreaDos';
    } else if (evitaHorquilla) {
      clave = misAmenazas.length === 1
        ? 'explicacion.motivoEvitaHorquillaYcrea'
        : 'explicacion.motivoEvitaHorquilla';
    } else if (misAmenazas.length === 1) {
      clave = 'explicacion.motivoCreaAmenaza';
      parametros = { amenaza: nombreCasilla(misAmenazas[0]) };
    } else if (casilla === 4) {
      clave = 'explicacion.motivoCentro';
    } else if (esEsquina(casilla)) {
      clave = 'explicacion.motivoEsquina';
    } else {
      clave = 'explicacion.motivoDefiende';
    }
    return { clave: clave, parametros: parametros, ganaYa: ganaYa };
  }

  // Por qué una jugada es buena, en lenguaje llano.
  function explicacion(tablero, ficha, casilla) {
    var motivo = motivoExplicacion(tablero, ficha, casilla);
    var texto = t('explicacion.juega', {
      casilla: nombreCasilla(casilla),
      motivo: t(motivo.clave, motivo.parametros)
    });
    var resultado = claveResultado(
      valorJugada(tablero, ficha, casilla), motivo.ganaYa);
    return resultado ? texto + ' ' + t(resultado) : texto;
  }

  // Comentario tras jugar: si era de las mejores, se dice;
  // si no, cuál era mejor, por qué, y qué se ha perdido.
  // Se mira la posición ANTES de la jugada hecha.
  function comentarJugada(tablero, ficha, casilla) {
    var analisis = analizar(tablero, ficha);
    var valorHecha = analisis.valores[casilla];

    if (analisis.mejores.indexOf(casilla) !== -1) {
      var motivoBien = motivoExplicacion(tablero, ficha, casilla);
      var porque = t(motivoBien.clave, motivoBien.parametros);
      porque = porque.charAt(0).toUpperCase() + porque.slice(1);
      var resultadoBien = claveResultado(valorHecha, motivoBien.ganaYa);
      var textoBien = t('comentar.bien', {
        casilla: nombreCasilla(casilla),
        motivo: porque.replace(/\.$/, ''),
        resultado: resultadoBien ? t(resultadoBien) : ''
      });
      return textoBien.replace(/\s+$/, '');
    }

    var motivo = motivoExplicacion(tablero, ficha, analisis.sugerida);
    var resultado = claveResultado(analisis.valorMejor, motivo.ganaYa);
    var texto = t('comentar.hasJugado', {
      casilla: nombreCasilla(casilla),
      sugerida: nombreCasilla(analisis.sugerida),
      motivo: t(motivo.clave, motivo.parametros),
      resultado: resultado ? t(resultado) : ''
    }).replace(/\s+$/, '');
    if (analisis.valorMejor > 0 && valorHecha === 0) {
      texto += ' ' + t('comentar.escapaVictoria');
    } else if (analisis.valorMejor > 0 && valorHecha < 0) {
      texto += ' ' + t('comentar.rivalFuerza');
    } else if (analisis.valorMejor === 0 && valorHecha < 0) {
      texto += ' ' + t('comentar.rivalFuerza');
    } else {
      texto += ' ' + t('comentar.noPierdeGrave');
    }
    return texto;
  }

  // Frase corta de lo que acaba de pasar, para ver una
  // partida automática: «La X bloquea la amenaza de la O».
  function describirJugada(tablero, ficha, casilla) {
    var rival = rivalDe(ficha);
    var amenazasRival = amenazas(tablero, rival);
    var horquillasRival = horquillas(tablero, rival);

    tablero[casilla] = ficha;
    var ganaYa = ganador(tablero) !== null;
    var misAmenazas = ganaYa ? [] : amenazas(tablero, ficha);
    var horquillasDespues = ganaYa ? [] : horquillas(tablero, rival);
    tablero[casilla] = '';
    // La horquilla rival queda evitada si ya no puede crearla,
    // o si nuestra amenaza le obliga a tapar y su horquilla no
    // tapa esa amenaza (si la intentara, ganaríamos nosotros).
    var evitaHorquilla = horquillasRival.length > 0 &&
      (horquillasDespues.length === 0 ||
        (misAmenazas.length > 0 && horquillasDespues.every(function (h) {
          return misAmenazas.indexOf(h) === -1;
        })));

    var parametros = { ficha: ficha, rival: rival };
    if (ganaYa) return t('describir.gana', parametros);
    if (amenazasRival.indexOf(casilla) !== -1 && misAmenazas.length >= 2) {
      return t('describir.bloqueaYcreaDos', parametros);
    }
    if (amenazasRival.indexOf(casilla) !== -1) {
      return t('describir.bloquea', parametros);
    }
    if (misAmenazas.length >= 2) return t('describir.creaDos', parametros);
    if (evitaHorquilla) return t('describir.evitaHorquilla', parametros);
    if (misAmenazas.length === 1) return t('describir.creaAmenaza', parametros);
    if (casilla === 4) return t('describir.centro', parametros);
    if (esEsquina(casilla)) return t('describir.esquina', parametros);
    return t('describir.lado', parametros);
  }

  /* ----------------------------------------------------------
     Elegir la jugada de la máquina según el nivel.
     `azar` es una función que devuelve un número de 0 a 1
     (en el juego, Math.random). Se pasa desde fuera para
     poder repetir las pruebas siempre igual.

     - fácil:   casi siempre al azar (la probabilidad de
                jugar bien está en config.js), así que comete errores
                (a veces ni gana teniendo la jugada, ni
                bloquea). De vez en cuando acierta, para
                que no sea un paseo total.
     - medio:   aprovecha si puede ganar y bloquea si vas a
                ganar tú; si no, prefiere el centro y las
                esquinas. No ve las jugadas de doble amenaza,
                así que se le puede ganar pensando un poco.
     - difícil: minimax, no pierde nunca.
     ---------------------------------------------------------- */
  function elegirJugada(tablero, ficha, dificultad, azar) {
    azar = azar || Math.random;
    var libres = casillasLibres(tablero);
    if (libres.length === 0) return -1;

    if (dificultad === 'dificil') {
      return alAzar(mejoresJugadas(tablero, ficha), azar);
    }

    if (dificultad === 'medio') {
      var ganar = jugadaQueGana(tablero, ficha);
      if (ganar !== -1) return ganar;
      var bloquear = jugadaQueGana(tablero, rivalDe(ficha));
      if (bloquear !== -1) return bloquear;
      // Centro primero, luego esquinas, luego lados.
      var preferidas = preferencia().filter(function (i) {
        return tablero[i] === '';
      });
      // Entre las mejores posiciones disponibles (cuántas,
      // lo dice config.js), al azar, para que no juegue
      // siempre la misma partida.
      var opciones = reglasMaquina().medioOpcionesAlAzar || 2;
      return alAzar(
        preferidas.slice(0, Math.min(opciones, preferidas.length)), azar);
    }

    // Fácil: 1 de cada 4 veces juega «bien» (como el medio),
    // el resto al azar. Así comete errores de verdad.
    var probabilidadBien = reglasMaquina().facilProbabilidadBien;
    if (azar() < (typeof probabilidadBien === 'number'
        ? probabilidadBien : 0.25)) {
      return elegirJugada(tablero, ficha, 'medio', azar);
    }
    return alAzar(libres, azar);
  }


  /* ----------------------------------------------------------
     Modo «3 fichas» (como en tablero físico): cada jugador
     tiene 3 fichas. Primero se colocan por turnos; si nadie
     hace línea, se mueve una ficha propia a una casilla
     vacía vecina siguiendo las líneas del tablero (las
     diagonales solo pasan por el centro). No hay empate:
     se sigue hasta que alguien hace tres en raya. Para que
     la partida no se eternice yendo y volviendo, no se
     puede repetir una posición ya vista si hay otra jugada.
     ---------------------------------------------------------- */
  var VECINAS = (function () {
    var v = [[],[],[],[],[],[],[],[],[]];
    LINEAS.forEach(function (l) {
      [[l[0],l[1]],[l[1],l[2]]].forEach(function (par) {
        if (v[par[0]].indexOf(par[1]) === -1) v[par[0]].push(par[1]);
        if (v[par[1]].indexOf(par[0]) === -1) v[par[1]].push(par[0]);
      });
    });
    return v;
  })();

  function contar(tablero, ficha) {
    return tablero.filter(function (c) { return c === ficha; }).length;
  }
  function clavePosicion(tablero, turno) {
    return tablero.map(function (c) { return c || '-'; }).join('') + turno;
  }
  function aplicarMovimiento3(tablero, ficha, mov) {
    var copia = tablero.slice();
    if (mov.desde >= 0) copia[mov.desde] = '';
    copia[mov.hasta] = ficha;
    return copia;
  }
  function movimientos3(tablero, ficha, historial) {
    if (ganador(tablero)) return [];
    var movs = [];
    if (contar(tablero, ficha) < 3) {
      casillasLibres(tablero).forEach(function (i) {
        movs.push({ desde: -1, hasta: i });
      });
    } else {
      for (var i = 0; i < 9; i++) {
        if (tablero[i] !== ficha) continue;
        VECINAS[i].forEach(function (j) {
          if (tablero[j] === '') movs.push({ desde: i, hasta: j });
        });
      }
    }
    if (historial && historial.length) {
      var rival = rivalDe(ficha);
      var sinRepetir = movs.filter(function (m) {
        return historial.indexOf(
          clavePosicion(aplicarMovimiento3(tablero, ficha, m), rival)) === -1;
      });
      if (sinRepetir.length) movs = sinRepetir;
    }
    return movs;
  }

  // Valor heurístico: líneas con dos propias y hueco, centro.
  function heuristica3(tablero, ficha) {
    var rival = rivalDe(ficha), puntos = 0;
    LINEAS.forEach(function (l) {
      var mias = 0, suyas = 0;
      l.forEach(function (i) {
        if (tablero[i] === ficha) mias++;
        if (tablero[i] === rival) suyas++;
      });
      if (mias && !suyas) puntos += mias * mias * 10;
      if (suyas && !mias) puntos -= suyas * suyas * 10;
    });
    if (tablero[4] === ficha) puntos += 15;
    if (tablero[4] === rival) puntos -= 15;
    return puntos;
  }

  // Búsqueda con memoria de posiciones del camino (sin
  // repetir) y profundidad limitada: suficiente para ganar
  // cuando se puede, bloquear y no regalar la partida.
  function buscar3(tablero, turno, ficha, profundidad, camino, alfa, beta) {
    var g = ganador(tablero);
    if (g) return g.ficha === ficha ? 1000 + profundidad : -1000 - profundidad;
    if (profundidad === 0) return heuristica3(tablero, ficha);
    var movs = movimientos3(tablero, turno, camino);
    if (!movs.length) return heuristica3(tablero, ficha);
    var mejor = turno === ficha ? -Infinity : Infinity;
    for (var i = 0; i < movs.length; i++) {
      var siguiente = aplicarMovimiento3(tablero, turno, movs[i]);
      var clave = clavePosicion(siguiente, rivalDe(turno));
      camino.push(clave);
      var v = buscar3(siguiente, rivalDe(turno), ficha, profundidad - 1, camino, alfa, beta);
      camino.pop();
      if (turno === ficha ? v > mejor : v < mejor) mejor = v;
      if (turno === ficha) { if (mejor > alfa) alfa = mejor; }
      else if (mejor < beta) beta = mejor;
      if (alfa >= beta) break;
    }
    return mejor;
  }

  function elegirMovimiento3(tablero, ficha, dificultad, azar, historial) {
    azar = azar || Math.random;
    var movs = movimientos3(tablero, ficha, historial);
    if (!movs.length) return null;
    var ganadores = movs.filter(function (m) {
      return ganador(aplicarMovimiento3(tablero, ficha, m));
    });
    if (dificultad === 'facil') {
      if (azar() < 0.25 && ganadores.length) return alAzar(ganadores, azar);
      return alAzar(movs, azar);
    }
    if (ganadores.length) return alAzar(ganadores, azar);
    if (dificultad === 'medio') {
      // Bloquear: si el rival ganaría moviendo, tapar destino.
      var rival = rivalDe(ficha);
      var destinosRival = movimientos3(tablero, rival, historial)
        .filter(function (m) {
          return ganador(aplicarMovimiento3(tablero, rival, m));
        }).map(function (m) { return m.hasta; });
      var bloqueos = movs.filter(function (m) {
        return destinosRival.indexOf(m.hasta) !== -1;
      });
      var opciones = bloqueos.length ? bloqueos : movs;
      opciones = opciones.slice().sort(function (a, b) {
        return heuristica3(aplicarMovimiento3(tablero, ficha, b), ficha) -
               heuristica3(aplicarMovimiento3(tablero, ficha, a), ficha);
      }).slice(0, 3);
      return alAzar(opciones, azar);
    }
    // Difícil: búsqueda profunda sin repetir posiciones.
    var camino = (historial || []).slice();
    var mejorValor = -Infinity, mejores = [];
    movs.forEach(function (m) {
      var siguiente = aplicarMovimiento3(tablero, ficha, m);
      camino.push(clavePosicion(siguiente, rivalDe(ficha)));
      var v = buscar3(siguiente, rivalDe(ficha), ficha, 6, camino, -Infinity, Infinity);
      camino.pop();
      v += heuristica3(siguiente, ficha) / 100;
      if (v > mejorValor) { mejorValor = v; mejores = [m]; }
      else if (v === mejorValor) mejores.push(m);
    });
    return alAzar(mejores, azar);
  }

  var LogicaTresEnRaya = {
    LINEAS: LINEAS,
    tableroVacio: tableroVacio,
    casillasLibres: casillasLibres,
    ganador: ganador,
    esEmpate: esEmpate,
    rivalDe: rivalDe,
    jugadaQueGana: jugadaQueGana,
    mejoresJugadas: mejoresJugadas,
    elegirJugada: elegirJugada,
    VECINAS: VECINAS,
    contar: contar,
    clavePosicion: clavePosicion,
    aplicarMovimiento3: aplicarMovimiento3,
    movimientos3: movimientos3,
    elegirMovimiento3: elegirMovimiento3,
    // Análisis para Práctica (ver arriba)
    nombreCasilla: nombreCasilla,
    amenazas: amenazas,
    horquillas: horquillas,
    valorJugada: valorJugada,
    analizar: analizar,
    explicacion: explicacion,
    comentarJugada: comentarJugada,
    describirJugada: describirJugada
  };

  // Compatibilidad: los nombres de casilla como lista, en
  // el idioma elegido en cada momento (no una copia vieja).
  Object.defineProperty(LogicaTresEnRaya, 'NOMBRES_CASILLA', {
    get: function () {
      return [0, 1, 2, 3, 4, 5, 6, 7, 8].map(nombreCasilla);
    }
  });

  global.LogicaTresEnRaya = LogicaTresEnRaya;
  // Para poder probarla también desde Node, si algún día hace falta.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LogicaTresEnRaya;
  }
})(typeof window !== 'undefined' ? window : globalThis);
