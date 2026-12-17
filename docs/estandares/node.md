# Estándares: node/

Stack: Express, TypeScript, Vitest. Además de [general.md](general.md).

## Nombres

| Qué | Formato | Ejemplo |
|---|---|---|
| Archivos de código | `camelCase.ts` | `tabla.ts` |
| Rutas | `<recurso>.routes.ts` | `equipos.routes.ts` |
| Servicios / lógica | `<recurso>.service.ts` | `partidos.service.ts` |
| Tipos | `<recurso>.types.ts` | `partidos.types.ts` |
| Test | `tests/<tema>.test.ts` | `equipos.test.ts` |
| E2E | `e2e/<tema>.e2e.test.ts` | `equipos.e2e.test.ts` |
| Variables y funciones | `camelCase` | `buscarEquipo` |
| Tipos e interfaces | `PascalCase` | `Partido` |
| Constantes | `UPPER_SNAKE_CASE` | `PUERTO_POR_DEFECTO` |
| URLs | plural, minúscula, sin verbos | `/equipos`, `/partidos` |

## Arquitectura

src/
app.ts                crea y exporta app (sin listen)
server.ts             solo app.listen
data/                 JSON de ejemplo
.routes.ts   rutas y handlers de un recurso
.service.ts  lógica de negocio pura (sin req/res)
.types.ts    tipos e interfaces del recurso
tests/                  pruebas con supertest sobre app
e2e/                    servidor levantado de verdad


- `app.ts` nunca llama a `listen`: así los tests importan `app`.
- **Handler:** valida entrada, llama a una función de `<recurso>.service.ts` y responde. Sin cálculos ni reglas de negocio adentro.
- **Service:** funciones puras o de acceso a datos en memoria, sin importar tipos de Express (`Request`, `Response`).
- Datos en memoria; se reinician con el servidor.

## API

- JSON siempre. Status correctos: `200`, `201`, `400` (entrada inválida), `404` (no existe).
- Formato de error consistente: `{ "error": "mensaje claro en español" }`.
- Se valida el `body`, `params` y `query` antes de usarlos (por ejemplo, tipos correctos, campos obligatorios y valores negativos cuando no corresponden).
- Handler: máximo 15 líneas.
- No devolver stack traces ni detalles internos en las respuestas de error.

## TypeScript

- `strict` activo. Prohibido `any` (usar `unknown` y validar tipo si hace falta).
- Funciones exportadas de lógica/servicios con **tipo de retorno explícito**.
- Parámetros no usados con guion bajo (`_req`).
- Preferir `const` sobre `let` y desestructuración clara de objetos.

## Tests

- Vitest + supertest contra `app`, sin abrir puerto.
- Seguir el patrón **Arrange – Act – Assert** y nombres descriptivos en español (`devuelve 400 si faltan goles`, `devuelve 404 si el equipo no existe`).
- Cada endpoint nuevo debe probar al menos: **caso feliz** y **casos de error** (400 / 404).
- No modificar tests existentes para forzar que pase la implementación.
- Comandos: `npm test`, `npm run e2e`.