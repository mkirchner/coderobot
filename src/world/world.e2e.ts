import { expect, test } from '@playwright/test'

test('Kamera dreht unabhängig vom Roboter, rastet ein und kehrt per Kompass zurück', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Losspielen' }).click()
  const view = page.locator('.island-view')
  const compass = page.getByRole('button', { name: /Kompass/ })
  await expect(view).toHaveAttribute('data-turn', '0')
  const start = await view.getAttribute('aria-label')

  for (const turn of [1, 2, 3, 0]) {
    await page.keyboard.press('e')
    await expect(view).toHaveAttribute('data-turn', String(turn))
  }
  await page.keyboard.press('q')
  await expect(view).toHaveAttribute('data-turn', '3')
  await compass.focus()
  await page.keyboard.press('Enter')
  await expect(view).toHaveAttribute('data-turn', '0')

  const box = (await view.boundingBox())!
  const x = box.x + box.width * 0.3
  const y = box.y + box.height * 0.5
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + box.width * 0.36, y, { steps: 4 })
  await page.mouse.up()
  await expect(view).toHaveAttribute('data-turn', '3')
  await page.mouse.down()
  await page.mouse.move(x + box.width * 0.36, y + box.height * 0.24)
  await page.mouse.up()
  await expect(view).toHaveAttribute('data-turn', '3')
  await compass.click()
  await expect(view).toHaveAttribute('data-turn', '0')
  await expect(view).toHaveAttribute('aria-label', start!)
})
