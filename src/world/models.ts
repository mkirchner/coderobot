import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import type { Level } from '../core'

// Coordinates are measured in tile widths, with +Y up, +Z north and +X west.
export const STEP = 0.52
type Point = [number, number, number]
type Paint = string
type Box = (x: number, y: number, z: number, w: number, h: number, d: number, paint: Paint) => void
const pi = Math.PI

// Batch all the faces of a voxel model into one geometry. The lighting on the
// individual faces is intentionally painted, like on the reference miniatures.
export class Model {
  constructor(private closed = false) {}
  positions: number[] = []
  colors: number[] = []
  color = new Color()
  triangle(a: Point, b: Point, c: Point, paint: Paint, light = 1) {
    this.positions.push(...a, ...b, ...c)
    const n = parseInt(paint, 16)
    const shade = (v: number) => Math.round((v & 255) * light)
    const { r, g, b: blue } = this.color.setHex((shade(n >> 16) << 16) | (shade(n >> 8) << 8) | shade(n))
    for (let i = 0; i < 3; i++) this.colors.push(r, g, blue)
  }
  quad(a: Point, b: Point, c: Point, d: Point, paint: Paint, light: number) {
    this.triangle(a, b, c, paint, light)
    this.triangle(a, c, d, paint, light)
  }
  box: Box = (x, y, z, w, h, d, paint) => {
    const a = x - w / 2,
      b = x + w / 2,
      l = z - d / 2,
      r = z + d / 2,
      t = y + h
    const A: Point = [a, t, l],
      B: Point = [b, t, l],
      C: Point = [b, t, r],
      D: Point = [a, t, r]
    const E: Point = [a, y, l],
      F: Point = [b, y, l],
      G: Point = [b, y, r],
      J: Point = [a, y, r]
    this.quad(A, D, C, B, paint, 1)
    this.quad(D, J, G, C, paint, 0.87)
    this.quad(A, B, F, E, paint, 0.69)
    this.quad(B, C, G, F, paint, 0.7)
    this.quad(A, E, J, D, paint, 0.9)
    // Only rotating parts can expose their undersides to the camera.
    if (this.closed) this.quad(E, F, G, J, paint, 0.79)
  }
  finish() {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    return geometry
  }
}

export function marker(paint: string, edge = false) {
  const model = new Model()
  const { box } = model
  if (edge) {
    box(0.49, 0.04, 0, 0.09, 0.15, 0.98, '411f42')
    box(0.49, 0.05, 0, 0.095, 0.16, 0.99, paint)
    box(0.49, 0.21, 0, 0.055, 0.02, 0.97, 'fff2cf')
  } else
    for (const s of [-1, 1]) {
      box(s * 0.44, 0.03, 0, 0.08, 0.05, 0.96, paint)
      box(0, 0.03, s * 0.44, 0.8, 0.05, 0.08, paint)
    }
  return model.finish()
}

export function shadow(paint: string) {
  const model = new Model()
  model.box(0, 0.01, 0, 0.65, 0.012, 0.6, paint)
  return model.finish()
}

export function crystal(space: boolean) {
  const model = new Model()
  const { box } = model
  box(0, 0.008, 0, 0.38, 0.012, 0.32, space ? '8375a5' : 'bf9860')
  const bottom: Point = [0, 0.14, 0],
    top: Point = [0, 0.79, 0]
  const q = Array.from(
    { length: 6 },
    (_, i): Point => [0.24 * Math.cos((i * pi) / 3), 0.49, 0.24 * Math.sin((i * pi) / 3)],
  )
  for (let i = 0; i < 6; i++) {
    const b = q[(i + 1) % 6]
    model.triangle(b, q[i], top, ['ffd45a', 'fff2cf', 'ffc228', 'fff386', 'fffbd4', 'ffab22'][i])
    model.triangle(q[i], b, bottom, ['ff9b27', 'ffcc39', 'd76231', 'ffb42c', 'ff8728', 'ffdc42'][i])
  }
  for (const [x, y] of [
    [-0.27, 0.66],
    [0.28, 0.34],
  ]) {
    box(x, y, 0, 0.045, 0.155, 0.04, 'fffbd8')
    box(x, y + 0.05, 0, 0.13, 0.04, 0.05, 'ffeb89')
  }
  return model.finish()
}

