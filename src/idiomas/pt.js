/* ============================================================
   pt.js — TEXTOS EN PORTUGUÉS (solo el bloqueo de dificultad, de momento)
   ------------------------------------------------------------
   Este archivo se rellenará por tandas, con las mismas
   claves que es.js. De momento solo trae traducida la
   explicación del bloqueo de la dificultad; el resto de
   textos salen en español (caída al español), sin romper
   nada.
   ============================================================ */

window.IDIOMAS_JUEGO = window.IDIOMAS_JUEGO || {};

window.IDIOMAS_JUEGO.pt = {
  codigo: 'pt',
  nombre: 'Português',
  textos: {
    'ajustes.notaBloqueo': 'A dificuldade escolhida no início vale para todas as rondas: fica bloqueada até saíres da partida.',
    'comoSeJuega.linea7': 'A dificuldade escolhida no início vale para todas as rondas e não pode ser alterada até saíres da partida; o idioma, o som, o tema e a ajuda para daltonismo podem ser alterados.',
    "menu.variante": "Modo de jogo",
    "variante.clasico": "Clássico",
    "variante.tresFichas": "3 peças",
    "menu.continuar": "Continuar partida",
    "turno.ponerFicha": "Vez de {nombre}: coloca uma peça",
    "turno.moverFicha": "Vez de {nombre}: toca numa peça tua e depois numa casa vizinha vazia",
    "turno.mueve": "{nombre} move {ficha} de {origen} para {casilla}.",
    "casilla.ariaSeleccionada": ", peça selecionada para mover",
    "casilla.ariaDestino": ", destino possível",
    "estadisticas.texto": "Estatísticas deste modo: {x} – {empates} empates – {o}",
    "comoSeJuega.linea10": "Modo «3 peças», como num tabuleiro físico: cada jogador tem apenas 3 peças e coloca-as à vez em casas vazias.",
    "comoSeJuega.linea11": "Se ninguém fizer linha ao colocar, em cada vez move-se uma peça própria para uma casa vizinha vazia seguindo as linhas do tabuleiro; as diagonais só passam pelo centro. Não há empate: continua-se até alguém fazer três em linha. Uma posição já vista não pode ser repetida se houver outra jogada.",
    "comoSeJuega.linea12": "A Prática é do modo clássico. A partida em curso guarda-se sozinha e pode ser continuada no menu.",
    // Temas y Diseño (0.6.0): mismas claves en los seis idiomas
    "menu.diseno": "Design",
    "diseno.titulo": "Design",
    "diseno.subtitulo": "Escolhe o tema e o teu avatar. Todos os temas são gratuitos, incluindo o Natal. A arte de cada tema só é descarregada quando o escolhes e depois fica guardada para jogar sem internet.",
    "diseno.tema": "Tema",
    "diseno.avatar": "O teu avatar",
    "diseno.temaElegido": "Tema escolhido: {tema}",
    "diseno.avatarElegido": "Avatar escolhido: {avatar}",
    "diseno.sonidoTema": "Ouvir o som do tema",
    "diseno.sinConexion": "Sem internet: este tema aparece com as suas cores e sem imagens até o poderes descarregar uma vez.",
    "tema.clasico": "Clássico",
    "tema.zoo": "Zoo",
    "tema.navidad": "Natal",
    "tema.rock": "Rock dos anos 90",
    "tema.coches": "Carros clássicos",
    "ajustes.volumenEfectos": "Volume dos efeitos",
    "ajustes.volumenMusica": "Volume da música",
    "ajustes.musica": "Música de fundo",
    "menu.onlineExplicacion": "O 1 contra 1 online ainda não está pronto: precisa de um servidor para ligar dois telemóveis. Para já podes jogar contra a máquina ou 1 contra 1 neste telemóvel.",
    "comoSeJuega.linea13": "Em «Design» escolhes o tema (Clássico, Zoo, Natal, Rock dos anos 90 ou Carros clássicos; todos gratuitos) e o teu avatar, que aparece no teu marcador. Nas Definições podes ligar a música de fundo do tema, com volumes separados para música e efeitos.",
    "avatar.clasicoX": "X clássico",
    "avatar.clasicoO": "O clássico",
    "avatar.clasicoEstrella": "Estrela",
    "avatar.elefante": "Elefante",
    "avatar.leon": "Leão",
    "avatar.jirafa": "Girafa",
    "avatar.panda": "Panda",
    "avatar.papaNoel": "Pai Natal",
    "avatar.muneco": "Boneco de neve",
    "avatar.reno": "Rena",
    "avatar.arbol": "Árvore de Natal",
    "avatar.guitarra": "Guitarra",
    "avatar.mano": "Mão rock",
    "avatar.vinilo": "Disco de vinil",
    "avatar.volante": "Volante",
    "avatar.dosCaballos": "Carro dois cavalos",
    "avatar.escarabajo": "Carocha",
    "avatar.mini": "Mini clássico"
  }
};
