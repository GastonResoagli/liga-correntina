# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjeta de partido (implementada)

La portada muestra cada partido en una tarjeta: local, marcador y visitante. El ganador va en negrita
con la etiqueta "Ganador"; un empate dice "Empate" y un partido sin jugar muestra "vs" y "Pendiente".
Probar: `npm run dev` y mirar las 12 tarjetas debajo de los equipos. Tests: `npm test`, `npm run e2e`.
Spec: `specs/tarjeta-partido/`.
