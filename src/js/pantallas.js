/* ============================================================
   pantallas.js — MOSTRAR UNA PANTALLA CADA VEZ Y CARTELES
   ------------------------------------------------------------
   El juego es una sola página con varias pantallas (menú,
   ajustes, cómo se juega, partida). Solo se ve una cada vez:
   mostrar() esconde todas y enseña la pedida. Un solo sitio
   manda en «qué pantalla se ve», igual que Ajustes manda en
   los ajustes.

   También están los carteles que se muestran UNA SOLA VEZ
   (como el de fin de mano del dominó): cartelUnaVez() lleva
   la cuenta de los ya enseñados para no repetirlos.

   Los textos salen del idioma elegido (src/idiomas/), nunca
   escritos aquí sueltos. Al enseñar un cartel, el foco va a
   su botón para que el lector de pantalla lo anuncie y se
   pueda cerrar con teclado.
   ============================================================ */

(function () {
  'use strict';

  var yaMostrados = {}; // claves de carteles ya enseñados

  function mostrar(idPantalla) {
    document.querySelectorAll('.pantalla').forEach(function (p) {
      p.classList.toggle('oculta', p.id !== idPantalla);
    });
    document.documentElement.setAttribute('data-pantalla', idPantalla);
    var barra = document.getElementById('barraInferior');
    if (barra) {
      var conBarra = ['pantallaMenu','pantallaDiseno','pantallaProximamente'];
      barra.classList.toggle('oculta', conBarra.indexOf(idPantalla) === -1);
      [['navInicio','pantallaMenu'],['navDiseno','pantallaDiseno'],
       ['navProximamente','pantallaProximamente']].forEach(function (par) {
        var b = document.getElementById(par[0]);
        if (!b) return;
        if (par[1] === idPantalla) b.setAttribute('aria-current','page');
        else if (b.removeAttribute) b.removeAttribute('aria-current');
      });
    }
  }

  // Enseña un cartel ahora (p. ej. la explicación de un
  // botón bloqueado al tocarlo). El foco va a su botón.
  function mostrarCartel(titulo, texto) {
    document.getElementById('cartelTitulo').textContent = titulo;
    document.getElementById('cartelTexto').textContent = texto;
    document.getElementById('cartel').classList.remove('oculta');
    var boton = document.getElementById('btnCerrarCartel');
    if (boton && typeof boton.focus === 'function') boton.focus();
  }

  // Enseña un cartel solo la primera vez que se pide con esa
  // clave. Devuelve true si lo enseñó, false si ya se había
  // enseñado (y no hace nada).
  function cartelUnaVez(clave, titulo, texto) {
    if (yaMostrados[clave]) return false;
    yaMostrados[clave] = true;
    mostrarCartel(titulo, texto);
    return true;
  }

  // Al empezar una partida nueva, los carteles pueden volver
  // a salir (p. ej. el de fin de partida de la nueva partida).
  function reiniciarCarteles() {
    yaMostrados = {};
    document.getElementById('cartel').classList.add('oculta');
  }

  function cerrarCartel() {
    document.getElementById('cartel').classList.add('oculta');
  }

  // Pantalla de «pasa el teléfono» para el 1 contra 1 local:
  // tapa el tablero entre turno y turno para que el otro
  // jugador no vea lo que no debe. Al tocar, sigue el juego.
  function pasarTelefono(nombreJugador, alContinuar) {
    document.getElementById('pasarTexto').textContent =
      window.Idiomas.t('pasarTelefono.texto', { jugador: nombreJugador });
    var pantalla = document.getElementById('pasarTelefono');
    pantalla.classList.remove('oculta');
    var boton = document.getElementById('btnPasarListo');
    if (boton && typeof boton.focus === 'function') boton.focus();

    document.getElementById('btnPasarListo').onclick = function () {
      pantalla.classList.add('oculta');
      if (alContinuar) alContinuar();
    };
  }

  window.Pantallas = {
    mostrar: mostrar,
    mostrarCartel: mostrarCartel,
    cartelUnaVez: cartelUnaVez,
    reiniciarCarteles: reiniciarCarteles,
    cerrarCartel: cerrarCartel,
    pasarTelefono: pasarTelefono
  };
})();
