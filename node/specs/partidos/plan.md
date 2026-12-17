# Plan: Resultados y partidos de un equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts` (lo indica el README del módulo)

## Enfoque
- Agregar `POST /partidos` y `GET /equipos/:id/partidos` sobre el array `fixture`.
- Funciones chicas en el mismo archivo: `validarPartido`, `esDuplicado`, `buscarPartidosDeEquipo`; los handlers solo validan, llaman y responden.
- `id` nuevo = máximo id + 1.

## Estándares que aplican
- Handler ≤ 15 líneas, funciones ≤ 20, sin `any` (body como `unknown`), errores `{ error }`.
- Tests con supertest en `tests/partidos.test.ts`; E2E en `e2e/partidos.e2e.test.ts`.

## Riesgos y casos borde
- `fixture` se comparte entre tests: CA-1 usa equipos/fecha que no afectan a CA-3 (fecha 99).
- El README pide todo en `app.ts`, no en routes/service: se respeta el README (un archivo por tarea).
