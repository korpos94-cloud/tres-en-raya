/* ============================================================
   config.js — LA FICHA DEL JUEGO: TRES EN RAYA
   ------------------------------------------------------------
   OJO, dos archivos no pueden leer esta configuración porque
   el navegador los lee antes que el juego: manifest.json y
   service-worker.js. El nombre está cambiado también ahí.
   ============================================================ */

window.CONFIG_JUEGO = {
  // Identificador corto: los ajustes se guardan con este
  // nombre, sin mezclarse con los de tus otros juegos.
  id: 'tres-en-raya',

  titulo: 'Tres en raya',

  subtitulo: 'Haz una línea de tres antes que tu rival: en fila, en columna o en diagonal. Contra la máquina, contra alguien en el mismo teléfono, o en Práctica para aprender.',

  comoSeJuega: [
    'El tablero tiene nueve casillas. Tú eres la X y la máquina (o el Jugador 2) es la O.',
    'Por turnos, cada uno pone su ficha en una casilla vacía tocándola.',
    'Gana quien haga primero una línea de tres: fila, columna o diagonal. La línea ganadora se señala en el tablero.',
    'Si el tablero se llena sin línea, es empate.',
    'El marcador suma las victorias y los empates de cada ronda. Quien abre alterna en cada ronda, porque abrir da ventaja.',
    'Niveles de la máquina: fácil comete errores, medio bloquea y aprovecha sus ocasiones, y difícil no pierde nunca (lo mejor contra ella es empatar).',
    'La dificultad no se puede cambiar a mitad de ronda; el sonido, el tema y la ayuda para daltonismo, sí.',
    'En Ajustes, la «Ayuda para daltonismo» marca la línea ganadora con ✓ y borde grueso, distingue X y O también por el borde de la casilla y señala de quién es el turno con símbolo, para no depender solo del color.',
    'En «Práctica» puedes ver una partida entre dos máquinas jugada a jugada, jugar con ayuda (te sugiere la mejor casilla con ★ y te explica por qué) y resolver situaciones preparadas. Su marcador va aparte del de las partidas normales.'
  ]
};
