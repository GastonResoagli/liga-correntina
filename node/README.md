# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado (spec: `specs/partidos/`)

- `POST /partidos`: valida campos, goles enteros ≥ 0 y equipos existentes y distintos. Responde `201` con el `id` asignado, `400` si es inválido y `409` si el partido ya existe en esa fecha.
- `GET /equipos/{id}/partidos`: partidos del equipo como local o visitante, por fecha. `404` si el equipo no existe.
- Probar: `npm run dev`, hacer un POST a `/partidos` con un partido nuevo y después `GET /equipos/<local>/partidos`.
