import { test, expect, type Page } from '@playwright/test'

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const success = (page: Page) => page.getByRole('dialog', { name: 'Geschafft!' })
async function checkControls(page: Page) {
  const dock = page.locator('.p-dock')
  const rail = await dock.evaluate(el => getComputedStyle(el).borderImageSource)
  const controls = await dock.locator('button').evaluateAll(nodes =>
    nodes.map(node => getComputedStyle(node).borderImageSource))
  expect(rail).not.toBe('none')
  expect(controls).toHaveLength(4)
  expect(controls).not.toContain('none')
  const panels = page.locator('.game-dialog, .victory-content, .p-picker, [role=alert]')
  await expect(panels).toHaveCSS('border-image-source', rail)
  const actions = await panels.locator('button, a').evaluateAll(nodes => nodes.map(node => {
    const css = getComputedStyle(node)
    return { image: css.borderImageSource, slice: css.borderImageSlice, size: Math.min(node.clientWidth, node.clientHeight) }
  }))
  expect(actions.length).toBeGreaterThan(0)
  for (const action of actions) {
    expect(controls).toContain(action.image)
    expect(action.slice).toContain('fill')
    expect(action.size).toBeGreaterThanOrEqual(44)
  }
}

async function checkResult(page: Page, crystals: string, steps: string) {
  const panel = success(page)
  const heading = panel.getByRole('heading', { name: 'Geschafft!' })
  await expect(heading).toBeVisible()
  await expect(heading).toBeFocused()
  await expect(panel.locator('[title], title, [role=tooltip]')).toHaveCount(0)
  await expect(panel).toHaveText('')
  for (const label of [crystals, steps]) {
    const stat = panel.getByRole('img', { name: label })
    await expect(stat).toBeVisible()
    await expect(stat.locator('svg')).toHaveCount(label.split(' ')[0].length + 1)
  }

  const actions = panel.getByRole('button')
  await expect(actions).toHaveCount(3)
  await checkControls(page)
  for (const [i, name] of ['Levelauswahl', 'Noch einmal', 'Weiter'].entries()) {
    await expect(actions.nth(i)).toHaveAccessibleName(name)
    await expect(actions.nth(i).locator('svg')).toBeInViewport({ ratio: 1 })
  }
  const boxes = await actions.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect()))
  expect(boxes.every((box, i) => box.y === boxes[0].y && box.height === boxes[0].height &&
    Math.abs(box.width - boxes[0].width) < 1 && (!i || box.x >= boxes[i - 1].right))).toBe(true)
}

async function fill(page: Page, names: string[]) {
  for (const name of names) {
    await button(page, name).click()
    if (name === 'Funktion aufrufen') await button(page, 'Funktion 1').click()
  }
}

test('Erster Erfolg zählt sofort und bleibt nach Neuladen erhalten', async ({ page }) => {
  await page.goto('/')
  await button(page, 'Losspielen').click()
  await fill(page, ['Vor', 'Vor', 'Vor', 'Links'])
  await button(page, 'Start').click()
  await checkResult(page, '0 Kristalle', '3 Schritte')
  const next = button(page, 'Weiter')
  await next.hover()
  await page.keyboard.press('Escape')
  // Noch einmal per Tastatur starten. Der Mauszeiger bleibt über dem späteren Pfeil.
  await page.keyboard.press('Enter')
  await checkResult(page, '0 Kristalle', '3 Schritte')
  await expect(page.locator('.victory button:hover')).toHaveAccessibleName('Weiter')
  expect(await next.evaluate(el => getComputedStyle(el, '::after').content)).toBe('none')
  await button(page, 'Levelauswahl').click()
  await page.reload()
  await expect(button(page, 'Level 01, gelöst')).toBeVisible()
  await button(page, 'Weiterspielen').click()
  await expect(button(page, 'Hauptprogramm 04, Links')).toBeVisible()
  await expect(page.locator('[aria-current=step]')).toHaveCount(0)
})

test('Level 16 mit drei Aufrufen, Stop, Schritt, Fortsetzen und Reset', async ({ page }) => {
  await page.goto('/')
  await button(page, 'Einstellungen').click()
  await button(page, 'Schnell').click()
  await page.getByRole('switch').click()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /Level 16,/ }).click()
  await button(page, 'Losspielen').click()
  await button(page, 'Funktion 1 01, leer').click()
  await fill(page, ['Links', 'Sprung', 'Rechts', 'Vor'])
  await button(page, 'Hauptprogramm 01, leer').click()
  await fill(page, Array(3).fill('Funktion aufrufen'))
  await button(page, 'Start').click()
  await button(page, 'Stop').click()
  await expect(button(page, 'Schritt')).toBeEnabled()
  await button(page, 'Schritt').click()
  await expect(button(page, 'Start')).toBeEnabled()
  await button(page, 'Start').click()
  await checkResult(page, '2 Kristalle', '12 Schritte')
  await expect(button(page, 'Weiter')).toBeDisabled()
  await button(page, 'Noch einmal').click()
  await expect(button(page, 'Hauptprogramm 03, Funktion 1 aufrufen')).toBeVisible()
  await expect(page.getByRole('status', { name: '0 von 2 Kristallen' })).toBeVisible()
  await button(page, 'Reset').click()
  await expect(page.getByRole('status', { name: '0 von 2 Kristallen' })).toBeVisible()
  await page.reload()
  await button(page, 'Einstellungen').click()
  await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'false')
  await expect(button(page, 'Schnell')).toHaveAttribute('aria-pressed', 'true')
})

