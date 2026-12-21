import { Vector3 } from 'three'
import { expect, test } from 'vitest'
import { levels } from '../menus/levels'
import { portal, portalPath } from './models'
import { frontDoor } from './winter'

// Last movement in each example solution, in campaign order.
const arrivals = [
  'W', 'S', 'S', 'W',
  'S', 'W', 'S', 'N',
  'E', 'S', 'S', 'N',
  'W', 'W', 'E', 'W',
  'W', 'W', 'E', 'S',
  'W', 'E', 'E', 'N',
  'W', 'E', 'E', 'N',
  'E', 'S', 'W', 'W',
  'W', 'W', 'S', 'W',
  'S', 'N', 'W', 'S',
]

levels.forEach((level, index) => {
  test(`${level.id} – Portal und Haustür stehen quer zum letzten Schritt`, () => {
    const y = level.grid.findIndex(row => row.includes('G'))
    const x = level.grid[y].indexOf('G')
    const path = portalPath(level, x, y)
    const alongX = ['E', 'W'].includes(arrivals[index])
    expect(path).toBe(alongX ? 'east-west' : 'north-south')
    for (const active of [false, true]) {
      for (const gate of [portal(false, active, path), portal(true, active, path), frontDoor(active, path)]) {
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
