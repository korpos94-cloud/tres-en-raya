/* ============================================================
   config.js — LA FICHA DEL JUEGO: TRES EN RAYA
   ------------------------------------------------------------
   Aquí va la identidad del juego y sus REGLAS como
   configuración (números y opciones, sin textos): qué
   ajustes son reglas que se bloquean en partida y los
   valores que usa la lógica. Así las reglas se cambian en
   un solo sitio, sin tocar el código que las aplica.

   Los TEXTOS no van aquí: viven en src/idiomas/, un archivo
   por idioma (es.js, en.js, fr.js, ro.js, pt.js, it.js).
   El título, el subtítulo y las frases de «Cómo se juega»
   están en es.js, y los demás idiomas se rellenan por
   tandas con las mismas claves; mientras tanto, lo que
   falte sale en español.

   OJO, dos archivos no pueden leer esta configuración porque
   el navegador los lee antes que el juego: manifest.json y
   service-worker.js. El nombre está cambiado también ahí.
   ============================================================ */

window.CONFIG_JUEGO = {
  // Identificador corto: los ajustes se guardan con este
  // nombre, sin mezclarse con los de tus otros juegos.
  id: 'tres-en-raya',

  // Las reglas del juego, como configuración.
  reglas: {
    // Ajustes que son reglas: se bloquean durante toda la
    // partida, también entre rondas, hasta salir (ajustes.js
    // lee esta lista). Es la única regla ajustable del juego;
    // el modo y el tipo de práctica se eligen al entrar y no
    // se tocan desde Ajustes. La comodidad (idioma, tema,
    // sonido, volumen, daltonismo y velocidad de «Ver») NO
    // son reglas: se pueden cambiar en cualquier momento.
    clavesBloqueadas: ['dificultad'],

    // La máquina: cuánto espera antes de responder (para que
    // se vea tu jugada) y cómo juega cada nivel.
    maquina: {
      esperaMs: 450,
      // Fácil: probabilidad de jugar «bien» (como el medio);
      // el resto de veces juega al azar y comete errores.
      facilProbabilidadBien: 0.25,
      // Medio: entre cuántas de las mejores posiciones
      // disponibles elige al azar (centro, esquinas, lados).
      medioOpcionesAlAzar: 2,
      // Orden de preferencia de casillas: centro, esquinas
      // y luego lados, que son las que más caminos abren.
      preferenciaCasillas: [4, 0, 2, 6, 8, 1, 3, 5, 7]
    },

    // El apartado Práctica.
    practica: {
      // Al ver una partida, las dos máquinas juegan perfecto.
      nivelVer: 'dificil',
      // Velocidades de «Ver una partida» (espera entre
      // jugada y jugada, en milisegundos).
      velocidadesMs: { lenta: 1700, normal: 1100, rapida: 600 },
      // En «Jugar con ayuda», la máquina espera un poco más
      // que en el modo normal, para dar tiempo a leer el
      // comentario de tu jugada.
      esperaMaquinaAyudaMs: 1000
    }
  }
};