test('Fehler auf dem Handy verbessern, Erfolg schließen und weiterspielen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/')
  await button(page, 'Losspielen').click()
  await fill(page, ['Sprung', 'Vor', 'Vor'])
  await button(page, 'Start').click()
  await checkControls(page)
  await button(page, 'Prüfe Schritt 1.').click()
  const wrong = button(page, 'Hauptprogramm 01, Sprung')
  await expect(wrong).toBeFocused()
  await expect(wrong).toHaveAttribute('aria-pressed', 'true')
  await button(page, 'Vor').click()
  await button(page, 'Start').click()
  await checkResult(page, '0 Kristalle', '3 Schritte')
  await expect(button(page, 'Levelauswahl')).toBeInViewport({ ratio: 1 })
  await page.keyboard.press('Escape')
  await expect(success(page)).toHaveCount(0)
  await expect(button(page, 'Start')).toBeFocused()
  await page.keyboard.press('Enter')
  await checkResult(page, '0 Kristalle', '3 Schritte')
  await page.keyboard.press('Enter')
  await expect(success(page)).toBeVisible()
  for (const name of ['Levelauswahl', 'Noch einmal', 'Weiter']) {
    await page.keyboard.press('Tab')
    await expect(button(page, name)).toBeFocused()
  }
  await page.keyboard.press('Enter')
  await expect(button(page, 'Level 02')).toHaveText('02')
})

test.describe('Erfolg auf dem Touchscreen', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true })

  test('Zähler bleiben sichtbar und ein Tipp außerhalb schließt nur die Tafel', async ({ page }) => {
    await page.goto('/')
    await button(page, 'Level 02, noch offen').tap()
    await button(page, 'Losspielen').tap()
    await fill(page, Array(4).fill('Vor'))
    const help = (await button(page, 'Hilfe').boundingBox())!
    await button(page, 'Start').tap()
    await checkResult(page, '1 Kristall', '4 Schritte')
    await success(page).getByRole('heading').tap()
    await expect(success(page)).toBeVisible()
    await page.touchscreen.tap(help.x + help.width / 2, help.y + help.height / 2)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.getByRole('status', { name: '1 von 1 Kristall' })).toBeVisible()
    await page.setViewportSize({ width: 568, height: 320 })
    await button(page, 'Start').tap()
    await checkResult(page, '1 Kristall', '4 Schritte')
    await button(page, 'Weiter').tap()
    await expect(button(page, 'Level 03')).toHaveText('03')
  })
})

test('Die Kopfleiste öffnet jede Aktion direkt und Escape schließt nur den aktiven Dialog', async ({ page }) => {
  await page.goto('/')
  const level = button(page, 'Level 02, noch offen')
  await level.click()
  await button(page, 'Losspielen').click()
  await button(page, 'Vor').click()
  const header = page.locator('.game-head')
  await expect(button(page, 'Level 02')).toHaveAccessibleDescription('Levelauswahl')
  await button(page, 'Level 02').hover()
  await expect(header.getByRole('tooltip')).toHaveText('Levelauswahl')
  await page.mouse.move(0, 0)
  await button(page, 'Level 02').focus()
  for (const name of ['Level prüfen', 'Hilfe', 'Einstellungen', 'Profil von Robo']) {
    await page.keyboard.press('Tab')
    const action = header.getByRole('button', { name })
    await expect(action).toBeFocused()
    await expect(header.getByRole('tooltip')).toHaveText(name)
    await page.keyboard.press('Enter')
    const dialog = name === 'Profil von Robo' ? 'Einstellungen' : name
    await expect(page.getByRole('dialog', { name: dialog })).toBeVisible()
    if (name === 'Profil von Robo') await expect(page.getByRole('combobox', { name: 'Profil' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(action).toBeFocused()
  }
  await button(page, 'Level 02').click()
  await expect(level).toHaveAttribute('aria-pressed', 'true')
  await button(page, 'Weiterspielen').click()
  await expect(button(page, 'Hauptprogramm 01, Vor')).toBeVisible()
  await button(page, 'Vor').hover()
  await page.keyboard.press('Escape')
  await expect(level).toHaveAttribute('aria-pressed', 'true')
  await expect(button(page, 'Weiterspielen')).toBeVisible()
})

test('Dialoge und Funktionswahl verwenden die Tasten der Steuerleiste', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/')
  await button(page, 'Level 16, noch offen').click()
  await button(page, 'Losspielen').click()
  await button(page, 'Funktion aufrufen').click()
  await checkControls(page)
  await page.keyboard.press('Escape')
  await button(page, 'Hilfe').click()
  await checkControls(page)
  await button(page, 'Verstanden').click()
  await button(page, 'Level prüfen').click()
  await expect(button(page, 'Eine Lösung zeigen')).toBeVisible()
  await checkControls(page)
})
