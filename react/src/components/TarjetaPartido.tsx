import type { Equipo, Partido } from '../types'

const TEXTO_GANADOR = 'Ganador'
const TEXTO_EMPATE = 'Empate'
const TEXTO_PENDIENTE = 'Pendiente'
const TEXTO_VS = 'vs'

export type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

export function calcularResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

// Si el equipo no está cargado se muestra su id para no romper la tarjeta.
function buscarNombre(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function mostrarEquipo(nombre: string, esGanador: boolean) {
  if (!esGanador) return <span>{nombre}</span>
  return (
    <span>
      <strong>{nombre}</strong> <span>{TEXTO_GANADOR}</span>
    </span>
  )
}

type Props = { partido: Partido; equipos: Equipo[] }

export function TarjetaPartido({ partido, equipos }: Props) {
  const resultado = calcularResultado(partido)
  const nombreLocal = buscarNombre(equipos, partido.local)
  const nombreVisitante = buscarNombre(equipos, partido.visitante)
  const esPendiente = resultado === 'pendiente'
  const marcador = esPendiente ? TEXTO_VS : `${partido.golesLocal} - ${partido.golesVisitante}`

  return (
    <article aria-label={`${nombreLocal} ${TEXTO_VS} ${nombreVisitante}`}>
      {mostrarEquipo(nombreLocal, resultado === 'local')}
      <span> {marcador} </span>
      {mostrarEquipo(nombreVisitante, resultado === 'visitante')}
      {resultado === 'empate' && <p>{TEXTO_EMPATE}</p>}
      {esPendiente && <p>{TEXTO_PENDIENTE}</p>}
    </article>
  )
}
