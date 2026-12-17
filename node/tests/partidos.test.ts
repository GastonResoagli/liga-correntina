import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const PARTIDO_VALIDO = { fecha: 99, local: 'alvear', visitante: 'curupay', golesLocal: 2, golesVisitante: 0 }

describe('POST /partidos', () => {
  it('CA-1: devuelve 201 con el partido y un id asignado', async () => {
    const res = await request(app).post('/partidos').send({ ...PARTIDO_VALIDO, id: 500 })

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(PARTIDO_VALIDO)
    expect(res.body.id).not.toBe(500)
    expect(Number.isInteger(res.body.id)).toBe(true)
  })

  it.each([
    ['faltan goles', { fecha: 98, local: 'alvear', visitante: 'curupay', golesLocal: 1 }, 400],
    ['hay un gol negativo', { ...PARTIDO_VALIDO, fecha: 98, golesLocal: -1 }, 400],
    ['el equipo no existe', { ...PARTIDO_VALIDO, fecha: 98, local: 'xxx' }, 400],
    ['local y visitante son el mismo', { ...PARTIDO_VALIDO, fecha: 98, visitante: 'alvear' }, 400],
    ['el partido ya existe', { fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 0, golesVisitante: 0 }, 409],
  ])('CA-2: rechaza si %s', async (_caso, body, status) => {
    const res = await request(app).post('/partidos').send(body)

    expect(res.status).toBe(status)
    expect(typeof res.body.error).toBe('string')
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3: devuelve los partidos del equipo ordenados por fecha', async () => {
    const res = await request(app).get('/equipos/mandiyu/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((p: { id: number }) => p.id)).toEqual([2, 5, 9])
  })

  it('CA-4: devuelve 404 si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/xxx/partidos')

    expect(res.status).toBe(404)
    expect(typeof res.body.error).toBe('string')
  })
})
