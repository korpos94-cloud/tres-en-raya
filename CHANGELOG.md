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

> **Cambio de numeración (29 de diciembre de 2026):** hasta ahora contábamos las subidas de prueba y este juego iba por la «v4» interna. Desde hoy se usa el sistema serio de tres números y esa misma versión se ve como **0.4.0**. Es solo un cambio de nombre de la versión: no cambia cómo se juega.

### 0.4.0 — 29 de diciembre de 2026

Primera versión con numeración seria. Antes se contaban las subidas
de prueba (la última fue la «v4»); esa misma versión pasa a
llamarse 0.4.0, sin cambiar cómo se juega. Incluye: Contra la máquina en tres dificultades, 1 contra 1 local y modo Práctica (ver una partida, jugar con ayuda y situaciones para practicar); accesibilidad e idiomas preparados como en los demás juegos.
