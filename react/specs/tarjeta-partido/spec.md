# Tarjeta de resultado

**Módulo:** react
**Estado:** implementada

## Problema
Hoy la portada solo lista equipos. Se quiere ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones

- Tarjeta: nombre del local, marcador `2 - 1`, nombre del visitante (nombres de `equipos.json`).
- Ganador: nombre en negrita + etiqueta "Ganador" (no depende solo del color).
- Empate: nadie marcado; la tarjeta dice "Empate".
- No jugado (goles `null`): "vs" en lugar del marcador y "Pendiente"; nadie marcado.
- Supuesto: si un equipo no está en `equipos.json`, se muestra su id.
- En `App`: todas las tarjetas, en el orden del JSON, debajo de la lista de equipos.
- Aprobado: se toca también `App.tsx` (solo para mostrar las tarjetas) y hay un único E2E que cubre HU-1 y HU-2.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta | conocer los resultados |
| HU-2 | hincha | distinguir ganador, empate o pendiente | saber cómo salió cada partido de un vistazo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Camba Cuá FC 2 - 1 River | se muestra la tarjeta | se ven ambos nombres y el marcador `2 - 1` |
| CA-2 | HU-2 | un partido que ganó un equipo | se muestra la tarjeta | solo el ganador tiene la etiqueta "Ganador" y va en negrita |
| CA-3 | HU-2 | un empate 1 - 1 | se muestra la tarjeta | dice "Empate" y no hay "Ganador" |
| CA-4 | HU-2 | un partido con goles `null` | se muestra la tarjeta | dice "vs" y "Pendiente", sin "Ganador" |

## Fuera de alcance
- Agrupar o filtrar por fecha, mostrar la fecha, tabla de posiciones, estilos elaborados.
