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
- **Ajustes guardados**: tema, sonidos, volumen, ayuda para
  daltonismo y dificultad. La dificultad se bloquea durante cada
  ronda; el sonido, el tema y la ayuda para daltonismo se pueden
  cambiar siempre, también en mitad de partida (botón «Ajustes» en
  la partida).
- **Accesibilidad**, como en el resto de tus juegos: ayuda para
  daltonismo (símbolos y bordes además de color: ✓ en la línea
  ganadora, borde continuo para X y discontinuo para O, turno con
  símbolo ✕/○ y caja del marcador señalada), casillas con nombre
  en palabras para lector de pantalla («Casilla central, X»),
  anuncios de cada jugada y del resultado, foco visible y respeto
  a «menos movimiento» del teléfono.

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
    └── js/
        ├── config.js     Nombre del juego y «Cómo se juega».
        ├── logica.js     ⭐ Las reglas puras, sin pantalla.
        ├── juego.js      Turnos, marcador y toques en pantalla.
        ├── ajustes.js    De la base común.
        ├── sonidos.js    De la base común.
        ├── pantallas.js  De la base común.
        └── app.js        De la base común, con un ajuste (abajo).
```

La idea clave: **las reglas están separadas de la pantalla**
(`logica.js` no sabe nada de botones). Gracias a eso se pueden
probar solas miles de veces sin abrir el juego: las pruebas de la
tanda (`../pruebas.mjs`) comprueban las 8 líneas ganadoras, el
empate, que el nivel medio bloquea y aprovecha, que el fácil comete
errores y que el difícil no pierde en ninguna partida posible.

Los cambios en archivos de la base están en `app.js` (abajo) y el
apartado Práctica vive en su propio archivo, `practica.js`, que
reutiliza el mismo tablero sin tocar el marcador normal.

El cambio principal en un archivo de la base está en `app.js`: como una
partida es una serie de rondas, el cartel de fin sale una vez **por
ronda** (clave con número de ronda) y la dificultad se vuelve a
bloquear al empezar cada ronda (`avisos.nuevaRonda`). Sin eso, la
segunda ronda habría quedado con la dificultad desbloqueada: el
estado tiene que decir la verdad siempre.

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
