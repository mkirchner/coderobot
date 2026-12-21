import { test, expect, type Page } from '@playwright/test'

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
async function fill(page: Page, row: number, names: string[]) {
  for (const [i, name] of names.entries()) {
    await button(page, name).click()
    await page.locator('[data-slot="' + row + ':' + i + '"]').click()
    if (name === 'Funktion aufrufen') await button(page, 'Funktion 1').click()
  }
}

test('Erster Erfolg zählt sofort und bleibt nach Neuladen erhalten', async ({ page }) => {
  await page.goto('/')
  await button(page, 'Losspielen').click()
  await fill(page, 0, ['Vor', 'Vor', 'Vor', 'Links'])
  await button(page, 'Start').click()
  await expect(page.getByRole('dialog')).toContainText('Geschafft!')
  await button(page, 'Levelauswahl').click()
  await page.reload()
  await expect(button(page, 'Level 01, Geradeaus, gelöst')).toBeVisible()
  await button(page, 'Weiterspielen').click()
  await expect(button(page, 'Hauptprogramm 04, Links')).toBeVisible()
  await expect(page.locator('[aria-current=step]')).toHaveCount(0)
})

test('Treppenlicht mit drei Aufrufen, Stop, Schritt, Fortsetzen und Reset', async ({ page }) => {
  await page.goto('/')
  await button(page, 'Einstellungen').click()
  await button(page, 'Schnell').click()
  await page.getByRole('switch').click()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /Level 16,/ }).click()
  await button(page, 'Losspielen').click()
  await fill(page, 1, ['Links', 'Sprung', 'Rechts', 'Vor'])
  await fill(page, 0, Array(3).fill('Funktion aufrufen'))
  await button(page, 'Start').click()
  await button(page, 'Stop').click()
  await expect(button(page, 'Schritt')).toBeEnabled()
  await button(page, 'Schritt').click()
  await expect(button(page, 'Start')).toBeEnabled()
  await button(page, 'Start').click()
  await expect(page.getByRole('dialog')).toContainText('Geschafft!')
  await button(page, 'Noch einmal').click()
  await button(page, 'Reset').click()
  await expect(page.getByRole('status', {name:'0 von 2 Kristallen'})).toBeVisible()
  await page.reload()
  await button(page, 'Einstellungen').click()
  await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'false')
  await expect(button(page, 'Schnell')).toHaveAttribute('aria-pressed', 'true')
})
