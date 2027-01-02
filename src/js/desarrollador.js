/* ============================================================
   desarrollador.js — BOTÓN «BUSCAR VERSIÓN NUEVA» (temporal)
   ------------------------------------------------------------
   Herramienta de desarrollo: botón circular discreto junto
   al avatar de la pantalla principal y, en Ajustes >
   Desarrollador, la versión actual y el mismo botón con
   texto. Ambos fuerzan la
   descarga de la versión más nueva: pide al service worker
   que se actualice, borra la copia sin conexión DE ESTE
   JUEGO (cachés «tres-en-raya-…» de este origen; el origen
   se comparte con otros juegos y no se tocan los suyos),
   desregistra el service worker de este juego y recarga
   con una marca en la dirección para saltarse cualquier
   copia guardada por el navegador.

   NO toca localStorage: la partida guardada, los ajustes
   y las estadísticas se conservan tal cual.

   CÓMO QUITARLO (cuando ya no haga falta):
     1. Borra este archivo.
     2. En index.html, borra los dos bloques marcados
        «DESARROLLADOR» (el botón circular del menú y el
        apartado de Ajustes) y la línea <script> que carga
        este archivo. En src/css/base.css, borra el bloque
        «DESARROLLADOR» de estilos del botón circular.
     3. En service-worker.js, quita este archivo de
        ASSETS_TO_CACHE.
     4. (Opcional) Quita las claves «desarrollador.…» y
        «ajustes.catDesarrollador» de src/idiomas/.
   Nada más del juego depende de este módulo: si ninguno de
   los dos botones está, no hace nada.
   ============================================================ */

