import { expect, test } from '@playwright/test'

test('Quellcode und Lizenztexte sind über die Einstellungen erreichbar', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Einstellungen' }).click()
  const name = 'Quellcode und Lizenzen'
  const open = page.getByRole('button', { name })
  await open.click()
  const dialog = page.getByRole('dialog', { name })
  await expect(dialog).toContainText('© CodeRobot contributors')
  await expect(dialog).toContainText('keine Gewährleistung')
  const source = process.env.VITE_SOURCE_URL?.trim()
  const link = (name: string) => dialog.getByRole('link', { name, exact: true })
  await expect(link(source ? 'Quellcode dieser Version' : 'Projekt auf GitHub'))
    .toHaveAttribute('href', source || 'https://github.com/mkirchner/coderobot')

  for (const [label, path, text] of [
    ['GNU AGPL 3.0 oder später', '/LICENSE.txt', 'GNU AFFERO GENERAL PUBLIC LICENSE'],
    ['CC BY-NC-SA 4.0 International', '/CC-BY-NC-SA-4.0.txt', 'Attribution-NonCommercial-ShareAlike 4.0 International'],
    ['SIL OFL 1.1', '/fonts/jersey-10-OFL.txt', 'SIL OPEN FONT LICENSE'],
    ['Hinweise zu Drittanbietern', '/THIRD-PARTY-NOTICES.txt', 'Jersey 10'],
  ]) {
    await expect(link(label)).toHaveAttribute('href', path)
    const response = await page.request.get(path)
    expect(response.ok()).toBe(true)
    expect(await response.text()).toContain(text)
  }
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
})
