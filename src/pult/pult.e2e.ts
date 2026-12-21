import { expect, test } from '@playwright/test'

test('Funktionswahl, Abbruch, Umordnen und Verlauf', async ({ page }) => {
  test.setTimeout(90_000)
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const slot = (index: number) => page.locator(`[data-slot="0:${index}"]`)
  const popup = page.getByRole('dialog', { name: 'Funktion wählen' })
  const source = button('Funktion aufrufen')
  await page.goto('/')
  await page.getByRole('button', { name: /Level 16, Treppenlicht/ }).click()
  await button('Losspielen').click()

  await button('Vor').dragTo(slot(0))
  await expect(slot(0)).toHaveAccessibleName(/Vor$/)
  await source.dragTo(page.locator('[data-slot="1:0"]'))
  await expect(popup).toHaveCount(0)

  // Replacing an assigned tile can be cancelled even by clicking Start.
  const start = await button('Start').boundingBox()
  await slot(0).click()
  await source.click()
  await expect(popup).toBeVisible()
  await expect(popup.getByRole('button')).toHaveCount(1)
  await page.mouse.click(start!.x + start!.width/2, start!.y + start!.height/2)
  await expect(popup).toHaveCount(0)
  await expect(slot(0)).toBeFocused()
  await expect(slot(0)).toHaveAccessibleName(/Vor$/)
  await expect(page.locator('[aria-current=step]')).toHaveCount(0)

  await source.press('Enter')
  await slot(0).press('Enter')
  await expect(button('Funktion 1')).toBeFocused()
  await expect(slot(1)).toHaveAttribute('data-filled','false')
  await page.keyboard.press('Enter')
  await expect(slot(0)).toBeFocused()
  await expect(slot(1)).toHaveAccessibleName(/Vor$/)
  await slot(1).dragTo(slot(0))
  await expect(popup).toHaveCount(0)
  await expect(slot(1)).toHaveAccessibleName(/Funktion 1 aufrufen$/)
  await button('Rückgängig').click()
  await expect(slot(0)).toHaveAccessibleName(/Funktion 1 aufrufen$/)
  await button('Alles löschen').click()
  await expect(slot(0)).toHaveAccessibleName(/leer$/)
  await page.keyboard.press('Control+z')
  await expect(slot(1)).toHaveAccessibleName(/Vor$/)
})

test.describe('Touchbedienung', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true })

  test('Antippen in Level 1 und automatisches Scrollen beim Ziehen in Level 16', async ({ page, browserName }) => {
    const button = (name: string) => page.getByRole('button', { name, exact: true })
    await page.goto('/')
    await button('Losspielen').tap()
    await button('Vor').tap()
    await page.locator('[data-slot="0:0"]').tap()
    await expect(page.locator('[data-slot="0:0"]')).toHaveAccessibleName(/Vor$/)
    const buttons = page.locator('.pult button')
    expect(await buttons.evaluateAll(nodes => nodes.every(node =>
      node.clientWidth >= 44 && node.clientHeight >= 44))).toBe(true)

    // Playwright's cross-browser Touchscreen exposes tap only. Use Chromium's
    // touch events to keep the finger down through several animation frames.
    if (browserName !== 'chromium') return
    await page.locator('.game-title').tap()
    await button('Levelauswahl').tap()
    await page.getByRole('button', { name: /Level 16, Treppenlicht/ }).tap()
    await button('Losspielen').tap()

    const session = await page.context().newCDPSession(page)
    const list = page.locator('.p-list')
    const bounds = (await list.boundingBox())!
    const source = (await button('Vor').boundingBox())!
    const fn = page.locator('[data-slot="1:0"]')
    const center = (box: typeof source) => ({x:box.x + box.width/2, y:box.y + box.height/2})
    await session.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[center(source)]})
    await session.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:70,y:bounds.y+bounds.height-4}]})
    await expect.poll(() => list.evaluate(node => node.scrollHeight-node.clientHeight-node.scrollTop)).toBeLessThan(2)
    await session.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[center((await fn.boundingBox())!)]})
    await session.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]})
    await expect(fn).toHaveAccessibleName(/Vor$/)
    expect(await button('Vor').boundingBox()).toEqual(source)
  })
})