(function () {
  'use strict';

  // Los dos botones hacen lo mismo: el circular del menú
  // (junto al avatar) y el de texto de Ajustes.
  var botones = [
    document.getElementById('btnBuscarVersionNuevaMenu'),
    document.getElementById('btnBuscarVersionNueva')
  ].filter(function (b) { return !!b; });
  if (!botones.length) return; // módulo retirado: no hacer nada

  function t(clave) {
    return window.Idiomas ? window.Idiomas.t(clave) : clave;
  }

  // La versión actual, de la única fuente (version.js).
  var versionTexto = document.getElementById('versionActualDesarrollador');
  if (versionTexto) {
    versionTexto.textContent = window.VERSION_JUEGO || '';
  }

  var trabajando = false;

  // La dirección de este juego (su carpeta): solo se actúa
  // sobre el service worker cuyo alcance sea esta carpeta.
  function carpetaDelJuego() {
    return new window.URL('./', window.location.href).href;
  }

  function esDeEsteJuego(registro) {
    return registro && registro.scope === carpetaDelJuego();
  }

  // La acción completa. Devuelve una promesa que se resuelve
  // justo antes de recargar (las pruebas la esperan).
  function buscarVersionNueva() {
    if (trabajando) return Promise.resolve();
    trabajando = true;
    botones.forEach(function (b) {
      b.disabled = true;
      if (b.classList) b.classList.add('trabajando');
    });
    var estado = document.getElementById('estadoDesarrollador');
    if (estado) estado.textContent = t('desarrollador.buscando');

    var nav = window.navigator || {};
    var pasos = Promise.resolve();

    // 1. Pedir al service worker que busque actualización.
    if (nav.serviceWorker && nav.serviceWorker.getRegistrations) {
      pasos = pasos.then(function () {
        return nav.serviceWorker.getRegistrations();
      }).then(function (registros) {
        return Promise.all(registros.filter(esDeEsteJuego)
          .map(function (registro) {
            return registro.update().catch(function () {});
          }));
      }).catch(function () {});
    }

    // 2. Borrar la copia sin conexión de este juego en este
    //    origen (solo cachés «tres-en-raya-…»: las de otros
    //    juegos del mismo origen se quedan).
    if (window.caches && window.caches.keys) {
      pasos = pasos.then(function () {
        return window.caches.keys();
      }).then(function (nombres) {
        return Promise.all(nombres
          .filter(function (nombre) {
            return nombre.indexOf('tres-en-raya-') === 0;
          })
          .map(function (nombre) {
            return window.caches.delete(nombre);
          }));
      }).catch(function () {});
    }

    // 3. Desregistrar el service worker de este juego, para
    //    que al recargar se instale limpio con lo nuevo.
    if (nav.serviceWorker && nav.serviceWorker.getRegistrations) {
      pasos = pasos.then(function () {
        return nav.serviceWorker.getRegistrations();
      }).then(function (registros) {
        return Promise.all(registros.filter(esDeEsteJuego)
          .map(function (registro) {
            return registro.unregister();
          }));
      }).catch(function () {});
    }

    // 4. Recargar con marca en la dirección: el navegador
    //    no puede servir la página desde su copia guardada.
    //    localStorage no se toca en ningún paso.
    return pasos.then(function () {
      var url = new window.URL(window.location.href);
      url.searchParams.set('actualizar', String(Date.now()));
      window.location.replace(url.href);
    });
  }

  // Cartel de confirmación, con los estilos de cartel que
  // ya tiene el juego (.velo / .cartel-tarjeta). Se crea al
  // tocar el botón y se retira al cancelar o confirmar, así
  // no deja nada en la página cuando no se usa.
  function pedirConfirmacion(origen) {
    if (trabajando) return;
    var velo = document.createElement('div');
    velo.className = 'velo';
    velo.id = 'cartelDesarrollador';

    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta cartel-tarjeta';
    tarjeta.setAttribute('role', 'alertdialog');
    tarjeta.setAttribute('aria-modal', 'true');
    tarjeta.setAttribute('aria-labelledby', 'cartelDesarrolladorTitulo');
    tarjeta.setAttribute('aria-describedby', 'cartelDesarrolladorTexto');

    var titulo = document.createElement('h2');
    titulo.id = 'cartelDesarrolladorTitulo';
    titulo.textContent = t('desarrollador.confirmarTitulo');

    var texto = document.createElement('p');
    texto.id = 'cartelDesarrolladorTexto';
    texto.textContent = t('desarrollador.confirmarTexto');

    var fila = document.createElement('div');
    fila.className = 'fila-botones';

    var btnCancelar = document.createElement('button');
    btnCancelar.className = 'boton';
    btnCancelar.id = 'btnCancelarBuscarVersion';
    btnCancelar.textContent = t('desarrollador.cancelar');

    var btnConfirmar = document.createElement('button');
    btnConfirmar.className = 'boton boton-principal';
    btnConfirmar.id = 'btnConfirmarBuscarVersion';
    btnConfirmar.textContent = t('desarrollador.confirmar');

    function cerrar() {
      if (velo.parentNode) velo.parentNode.removeChild(velo);
      if (document.removeEventListener) {
        document.removeEventListener('keydown', alTeclar);
      }
      if (origen && origen.focus) origen.focus();
    }
    function alTeclar(evento) {
      if (evento.key === 'Escape') cerrar();
    }

    btnCancelar.onclick = cerrar;
    btnConfirmar.onclick = function () {
      cerrar();
      return buscarVersionNueva();
    };
    document.addEventListener('keydown', alTeclar);

    fila.appendChild(btnCancelar);
    fila.appendChild(btnConfirmar);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(texto);
    tarjeta.appendChild(fila);
    velo.appendChild(tarjeta);
    document.body.appendChild(velo);
    // Foco en «Cancelar»: confirmar es la acción con efecto.
    if (btnCancelar.focus) btnCancelar.focus();
  }

  botones.forEach(function (b) {
    b.onclick = function () { pedirConfirmacion(b); };
  });

  // Para las pruebas (y para quien lo quite: nadie más lo usa).
  window.Desarrollador = { buscarVersionNueva: buscarVersionNueva };
})();
