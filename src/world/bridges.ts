import { Vector3 } from 'three'
import { Model, STEP } from './models'

const iron = '35314f', steel = '797893', brass = 'ffbd3c'

// In local coordinates the span runs along +Z from the axle to the far bank.
export const axle = new Vector3(0, -.05, -.449)
export const fulcrum = new Vector3(0, .145, .335)

export function bridgeSupports(heights: number[][], col: number, row: number, alongX: boolean) {
  const model = new Model()
  const p = model.box
  // Leave the entire middle open, including below the walking surface.
  for (const sign of [-1, 1]) {
    const z = sign * .45
    // Extend the piers down to the bank on jump approaches.
    const bank = alongX ? heights[row][col - sign] : heights[row - sign][col]
    const drop = Math.max(0, heights[row][col] - bank) * STEP
    p(0, -.235, z, .96, .13, .108, iron)
    p(0, -.151, z, .95, .055, .123, steel)
    for (const x of [-.414, .414]) {
      p(x, -.197 - drop, z, .14, .26 + drop, .146, iron)
      p(x, .054, z, .141, .044, .147, brass)
      p(x, .098, z, .076, .012, .075, 'fff19a')
    }
  }
  p(0, -.1, axle.z, .986, .103, .096, steel)
  for (const s of [-1, 1]) {
    p(s * .422, -.065, axle.z, .156, .105, .11, brass)
    p(s * .425, -.039, axle.z, .16, .055, .06, 'fff2b7')
  }
  return model.finish()
}

export function drawbridge() {
  const model = new Model(true)
  const p = model.box
  // Five cross planks, with a bright lip on each board and a darker seam.
  for (let i = 0; i < 5; i++) {
    const z = .097 + i * .164
    p(0, -.046, z, .677, .096, .15, i % 2 ? 'd67a38' : 'ed9642')
    p(0, -.048, z - .061, .675, .101, .025, 'ffbf65')
  }
  for (const s of [-1, 1]) {
    const x = s * .29
    p(x, -.077, .464, .083, .149, .933, iron)
    p(x, -.082, .464, .049, .161, .908, steel)
    for (const z of [.104, .428, .745]) p(x, -.09, z, .062, .176, .061, 'ffe29b')
  }
  // The striped tip becomes the lintel when the span is raised.
  p(0, -.068, .878, .675, .124, .11, iron)
  for (const x of [-.24, 0, .24]) p(x, -.072, .878, .115, .134, .116, 'ffda52')
  return model.finish()
}

export function leverBase() {
  const model = new Model()
  const p = model.box
  const { z } = fulcrum
  p(0, .008, z, .696, .055, .312, iron)
  p(0, .063, z, .637, .043, .268, brass)
  p(0, .106, z, .501, .012, .14, iron)
  for (const s of [-1, 1]) {
    p(0, .096, z + s * .104, .227, .101, .083, steel)
    p(0, .197, z + s * .104, .13, .034, .084, 'c1c3e1')
    p(0, .116, z + s * .145, .088, .073, .027, 'ffdc6b')
  }
  return model.finish()
}

export function leverArm() {
  const model = new Model(true)
  const p = model.box
  p(0, 0, 0, .097, .419, .096, iron)
  p(0, .094, 0, .049, .265, .102, 'ebf2ff')
  p(0, .326, 0, .144, .078, .137, brass)
  // Stepped red grip with an enamel highlight.
  p(0, .389, 0, .195, .225, .196, 'c62043')
  p(0, .423, 0, .263, .154, .21, 'ff3546')
  p(0, .425, 0, .205, .147, .269, 'ff4553')
  p(0, .584, 0, .177, .038, .175, 'ff7969')
  p(.043, .622, .035, .064, .011, .071, 'fff0cc')
  return model.finish()
}
