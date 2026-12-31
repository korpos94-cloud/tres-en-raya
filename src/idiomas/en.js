/* ============================================================
   en.js — ENGLISH TEXTS (solo el bloqueo de dificultad, de momento)
   ------------------------------------------------------------
   Este archivo se rellenará por tandas, con las mismas
   claves que es.js. De momento solo trae traducida la
   explicación del bloqueo de la dificultad; el resto de
   textos salen en español (caída al español), sin romper
   nada.
   ============================================================ */

window.IDIOMAS_JUEGO = window.IDIOMAS_JUEGO || {};

window.IDIOMAS_JUEGO.en = {
  codigo: 'en',
  nombre: 'English',
  textos: {
    'ajustes.notaBloqueo': 'The difficulty chosen at the start applies to every round: it stays locked until you leave the game.',
    'comoSeJuega.linea7': 'The difficulty chosen at the start applies to every round and cannot be changed until you leave the game; language, sound, theme and colour-blind help can be changed.',
    "menu.variante": "Game mode",
    "variante.clasico": "Classic",
    "variante.tresFichas": "3 pieces",
    "menu.continuar": "Continue game",
    "turno.ponerFicha": "{nombre}'s turn: place a piece",
    "turno.moverFicha": "{nombre}'s turn: tap one of your pieces, then an empty neighbouring cell",
    "turno.mueve": "{nombre} moves {ficha} from {origen} to {casilla}.",
    "casilla.ariaSeleccionada": ", piece selected to move",
    "casilla.ariaDestino": ", possible destination",
    "estadisticas.texto": "Statistics for this mode: {x} – {empates} draws – {o}",
    "comoSeJuega.linea10": "\"3 pieces\" mode, as on a physical board: each player has only 3 pieces and places them in turns on empty cells.",
    "comoSeJuega.linea11": "If nobody makes a line while placing, each turn move one of your pieces to an empty neighbouring cell along the board lines; diagonals only pass through the centre. There are no draws: play continues until someone makes three in a row. A position already seen cannot be repeated if another move exists, so the game cannot go on forever.",
    "comoSeJuega.linea12": "Practice is for classic mode. The game in progress saves itself and can be continued from the menu.",
    // Temas y Diseño (0.6.0): mismas claves en los seis idiomas
    "menu.diseno": "Design",
    "diseno.titulo": "Design",
    "diseno.subtitulo": "Choose the theme and your avatar. Every theme is free, including Christmas. Each theme art downloads only when you choose it and is then saved for offline play.",
    "diseno.tema": "Theme",
    "diseno.avatar": "Your avatar",
    "diseno.temaElegido": "Theme chosen: {tema}",
    "diseno.avatarElegido": "Avatar chosen: {avatar}",
    "diseno.sonidoTema": "Play the theme sound",
    "diseno.sinConexion": "Offline: this theme shows its colours without pictures until you can download it once.",
    "tema.clasico": "Classic",
    "tema.zoo": "Zoo",
    "tema.navidad": "Christmas",
    "tema.rock": "90s Rock",
    "tema.coches": "Classic cars",
    "ajustes.volumenEfectos": "Effects volume",
    "ajustes.volumenMusica": "Music volume",
    "ajustes.musica": "Background music",
    "menu.onlineExplicacion": "Online 1 vs 1 is not ready yet: it needs a server to connect two phones. For now you can play against the machine or 1 vs 1 on this phone.",
    "comoSeJuega.linea13": "In \"Design\" you choose the theme (Classic, Zoo, Christmas, 90s Rock or Classic cars; all free) and your avatar, shown on your scoreboard. In Settings you can turn on the theme background music, with separate volumes for music and effects.",
    "avatar.clasicoX": "Classic X",
    "avatar.clasicoO": "Classic O",
    "avatar.clasicoEstrella": "Star",
    "avatar.elefante": "Elephant",
    "avatar.leon": "Lion",
    "avatar.jirafa": "Giraffe",
    "avatar.panda": "Panda",
    "avatar.papaNoel": "Santa Claus",
    "avatar.muneco": "Snowman",
    "avatar.reno": "Reindeer",
    "avatar.arbol": "Christmas tree",
    "avatar.guitarra": "Guitar",
    "avatar.mano": "Rock hand",
    "avatar.vinilo": "Vinyl record",
    "avatar.volante": "Steering wheel",
    "avatar.dosCaballos": "Two-horsepower car",
    "avatar.escarabajo": "Beetle car",
    "avatar.mini": "Classic Mini"
  }
};
