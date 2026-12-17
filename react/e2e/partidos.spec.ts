import { expect, test } from '@playwright/test'

test('HU-1 HU-2 la portada muestra los 12 partidos en tarjetas y marca al ganador', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('article')).toHaveCount(12)
  await expect(page.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })).toContainText('Ganador')
})