export type PathAxis = 'east-west' | 'north-south'

export function portalPath({ grid, heights }: Pick<Level, 'grid' | 'heights'>, x: number, y: number): PathAxis {
  const height = heights[y][x]
  function approaches(dx: number, dy: number) {
    let sides = 0,
      flat = 0
    for (const sign of [-1, 1]) {
      let col = x + sign * dx,
        row = y + sign * dy
      // Entering the goal allows a jump of one step or a drop of any height.
      if (!grid[row]?.[col] || grid[row][col] === '#' || height - heights[row][col] > 1) continue
      sides++
      while (heights[row]?.[col] === height && grid[row][col] !== '#') {
        flat++
        col += sign * dx
        row += sign * dy
      }
    }
    return { sides, flat }
  }
  // Prefer a through path, then the longer level stretch. A symmetric
  // junction keeps the model's default north-south opening.
  const ew = approaches(1, 0),
    ns = approaches(0, 1)
  const alongX = ew.sides === ns.sides ? ew.flat > ns.flat : ew.sides > ns.sides
  return alongX ? 'east-west' : 'north-south'
}

export function portal(space: boolean, active: boolean, path: PathAxis) {
  const model = new Model()
  const p = model.box
  p(0, 0, 0, 1, 0.1, 0.76, '625075')
  p(0, 0.1, 0, 0.94, 0.06, 0.65, space ? 'c6c6f5' : 'e3b77f')
  const light = active ? '54e3d0' : 'ffba61'
  const core = active
    ? ['96ffea', '54e3d0', '43dacb', '31c5bc', '26b0b2', '1f9aa4']
    : ['575378', '534d77', '474062', '40365b', '362f52', '2f2c51']
  for (let j = 0; j < 12; j++) {
    const w = j < 8 ? 0.81 : [0.75, 0.67, 0.53, 0.32][j - 8]
    p(0, 0.16 + j * 0.09, 0, w, 0.095, 0.17, active ? 'aaffea' : '948dad')
    p(0, 0.16 + j * 0.09, 0, w - 0.11, 0.096, 0.18, core[Math.min(5, j)])
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const a = sign * [0.425, 0.425, 0.425, 0.425, 0.39, 0.306, 0.17][i]
      p(a, 0.12 + i * 0.17, 0, 0.19, 0.171, 0.35, space ? '766aa8' : i % 2 ? '7f6994' : '9983a8')
      p(a, 0.25 + i * 0.17, 0, 0.19, 0.034, 0.36, 'c9bad4')
    }
    for (const yy of [0.16, 0.77]) p(0.43 * sign, yy, 0, 0.24, 0.093, 0.405, light)
    p(0.42 * sign, 0.38, 0, 0.09, 0.19, 0.38, space ? 'a6b0fe' : 'ddb8ac')
  }
  if (active || !space) {
    p(0, 1.18, 0, 0.34, 0.2, 0.39, active ? '23c6b7' : 'eb9953')
    p(0, 1.23, 0, 0.18, 0.19, 0.43, active ? 'bcffed' : 'fff4ac')
    if (!active) p(0, 1.25, 0, 0.095, 0.085, 0.45, '665477')
  }
  if (active) {
    for (const a of [-1, 1])
      for (let i = 0; i < 4; i++) p(a * (0.015 + 0.05 * i), 0.81 - 0.05 * i, 0, 0.084, 0.085, 0.216, 'fffce0')
    p(0, 0.41, 0, 0.09, 0.42, 0.217, 'fffce0')
  } else {
    // A hollow stone in the inactive gate. The arrow appears on activation.
    for (const a of [-1, 1])
      for (let i = 0; i < 4; i++)
        for (const b of [-1, 1])
          p(a * (0.015 + 0.05 * i), 0.66 + b * (0.15 - 0.05 * i), 0, 0.072, 0.077, 0.216, '9b97ba')
  }
  const gate = model.finish()
  if (path === 'east-west') gate.rotateY(pi / 2)
  return gate
}

