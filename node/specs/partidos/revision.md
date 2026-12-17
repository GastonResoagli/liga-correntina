# Revisión: node/specs/partidos

Hecha por el agente `revisor` contra `spec.md`, `plan.md`, `tasks.md`, `docs/estandares/general.md` y `docs/estandares/node.md`.

- **Historias:** HU-1 y HU-2 cumplidas. Las prueba un solo E2E, `e2e/partidos.e2e.test.ts:23`, que hace POST y luego GET de river. T4 pide un E2E por historia, pero el README y general.md:40 piden uno solo. La persona lo aprobó.
- **Criterios:** CA-1 lo prueba `tests/partidos.test.ts:8`. CA-2 lo prueba `:17-28`, con 4 casos de 400 y 1 de 409. CA-3 lo prueba `:32` (ids 2, 5, 9). CA-4 lo prueba `:39`. Los cuatro se cumplen.
- **T3:** marcada antes de los E2E, según lo informado por la persona. En los archivos no queda rastro de eso.
- **tasks.md:** T1 a T5 están marcadas y coinciden con lo hecho. La spec está `implementada` y el README tiene la sección "Implementado".
- **Casos borde sin test:**
  - CA-1 no comprueba que `id` sea máximo + 1 (13). Solo mira que sea entero y distinto de 500.
  - No se prueba `fecha` inválida (0, texto o decimal), goles decimales ni un body que no sea objeto.
  - No se prueba un duplicado de la fecha 3 con goles `null` (supuesto de spec.md:15).
  - No se prueba que un equipo sin partidos devuelva `[]`, aunque ningún equipo real puede quedar así.
- **Código solo para tests:** no hay. Solo `export const fixture` (app.ts:24) se exporta sin que nadie lo importe; venía así de antes.
- **Fuera de alcance:** nada.

## Estándares

- node.md:20-35: `src/app.ts` tiene tipos, lógica y handlers juntos, sin `partidos.routes.ts`, `partidos.service.ts` ni `partidos.types.ts`. La persona lo aprobó por el README.
- node.md:40: `src/app.ts:75` usa `409`, que no está en la lista de status. La persona lo aprobó.
- general.md:29 (números mágicos): `src/app.ts:38` compara `fecha >= 1` sin constante con nombre (por ejemplo `FECHA_MINIMA`). Es menor.
- tasks.md:12 vs general.md:40: un E2E para dos HU. Ya está aprobado.
- Límites, nombres, uso de `any`, tamaño de handlers (≤ 15 líneas) y formato `{ error }` cumplen el estándar.
