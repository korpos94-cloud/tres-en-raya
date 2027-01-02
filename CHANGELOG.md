# Historial de versiones — Tres en raya

## Cómo se numeran

Sistema de tres números, como los programas serios:

- **0.x.y** — antes de la primera publicación pública: el juego se
  está preparando y probando.
- **1.0.0** — la primera publicación pública (en itch.io).
- **1.1.0** — funciones nuevas: sube el número del medio.
- **1.1.1** — correcciones de fallos: sube el último número.
- **2.0.0** — cambios grandes que rompen lo anterior: sube el
  primer número.

La versión visible sale de `src/js/version.js` y se ve en pequeño en
la esquina inferior derecha. El contador interno de caché de ese
mismo archivo no es la versión: solo renueva la copia sin conexión
en cada subida.

## Versiones

### 0.8.0 — 2 de enero de 2027 (candidata local, sin publicar)

Arreglo del modo «3 fichas»: al tocar una ficha propia para
moverla no quedaba seleccionada (el pointerdown la elegía y
el clic de detrás la soltaba), así que no se podía cambiar
de ficha ni tocar el destino; y arrastrar tampoco funcionaba
en el teléfono porque el navegador se quedaba el gesto para
hacer scroll y lo cancelaba. Ahora tocar selecciona, tocar
otra ficha cambia la selección, tocar la misma la suelta,
tocar un destino válido mueve y tocar uno que no vale avisa
(«Esa casilla no vale para esta ficha…», en los seis idiomas)
sin perder la selección; arrastrar también mueve, con los
destinos señalados mientras se arrastra. Si la ficha elegida
no puede moverse, se avisa. Además, «Deshacer» ya no actúa
con la ronda terminada (el marcador y las estadísticas ya
habían sumado). En horizontal el marcador ya no se corta.
Y los seis idiomas quedan completos (271 claves cada uno;
antes solo el español lo estaba y el resto caía al español
en 185 textos): Tic-tac-toe, Morpion, X și O, Jogo do galo
y Tris, cada uno con su nombre de siempre. Efectos de
sonido reales CC0 de Kenney para las acciones comunes
(poner X/O, seleccionar, mover, bloqueado, ganar, perder,
empate, clic, acierto, pista y deshacer), normalizados a
pico ≈ −14 dBFS y retirables uno a uno desde
`src/js/recursos.js` (null = vuelve el sintetizado;
licencias en `LICENCIAS.md`); el sonido de cada tema sigue
mandando en la celebración. Falta el oído de Petru en su
teléfono.

### 0.7.1 — 1 de enero de 2027 (candidata local, sin publicar)

Herramienta de desarrollo temporal: botón circular
discreto «Buscar versión nueva» junto al avatar de la
pantalla principal y, en Ajustes, apartado
«Desarrollador» con la versión actual y el mismo botón
con texto. Al tocarlo pide confirmación explicando
que la partida guardada, los ajustes y las estadísticas se
conservan; si aceptas, pide al service worker que se
actualice, borra la copia sin conexión de este juego
(solo sus cachés «tres-en-raya-…» en este origen, sin
tocar las de otros juegos ni el guardado), desregistra el
service worker y recarga con marca en la dirección para
descargar la versión más nueva. Textos en los seis
idiomas. Es un módulo único y retirable
(`src/js/desarrollador.js` + el botón del menú + un
bloque en Ajustes): cómo quitarlo, en el README.
(Corrección dentro de la misma 0.7.1, sin publicar: el
botón se añadió también a la pantalla principal, junto
al avatar, sin encoger menú ni tablero.)

### 0.7.0 — 1 de enero de 2027 (candidata local, sin publicar)

Pulido completo: barra inferior Diseño · Inicio ·
Próximamente (online bloqueado y explicado allí), menú que
cabe sin scroll en vertical y horizontal, y los dos modos
—Clásico y 3 fichas— visibles en Inicio y jugables contra
la máquina y 1 contra 1. Dificultad en un solo sitio,
Ajustes por categorías con volúmenes en % y sonido de
prueba, pantalla completa opcional apagada de fábrica y
borrado de estadísticas. Sin «Empates» en 3 fichas.
Animaciones de colocación y deslizamiento, línea ganadora
trazada, celebración del tema al ganar y al tocar el
avatar, X/O con estilo por tema y tablero con líneas.
Sonidos distintos por acción y música también en Clásico.
En 3 fichas: destinos grandes, líneas de vecindad y
arrastrar la ficha además de tocar. Avatares grandes, rival
con avatar, quién abre señalado, pista y deshacer en
partida normal.

### 0.6.0 — 1 de enero de 2027 (candidata local, sin publicar)

Temas como en el dominó, en la pantalla «Diseño» (un solo
sitio): Clásico, Zoo, Navidad (gratis aquí, sin código
oculto), Rock de los 90 y Coches clásicos, con avatar
elegible (elefante, Papá Noel, muñeco de nieve, guitarra,
mano rockera, volante…) que se ve en el menú y en tu caja
del marcador y queda guardado. La decoración va por debajo
de tarjeta y tablero, sin encogerlos, y las X y O se quedan
siempre legibles. El arte y el sonido de cada tema (trompeta
del elefante, «ho ho ho», riff, bocina) se descargan solo al
elegir el tema y quedan guardados para jugar sin conexión;
sin conexión y sin haberlo abierto, el tema se ve con sus
colores y sin dibujos. Música de fondo por tema, apagada de
fábrica, con volúmenes separados para música y efectos.
Textos nuevos en los seis idiomas. El botón online bloqueado
ahora explica al tocarlo por qué está bloqueado.

> **Cambio de numeración (29 de diciembre de 2026):** hasta ahora contábamos las subidas de prueba y este juego iba por la «v4» interna. Desde hoy se usa el sistema serio de tres números y esa misma versión se ve como **0.4.0**. Es solo un cambio de nombre de la versión: no cambia cómo se juega.

### 0.5.0 — 1 de enero de 2027 (candidata local, sin publicar)

Nuevo modo «3 fichas», como en tablero físico: cada jugador tiene
3 fichas, se colocan por turnos y, si nadie hace línea, se mueve
una ficha propia a una casilla vacía vecina siguiendo las líneas
del tablero (diagonales solo por el centro). Sin empates: se sigue
hasta que alguien hace tres en raya, sin repetir posición ya vista
si hay otra jugada. Contra la máquina en tres dificultades y
1 contra 1 local; la Práctica sigue siendo del modo clásico.
Partida en curso guardada con «Continuar» en el menú y estadísticas
por modo. Textos nuevos en los seis idiomas.

### 0.4.1 — 29 de diciembre de 2026 (candidata local, sin publicar)

Corrección: la dificultad elegida al empezar una partida manda en
todas sus rondas. Ya no se desbloquea entre rondas (ni en «Jugar con
ayuda» ni al reiniciar una ronda de práctica): en Ajustes queda
bloqueada, con su explicación en los seis idiomas, hasta salir de la
partida. Idioma, tema, sonido, volumen, daltonismo y velocidad de
«Ver una partida» siguen cambiables en mitad de partida, sin tocar
el marcador ni lo guardado.

### 0.4.0 — 29 de diciembre de 2026

Primera versión con numeración seria. Antes se contaban las subidas
de prueba (la última fue la «v4»); esa misma versión pasa a
llamarse 0.4.0, sin cambiar cómo se juega. Incluye: Contra la máquina en tres dificultades, 1 contra 1 local y modo Práctica (ver una partida, jugar con ayuda y situaciones para practicar); accesibilidad e idiomas preparados como en los demás juegos.
