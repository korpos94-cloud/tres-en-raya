/* ============================================================
   es.js — LOS TEXTOS EN ESPAÑOL
   ------------------------------------------------------------
   Aquí viven TODOS los textos que ve (o escucha con lector
   de pantalla) el jugador: menú, ajustes, cómo se juega,
   la partida, la Práctica, los carteles y «pasa el
   teléfono».

   Cada texto tiene una clave (p. ej. 'menu.ajustes') y el
   resto del juego pide el texto por su clave, nunca lo
   escribe suelto. Así, para traducir el juego basta con
   rellenar el archivo de ese idioma con las mismas claves.

   El español es el idioma de respaldo: si a otro idioma le
   falta un texto, ese texto sale en español mientras tanto.

   Algunos textos llevan huecos entre llaves, como
   {nombre}: el juego rellena el hueco con lo que toque en
   cada momento.
   ============================================================ */

window.IDIOMAS_JUEGO = window.IDIOMAS_JUEGO || {};

window.IDIOMAS_JUEGO.es = {
  codigo: 'es',
  nombre: 'Español',
  textos: {
    // Nombre e identidad del juego
    'juego.titulo': 'Tres en raya',
    'version.etiqueta': 'Versión {numero}',
    'juego.subtitulo': 'Haz una línea de tres antes que tu rival: en fila, en columna o en diagonal. Contra la máquina, contra alguien en el mismo teléfono, o en Práctica para aprender.',
    'juego.descripcion': 'Tres en raya: contra la máquina, 1 contra 1 local o en Práctica para aprender, gratis y sin conexión',

    // Menú de inicio
    'menu.jugarMaquina': 'Jugador contra máquina',
    'menu.dificultadMaquina': 'Dificultad de la máquina',
    'menu.jugarLocal': '1 contra 1 local',
    'menu.jugarOnline': '1 contra 1 online',
    'menu.proximamente': 'Próximamente',
    'menu.practica': 'Práctica',
    'menu.ajustes': 'Ajustes',
    'menu.comoSeJuega': 'Cómo se juega',

    // Dificultades (menú, ajustes y Práctica)
    'dificultad.facil': 'Fácil',
    'dificultad.medio': 'Medio',
    'dificultad.dificil': 'Difícil',

    // Pantalla de ajustes
    'ajustes.titulo': 'Ajustes',
    'ajustes.idioma': 'Idioma',
    'ajustes.tema': 'Tema visual',
    'ajustes.sonidos': 'Sonidos',
    'ajustes.daltonismo': 'Ayuda para daltonismo',
    'ajustes.volumen': 'Volumen',
    'ajustes.dificultadRegla': 'Dificultad (regla)',
    'ajustes.notaBloqueo': 'La dificultad elegida al empezar manda en todas las rondas: está bloqueada hasta salir de la partida.',

    // Temas visuales
    'tema.clasico': 'Clásico',
    'tema.oscuro': 'Oscuro',
    'tema.claro': 'Claro',

    // Botones que se repiten
    'comun.volver': 'Volver',
    'comun.salir': 'Salir',
    'comun.vale': 'Vale',

    // Cómo se juega (una frase por línea)
    'comoSeJuega.titulo': 'Cómo se juega',
    'comoSeJuega.linea1': 'El tablero tiene nueve casillas. Tú eres la X y la máquina (o el Jugador 2) es la O.',
    'comoSeJuega.linea2': 'Por turnos, cada uno pone su ficha en una casilla vacía tocándola.',
    'comoSeJuega.linea3': 'Gana quien haga primero una línea de tres: fila, columna o diagonal. La línea ganadora se señala en el tablero.',
    'comoSeJuega.linea4': 'Si el tablero se llena sin línea, es empate.',
    'comoSeJuega.linea5': 'El marcador suma las victorias y los empates de cada ronda. Quien abre alterna en cada ronda, porque abrir da ventaja.',
    'comoSeJuega.linea6': 'Niveles de la máquina: fácil comete errores, medio bloquea y aprovecha sus ocasiones, y difícil no pierde nunca (lo mejor contra ella es empatar).',
    'comoSeJuega.linea7': 'La dificultad elegida al empezar manda en todas las rondas y no se puede cambiar hasta salir de la partida; el idioma, el sonido, el tema y la ayuda para daltonismo sí se pueden cambiar.',
    'comoSeJuega.linea8': 'En Ajustes, la «Ayuda para daltonismo» marca la línea ganadora con ✓ y borde grueso, distingue X y O también por el borde de la casilla y señala de quién es el turno con símbolo, para no depender solo del color.',
    'comoSeJuega.linea9': 'En «Práctica» puedes ver una partida entre dos máquinas jugada a jugada, jugar con ayuda (te sugiere la mejor casilla con ★ y te explica por qué) y resolver situaciones preparadas. Su marcador va aparte del de las partidas normales.',

    // Apartado Práctica: su menú y sus preparaciones
    'practicaMenu.titulo': 'Práctica',
    'practicaMenu.subtitulo': 'Aprende a jugar mejor: mira una partida entre máquinas, juega con ayuda y explicaciones, o resuelve situaciones preparadas. El marcador de práctica va aparte.',
    'practicaMenu.ver': 'Ver una partida',
    'practicaMenu.ayuda': 'Jugar con ayuda',
    'practicaMenu.dificultadAyuda': 'Dificultad al jugar con ayuda',
    'practicaMenu.situaciones': 'Situaciones para practicar',
    'practicaVer.titulo': 'Ver una partida',
    'practicaVer.subtitulo': 'Dos máquinas juegan la partida entera, jugada a jugada, y debajo se cuenta lo que pasa. Podrás pausarla, avanzar paso a paso y cambiar la velocidad.',
    'practicaVer.quienEmpieza': 'Quién empieza',
    'practicaVer.maquinaX': 'Máquina X',
    'practicaVer.maquinaO': 'Máquina O',
    'practicaVer.casillaInicial': 'Casilla inicial',
    'practicaVer.casillaLaElige': 'La elige la máquina',
    'practicaVer.empezar': 'Empezar la partida',
    'situaciones.titulo': 'Situaciones para practicar',
    'situaciones.subtitulo': 'Posiciones preparadas: te toca con X y tienes una jugada para resolverlas. Al momento te digo si era la mejor y por qué.',
    'situaciones.boton': '{numero}. {titulo}',

    // Nombre de cada casilla en palabras, para lector de
    // pantalla y para las explicaciones de Práctica
    'casilla.nombre0': 'superior izquierda',
    'casilla.nombre1': 'superior central',
    'casilla.nombre2': 'superior derecha',
    'casilla.nombre3': 'central izquierda',
    'casilla.nombre4': 'central',
    'casilla.nombre5': 'central derecha',
    'casilla.nombre6': 'inferior izquierda',
    'casilla.nombre7': 'inferior central',
    'casilla.nombre8': 'inferior derecha',
    'casilla.opcion0': 'Superior izquierda',
    'casilla.opcion1': 'Superior central',
    'casilla.opcion2': 'Superior derecha',
    'casilla.opcion3': 'Central izquierda',
    'casilla.opcion4': 'Central',
    'casilla.opcion5': 'Central derecha',
    'casilla.opcion6': 'Inferior izquierda',
    'casilla.opcion7': 'Inferior central',
    'casilla.opcion8': 'Inferior derecha',
    'casilla.ariaVacia': 'Casilla {nombre}, vacía',
    'casilla.ariaFicha': 'Casilla {nombre}, {ficha}',
    'casilla.ariaSugerida': ', casilla sugerida',
    'casilla.ariaGanadora': ', línea ganadora',
    'tablero.aria': 'Tablero de tres en raya',
    'marcador.aria': 'Marcador',

    // Partida normal: modo, marcador y turnos
    'partida.titulo': 'Partida',
    'partida.modoLocal': '👥 1 contra 1 local',
    'partida.modoMaquina': '🤖 Contra la máquina · {dificultad}',
    'partida.otraRonda': 'Jugar otra ronda',
    'jugador.tu': 'Tú (X)',
    'jugador.maquinaMarcador': 'Máquina (O)',
    'jugador.maquina': 'La máquina (O)',
    'jugador.uno': 'Jugador 1 (X)',
    'jugador.dos': 'Jugador 2 (O)',
    'jugador.empates': 'Empates',
    'turno.maquina': 'Turno de la máquina…',
    'turno.de': 'Turno de {nombre}',
    'turno.nuevaRonda': 'Nueva ronda. Abre {nombre}.',
    'turno.pone': '{nombre} pone {ficha} en la casilla {casilla}.',

    // Fin de ronda y cartel
    'fin.hasGanado': '¡Has ganado! 🎉',
    'fin.ganaMaquina': 'Gana la máquina 🤖',
    'fin.ganaJugador': '¡Gana {nombre}! 🎉',
    'fin.lineaSenalada': 'Línea de {ficha} señalada en el tablero.',
    'fin.empateTitulo': 'Empate 🤝',
    'fin.empateTexto': 'Tablero lleno y nadie ha hecho línea.',
    'fin.marcador': 'Marcador: {x} – {empates} empates – {o}.',

    // «Pasa el teléfono» (1 contra 1 local)
    'pasarTelefono.titulo': 'Pasa el teléfono',
    'pasarTelefono.texto': 'Pasa el teléfono a {jugador}',
    'pasarTelefono.listo': 'Ya estoy, ¡a jugar!',

    // Práctica en el tablero: modo, marcador y botones
    'practica.modoVer': '🎓 Práctica · Ver una partida',
    'practica.modoSituaciones': '🎓 Práctica · Situaciones',
    'practica.modoAyuda': '🎓 Práctica · Con ayuda · {dificultad}',
    'practica.aciertos': 'Aciertos',
    'practica.fallos': 'Fallos',
    'practica.intentos': 'Intentos',
    'practica.sugerir': 'Sugiéreme',
    'practica.porQue': '¿Por qué?',
    'practica.pausa': 'Pausa',
    'practica.reanudar': 'Reanudar',
    'practica.paso': 'Paso a paso',
    'practica.reintentar': 'Reintentar',
    'practica.siguienteSituacion': 'Siguiente situación',
    'practica.reiniciar': 'Reiniciar',
    'practica.velocidad': 'Velocidad',
    'practica.velocidadLenta': 'Lenta',
    'practica.velocidadNormal': 'Normal',
    'practica.velocidadRapida': 'Rápida',
    'practica.verOtra': 'Ver otra partida',

    // Práctica: turnos y frases que se cuentan debajo
    'practica.turnoVer': 'Turno de la máquina {ficha}…',
    'practica.turnoVerPausa': 'Turno de la máquina {ficha} (en pausa)',
    'practica.teTocaX': 'Te toca con X',
    'practica.tuTurno': 'Tu turno (X)',
    'practica.empiezaEnCasilla': 'La {ficha} empieza en la casilla {casilla}, como has elegido.',
    'practica.menosMovimiento': 'Tu teléfono pide menos movimiento: la partida empieza en pausa. Avanza con «Paso a paso» o pulsa «Reanudar».',
    'practica.dosMaquinas': 'Dos máquinas juegan la partida entera. Mira cómo se bloquean y se evitan las trampas.',
    'practica.ganaMaquinaFicha': 'Gana la máquina {ficha} 🎉',
    'practica.empatePerfecto': 'Empate: jugando perfecto, lo mejor que se puede sacar en el tres en raya es empatar.',
    'practica.tuTurnoAyuda': 'Tu turno. Si quieres, pulsa «Sugiéreme» o «¿Por qué?» antes de jugar.',
    'practica.abreMaquina': 'Abre la máquina esta ronda. En tu turno podrás pedir ayuda.',
    'practica.nuevaRonda': 'Nueva ronda de práctica.',
    'practica.sugerencia': '★ Te sugiero la casilla {casilla}.',
    'practica.maquinaJuega': 'La máquina juega en la casilla {casilla}. Tu turno: pide ayuda si la quieres.',
    'practica.marcador': 'Marcador de práctica: {x} – {empates} empates – {o}.',
    'practica.reintentoNoCuenta': '(Este reintento no cuenta en el marcador.)',
    'practica.siguienteOReintentar': 'Pulsa «Siguiente situación» o «Reintentar».',
    'practica.bienVisto': '✅ ¡Bien visto!',
    'practica.miraMarcada': '★ Mira la casilla marcada',
    'practica.enPausa': 'Partida en pausa.',
    'practica.sigue': 'La partida sigue.',
    'practica.pausaPaso': 'En pausa, paso a paso.',

    // Las siete situaciones preparadas (título y objetivo;
    // el tablero de cada una vive en practica.js)
    'situacion.1.titulo': 'Gana ya',
    'situacion.1.objetivo': 'Te toca con X y puedes ganar en esta jugada. ¿Dónde?',
    'situacion.2.titulo': 'Bloquea la amenaza',
    'situacion.2.objetivo': 'La O está a punto de hacer tres en raya. Te toca con X: tápala.',
    'situacion.3.titulo': 'Responde a una esquina',
    'situacion.3.objetivo': 'La O ha empezado en una esquina. Te toca con X: ¿cuál es la mejor respuesta?',
    'situacion.4.titulo': 'Responde al centro',
    'situacion.4.objetivo': 'La O se ha quedado con el centro. Te toca con X: ¿dónde juegas?',
    'situacion.5.titulo': 'Evita la horquilla',
    'situacion.5.objetivo': 'La O tiene dos esquinas opuestas y quiere crear dos amenazas a la vez. Te toca con X: impídeselo.',
    'situacion.6.titulo': 'Crea dos amenazas',
    'situacion.6.objetivo': 'Te toca con X y puedes crear dos amenazas a la vez, para que la O solo pueda tapar una.',
    'situacion.7.titulo': 'Bloquea y contraataca',
    'situacion.7.objetivo': 'La O amenaza con ganar, pero te toca con X y hay una jugada que tapa y contraataca a la vez.',

    // Explicaciones de Práctica (logica.js las compone por
    // clave: el motivo de la jugada y qué se consigue)
    'explicacion.juega': 'Juega en la casilla {casilla}: {motivo}.',
    'explicacion.motivoGanaYa': 'haces tres en raya y ganas ya',
    'explicacion.motivoTapaYcreaDos': 'tapas la amenaza del rival y, a la vez, creas dos amenazas tuyas. El rival solo podrá tapar una',
    'explicacion.motivoTapaUnaDeDos': 'tapas una de las dos amenazas del rival. La otra seguirá ahí: es una posición muy difícil, y esta es la mejor defensa',
    'explicacion.motivoTapaAmenaza': 'si no tapas ahí, el rival hace tres en raya en su próxima jugada',
    'explicacion.motivoCreaDos': 'creas dos amenazas a la vez (una horquilla). El rival solo puede tapar una, y la otra te da la victoria',
    'explicacion.motivoEvitaHorquilla': 'evitas que el rival cree dos amenazas a la vez (una horquilla), que es la trampa que más partidas decide',
    'explicacion.motivoEvitaHorquillaYcrea': 'evitas que el rival cree dos amenazas a la vez (una horquilla), que es la trampa que más partidas decide, y además creas una amenaza que tendrá que tapar',
    'explicacion.motivoCreaAmenaza': 'creas una amenaza y obligas al rival a tapar la casilla {amenaza} en vez de jugar a lo suyo',
    'explicacion.motivoCentro': 'el centro forma parte de cuatro líneas posibles, más que ninguna otra casilla',
    'explicacion.motivoEsquina': 'una esquina forma parte de tres líneas y abre más caminos que un lado',
    'explicacion.motivoDefiende': 'es la casilla que mejor defiende tu posición en este momento',
    'explicacion.resultadoGana': 'Si sigues jugando bien, esta jugada te lleva a ganar.',
    'explicacion.resultadoEmpate': 'Te asegura al menos el empate si sigues jugando bien.',
    'explicacion.resultadoDefensa': 'Es la mejor defensa posible, aunque un rival que juegue perfecto acabaría ganando: sirve para resistir y aprovechar cualquier fallo suyo.',

    // Comentario tras jugar en Práctica
    'comentar.bien': 'Bien: la casilla {casilla} era una de las mejores jugadas. {motivo}. {resultado}',
    'comentar.hasJugado': 'Has jugado en la casilla {casilla}. Era mejor jugar en la casilla {sugerida}: {motivo}. {resultado}',
    'comentar.escapaVictoria': 'Con tu jugada se escapa la victoria: ahora lo mejor que puedes sacar es empatar.',
    'comentar.rivalFuerza': 'Con tu jugada, el rival puede forzar la victoria si juega perfecto.',
    'comentar.noPierdeGrave': 'Tu jugada no pierde nada grave, pero la otra era más fuerte.',

    // Frase corta de cada jugada al ver una partida
    'describir.gana': 'La {ficha} hace tres en raya y gana.',
    'describir.bloqueaYcreaDos': 'La {ficha} bloquea y, a la vez, crea dos amenazas.',
    'describir.bloquea': 'La {ficha} bloquea la amenaza de la {rival}.',
    'describir.creaDos': 'La {ficha} crea dos amenazas a la vez (una horquilla).',
    'describir.evitaHorquilla': 'La {ficha} evita la horquilla de la {rival}.',
    'describir.creaAmenaza': 'La {ficha} crea una amenaza.',
    'describir.centro': 'La {ficha} se queda con el centro.',
    'describir.esquina': 'La {ficha} juega en una esquina.',
    'describir.lado': 'La {ficha} juega en un lado.',
    "menu.variante": "Modo de juego",
    "variante.clasico": "Clásico",
    "variante.tresFichas": "3 fichas",
    "menu.continuar": "Continuar partida",
    "turno.ponerFicha": "Turno de {nombre}: pon una ficha",
    "turno.moverFicha": "Turno de {nombre}: toca una ficha tuya y luego una casilla vecina vacía",
    "turno.mueve": "{nombre} mueve {ficha} de {origen} a {casilla}.",
    "casilla.ariaSeleccionada": ", ficha seleccionada para mover",
    "casilla.ariaDestino": ", destino posible",
    "estadisticas.texto": "Estadísticas de este modo: {x} – {empates} empates – {o}",
    "comoSeJuega.linea10": "Modo «3 fichas», como en tablero físico: cada jugador tiene solo 3 fichas y las coloca por turnos en casillas vacías.",
    "comoSeJuega.linea11": "Si nadie hace línea al colocarlas, cada turno se mueve una ficha propia a una casilla vacía vecina siguiendo las líneas del tablero; las diagonales solo pasan por el centro. No hay empate: se sigue hasta que alguien hace tres en raya. No se puede repetir una posición ya vista si hay otra jugada, para que la partida no se eternice.",
    "comoSeJuega.linea12": "La Práctica es del modo clásico. La partida en curso se guarda sola y puedes continuarla desde el menú.",
    // Temas y Diseño (0.6.0): mismas claves en los seis idiomas
    "menu.diseno": "Diseño",
    "diseno.titulo": "Diseño",
    "diseno.subtitulo": "Elige el tema y tu avatar. Todos los temas son gratis, también Navidad. El arte de cada tema se descarga solo cuando lo eliges y luego queda guardado para jugar sin conexión.",
    "diseno.tema": "Tema",
    "diseno.avatar": "Tu avatar",
    "diseno.temaElegido": "Tema elegido: {tema}",
    "diseno.avatarElegido": "Avatar elegido: {avatar}",
    "diseno.sonidoTema": "Escuchar el sonido del tema",
    "diseno.sinConexion": "Sin conexión: este tema se ve con sus colores y sin dibujos hasta que puedas descargarlo una vez.",
    "tema.zoo": "Zoo",
    "tema.navidad": "Navidad",
    "tema.rock": "Rock de los 90",
    "tema.coches": "Coches clásicos",
    "ajustes.volumenEfectos": "Volumen de efectos",
    "ajustes.volumenMusica": "Volumen de la música",
    "ajustes.musica": "Música de fondo",
    "menu.onlineExplicacion": "El 1 contra 1 online aún no está listo: necesita un servidor para unir dos teléfonos. De momento puedes jugar contra la máquina o 1 contra 1 en este teléfono.",
    "comoSeJuega.linea13": "En «Diseño» eliges el tema (Clásico, Zoo, Navidad, Rock de los 90 o Coches clásicos; todos gratis) y tu avatar, que se ve en tu marcador. En Ajustes puedes encender la música de fondo del tema, con volúmenes separados para música y efectos.",
    "avatar.clasicoX": "Equis clásica",
    "avatar.clasicoO": "Círculo clásico",
    "avatar.clasicoEstrella": "Estrella",
    "avatar.elefante": "Elefante",
    "avatar.leon": "León",
    "avatar.jirafa": "Jirafa",
    "avatar.panda": "Panda",
    "avatar.papaNoel": "Papá Noel",
    "avatar.muneco": "Muñeco de nieve",
    "avatar.reno": "Reno",
    "avatar.arbol": "Árbol de Navidad",
    "avatar.guitarra": "Guitarra",
    "avatar.mano": "Mano rockera",
    "avatar.vinilo": "Disco de vinilo",
    "avatar.volante": "Volante",
    "avatar.dosCaballos": "Coche dos caballos",
    "avatar.escarabajo": "Escarabajo",
    "avatar.mini": "Mini clásico",
    "juego.subtituloCorto": "Línea de tres antes que tu rival.",
    "menu.inicio": "Inicio",
    "menu.barraAria": "Secciones",
    "ajustes.catReglas": "Reglas",
    "ajustes.catSonidoImagen": "Sonido e imagen",
    "ajustes.catAccesibilidad": "Accesibilidad",
    "ajustes.catGeneral": "General",
    "ajustes.pantallaCompleta": "Pantalla completa",
    "ajustes.borrarEstadisticas": "Borrar estadísticas",
    "ajustes.estadisticasBorradas": "Estadísticas borradas.",
    "ajustes.dificultadActual": "Dificultad: {dificultad} (se elige en Inicio)",
    "partida.pista": "Pista",
    "partida.deshacer": "Deshacer",
    "partida.abre": "abre",
    "partida.sinPista": "Ahora no hay pista: espera tu turno.",
    "partida.sinDeshacer": "No hay jugada que deshacer.",
    "partida.pistaTexto": "Pista: casilla {casilla}.",
    "estadisticas.rondas": "Rondas jugadas en este modo: {total}",
    "fin.marcador3": "Marcador: {x} – {o}.",
    "turno.tuCorto": "Tu turno",
    "turno.ponCorto": "Pon una ficha",
    "turno.mueveCorto": "Mueve una ficha",
    "turno.maquinaCorto": "Máquina…",
    "turno.deCorto": "Turno: {nombre}"
  }
};
