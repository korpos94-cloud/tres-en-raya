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
     Análisis para el apartado Práctica.
     La máquina difícil ya sabe cuál es la mejor jugada; aquí
     se traduce ese saber a palabras sencillas: qué amenaza
     hay, si una jugada crea dos amenazas a la vez (una
     «horquilla»: el rival solo puede tapar una) y qué se
     consigue jugando bien después. Nada de tecnicismos en
     los textos que ve el jugador.
     ---------------------------------------------------------- */

  // Nombre de cada casilla en palabras, igual que en pantalla.
  var NOMBRES_CASILLA = [
    'superior izquierda', 'superior central', 'superior derecha',
    'central izquierda', 'central', 'central derecha',
    'inferior izquierda', 'inferior central', 'inferior derecha'
  ];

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
  var PREFERENCIA = [4, 0, 2, 6, 8, 1, 3, 5, 7];

  // Análisis completo de un turno: la jugada sugerida, todas
  // las igual de buenas y el valor de cada casilla libre.
  function analizar(tablero, ficha) {
    var mejores = mejoresJugadas(tablero, ficha);
    var sugerida = -1;
    for (var i = 0; i < PREFERENCIA.length; i++) {
      if (mejores.indexOf(PREFERENCIA[i]) !== -1) {
        sugerida = PREFERENCIA[i];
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

  // Frase de cierre según lo que garantiza la jugada.
  function fraseResultado(valor) {
    if (valor > 0) {
      return ' Si sigues jugando bien, esta jugada te lleva a ganar.';
    }
    if (valor === 0) {
      return ' Te asegura al menos el empate si sigues jugando bien.';
    }
    return ' Es la mejor defensa posible, aunque un rival que juegue' +
      ' perfecto acabaría ganando: sirve para resistir y aprovechar' +
      ' cualquier fallo suyo.';
  }

  // Por qué una jugada es buena, en lenguaje llano. Se mira
  // la posición ANTES de jugarla.
  function explicacion(tablero, ficha, casilla) {
    var rival = rivalDe(ficha);
    var nombre = 'la casilla ' + NOMBRES_CASILLA[casilla];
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

    if (ganaYa) {
      return 'Juega en ' + nombre + ': haces tres en raya y ganas ya.';
    }

    var texto;
    if (amenazasRival.indexOf(casilla) !== -1 && misAmenazas.length >= 2) {
      texto = 'Juega en ' + nombre + ': tapas la amenaza del rival y,' +
        ' a la vez, creas dos amenazas tuyas. El rival solo podrá' +
        ' tapar una.';
    } else if (amenazasRival.length >= 2 &&
        amenazasRival.indexOf(casilla) !== -1) {
      texto = 'Juega en ' + nombre + ' para tapar una de las dos' +
        ' amenazas del rival. La otra seguirá ahí: es una posición' +
        ' muy difícil, y esta es la mejor defensa.';
    } else if (amenazasRival.indexOf(casilla) !== -1) {
      texto = 'Juega en ' + nombre + ': si no tapas ahí, el rival' +
        ' hace tres en raya en su próxima jugada.';
    } else if (misAmenazas.length >= 2) {
      texto = 'Juega en ' + nombre + ': creas dos amenazas a la vez' +
        ' (una horquilla). El rival solo puede tapar una, y la otra' +
        ' te da la victoria.';
    } else if (evitaHorquilla) {
      texto = 'Juega en ' + nombre + ': evitas que el rival cree dos' +
        ' amenazas a la vez (una horquilla), que es la trampa que' +
        ' más partidas decide' +
        (misAmenazas.length === 1
          ? ', y además creas una amenaza que tendrá que tapar.'
          : '.');
    } else if (misAmenazas.length === 1) {
      texto = 'Juega en ' + nombre + ': creas una amenaza y obligas' +
        ' al rival a tapar la casilla ' +
        NOMBRES_CASILLA[misAmenazas[0]] + ' en vez de jugar a lo suyo.';
    } else if (casilla === 4) {
      texto = 'Juega en ' + nombre + ': el centro forma parte de' +
        ' cuatro líneas posibles, más que ninguna otra casilla.';
    } else if (esEsquina(casilla)) {
      texto = 'Juega en ' + nombre + ': una esquina forma parte de' +
        ' tres líneas y abre más caminos que un lado.';
    } else {
      texto = 'Juega en ' + nombre + ': es la casilla que mejor' +
        ' defiende tu posición en este momento.';
    }
    return texto + fraseResultado(valorJugada(tablero, ficha, casilla));
  }

  // Comentario tras jugar: si era de las mejores, se dice;
  // si no, cuál era mejor, por qué, y qué se ha perdido.
  // Se mira la posición ANTES de la jugada hecha.
  function comentarJugada(tablero, ficha, casilla) {
    var analisis = analizar(tablero, ficha);
    var valorHecha = analisis.valores[casilla];

    if (analisis.mejores.indexOf(casilla) !== -1) {
      var porque = explicacion(tablero, ficha, casilla)
        .replace(/^Juega en [^:]+: /, '');
      porque = porque.charAt(0).toUpperCase() + porque.slice(1);
      return 'Bien: la casilla ' + NOMBRES_CASILLA[casilla] +
        ' era una de las mejores jugadas. ' + porque;
    }

    var texto = 'Has jugado en la casilla ' + NOMBRES_CASILLA[casilla] +
      '. Era mejor ' + explicacion(tablero, ficha, analisis.sugerida)
        .replace(/^Juega/, 'jugar');
    if (analisis.valorMejor > 0 && valorHecha === 0) {
      texto += ' Con tu jugada se escapa la victoria: ahora lo mejor' +
        ' que puedes sacar es empatar.';
    } else if (analisis.valorMejor > 0 && valorHecha < 0) {
      texto += ' Con tu jugada, el rival puede forzar la victoria si' +
        ' juega perfecto.';
    } else if (analisis.valorMejor === 0 && valorHecha < 0) {
      texto += ' Con tu jugada, el rival puede forzar la victoria si' +
        ' juega perfecto.';
    } else {
      texto += ' Tu jugada no pierde nada grave, pero la otra era' +
        ' más fuerte.';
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

    if (ganaYa) return 'La ' + ficha + ' hace tres en raya y gana.';
    if (amenazasRival.indexOf(casilla) !== -1 && misAmenazas.length >= 2) {
      return 'La ' + ficha + ' bloquea y, a la vez, crea dos amenazas.';
    }
    if (amenazasRival.indexOf(casilla) !== -1) {
      return 'La ' + ficha + ' bloquea la amenaza de la ' + rival + '.';
    }
    if (misAmenazas.length >= 2) {
      return 'La ' + ficha + ' crea dos amenazas a la vez (una horquilla).';
    }
    if (evitaHorquilla) {
      return 'La ' + ficha + ' evita la horquilla de la ' + rival + '.';
    }
    if (misAmenazas.length === 1) {
      return 'La ' + ficha + ' crea una amenaza.';
    }
    if (casilla === 4) return 'La ' + ficha + ' se queda con el centro.';
    if (esEsquina(casilla)) return 'La ' + ficha + ' juega en una esquina.';
    return 'La ' + ficha + ' juega en un lado.';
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
    elegirJugada: elegirJugada,
    // Análisis para Práctica (ver arriba)
    NOMBRES_CASILLA: NOMBRES_CASILLA,
    amenazas: amenazas,
    horquillas: horquillas,
    valorJugada: valorJugada,
    analizar: analizar,
    explicacion: explicacion,
    comentarJugada: comentarJugada,
    describirJugada: describirJugada
  };

  global.LogicaTresEnRaya = LogicaTresEnRaya;
  // Para poder probarla también desde Node, si algún día hace falta.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LogicaTresEnRaya;
  }
})(typeof window !== 'undefined' ? window : globalThis);
