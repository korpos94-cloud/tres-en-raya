/* ============================================================
   it.js — TEXTOS EN ITALIANO (solo el bloqueo de dificultad, de momento)
   ------------------------------------------------------------
   Este archivo se rellenará por tandas, con las mismas
   claves que es.js. De momento solo trae traducida la
   explicación del bloqueo de la dificultad; el resto de
   textos salen en español (caída al español), sin romper
   nada.
   ============================================================ */

window.IDIOMAS_JUEGO = window.IDIOMAS_JUEGO || {};

window.IDIOMAS_JUEGO.it = {
  codigo: 'it',
  nombre: 'Italiano',
  textos: {
    'ajustes.notaBloqueo': 'La difficoltà scelta all’inizio vale per tutti i round: resta bloccata finché non esci dalla partita.',
    'comoSeJuega.linea7': 'La difficoltà scelta all’inizio vale per tutti i round e non può essere cambiata finché non esci dalla partita; lingua, suono, tema e aiuto per il daltonismo possono essere cambiati.',
    "menu.variante": "Modalità di gioco",
    "variante.clasico": "Classica",
    "variante.tresFichas": "3 pedine",
    "menu.continuar": "Continua partita",
    "turno.ponerFicha": "Turno di {nombre}: metti una pedina",
    "turno.moverFicha": "Turno di {nombre}: tocca una tua pedina, poi una casella vicina vuota",
    "turno.mueve": "{nombre} sposta {ficha} da {origen} a {casilla}.",
    "casilla.ariaSeleccionada": ", pedina selezionata da spostare",
    "casilla.ariaDestino": ", destinazione possibile",
    "estadisticas.texto": "Statistiche di questa modalità: {x} – {empates} pareggi – {o}",
    "comoSeJuega.linea10": "Modalità «3 pedine», come su una scacchiera fisica: ogni giocatore ha solo 3 pedine e le mette a turno in caselle vuote.",
    "comoSeJuega.linea11": "Se nessuno fa linea mettendole, a ogni turno si sposta una propria pedina in una casella vicina vuota seguendo le linee della scacchiera; le diagonali passano solo dal centro. Niente pareggio: si continua finché qualcuno fa tris. Una posizione già vista non può essere ripetuta se esiste un’altra mossa.",
    "comoSeJuega.linea12": "La Pratica è della modalità classica. La partita in corso si salva da sola e può essere continuata dal menu.",
    // Temas y Diseño (0.6.0): mismas claves en los seis idiomas
    "menu.diseno": "Design",
    "diseno.titulo": "Design",
    "diseno.subtitulo": "Scegli il tema e il tuo avatar. Tutti i temi sono gratuiti, anche Natale. Le immagini di ogni tema si scaricano solo quando lo scegli e poi restano salvate per giocare senza connessione.",
    "diseno.tema": "Tema",
    "diseno.avatar": "Il tuo avatar",
    "diseno.temaElegido": "Tema scelto: {tema}",
    "diseno.avatarElegido": "Avatar scelto: {avatar}",
    "diseno.sonidoTema": "Ascolta il suono del tema",
    "diseno.sinConexion": "Senza connessione: questo tema si vede con i suoi colori e senza immagini finché non potrai scaricarlo una volta.",
    "tema.clasico": "Classico",
    "tema.zoo": "Zoo",
    "tema.navidad": "Natale",
    "tema.rock": "Rock anni 90",
    "tema.coches": "Auto classiche",
    "ajustes.volumenEfectos": "Volume degli effetti",
    "ajustes.volumenMusica": "Volume della musica",
    "ajustes.musica": "Musica di sottofondo",
    "menu.onlineExplicacion": "L’1 contro 1 online non è ancora pronto: serve un server per collegare due telefoni. Per ora puoi giocare contro la macchina o 1 contro 1 su questo telefono.",
    "comoSeJuega.linea13": "In «Design» scegli il tema (Classico, Zoo, Natale, Rock anni 90 o Auto classiche; tutti gratuiti) e il tuo avatar, che si vede sul tuo punteggio. Nelle Impostazioni puoi accendere la musica di sottofondo del tema, con volumi separati per musica ed effetti.",
    "avatar.clasicoX": "X classica",
    "avatar.clasicoO": "O classica",
    "avatar.clasicoEstrella": "Stella",
    "avatar.elefante": "Elefante",
    "avatar.leon": "Leone",
    "avatar.jirafa": "Giraffa",
    "avatar.panda": "Panda",
    "avatar.papaNoel": "Babbo Natale",
    "avatar.muneco": "Pupazzo di neve",
    "avatar.reno": "Renna",
    "avatar.arbol": "Albero di Natale",
    "avatar.guitarra": "Chitarra",
    "avatar.mano": "Mano rock",
    "avatar.vinilo": "Disco in vinile",
    "avatar.volante": "Volante",
    "avatar.dosCaballos": "Auto due cavalli",
    "avatar.escarabajo": "Maggiolino",
    "avatar.mini": "Mini classica"
  }
};
