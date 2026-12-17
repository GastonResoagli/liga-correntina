import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const EQUIPOS: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River' },
]

const PARTIDO_BASE: Partido = {
  id: 1,
  fecha: 1,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 2,
  golesVisitante: 1,
}

describe('TarjetaPartido', () => {
  it('CA-1 muestra ambos nombres y el marcador', () => {
    render(<TarjetaPartido partido={PARTIDO_BASE} equipos={EQUIPOS} />)

    expect(screen.getByRole('article')).toHaveTextContent(/Camba Cuá FC.*2 - 1.*River/)
  })

  it('CA-2 marca solo al ganador, en negrita y con la etiqueta', () => {
    render(<TarjetaPartido partido={PARTIDO_BASE} equipos={EQUIPOS} />)

    expect(screen.getByText('Ganador')).toBeInTheDocument()
    expect(screen.getByText('Camba Cuá FC').tagName).toBe('STRONG')
    expect(screen.getByText('River').tagName).not.toBe('STRONG')
  })

  it('CA-3 en un empate dice "Empate" y no hay ganador', () => {
    const empate = { ...PARTIDO_BASE, golesLocal: 1, golesVisitante: 1 }

    render(<TarjetaPartido partido={empate} equipos={EQUIPOS} />)

    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(screen.queryByText('Ganador')).not.toBeInTheDocument()
  })

  it('CA-4 un partido sin goles dice "vs" y "Pendiente", sin ganador', () => {
    const pendiente = { ...PARTIDO_BASE, golesLocal: null, golesVisitante: null }

    render(<TarjetaPartido partido={pendiente} equipos={EQUIPOS} />)

    expect(screen.getByText('vs')).toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
    expect(screen.queryByText('Ganador')).not.toBeInTheDocument()
  })
})
