/* ============================================================
   app.js — EL QUE LO CONECTA TODO
   ------------------------------------------------------------
   Al abrir el juego, este archivo:
     1. carga los ajustes guardados (la primera vez detecta
        el idioma del teléfono) y aplica idioma y tema,
     2. pone todos los textos desde src/idiomas/,
     3. conecta los botones del menú, ajustes y cómo se juega,
     4. arranca y para las partidas hablando con juego.js
        y practica.js,
     5. registra el service worker (jugar sin conexión).

   Al cambiar el idioma en Ajustes se repinta todo al
   momento —menú, ajustes, cómo se juega, Práctica y la
   partida si está en curso, sin perder su estado—,
   también en mitad de una partida.

   En un juego nuevo normalmente NO hay que tocar este
   archivo. Si añades un ajuste nuevo, se añade su fila en
   index.html y su valor en ajustes.js; aquí solo haría falta
   tocar si el ajuste hace algo especial al cambiar.
   ============================================================ */

(function () {
  'use strict';

  // Hay una serie de rondas empezada: las reglas (la
  // dificultad) quedan bloqueadas hasta salir, también
  // entre rondas. La elegida al empezar manda en todas.
  var partidaEnCurso = false;
  var enPartida = false; // hay pantalla de partida (también entre rondas)
  var enPractica = false; // la partida actual es del apartado Práctica
  // En el tres en raya una partida es una serie de rondas y
  // cada ronda terminada enseña su cartel una sola vez: por
  // eso la clave lleva el número de ronda.
  var rondasTerminadas = 0;
  var varianteElegida = 'clasico'; // clásico o 3 fichas (Inicio)

  function $(id) { return document.getElementById(id); }
  function t(clave, parametros) { return window.Idiomas.t(clave, parametros); }

  // Botones de la lista de situaciones, para repintar su
  // texto al cambiar de idioma.
  var botonesSituaciones = [];

  // --- Tema visual: se aplica poniendo data-tema en <html>;
  // los colores de cada tema están en base.css como variables.
  // El arte se descarga solo al elegir el tema (o si viene
  // guardado) y la decoración va por debajo, sin encoger
  // tarjeta ni tablero. Si no se puede descargar (sin
  // conexión y nunca abierto), quedan los colores y se avisa
  // en Diseño; el juego sigue igual.
  var origenDiseno = 'pantallaMenu';
  function aplicarTema(tema, avisarSiFalta) {
    document.documentElement.setAttribute('data-tema', tema);
    window.Temas.pintarDecoracion(tema);
    window.Temas.cargar(tema).then(function (ok) {
      if (window.Ajustes.obtener().tema !== tema) return;
      window.Temas.pintarDecoracion(tema);
      pintarAvatares();
      pintarDiseno();
      if (!ok && avisarSiFalta) {
        $('anunciosDiseno').textContent = t('diseno.sinConexion');
      }
      window.Sonidos.actualizarMusica();
    });
    // Tu avatar puede ser de otro tema: se descarga solo el
    // archivo de ese tema para enseñarlo en tu marcador.
    var avatar = window.Temas.avatarPorId(
      window.Ajustes.obtener().avatar);
    if (avatar.tema !== tema) {
      window.Temas.cargar(avatar.tema).then(function () {
        pintarAvatares();
      });
    }
  }

  // Tu avatar en el menú y en tu caja del marcador. Si su
  // arte aún no está descargado, se enseña el símbolo.
  function pintarAvatares() {
    var avatar = window.Temas.avatarPorId(
      window.Ajustes.obtener().avatar);
    var imagen = window.Temas.imagenAvatar(avatar);
    var simbolo = avatar.simbolo || avatar.simboloTema;
    [['avatarMenuImg', 'avatarMenuSimbolo'],
     ['avatarMarcadorImg', 'avatarMarcadorSimbolo']].forEach(
      function (par) {
        var img = $(par[0]);
        var texto = $(par[1]);
        if (!img || !texto) return;
        if (imagen) {
          img.src = imagen;
          img.alt = t(avatar.nombre);
          img.classList.remove('oculta');
          texto.classList.add('oculta');
        } else {
          img.classList.add('oculta');
          texto.textContent = simbolo;
          texto.classList.remove('oculta');
        }
      });
    // Avatar del rival: el del tema que no sea el tuyo
    var tema = window.Temas.temaPorId(window.Ajustes.obtener().tema);
    var rival = tema.avatares.filter(function (a) {
      return a.id !== window.Ajustes.obtener().avatar;
    })[0];
    if (rival && $('avatarRivalImg')) {
      var avRival = window.Temas.avatarPorId(rival.id);
      var imgRival = window.Temas.imagenAvatar(avRival);
      if (imgRival) {
        $('avatarRivalImg').src = imgRival;
        $('avatarRivalImg').classList.remove('oculta');
        $('avatarRivalSimbolo').classList.add('oculta');
      } else {
        $('avatarRivalImg').classList.add('oculta');
        $('avatarRivalSimbolo').textContent = rival.simbolo || '🤖';
        $('avatarRivalSimbolo').classList.remove('oculta');
      }
    }
  }

  function pintarModoElegido() {
    $('btnModoClasico').setAttribute('aria-pressed', varianteElegida === 'clasico' ? 'true' : 'false');
    $('btnModoTres').setAttribute('aria-pressed', varianteElegida === 'tres-fichas' ? 'true' : 'false');
    var a = window.Ajustes.obtener();
    $('detalleMaquina').textContent =
      t('variante.' + (varianteElegida === 'tres-fichas' ? 'tresFichas' : 'clasico')) +
      ' · ' + t('dificultad.' + a.dificultad);
  }

  // --- Pantalla Diseño: tema y avatar en UN solo sitio ---
  function pintarDiseno() {
    var ajustes = window.Ajustes.obtener();
    var listaTemas = $('listaTemas');
    if (!listaTemas) return;
    while (listaTemas.firstChild) {
      listaTemas.removeChild(listaTemas.firstChild);
    }
    window.Temas.LISTA.forEach(function (tema) {
      var boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'tema-opcion';
      boton.setAttribute('data-tema-opcion', tema.id);
      boton.setAttribute('aria-pressed',
        ajustes.tema === tema.id ? 'true' : 'false');
      var simbolo = document.createElement('span');
      simbolo.className = 'tema-simbolo';
      simbolo.setAttribute('aria-hidden', 'true');
      simbolo.textContent = tema.simbolo;
      boton.appendChild(simbolo);
      var nombre = document.createElement('span');
      nombre.textContent = (ajustes.tema === tema.id ? '✓ ' : '') +
        t('tema.' + tema.id);
      boton.appendChild(nombre);
      boton.onclick = function () { elegirTema(tema.id); };
      listaTemas.appendChild(boton);
    });

    var listaAvatares = $('listaAvatares');
    while (listaAvatares.firstChild) {
      listaAvatares.removeChild(listaAvatares.firstChild);
    }
    window.Temas.temaPorId(ajustes.tema).avatares.forEach(
      function (opcion) {
        var avatar = window.Temas.avatarPorId(opcion.id);
        var boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'avatar-opcion';
        boton.setAttribute('data-avatar-opcion', opcion.id);
        boton.setAttribute('aria-pressed',
          ajustes.avatar === opcion.id ? 'true' : 'false');
        boton.setAttribute('aria-label', t(opcion.nombre));
        var imagen = window.Temas.imagenAvatar(avatar);
        if (imagen) {
          var img = document.createElement('img');
          img.src = imagen;
          img.alt = '';
          boton.appendChild(img);
        } else {
          var simbolo = document.createElement('span');
          simbolo.className = 'avatar-simbolo';
          simbolo.setAttribute('aria-hidden', 'true');
          simbolo.textContent = opcion.simbolo ||
            window.Temas.temaPorId(ajustes.tema).simbolo;
          boton.appendChild(simbolo);
        }
        var nombre = document.createElement('span');
        nombre.textContent =
          (ajustes.avatar === opcion.id ? '✓ ' : '') +
          t(opcion.nombre);
        boton.appendChild(nombre);
        boton.onclick = function () { elegirAvatar(opcion.id); };
        listaAvatares.appendChild(boton);
      });
  }

  function elegirTema(tema) {
    cambiarAjuste('tema', tema);
    $('anunciosDiseno').textContent =
      t('diseno.temaElegido', { tema: t('tema.' + tema) });
    // Al elegirlo suena su sonido (cuando su arte llega);
    // si no se pudo descargar, se avisa sin conexión.
    window.Temas.cargar(tema).then(function (ok) {
      if (window.Ajustes.obtener().tema !== tema) return;
      if (ok) window.Sonidos.sonidoTema();
      else $('anunciosDiseno').textContent = t('diseno.sinConexion');
    });
  }

  function elegirAvatar(avatarId) {
    cambiarAjuste('avatar', avatarId);
    var avatar = window.Temas.avatarPorId(avatarId);
    $('anunciosDiseno').textContent = t('diseno.avatarElegido',
      { avatar: t(avatar.nombre) });
  }

  // Ayuda para daltonismo: solo cambia cómo se ve (símbolos y
  // bordes además de color), así que se puede tocar siempre,
  // también en mitad de partida.
  function aplicarDaltonismo(activa) {
    document.documentElement.setAttribute(
      'data-daltonismo', activa ? 'si' : 'no');
  }

  // --- Todos los textos, desde el idioma elegido ---
  function pintarTextos() {
    document.title = t('juego.titulo');
    if ($('metaDescripcion')) {
      $('metaDescripcion').setAttribute('content', t('juego.descripcion'));
    }
    if ($('metaTituloApp')) {
      $('metaTituloApp').setAttribute('content', t('juego.titulo'));
    }

    // Menú, Práctica, ajustes, botones, opciones de los
    // desplegables… todo lo que lleva data-i18n en index.html.
    window.Idiomas.aplicar(document);

    // «Cómo se juega»: una frase por línea, del archivo de
    // idioma (comoSeJuega.linea1, linea2…). Se para en la
    // primera que no exista, así cada juego pone las suyas.
    var lista = $('listaComoSeJuega');
    while (lista.firstChild) lista.removeChild(lista.firstChild);
    for (var i = 1; i <= 50; i++) {
      var clave = 'comoSeJuega.linea' + i;
      var frase = t(clave);
      if (frase === clave) break; // ya no hay más líneas
      var li = document.createElement('li');
      li.textContent = frase;
      lista.appendChild(li);
    }

    // Diseño y avatar también se repintan en el idioma nuevo
    pintarDiseno();
    pintarAvatares();
    pintarModoElegido();

    // Botones de situaciones: número y título en el idioma
    botonesSituaciones.forEach(function (boton, indice) {
      boton.textContent = t('situaciones.boton', {
        numero: indice + 1,
        titulo: window.Practica.tituloSituacion(indice)
      });
    });

    if (enPartida) {
      // La partida o la práctica en curso también se repinta
      // en el idioma nuevo, sin perder su estado. (Esto
      // corrige además lo que aplicar() haya dejado con su
      // texto de arranque: modo, marcador, turno, botones
      // dinámicos y nombres de casilla para el lector.)
      if (enPractica) window.Practica.repintar();
      else window.Juego.repintar();
    } else {
      // Sin partida, las casillas quedan nombradas como
      // vacías en el idioma elegido.
      for (var j = 0; j < 9; j++) {
        $('casilla' + j).setAttribute('aria-label',
          t('casilla.ariaVacia',
            { nombre: window.LogicaTresEnRaya.nombreCasilla(j) }));
      }
    }
  }

  // --- Ajustes en pantalla: la pantalla refleja lo que dice
  // Ajustes (la única fuente), nunca al revés.
  function pintarAjustes() {
    var a = window.Ajustes.obtener();
    $('ajIdioma').value = a.idioma;
    $('ajSonido').checked = a.sonido;
    $('ajMusica').checked = a.musica;
    $('ajDaltonismo').checked = a.daltonismo;
    $('ajVolumen').value = Math.round(a.volumen * 100);
    $('ajVolumenMusica').value = Math.round(a.volumenMusica * 100);
    $('menuDificultad').value = a.dificultad;

    // Las reglas se bloquean durante toda la partida (también
    // entre rondas, hasta salir); la comodidad —idioma, tema,
    // sonido, volumen y ayuda para daltonismo— se puede tocar
    // siempre, también en mitad de partida.
    $('ajIdioma').disabled = false;
    $('ajSonido').disabled = false;
    $('ajMusica').disabled = false;
    $('ajDaltonismo').disabled = false;
    $('ajVolumen').disabled = false;
    $('ajVolumenMusica').disabled = false;
    if ($('ajPantallaCompleta')) {
      $('ajPantallaCompleta').checked = !!a.pantallaCompleta;
      $('ajPantallaCompleta').disabled = false;
    }
    if ($('ajVolumenValor')) $('ajVolumenValor').textContent = Math.round(a.volumen * 100) + '%';
    if ($('ajVolumenMusicaValor')) $('ajVolumenMusicaValor').textContent = Math.round(a.volumenMusica * 100) + '%';
    if ($('dificultadActualTexto')) $('dificultadActualTexto').textContent =
      t('ajustes.dificultadActual', { dificultad: t('dificultad.' + a.dificultad) });
    pintarModoElegido();
    $('menuDificultad').disabled = partidaEnCurso;
    $('notaBloqueo').textContent = partidaEnCurso
      ? t('ajustes.notaBloqueo')
      : '';
  }

  function cambiarAjuste(clave, valor) {
    var resultado = window.Ajustes.cambiar(clave, valor, partidaEnCurso);
    if (resultado.ok && clave === 'idioma') {
      // Cambiar de idioma repinta todo al momento, también
      // en partida. Lo que aún no esté traducido sale en
      // español (caída al español del motor de idiomas).
      window.Idiomas.cambiar(valor);
      pintarTextos();
    }
    if (resultado.ok && clave === 'tema') {
      aplicarTema(valor, true);
      pintarDiseno();
    }
    if (resultado.ok && clave === 'avatar') {
      pintarAvatares();
      pintarDiseno();
    }
    if (resultado.ok && clave === 'daltonismo') aplicarDaltonismo(valor);
    if (resultado.ok && clave === 'pantallaCompleta') aplicarPantallaCompleta(valor);
    if (resultado.ok && clave === 'sonido' && valor) window.Sonidos.clic();
    if (resultado.ok && (clave === 'sonido' || clave === 'musica' ||
        clave === 'volumenMusica')) {
      window.Sonidos.actualizarMusica();
    }
    pintarAjustes(); // si no se pudo, la pantalla vuelve a lo guardado
  }

  function aplicarPantallaCompleta(activa) {
    try {
      if (activa && document.documentElement.requestFullscreen &&
          !document.fullscreenElement) {
        var pr = document.documentElement.requestFullscreen();
        if (pr && pr.catch) pr.catch(function () {});
      } else if (!activa && document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen();
      }
    } catch (e) {}
  }

  // --- Partida ---
  function partidaGuardada() {
    try { return JSON.parse(window.localStorage.getItem('tres-en-raya-partida-v1')); }
    catch (e) { return null; }
  }
  function pintarContinuar() {
    var g = partidaGuardada();
    $('btnContinuar').classList.toggle('oculta', !g);
  }
  function empezarPartida(modo, guardada) {
    partidaEnCurso = true;
    enPartida = true;
    enPractica = false;
    window.Pantallas.reiniciarCarteles();
    window.Pantallas.mostrar('pantallaJuego');
    pintarAjustes();

    var ajustes = window.Ajustes.obtener();
    if (guardada) ajustes.dificultad = guardada.dificultad;
    window.Juego.iniciar(modo, ajustes, {
      fin: function (titulo, texto) {
        // Fin de RONDA, no de partida: la dificultad sigue
        // bloqueada entre rondas y solo se desbloquea al salir.
        pintarAjustes();
        rondasTerminadas++;
        window.Pantallas.cartelUnaVez(
          'fin-ronda-' + rondasTerminadas, titulo, texto);
      },
      // Cada ronda nueva confirma el bloqueo (ya venía de
      // empezar la partida): la dificultad elegida al empezar
      // manda en todas las rondas de la serie.
      nuevaRonda: function () {
        partidaEnCurso = true;
        pintarAjustes();
      },
      salir: salirAlMenu
    }, { variante: guardada ? guardada.variante : varianteElegida,
         guardada: guardada || null });
  }

  // --- Práctica: mismo tablero, marcador aparte ---
  function empezarPractica(tipo, opciones) {
    enPartida = true;
    enPractica = true;
    // En «Jugar con ayuda» la dificultad queda bloqueada
    // durante toda la sesión (también entre rondas y al
    // reiniciar una ronda), hasta salir. Ver una partida o
    // resolver situaciones no usa esa dificultad: no bloquea.
    partidaEnCurso = tipo === 'ayuda';
    window.Pantallas.reiniciarCarteles();
    window.Pantallas.mostrar('pantallaJuego');
    pintarAjustes();

    window.Practica.iniciar(tipo, window.Ajustes.obtener(), {
      nuevaRonda: function () {
        partidaEnCurso = true;
        pintarAjustes();
      },
      salir: salirAlMenu
    }, opciones || {});
  }

  function salirAlMenu() {
    window.Juego.detener();
    if (window.Practica) window.Practica.detener();
    partidaEnCurso = false;
    enPartida = false;
    pintarAjustes();
    // Desde Práctica se vuelve a su apartado, no al menú
    pintarContinuar();
    window.Pantallas.mostrar(enPractica ? 'pantallaPractica' : 'pantallaMenu');
    enPractica = false;
  }

  // --- Arranque ---
  function arrancar() {
    // Primero los ajustes: de ahí sale el idioma (guardado, o
    // detectado del teléfono la primera vez), el tema y la
    // ayuda para daltonismo.
    var ajustes = window.Ajustes.cargar();
    window.Idiomas.cambiar(ajustes.idioma);
    window.Idiomas.rellenarSelector($('ajIdioma'));
    aplicarTema(ajustes.tema);
    aplicarDaltonismo(ajustes.daltonismo);
    pintarAjustes();
    window.Pantallas.mostrar('pantallaMenu');

    // Botones del menú
    $('btnJugarMaquina').onclick = function () { empezarPartida('maquina'); };
    $('btnContinuar').onclick = function () {
      var g = partidaGuardada(); if (g) empezarPartida(g.modo, g);
    };
    $('btnJugarLocal').onclick = function () { empezarPartida('local'); };
    $('btnPractica').onclick = function () {
      window.Pantallas.mostrar('pantallaPractica');
    };
    $('btnVolverPractica').onclick = function () {
      window.Pantallas.mostrar('pantallaMenu');
    };
    $('btnPracticaVer').onclick = function () {
      window.Pantallas.mostrar('pantallaPracticaVer');
    };
    $('btnVolverPracticaVer').onclick = function () {
      window.Pantallas.mostrar('pantallaPractica');
    };
    $('btnEmpezarVer').onclick = function () {
      empezarPractica('ver', {
        empieza: $('verEmpieza').value,
        casillaInicial: parseInt($('verCasillaInicial').value, 10)
      });
    };
    $('btnPracticaAyuda').onclick = function () {
      empezarPractica('ayuda', {});
    };
    $('btnPracticaSituaciones').onclick = function () {
      window.Pantallas.mostrar('pantallaSituaciones');
    };
    $('btnVolverSituaciones').onclick = function () {
      window.Pantallas.mostrar('pantallaPractica');
    };
    // Lista de situaciones: un botón por posición preparada
    // (su texto lo pone pintarTextos, en el idioma elegido)
    var listaSituaciones = $('listaSituaciones');
    window.Practica.SITUACIONES.forEach(function (situacion, indice) {
      var boton = document.createElement('button');
      boton.className = 'boton';
      boton.onclick = function () {
        empezarPractica('situacion', { indice: indice });
      };
      botonesSituaciones.push(boton);
      listaSituaciones.appendChild(boton);
    });
    // El botón online queda bloqueado «Próximamente» hasta que
    // se prepare de verdad (servidor, cuentas: decisiones
    // tuyas); al tocarlo explica por qué, como en el dominó.
    $('btnJugarOnline').onclick = function () {
      window.Sonidos.bloqueado();
      window.Pantallas.mostrarCartel(t('menu.jugarOnline'),
        t('menu.onlineExplicacion'));
    };
    $('btnModoClasico').onclick = function () {
      varianteElegida = 'clasico'; window.Sonidos.clic(); pintarModoElegido();
    };
    $('btnModoTres').onclick = function () {
      varianteElegida = 'tres-fichas'; window.Sonidos.clic(); pintarModoElegido();
    };
    $('navInicio').onclick = function () { window.Pantallas.mostrar('pantallaMenu'); };
    $('navDiseno').onclick = function () { abrirDiseno('pantallaMenu'); };
    $('navProximamente').onclick = function () { window.Pantallas.mostrar('pantallaProximamente'); };
    // Diseño: un solo sitio para tema y avatar. Se llega
    // desde el menú o desde Ajustes (también en partida) y
    // se vuelve a donde estabas.
    function abrirDiseno(origen) {
      origenDiseno = origen;
      pintarDiseno();
      window.Pantallas.mostrar('pantallaDiseno');
    }
    // Tocar tu avatar en el menú: suena el sonido del tema
    $('btnAvatarMenu').onclick = function () {
      window.Sonidos.sonidoTema();
      window.Temas.celebrar(window.Ajustes.obtener().tema);
    };
    $('btnAjustes').onclick = function () { window.Pantallas.mostrar('pantallaAjustes'); };
    $('btnComoSeJuega').onclick = function () { window.Pantallas.mostrar('pantallaComoSeJuega'); };
    $('btnAjustesPartida').onclick = function () { window.Pantallas.mostrar('pantallaAjustes'); };
    $('btnVolverAjustes').onclick = function () {
      // Si venías de la partida, vuelves a ella sin perderla.
      window.Pantallas.mostrar(enPartida ? 'pantallaJuego' : 'pantallaMenu');
    };
    $('btnVolverComoSeJuega').onclick = function () { window.Pantallas.mostrar('pantallaMenu'); };
    $('btnSalirPartida').onclick = salirAlMenu;
    $('btnCerrarCartel').onclick = function () { window.Pantallas.cerrarCartel(); };

    // Ajustes: cada control escribe pasando por Ajustes
    $('ajIdioma').onchange = function () { cambiarAjuste('idioma', this.value); };
    $('ajSonido').onchange = function () { cambiarAjuste('sonido', this.checked); };
    $('ajMusica').onchange = function () { cambiarAjuste('musica', this.checked); };
    $('ajDaltonismo').onchange = function () { cambiarAjuste('daltonismo', this.checked); };
    $('ajVolumen').oninput = function () {
      $('ajVolumenValor').textContent = this.value + '%';
    };
    $('ajVolumen').onchange = function () {
      cambiarAjuste('volumen', this.value / 100);
      window.Sonidos.clic(); // sonido de prueba al soltar
    };
    $('ajVolumenMusica').oninput = function () {
      $('ajVolumenMusicaValor').textContent = this.value + '%';
      cambiarAjuste('volumenMusica', this.value / 100);
    };
    $('ajPantallaCompleta').onchange = function () {
      cambiarAjuste('pantallaCompleta', this.checked);
    };
    $('btnBorrarEstadisticas').onclick = function () {
      try { window.localStorage.removeItem('tres-en-raya-stats-v1'); } catch (e) {}
      $('anunciosAjustes').textContent = t('ajustes.estadisticasBorradas');
      window.Sonidos.deshacer();
    };
    $('ajVolumenMusica').onchange = function () {
      cambiarAjuste('volumenMusica', this.value / 100);
    };
    $('menuDificultad').onchange = function () { cambiarAjuste('dificultad', this.value); };

    // Todos los textos, en el idioma que toque
    pintarTextos();
    pintarAjustes();
    pintarContinuar();
    pintarAvatares();
  }

  // --- Guardián toque/scroll (patrón de tus juegos) ---
  // En tarjetas con scroll, empezar a arrastrar en vertical
  // desde un botón (también uno bloqueado) hace scroll y NO
  // dispara el botón; un toque quieto sí actúa o explica.
  // Se decide al soltar: si el dedo se movió más de 10 px,
  // el clic que viene detrás se cancela.
  var toqueInicio = null;
  var toqueEsScroll = false;
  document.addEventListener('pointerdown', function (evento) {
    var boton = evento.target && evento.target.closest
      ? evento.target.closest('.tarjeta button, .barra-inferior button') : null;
    toqueInicio = boton
      ? { x: evento.clientX, y: evento.clientY } : null;
    toqueEsScroll = false;
    // Primer toque: si la música venía encendida de antes,
    // ahora el navegador ya deja sonar.
    window.Sonidos.actualizarMusica();
    if (window.Ajustes.obtener().pantallaCompleta) aplicarPantallaCompleta(true);
  }, true);
  document.addEventListener('pointermove', function (evento) {
    if (!toqueInicio) return;
    if (Math.abs(evento.clientY - toqueInicio.y) > 10 ||
        Math.abs(evento.clientX - toqueInicio.x) > 10) {
      toqueEsScroll = true;
    }
  }, true);
  document.addEventListener('click', function (evento) {
    if (toqueEsScroll && evento.target && evento.target.closest &&
        evento.target.closest('.tarjeta button, .barra-inferior button')) {
      evento.preventDefault();
      evento.stopPropagation();
    }
    toqueInicio = null;
    toqueEsScroll = false;
  }, true);

  // Service worker: guarda el juego en el teléfono para poder
  // jugar sin conexión. Solo funciona servido por http(s),
  // no abriendo el archivo suelto; por eso va con su if.
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./service-worker.js',
        { updateViaCache: 'none' }).catch(function () {
        // Sin service worker el juego funciona igual, solo
        // que necesitará conexión. Nunca debe romper el arranque.
      });
    });
  }

  document.addEventListener('DOMContentLoaded', arrancar);
})();
