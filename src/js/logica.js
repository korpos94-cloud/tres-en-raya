/* ============================================================
   logica.js — LAS REGLAS PURAS DEL TRES EN RAYA
   ------------------------------------------------------------
   Aquí no hay pantalla ni botones: solo el tablero como
   lista de 9 casillas ('' vacía, 'X' o 'O') y las reglas.

   Separarlo así tiene una ventaja práctica: las reglas se
   pueden probar solas, miles de veces, sin abrir el juego.
   Eso es lo que hace pruebas.mjs: comprueba las 8 líneas,
   el empate y que la máquina difícil no pierde nunca.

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
     Elegir la jugada de la máquina según el nivel.
     `azar` es una función que devuelve un número de 0 a 1
     (en el juego, Math.random). Se pasa desde fuera para
     poder repetir las pruebas siempre igual.

     - fácil:   casi siempre al azar, así que comete errores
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
      var preferidas = [4, 0, 2, 6, 8, 1, 3, 5, 7].filter(function (i) {
        return tablero[i] === '';
      });
      // Entre las dos mejores posiciones disponibles, al azar,
      // para que no juegue siempre la misma partida.
      return alAzar(preferidas.slice(0, Math.min(2, preferidas.length)), azar);
    }

    // Fácil: 1 de cada 4 veces juega «bien» (como el medio),
    // el resto al azar. Así comete errores de verdad.
    if (azar() < 0.25) {
      return elegirJugada(tablero, ficha, 'medio', azar);
    }
    return alAzar(libres, azar);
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
    elegirJugada: elegirJugada
  };

  global.LogicaTresEnRaya = LogicaTresEnRaya;
  // Para poder probarla también desde Node, si algún día hace falta.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LogicaTresEnRaya;
  }
})(typeof window !== 'undefined' ? window : globalThis);
