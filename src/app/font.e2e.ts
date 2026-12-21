import { expect, test, type Page } from '@playwright/test'

async function checkText(page: Page) {
  const issues = await page.evaluate(async () => {
    await document.fonts.ready
    const problems: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const range = document.createRange()
    while (walker.nextNode()) {
      const node = walker.currentNode
      const parent = node.parentElement!
      if (!node.textContent?.trim() || !parent.getClientRects().length) continue
      const style = getComputedStyle(parent)
      if (!style.fontFamily.startsWith('"Jersey 10"')) problems.push(style.fontFamily)
      range.selectNodeContents(node)
      const box = range.getBoundingClientRect()
      const bounds = parent.getBoundingClientRect()
      if (box.left < Math.max(0, bounds.left) - 1 || box.right > Math.min(innerWidth, bounds.right) + 1) {
        problems.push(node.textContent)
      }
    }
    return problems
  })
  expect(issues).toEqual([])
}

test.use({ hasTouch: true })

test('Lokale Pixelschrift und lesbare Beschriftungen auf schmalen Bildschirmen', async ({ page }) => {
  const font = page.waitForResponse(response => response.request().resourceType() === 'font')
  await page.goto('/')
  const file = await font
  expect(file.ok()).toBe(true)
  expect(new URL(file.url()).origin).toBe(new URL(page.url()).origin)
  await expect(page.getByRole('heading', { name: 'Erste Schritte' })).toBeVisible()
  expect(await page.evaluate(async () => {
    await document.fonts.ready
    return Array.from(document.fonts).some(face => face.family.includes('Jersey 10') && face.status === 'loaded')
  })).toBe(true)
  await checkText(page)

  const button = (name: string) => page.getByRole('button', { name, exact: true })
  for (const viewport of [{ width: 320, height: 640 }, { width: 360, height: 740 }, { width: 568, height: 320 }]) {
    await page.setViewportSize(viewport)
    await checkText(page)
    const gear = button('Einstellungen')
    const actions = page.locator('.m-title button')
    await expect(actions).toHaveText(['?', '', ''])
    const boxes = await actions.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect()))
    expect(boxes.every((box, i) => box.y === boxes[0].y && box.width >= 44 && box.height >= 44 &&
      (!i || box.x >= boxes[i - 1].right))).toBe(true)
    const box = boxes[2]
    expect(viewport.width - box.x - box.width).toBeLessThan(20)
    const logo = (await page.getByRole('heading', { name: 'Roboter auf Kurs' }).boundingBox())!
    expect(logo.y + logo.height / 2).toBeCloseTo(box.y + box.height / 2, 0)
    await gear.tap()
    await button('Langsam').click()
    await checkText(page)
    await page.keyboard.press('Escape')
    await button('Hilfe').click()
    await checkText(page)
    await page.keyboard.press('Escape')
  }
  await button('Losspielen').click()
  const header = page.locator('.game-head')
  await expect(header.getByRole('button')).toHaveText(['01', '', '?', '', ''])
  for (const [width, height] of [[320, 640], [360, 740], [667, 375], [568, 320]]) {
    await page.setViewportSize({ width, height })
    const plates = await header.locator('button, [role=status]').evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect()))
    expect(plates).toHaveLength(6)
    expect(plates.every((box, i) => box.y === plates[0].y && box.height >= 44 &&
      (i === 1 || box.width >= 44) && box.right <= width && (!i || box.x >= plates[i - 1].right))).toBe(true)
    await checkText(page)
  }
  await button('Sprung').click()
  await button('Start').click()
  await expect(button('Prüfe Schritt 1.')).toBeInViewport({ ratio: 1 })
  await checkText(page)
  await button('Level prüfen').click()
  await button('Eine Lösung zeigen').click()
  await checkText(page)
})
