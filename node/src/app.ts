import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

interface Partido {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

type PartidoNuevo = Omit<Partido, 'id'>

const ERROR_PARTIDO_INVALIDO = 'Partido inválido: revisá fecha, equipos y goles'
const ERROR_PARTIDO_DUPLICADO = 'Ya existe ese partido en esa fecha'
const ERROR_EQUIPO_INEXISTENTE = 'El equipo no existe'

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

function esEnteroNoNegativo(valor: unknown): valor is number {
  return Number.isInteger(valor) && (valor as number) >= 0
}

function existeEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function validarPartido(body: unknown): PartidoNuevo | null {
  if (typeof body !== 'object' || body === null) return null
  const { fecha, local, visitante, golesLocal, golesVisitante } = body as Record<string, unknown>
  const esValido =
    esEnteroNoNegativo(fecha) && fecha >= 1 &&
    existeEquipo(local) && existeEquipo(visitante) && local !== visitante &&
    esEnteroNoNegativo(golesLocal) && esEnteroNoNegativo(golesVisitante)
  if (!esValido) return null
  return { fecha, local: local as string, visitante: visitante as string, golesLocal, golesVisitante }
}

function esDuplicado(nuevo: PartidoNuevo): boolean {
  return fixture.some(
    (p) => p.fecha === nuevo.fecha && p.local === nuevo.local && p.visitante === nuevo.visitante,
  )
}

function agregarPartido(nuevo: PartidoNuevo): Partido {
  const id = Math.max(0, ...fixture.map((p) => p.id)) + 1
  const partido = { id, ...nuevo }
  fixture.push(partido)
  return partido
}

function buscarPartidosDeEquipo(idEquipo: string): Partido[] {
  return fixture
    .filter((p) => p.local === idEquipo || p.visitante === idEquipo)
    .sort((a, b) => a.fecha - b.fecha)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const nuevo = validarPartido(req.body)
  if (!nuevo) {
    res.status(400).json({ error: ERROR_PARTIDO_INVALIDO })
    return
  }
  if (esDuplicado(nuevo)) {
    res.status(409).json({ error: ERROR_PARTIDO_DUPLICADO })
    return
  }
  res.status(201).json(agregarPartido(nuevo))
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!existeEquipo(id)) {
    res.status(404).json({ error: ERROR_EQUIPO_INEXISTENTE })
    return
  }
  res.json(buscarPartidosDeEquipo(id))
})
