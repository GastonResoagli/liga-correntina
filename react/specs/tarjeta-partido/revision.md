# Revisión: react/specs/tarjeta-partido

Hecha por el agente `revisor` contra `spec.md`, `plan.md`, `tasks.md`, `docs/estandares/general.md` y `docs/estandares/react.md`.

- **HU-1** cumplida: `e2e/partidos.spec.ts:6` (12 `article`). **HU-2** cumplida solo en parte en E2E: `e2e/partidos.spec.ts:7` prueba "Ganador"; empate y pendiente no se ven en E2E (sí en unitarios).
- **CA-1** ✔ `TarjetaPartido.test.tsx:21` · **CA-2** ✔ `:27` (solo prueba ganador local) · **CA-3** ✔ `:35` · **CA-4** ✔ `:44`.
- **T3**: marcada `[x]`; que fue antes del E2E no se puede comprobar en los archivos (no hay commits; todo está sin trackear). Lo tomo como informado: la persona dio "ok" antes.
- **tasks.md**: las 5 están marcadas. T4 dice "una prueba por historia", pero se hizo un único E2E (excepción aprobada en `spec.md:17`, que no se reflejó en T4). El "5/5 unitarios" son 4 nuevos + `ListaEquipos.test.tsx`; el "2/2 E2E" son `partidos.spec.ts` + el `inicio.spec.ts` que ya estaba.
- **Casos borde sin test**: equipo que no está en `equipos.json` → se muestra el id (`TarjetaPartido.tsx:18`, riesgo del plan); que gane el visitante; un solo gol `null`; orden del JSON y tarjetas "debajo de la lista" (`spec.md:16`); `calcularResultado` no tiene test propio.
- **Código solo para un test**: el `aria-label` de `TarjetaPartido.tsx:40` parece estar solo para el `getByRole('article', { name })` del E2E. Además dice "A vs B" incluso en partidos ya jugados (no aparece en la spec). Hay que confirmarlo.
- **Fuera de alcance**: nada. `App.tsx` solo suma el import y el `map` (excepción aprobada). README y estado `implementada` según T5.

## Estándares

- `react.md:48` (buscar por rol/label): los tests usan `getByText` y `.tagName === 'STRONG'` (`TarjetaPartido.test.tsx:31-32`), que es detalle de implementación. Es lo que pide la spec ("negrita"), pero es un desvío.
- `general.md:31` (sin abstracciones "por si acaso"): `calcularResultado` y `Resultado` están exportados (`TarjetaPartido.tsx:8,10`), pero no se usan ni se testean fuera del archivo.
- `general.md:38` (un test prueba una sola cosa): CA-2 hace 3 asserts (`TarjetaPartido.test.tsx:30-32`). Es aceptable porque son un solo criterio.
- `general.md:32` (datos inventados): `equipos.json` ya traía nombres reales ("River Plate", "Boca Juniors", "Boca Unidos", "Deportivo Mandiyú"), y el E2E los usa (`partidos.spec.ts:7`). No es de esta tarea, pero sigue sin cumplirse.
- Detalle: el fixture del test usa "River" (`TarjetaPartido.test.tsx:8`) y el JSON real "River Plate". La spec también dice "River" (`spec.md:30`).

Lo que sí cumple: componente funcional de 17 líneas, 2 props, `import type`, sin `any`, textos en constantes `UPPER_SNAKE_CASE`, booleanos `es*`, funciones de ≤20 líneas, el comentario explica el *por qué*, `key={partido.id}`, nombres de archivo y ubicación correctos, un test por CA con su ID, sin dependencias nuevas, un solo módulo.
