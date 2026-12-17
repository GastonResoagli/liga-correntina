# Resultados y partidos de un equipo

**Módulo:** node
**Estado:** implementada

## Problema
Se quieren cargar resultados de partidos y consultar los partidos de un equipo (en memoria).

## Decisiones
- `POST /partidos`: obligatorios `fecha`, `local`, `visitante`, `golesLocal`, `golesVisitante`. Goles enteros ≥ 0.
- Equipos inexistentes o `local === visitante` → `400`. Duplicado (mismo `local`+`visitante`+`fecha`) → `409`.
- Éxito → `201` con el partido; `id` = máximo + 1 (se ignora el del body).
- `GET /equipos/{id}/partidos`: partidos como local o visitante, por `fecha` ascendente. Sin partidos → `[]`. Equipo inexistente → `404`.
- Errores: `{ "error": "..." }`.
- Supuestos: `fecha` entero ≥ 1. Los partidos de la fecha 3 sin goles se devuelven tal cual y, por ser duplicados, no se pueden cargar por POST.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | encargado de la liga | cargar el resultado de un partido | que quede registrado |
| HU-2 | hincha | ver los partidos de un equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido nuevo | hago `POST /partidos` | `201` con el partido y `id` asignado |
| CA-2 | HU-1 | un body inválido (falta campo, gol negativo, equipo inexistente, mismo equipo) o duplicado | hago `POST /partidos` | `400` (o `409` si es duplicado) con `error` |
| CA-3 | HU-2 | el equipo `mandiyu` | hago `GET /equipos/mandiyu/partidos` | `200` con sus partidos (ids 2, 5, 9) en orden de fecha |
| CA-4 | HU-2 | un equipo que no existe | hago `GET /equipos/xxx/partidos` | `404` con `error` |

## Fuera de alcance
- Editar o borrar partidos, persistencia, tabla de posiciones.
