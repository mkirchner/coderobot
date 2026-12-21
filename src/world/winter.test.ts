import { Mesh, MeshBasicMaterial, Raycaster, Vector3 } from 'three'
import { expect, test } from 'vitest'
import { levels } from '../menus/levels'
import { snow } from './winter'

test('Die Heckenreihe vor der Zugbrücke hat unterschiedlich hohe, zusammenhängende Schneewehen', () => {
  const level = levels[32]
  const material = new MeshBasicMaterial()
  const peaks = new Set<number>()
  const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0))
  for (let x = 1; x < level.grid[2].length; x++) {
    const hedge = new Mesh(snow(x, 2, level), material)
    const height = (u: number, v: number) => {
      ray.ray.origin.set(u, 1, v)
      return ray.intersectObject(hedge)[0].point.y
    }
    // The four corners used to be separate raised pads with a dip in the middle.
    const corners = [-.2, .2].flatMap(u => [-.2, .2].map(v => height(u, v)))
    expect(height(0, 0)).toBeGreaterThan(Math.min(...corners))
    hedge.geometry.computeBoundingBox()
    const { min, max } = hedge.geometry.boundingBox!
    expect(Math.max(-min.x, -min.z, max.x, max.z)).toBeLessThanOrEqual(.5)
    expect(max.y).toBeLessThan(.7)
    peaks.add(max.y)
    hedge.geometry.dispose()
  }
  material.dispose()
  expect(peaks.size).toBeGreaterThanOrEqual(3)
})

test('Beim Neuaufbau bleiben Form und Farben der Hecke erhalten', () => {
  const first = snow(1, 2, levels[32])
  const next = snow(1, 2, levels[32])
  for (const name of ['position', 'color']) {
    expect(next.getAttribute(name).array).toEqual(first.getAttribute(name).array)
  }
  first.dispose()
  next.dispose()
})