export function robot(rainbow: boolean, costume?: (model: Model) => void) {
  const model = new Model()
  const p = model.box
  const ink = '292948',
    iv = rainbow ? 'ac89f7' : 'e9edff'
  for (let s of [-1, 1]) {
    p(0.035, 0.024, s * 0.145, 0.29, 0.135, 0.211, ink)
    p(0.06, 0.099, s * 0.145, 0.28, 0.086, 0.2, 'adb0cf')
    p(0, 0.18, s * 0.15, 0.127, 0.1, 0.12, ink)
    p(0, 0.28, s * 0.289, 0.16, 0.224, 0.117, iv)
    p(0.04, 0.25, s * 0.296, 0.148, 0.106, 0.133, ink)
  }
  p(0, 0.21, 0, 0.36, 0.33, 0.417, 'adb6dc')
  p(0.07, 0.25, 0, 0.31, 0.267, 0.4, iv)
  p(0.23, 0.31, 0, 0.035, 0.092, 0.13, '4dccc8')
  p(-0.215, 0.26, 0, 0.128, 0.26, 0.33, '5f5782')
  p(0, 0.47, 0, 0.467, 0.116, 0.52, 'ff6565')
  if (!costume) {
    p(-0.31, 0.45, 0.058, 0.29, 0.103, 0.188, 'ec425a')
    p(-0.5, 0.51, 0.061, 0.17, 0.115, 0.18, 'ff7674')
    p(-0.36, 0.349, 0.112, 0.23, 0.09, 0.135, 'c5365c')
  }
  p(0, 0.593, 0, 0.49, 0.5, 0.645, iv)
  p(0, 0.644, 0, 0.583, 0.365, 0.69, iv)
  if (rainbow) {
    const tones = ['ff657e', 'ff974f', 'ffdd5b', '69e4a0', '59bbff', 'ab8bff']
    tones.forEach((c, i) => {
      const z = (i - 2.5) * 0.108
      p(0, 1.091, z, 0.49, 0.004, 0.108, c)
      p(0.244, 1.008, z, 0.004, 0.085, 0.108, c)
      p(-0.244, 1.008, z, 0.004, 0.085, 0.108, c)
      p(0, 1.007, z, 0.583, 0.005, 0.108, c)
      p(0, 0.25, (i - 2.5) * 0.067, 0.46, 0.22, 0.067, c)
      p(0, 0.646 + i * 0.06, 0, 0.58, 0.06, 0.692, c)
    })
  }
  p(0.258, 0.615, 0, 0.095, 0.386, 0.55, ink)
  p(0.304, 0.671, 0, 0.055, 0.268, 0.58, ink)
  for (const s of [-1, 1]) {
    p(0.339, 0.734, 0.126 * s, 0.026, 0.13, 0.061, '69fff0')
    p(-0.046, 0.699, 0.347 * s, 0.238, 0.221, 0.073, '625d89')
    p(-0.04, 0.733, 0.388 * s, 0.15, 0.15, 0.037, rainbow ? 'ffe858' : 'bdc8ee')
  }
  if (costume) {
    costume(model)
    return model.finish()
  }
  p(-0.1, 1.078, 0, 0.044, 0.171, 0.045, ink)
  p(-0.1, 1.218, 0, 0.12, 0.105, 0.119, 'ff7065')
  // A two-tone triangular pointer over the visor reads even from behind.
  model.triangle([0.24, 1.106, -0.14], [0.24, 1.106, 0.14], [0.5, 1.106, 0], '27233f')
  model.triangle([0.26, 1.11, -0.09], [0.26, 1.11, 0.09], [0.446, 1.11, 0], 'ff6865')
  return model.finish()
}

