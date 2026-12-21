import { expect, test } from '@playwright/test'
import type { Level } from '../core'

test('Prüfer im Worker findet einen Zeugen und lässt sich während der Suche abbrechen', async ({ page }) => {
  await page.goto('/levels/treppenlicht.json')
  const result = await page.evaluate(async () => {
    const entry = '/src/solver/index.ts'
    const { verifyAsync }: typeof import('./index') = await import(entry)
    const level: Level = await (await fetch('/levels/treppenlicht.json')).json()
    const first = await verifyAsync(level)

    const grid = ['>..*...*...*...*', ...Array(14).fill('................'), '****....****...G']
    const large: Level = { ...level, grid, mainSlots: 24, heights: grid.map(() => Array(16).fill(0)) }
    const controller = new AbortController()
    let started = 0
    const cancelled = await verifyAsync(large, {
      signal: controller.signal,
      onProgress: () => {
        started = performance.now()
        controller.abort()
      },
    })
    return { first, cancelled, elapsed: performance.now() - started }
  })
  expect(result.first.status).toBe('passed')
  expect(result.first.program?.main.length).toBeGreaterThan(0)
  expect(result.cancelled.nodes).toBeGreaterThan(0)
  expect(result.cancelled).toMatchObject({ status: 'unknown', reason: 'cancelled', program: null })
  expect(result.elapsed).toBeLessThan(1000)
})
