# Tres en raya

Juego de tres en raya completo, hecho sobre la **base común** de la
tanda 6 (`06-base-comun/plantilla-juego`): menú, ajustes guardados,
temas, sonidos sin archivos, carteles que salen una sola vez,
manifest y service worker para jugar sin conexión, y diseño que
encaja en el teléfono en vertical y en horizontal.

## Qué trae

- **Contra la máquina** con tres niveles:
  - *Fácil*: juega casi al azar y comete errores (a veces ni gana
    teniendo la jugada, ni bloquea la tuya).
  - *Medio*: aprovecha si puede ganar y bloquea si vas a ganar tú;
    prefiere el centro y las esquinas. No ve la doble amenaza, así
    que se le puede ganar pensando un poco.
  - *Difícil*: piensa todas las jugadas posibles (minimax) y **no
    pierde nunca**; contra ella lo mejor es empatar.
- **1 contra 1 local** en el mismo teléfono (Jugador 1 con X,
  Jugador 2 con O).
- **Online bloqueado «Próximamente»**, como en tus otros juegos,
  hasta prepararlo de verdad (servidor y cuentas son decisiones
  tuyas).
- **🎓 Práctica**, un cuarto modo para aprender, con marcador
  propio que no se mezcla con el de las partidas normales:
  - *Ver una partida*: eliges quién empieza y, si quieres, la
    casilla inicial; dos máquinas juegan la partida entera
    jugada a jugada, con pausa, paso a paso y velocidad, y una
    frase corta cuenta lo que pasa («La X bloquea la amenaza
    de la O», «La O evita la horquilla…»). Si tu teléfono pide
    «menos movimiento», empieza en pausa.
  - *Jugar con ayuda*: contra la máquina, con la dificultad que
    elijas. En tu turno, «★ Sugiéreme» marca la mejor casilla y
    «¿Por qué?» además lo explica en palabras sencillas. Juegues
    lo que juegues, después te dice si era buena jugada, cuál
    era mejor y por qué.
  - *Situaciones para practicar*: siete posiciones preparadas
    (ganar ya, bloquear la amenaza, responder a una esquina o
    al centro, evitar la horquilla, crear dos amenazas, bloquear
    y contraatacar) que resuelves con una jugada; si fallas, la
    mejor casilla se marca con ★ y se explica. Solo el primer
    intento de cada situación cuenta en su marcador.
- **Marcador** de victorias y empates que suma ronda a ronda.
  Quien abre alterna en cada ronda, porque abrir da ventaja.
- **Línea ganadora señalada** en el tablero y cartel de fin una
  sola vez por ronda.
- **Temas y avatar (Diseño)**: Clásico, Zoo, Navidad (gratis, sin
  código oculto), Rock de los 90 y Coches clásicos, como en el
  dominó, elegidos en un solo sitio («Diseño»). Tu avatar se ve en
  el menú y en tu caja del marcador. El arte y el sonido de cada
  tema se descargan solo al elegirlo (carga perezosa) y quedan
  guardados sin conexión; la decoración va por debajo sin encoger
  tarjeta ni tablero y las X/O se quedan legibles. Música de fondo
  por tema, apagada de fábrica, volúmenes separados música/efectos.
- **Ajustes guardados**: idioma, tema, avatar, sonidos, música,
  volúmenes, ayuda para daltonismo y dificultad. La dificultad elegida al empezar manda
  en todas las rondas de la partida (también en «Jugar con ayuda»):
  queda bloqueada en Ajustes, también entre rondas, hasta salir, con
  su explicación en los seis idiomas. La comodidad —idioma, tema,
  sonido, volumen, ayuda para daltonismo y velocidad de «Ver una
  partida»— se puede cambiar siempre, también en mitad de partida
  (botón «Ajustes» en la partida), sin perder el estado ni el marcador.
- **Idiomas**: todos los textos viven en `src/idiomas/` (español,
  inglés, francés, rumano, portugués e italiano), como en el
  dominó y la base común. El español está completo; los demás
  están preparados y, mientras no se rellenen, sus textos salen
  en español (caída al español), salvo la explicación del bloqueo
  de la dificultad, ya traducida a los seis idiomas.
  La primera vez se detecta el idioma del teléfono y el elegido
  en Ajustes queda guardado.
- **Accesibilidad**, como en el resto de tus juegos: nada se
  distingue solo por color (la línea ganadora lleva ✓ y marco
  grueso siempre, la casilla sugerida ★ y marco discontinuo, el
  turno símbolo ✕/○ y caja del marcador señalada); ayuda para
  daltonismo guardada y cambiable en mitad de partida (borde
  continuo para X y discontinuo para O, también en la caja del
  turno); casillas con nombre en palabras para lector de
  pantalla («Casilla central, X»), anuncios de cada jugada y del
  resultado, carteles con foco en su botón, foco visible y
  respeto a «menos movimiento» del teléfono (en Práctica, «Ver
  una partida» empieza en pausa).

