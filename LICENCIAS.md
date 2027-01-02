# Licencias — Tres en raya

## Efectos de sonido comunes (0.8.0, tanda 3 del 2027-01-02)

Clips reales CC0 de Kenney (Kenney Vleugels, kenney.nl)
para las acciones comunes / tema clásico, procesados
(recorte de silencio, mono MP3, pico ≈ −14 dBFS) y
conectados como registro retirable en `src/js/recursos.js`:
poner una entrada a `null` y borrar su archivo devuelve el
sonido sintetizado de `sonidos.js` al instante. CC0 1.0:
uso personal y comercial permitido, crédito no obligatorio
(se registra por procedencia). Licencias de los packs
leídas el 2027-01-02 (`License.txt` de cada pack). Los
sonidos y la música propios de cada tema (zoo, navidad,
rock, coches) van en sus archivos de tema y no cambian.

| Archivo | Pack Kenney | Original |
|---|---|---|
| `src/recursos/comun/sonidos/poner-x.mp3` | Interface Sounds 1.0 | `pluck_002.ogg` |
| `src/recursos/comun/sonidos/poner-o.mp3` | Interface Sounds 1.0 | `pluck_001.ogg` |
| `src/recursos/comun/sonidos/seleccionar.mp3` | Interface Sounds 1.0 | `select_002.ogg` |
| `src/recursos/comun/sonidos/mover.mp3` | Interface Sounds 1.0 | `switch_001.ogg` |
| `src/recursos/comun/sonidos/bloqueado.mp3` | Interface Sounds 1.0 | `error_001.ogg` |
| `src/recursos/comun/sonidos/clic.mp3` | Interface Sounds 1.0 | `click_001.ogg` |
| `src/recursos/comun/sonidos/acierto.mp3` | Interface Sounds 1.0 | `confirmation_002.ogg` |
| `src/recursos/comun/sonidos/pista.mp3` | Interface Sounds 1.0 | `question_001.ogg` |
| `src/recursos/comun/sonidos/deshacer.mp3` | Interface Sounds 1.0 | `back_002.ogg` |
| `src/recursos/comun/sonidos/ganar.mp3` | Music Jingles | `jingles_STEEL02.ogg` |
| `src/recursos/comun/sonidos/perder.mp3` | Music Jingles | `jingles_STEEL01.ogg` |
| `src/recursos/comun/sonidos/empate.mp3` | Music Jingles | `jingles_PIZZI00.ogg` |

Fuentes: https://kenney.nl/assets/interface-sounds ·
https://kenney.nl/assets/music-jingles

Ganchos en `null`: `sonido-error` y `sonido-fin` de
Práctica y `musica-clasico` (sigue el arpegio sintetizado,
apagado de fábrica).
