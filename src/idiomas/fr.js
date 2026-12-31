/* ============================================================
   fr.js — TEXTOS EN FRANCÉS (solo el bloqueo de dificultad, de momento)
   ------------------------------------------------------------
   Este archivo se rellenará por tandas, con las mismas
   claves que es.js. De momento solo trae traducida la
   explicación del bloqueo de la dificultad; el resto de
   textos salen en español (caída al español), sin romper
   nada.
   ============================================================ */

window.IDIOMAS_JUEGO = window.IDIOMAS_JUEGO || {};

window.IDIOMAS_JUEGO.fr = {
  codigo: 'fr',
  nombre: 'Français',
  textos: {
    'ajustes.notaBloqueo': 'La difficulté choisie au début vaut pour toutes les manches : elle reste bloquée jusqu’à la sortie de la partie.',
    'comoSeJuega.linea7': 'La difficulté choisie au début vaut pour toutes les manches et ne peut pas être changée avant de quitter la partie ; la langue, le son, le thème et l’aide pour le daltonisme peuvent être changés.',
    "menu.variante": "Mode de jeu",
    "variante.clasico": "Classique",
    "variante.tresFichas": "3 pions",
    "menu.continuar": "Continuer la partie",
    "turno.ponerFicha": "Au tour de {nombre} : pose un pion",
    "turno.moverFicha": "Au tour de {nombre} : touche un de tes pions, puis une case voisine vide",
    "turno.mueve": "{nombre} déplace {ficha} de {origen} vers {casilla}.",
    "casilla.ariaSeleccionada": ", pion sélectionné à déplacer",
    "casilla.ariaDestino": ", destination possible",
    "estadisticas.texto": "Statistiques de ce mode : {x} – {empates} nuls – {o}",
    "comoSeJuega.linea10": "Mode « 3 pions », comme sur un plateau physique : chaque joueur n’a que 3 pions et les pose à tour de rôle sur des cases vides.",
    "comoSeJuega.linea11": "Si personne ne fait de ligne en posant, à chaque tour on déplace un de ses pions vers une case voisine vide en suivant les lignes du plateau ; les diagonales ne passent que par le centre. Pas de match nul : on continue jusqu’à trois en ligne. Une position déjà vue ne peut pas être répétée s’il existe un autre coup.",
    "comoSeJuega.linea12": "L’entraînement concerne le mode classique. La partie en cours se sauvegarde seule et peut être continuée depuis le menu.",
    // Temas y Diseño (0.6.0): mismas claves en los seis idiomas
    "menu.diseno": "Design",
    "diseno.titulo": "Design",
    "diseno.subtitulo": "Choisissez le thème et votre avatar. Tous les thèmes sont gratuits, y compris Noël. Les images de chaque thème ne se téléchargent que lorsque vous le choisissez, puis restent enregistrées pour jouer hors ligne.",
    "diseno.tema": "Thème",
    "diseno.avatar": "Votre avatar",
    "diseno.temaElegido": "Thème choisi : {tema}",
    "diseno.avatarElegido": "Avatar choisi : {avatar}",
    "diseno.sonidoTema": "Écouter le son du thème",
    "diseno.sinConexion": "Hors ligne : ce thème affiche ses couleurs sans images jusqu’à ce que vous puissiez le télécharger une fois.",
    "tema.clasico": "Classique",
    "tema.zoo": "Zoo",
    "tema.navidad": "Noël",
    "tema.rock": "Rock des années 90",
    "tema.coches": "Voitures classiques",
    "ajustes.volumenEfectos": "Volume des effets",
    "ajustes.volumenMusica": "Volume de la musique",
    "ajustes.musica": "Musique de fond",
    "menu.onlineExplicacion": "Le 1 contre 1 en ligne n’est pas encore prêt : il faut un serveur pour relier deux téléphones. Pour le moment, jouez contre la machine ou à deux sur ce téléphone.",
    "comoSeJuega.linea13": "Dans « Design », choisissez le thème (Classique, Zoo, Noël, Rock des années 90 ou Voitures classiques ; tous gratuits) et votre avatar, visible sur votre score. Dans les Réglages, vous pouvez activer la musique de fond du thème, avec des volumes séparés pour la musique et les effets.",
    "avatar.clasicoX": "X classique",
    "avatar.clasicoO": "O classique",
    "avatar.clasicoEstrella": "Étoile",
    "avatar.elefante": "Éléphant",
    "avatar.leon": "Lion",
    "avatar.jirafa": "Girafe",
    "avatar.panda": "Panda",
    "avatar.papaNoel": "Père Noël",
    "avatar.muneco": "Bonhomme de neige",
    "avatar.reno": "Renne",
    "avatar.arbol": "Sapin de Noël",
    "avatar.guitarra": "Guitare",
    "avatar.mano": "Main rock",
    "avatar.vinilo": "Disque vinyle",
    "avatar.volante": "Volant",
    "avatar.dosCaballos": "Deux-chevaux",
    "avatar.escarabajo": "Coccinelle",
    "avatar.mini": "Mini classique"
  }
};