## Cómo está hecho (para aprender)

```
tres-en-raya/
├── index.html            Las pantallas y el tablero de 9 casillas.
├── manifest.json         La ficha para instalarlo en el teléfono.
├── service-worker.js     La copia para jugar sin conexión.
├── icons/                Iconos SVG propios (rejilla con X y O).
└── src/
    ├── css/
    │   ├── base.css      De la base común: menú y temas.
    │   └── juego.css     El tablero, el marcador y la línea ganadora.
    ├── idiomas/          Los textos, un archivo por idioma:
    │                     es.js (completo), en.js, fr.js, ro.js,
    │                     pt.js e it.js (preparados, caída al español).
    └── js/
        ├── config.js     Identidad y reglas como configuración.
        ├── idiomas.js    El motor de idiomas, de la base común.
        ├── logica.js     ⭐ Las reglas puras, sin pantalla.
        ├── juego.js      Turnos, marcador y toques en pantalla.
        ├── practica.js   El apartado Práctica.
        ├── ajustes.js    De la base común (+ daltonismo).
        ├── sonidos.js    De la base común.
        ├── pantallas.js  De la base común.
        └── app.js        De la base común, con ajustes (abajo).
```

La idea clave: **las reglas están separadas de la pantalla**
(`logica.js` no sabe nada de botones) y sus valores (preferencia
de casillas, cómo juega cada nivel, velocidades de Práctica)
están como configuración en `config.js`. Gracias a eso se pueden
probar solas miles de veces sin abrir el juego: las pruebas de la
tanda (`../pruebas.mjs`) comprueban las 8 líneas ganadoras, el
empate, que el nivel medio bloquea y aprovecha, que el fácil comete
errores, que el difícil no pierde en ninguna partida posible, y
que el idioma se detecta, se guarda y se puede cambiar en mitad
de partida y de Práctica sin perder el estado.

Los cambios en archivos de la base están en `app.js` (abajo) y el
apartado Práctica vive en su propio archivo, `practica.js`, que
reutiliza el mismo tablero sin tocar el marcador normal.

El cambio principal en un archivo de la base está en `app.js`: como una
partida es una serie de rondas, el cartel de fin sale una vez **por
ronda** (clave con número de ronda), pero el bloqueo de la dificultad
es **por partida**: empieza al entrar, sigue entre rondas y solo se
levanta al salir. La dificultad se captura una sola vez al empezar
(en `juego.js` y en «Jugar con ayuda» de `practica.js`), así el
marcador de la serie siempre es de una sola dificultad.

## Probarlo en local

```
cd tres-en-raya
python3 -m http.server 8000
```

y abrir `http://localhost:8000` en el navegador. (El service worker
solo funciona servido por http, no abriendo el archivo suelto.)

## Pendiente conocido

- El icono de iPhone (`apple-touch-icon`) tiene que ser PNG; se
  añadirá cuando haya una vía de subida binaria, igual que en el
  dominó. Para Play Store también hará falta un PNG de 512.
- El marcador vive mientras estás en la partida: salir al menú y
  volver a entrar empieza un marcador nuevo. Guardarlo entre
  visitas se puede añadir si lo quieres.

## Versión visible y memoria sin conexión

En la esquina inferior derecha se ve en pequeño la versión
que se está jugando, también con lector de
pantalla («Versión» y su número). El número vive en un único sitio,
`src/js/version.js`: de ahí salen el indicador y el nombre de
la caché sin conexión. Para publicar cualquier arreglo
futuro basta subir ese número; no hay que tocar el indicador
ni la caché a mano.

## Cómo se numeran las versiones

Este juego usa el sistema de versiones de tres números, como los
programas serios. La versión se ve en pequeño en la esquina inferior
derecha de la pantalla y su única fuente es `src/js/version.js`.

- **0.x.y** — antes de la primera publicación pública: el juego se
  está preparando y probando.
- **1.0.0** — la primera publicación pública (en itch.io).
- **1.1.0** — funciones nuevas: sube el número del medio.
- **1.1.1** — correcciones de fallos: sube el último número.
- **2.0.0** — cambios grandes que rompen lo anterior: sube el
  primer número.

El historial de qué lleva cada versión está en
[CHANGELOG.md](CHANGELOG.md). Aparte va un contador interno e
invisible (`CACHE_BUILD` en `version.js`) que solo renueva la
memoria sin conexión en cada subida, para que el teléfono descargue
siempre el juego nuevo entero.

> **Cambio de numeración (29 de diciembre de 2026):** hasta ahora contábamos las subidas de prueba y este juego iba por la «v4» interna. Desde hoy se usa el sistema serio de tres números y esa misma versión se ve como **0.4.0**. Es solo un cambio de nombre de la versión: no cambia cómo se juega.