export function terrain(col: number, row: number, { grid, heights }: Level, space: boolean) {
  const width = grid[0].length,
    height = grid.length,
    level = heights[row][col],
    wall = grid[row][col] === '#'
  let seed = 6789 + row * width + col
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const pick = (a: string[]) => a[Math.floor(rnd() * a.length)]
  const model = new Model()
  const { box } = model
  const x = 0,
    y = 0,
    z = 0
  const bottom = -0.55 - rnd() * 0.15 - level * STEP
  const atEdge = (s: number, coord: number, length: number) => coord === (s === 1 ? 0 : length - 1)
  if (space) {
    box(0, bottom, 0, 0.94, 0.12, 0.94, '3c385b')
    box(0, bottom + 0.1, 0, 0.97, -bottom - 0.25, 0.97, '514873')
    for (const s of [-1, 1]) {
      for (let v = -0.36; v > bottom + 0.12; v -= STEP) {
        box(s * 0.49, v, 0, 0.02, 0.071, 0.62, '6ac4ef')
        box(0, v, s * 0.49, 0.62, 0.071, 0.02, '79acf4')
        box(0, v + 0.07, s * 0.49, 0.74, 0.032, 0.02, '8a7fbf')
        box(s * 0.49, v + 0.07, 0, 0.02, 0.032, 0.74, '8a7fbf')
      }
    }
    box(0, -0.19, 0, 0.99, 0.13, 0.99, '9186c2')
    box(0, -0.09, 0, 0.98, 0.08, 0.98, 'd8cef1')
    box(0, -0.02, 0, 0.83, 0.014, 0.83, '847cb1')
    box(0, -0.006, 0, 0.77, 0.007, 0.77, 'c2c3ef')
    for (const s of [-1, 1]) for (const t of [-1, 1]) box(t * 0.34, 0, s * 0.34, 0.06, 0.004, 0.06, '9186c2')
    if (wall) {
      box(0, 0, 0, 0.72, 0.56, 0.72, '73659b')
      box(0, 0.53, 0, 0.75, 0.13, 0.75, 'dbd6fa')
      box(0, 0.66, 0, 0.51, 0.04, 0.51, '6b6199')
      for (const s of [-1, 1])
        for (let n = 0; n < 3; n++) {
          box(n * 0.2 - 0.2, 0.27, s * 0.366, 0.12, 0.17, 0.02, '7dceee')
          box(s * 0.366, 0.27, n * 0.2 - 0.2, 0.02, 0.17, 0.12, '8abafb')
        }
      if ((col === 0 || row === height - 1) && rnd() < 0.44) {
        box(0, 0.7, 0, 0.06, 0.54, 0.06, 'e4caff')
        box(0, 1.21, 0, 0.146, 0.14, 0.146, 'ff7e7b')
        box(0, 0.7, 0, 0.24, 0.14, 0.24, 'b6b5ec')
      }
    }
    return model.finish()
  }
  function blossom(x: number, y: number, z: number, c: string) {
    box(x, y, z, 0.036, 0.13, 0.036, '428055')
    box(x, y + 0.096, z, 0.17, 0.063, 0.078, c)
    box(x, y + 0.096, z, 0.078, 0.063, 0.17, c)
    box(x, y + 0.157, z, 0.05, 0.024, 0.05, 'ffe183')
  }
  function tuft(x: number, y: number, z: number) {
    for (let i = 0; i < 3; i++)
      box(
        x + (i - 1) * 0.045,
        y,
        z + rnd() * 0.05,
        0.039,
        0.044 + rnd() * 0.105,
        0.042,
        pick(['81c755', 'c6e56d', '559b58']),
      )
  }
  function tree(x: number, y: number, z: number, s: number) {
    const p: Box = (u, v, t, w, h, d, c) => box(x + s * u, y + s * v, z + s * t, w * s, h * s, d * s, c)
    p(0, 0, 0, 0.32, 0.72, 0.32, '905057')
    p(0, 0, 0, 0.45, 0.17, 0.43, '693f57')
    for (const [w, b, c] of [
      [1.14, 0.44, '22665a'],
      [1.04, 0.63, '318458'],
      [0.93, 0.84, '49a65c'],
      [0.67, 1.05, '7cc456'],
      [0.38, 1.2, 'a4d75e'],
    ] as const) {
      p(0, b, 0, w, 0.24, w * 0.62, c)
      p(0, b, 0, w * 0.64, 0.24, w, c)
      for (let i = 0; i < 9; i++) {
        let t = rnd() * 2 * pi
        p(Math.cos(t) * w * 0.43, b + rnd() * 0.09, Math.sin(t) * w * 0.43, 0.18, 0.165, 0.18, c)
      }
    }
    for (let i = 0; i < 9; i++) {
      const a = rnd() * pi * 2
      p(
        0.45 * Math.cos(a),
        0.78 + rnd() * 0.24,
        0.45 * Math.sin(a),
        0.076,
        0.082,
        0.08,
        pick(['ffb583', 'fff0b7', 'ffe58f']),
      )
    }
  }
  box(x, bottom, z, 0.96, 0.25, 0.96, '48416b')
  for (let b = bottom + 0.18; b < y - 0.16; b += 0.29) {
    box(x, b, z, 0.99, Math.min(y - 0.16 - b, 0.29), 0.99, pick(['8e5660', 'aa6660', 'a46962', '965867', 'aa7266']))
    for (const s of [-1, 1])
      for (let k = 0; k < 3; k++) {
        const u = rnd() * 0.75 - 0.375,
          cn = pick(['c48267', '784869', 'bd755e'])
        if (atEdge(s, row, height)) box(x + u, b + 0.02, z + s * 0.496, 0.19, 0.084, 0.017, cn)
        if (atEdge(s, col, width)) box(x + s * 0.496, b + 0.017, z + u, 0.017, 0.081, 0.19, cn)
      }
  }
  box(x, y - 0.205, z, 1, 0.15, 1, '498360')
  box(x, y - 0.098, z, 0.993, 0.084, 0.993, wall ? 'a4d65d' : 'c99569')
  box(
    x,
    y - 0.028,
    z,
    0.944,
    0.029,
    0.944,
    wall ? pick(['94c959', '92ce64']) : pick(['ffe0a5', 'ffdfad', 'f6d69d', 'ffdfa7']),
  )
  for (let k = 0; k < 10; k++) {
    const u = Math.round(rnd() * 26 - 13) / 32,
      v = Math.round(rnd() * 26 - 13) / 32
    box(
      x + u,
      y + 0.001,
      z + v,
      (1 + Math.floor(rnd() * 3)) / 32,
      0.006,
      1 / 32,
      wall ? pick(['b6e367', '7dba4d']) : pick(['ffe7b9', 'edc38e', 'fff2ce']),
    )
  }
  for (const m of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      const u = rnd() * 0.9 - 0.45,
        d = 0.074 + rnd() * 0.19
      if (atEdge(m, col, width)) box(x + m * 0.494, y - d, z + u, 0.049, d, 0.094, pick(['74b452', '599555']))
      if (atEdge(m, row, height)) box(x + u, y - d, z + m * 0.494, 0.103, d, 0.061, pick(['75b951', '589a59']))
    }
  }
  if (wall) {
    for (let k = 0; k < 8; k++) tuft(x + rnd() * 0.84 - 0.42, y, z + rnd() * 0.84 - 0.42)
    if ((!col && row > 0) || (height > 3 && !row && col === 1) || (row === height - 1 && col === 1)) {
      // The large corner tree would overhang an adjacent arch.
      const corner = !col && row === height - 1
      const cornerSize = grid[row][col + 1] === 'G' || grid[row - 1]?.[col] === 'G' ? 0.88 : 1.24
      tree(x, y, z, corner ? cornerSize : 0.62 + 0.28 * rnd())
    } else
      for (let k = 0; k < 4; k++) {
        const u = x + rnd() * 0.54 - 0.27,
          v = z + rnd() * 0.54 - 0.27
        box(u, y, v, 0.33, 0.214, 0.33, '4f9d55')
        box(u, y + 0.19, v, 0.24, 0.12, 0.24, '85c950')
        blossom(u, y + 0.31, v, pick(['ff837a', 'fff2ce', 'ffafa8']))
      }
  }
  return model.finish()
}
