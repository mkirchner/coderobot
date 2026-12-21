import { Vector3 } from 'three'
import { expect, test } from 'vitest'
import { levels } from '../menus/levels'
import { portal, portalPath } from './models'

// Last movement in each example solution, in campaign order.
const arrivals = [
  'W', 'S', 'S', 'W',
  'S', 'W', 'S', 'N',
  'E', 'S', 'S', 'N',
  'W', 'W', 'E', 'W',
]

levels.forEach((level, index) => {
  test(`${level.title} – Portal steht quer zum letzten Schritt`, () => {
    const y = level.grid.findIndex(row => row.includes('G'))
    const x = level.grid[y].indexOf('G')
    const path = portalPath(level, x, y)
    const alongX = ['E', 'W'].includes(arrivals[index])
    expect(path).toBe(alongX ? 'east-west' : 'north-south')
    for (const space of [false, true]) {
      for (const active of [false, true]) {
        const gate = portal(space, active, path)
        gate.computeBoundingBox()
        const size = gate.boundingBox!.getSize(new Vector3())
        expect(alongX ? size.z : size.x).toBeGreaterThan(alongX ? size.x : size.z)
        gate.dispose()
      }
    }
  })
})

test('Sprung und Fall zählen als Zugang, eine zu hohe Stufe nicht', () => {
  const grid = ['#v', '.G']
  for (const from of [1, 5]) {
    expect(portalPath({ grid, heights: [[0, 0], [from, 2]] }, 1, 1)).toBe('east-west')
    expect(portalPath({ grid, heights: [[0, from], [0, 2]] }, 1, 1)).toBe('north-south')
  }
})

test('Durchgang vor längerem Seitenweg, bei voller Symmetrie Nord-Süd', () => {
  const grid = ['#v#', '#.#', '#.#', '.G.']
  const heights = grid.map(() => [0, 0, 0])
  expect(portalPath({ grid, heights }, 1, 3)).toBe('east-west')
  expect(portalPath({ grid: ['#v#', '.G.', '#.#'], heights: heights.slice(0, 3) }, 1, 1)).toBe('north-south')
})
