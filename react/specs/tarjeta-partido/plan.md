# Plan: Tarjeta de resultado

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código

- `src/components/TarjetaPartido.tsx` (+ `TarjetaPartido.test.tsx`).
- Excepción a confirmar: `src/App.tsx` solo para mostrar las tarjetas (2–3 líneas, lo pide el README).

## Enfoque

- `TarjetaPartido` recibe `partido` y `equipos` por props y devuelve un `<article>`.
- Función pura `calcularResultado(partido)` en el mismo archivo: `'local' | 'visitante' | 'empate' | 'pendiente'`.
- El ganador va en `<strong>` con la etiqueta "Ganador"; empate/pendiente muestran su texto.
- `App` mapea `partidos.json` con `key={partido.id}`.

## Estándares que aplican

- Componente funcional, ≤ 60 líneas, props ≤ 5, `import type`, sin `any`.
- Textos en constantes con nombre; tests por rol/texto, con ID `CA-n` en el nombre.

## Riesgos y casos borde

- Goles `null` (fecha 3); equipo inexistente → id.
