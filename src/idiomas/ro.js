/* ============================================================
   ro.js — TEXTOS EN RUMANO (solo el bloqueo de dificultad, de momento)
   ------------------------------------------------------------
   Este archivo se rellenará por tandas, con las mismas
   claves que es.js. De momento solo trae traducida la
   explicación del bloqueo de la dificultad; el resto de
   textos salen en español (caída al español), sin romper
   nada.
   ============================================================ */

window.IDIOMAS_JUEGO = window.IDIOMAS_JUEGO || {};

window.IDIOMAS_JUEGO.ro = {
  codigo: 'ro',
  nombre: 'Română',
  textos: {
    'ajustes.notaBloqueo': 'Dificultatea aleasă la început este valabilă pentru toate rundele: rămâne blocată până ieși din partidă.',
    'comoSeJuega.linea7': 'Dificultatea aleasă la început este valabilă pentru toate rundele și nu poate fi schimbată până nu ieși din partidă; limba, sunetul, tema și ajutorul pentru daltonism pot fi schimbate.',
    "menu.variante": "Mod de joc",
    "variante.clasico": "Clasic",
    "variante.tresFichas": "3 piese",
    "menu.continuar": "Continuă partida",
    "turno.ponerFicha": "Rândul lui {nombre}: pune o piesă",
    "turno.moverFicha": "Rândul lui {nombre}: atinge o piesă a ta, apoi o căsuță vecină goală",
    "turno.mueve": "{nombre} mută {ficha} de la {origen} la {casilla}.",
    "casilla.ariaSeleccionada": ", piesă selectată pentru mutare",
    "casilla.ariaDestino": ", destinație posibilă",
    "estadisticas.texto": "Statistici pentru acest mod: {x} – {empates} remize – {o}",
    "comoSeJuega.linea10": "Modul „3 piese”, ca pe o tablă fizică: fiecare jucător are doar 3 piese și le pune pe rând în căsuțe goale.",
    "comoSeJuega.linea11": "Dacă nimeni nu face linie la punere, la fiecare rând se mută o piesă proprie într-o căsuță vecină goală urmând liniile tablei; diagonalele trec doar prin centru. Nu există remiză: se continuă până când cineva face trei în linie. O poziție deja văzută nu poate fi repetată dacă există altă mutare.",
    "comoSeJuega.linea12": "Practica este pentru modul clasic. Partida în curs se salvează singură și poate fi continuată din meniu.",
    // Temas y Diseño (0.6.0): mismas claves en los seis idiomas
    "menu.diseno": "Design",
    "diseno.titulo": "Design",
    "diseno.subtitulo": "Alege tema și avatarul tău. Toate temele sunt gratuite, inclusiv Crăciunul. Imaginile fiecărei teme se descarcă doar când o alegi și rămân salvate pentru jocul fără internet.",
    "diseno.tema": "Temă",
    "diseno.avatar": "Avatarul tău",
    "diseno.temaElegido": "Tema aleasă: {tema}",
    "diseno.avatarElegido": "Avatar ales: {avatar}",
    "diseno.sonidoTema": "Ascultă sunetul temei",
    "diseno.sinConexion": "Fără internet: această temă se vede cu culorile ei, fără imagini, până o poți descărca o dată.",
    "tema.clasico": "Clasic",
    "tema.zoo": "Zoo",
    "tema.navidad": "Crăciun",
    "tema.rock": "Rockul anilor 90",
    "tema.coches": "Mașini clasice",
    "ajustes.volumenEfectos": "Volumul efectelor",
    "ajustes.volumenMusica": "Volumul muzicii",
    "ajustes.musica": "Muzică de fundal",
    "menu.onlineExplicacion": "Modul 1 contra 1 online nu este încă gata: are nevoie de un server care să lege două telefoane. Deocamdată poți juca contra mașinii sau 1 contra 1 pe acest telefon.",
    "comoSeJuega.linea13": "În «Design» alegi tema (Clasic, Zoo, Crăciun, Rockul anilor 90 sau Mașini clasice; toate gratuite) și avatarul tău, care se vede la scorul tău. În Setări poți porni muzica de fundal a temei, cu volume separate pentru muzică și efecte.",
    "avatar.clasicoX": "X clasic",
    "avatar.clasicoO": "O clasic",
    "avatar.clasicoEstrella": "Stea",
    "avatar.elefante": "Elefant",
    "avatar.leon": "Leu",
    "avatar.jirafa": "Girafă",
    "avatar.panda": "Panda",
    "avatar.papaNoel": "Moș Crăciun",
    "avatar.muneco": "Om de zăpadă",
    "avatar.reno": "Ren",
    "avatar.arbol": "Brad de Crăciun",
    "avatar.guitarra": "Chitară",
    "avatar.mano": "Mână rock",
    "avatar.vinilo": "Disc de vinil",
    "avatar.volante": "Volan",
    "avatar.dosCaballos": "Mașină doi cai",
    "avatar.escarabajo": "Broscuță",
    "avatar.mini": "Mini clasic"
  }
};
