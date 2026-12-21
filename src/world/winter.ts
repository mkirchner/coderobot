import type { Level } from '../core'
import { Model, STEP, type PathAxis } from './models'

export function santaCostume(model: Model) {
  const p = model.box
  // The robot faces +X. The folded hat points back, away from the visor.
  p(0, 1.015, 0, .66, .115, .77, 'fff7ed')
  p(-.02, 1.13, 0, .57, .12, .68, 'dc2347')
  p(-.065, 1.25, 0, .49, .1, .56, 'f6384d')
  p(-.14, 1.35, 0, .39, .09, .41, 'ff4b52')
  p(-.235, 1.44, 0, .24, .065, .29, 'ff635d')
  p(-.385, 1.31, 0, .16, .15, .24, 'e92e47')
  p(-.46, 1.23, 0, .11, .13, .15, 'b81f42')
  p(-.51, 1.095, 0, .18, .23, .18, 'fffaf0')
  p(-.51, 1.13, 0, .245, .145, .24, 'fff9ed')
  // An arrow on the front lip remains visible from behind.
  model.triangle([.28, 1.14, -.18], [.28, 1.14, .18], [.59, 1.14, 0], '271f43')
  model.triangle([.32, 1.145, -.1], [.32, 1.145, .1], [.51, 1.145, 0], 'ffda52')

  // Gathered sack, tied just under the pompom.
  p(-.43, .115, 0, .34, .15, .44, '8e4340')
  p(-.445, .18, 0, .46, .32, .55, 'ca7243')
  p(-.465, .25, 0, .48, .2, .48, 'eb9149')
  p(-.46, .5, 0, .37, .1, .44, 'ec9b4e')
  p(-.465, .6, 0, .27, .08, .31, 'f6ad64')
  p(-.46, .68, 0, .23, .085, .25, 'cf213c')
  p(-.46, .765, 0, .27, .085, .34, 'e58a4d')
  // One small parcel is already packed, even on the first delivery.
  p(-.5, .784, -.226, .215, .217, .2, 'f4274c')
  p(-.5, .924, -.226, .247, .08, .227, 'ff5955')
  p(-.5, .784, -.226, .253, .224, .057, 'ffdc4c')
  p(-.5, .784, -.226, .057, .224, .237, 'ffca35')
  for (const sign of [-1, 1]) {
    p(-.46, .85, sign * .12, .3, .06, .16, 'ffc972')
    p(-.596, .64, sign * .104, .08, .12, .12, 'ff5353')
    p(-.65, .48, sign * .1, .047, .17, .062, 'e42d45')
    p(-.51, .28, sign * .28, .075, .185, .015, 'ffa952')
  }
}

export function present() {
  const model = new Model()
  const p = model.box
  p(0, .01, 0, .61, .016, .61, '8ea5cf')
  p(0, .03, 0, .54, .38, .54, 'ef2746')
  p(0, .305, 0, .55, .055, .55, 'aa1641')
  p(0, .36, 0, .6, .12, .6, 'ff5350')
  // Crossed satin ribbon and two open loops.
  for (const w of [.56, .61]) {
    const y = w === .56 ? .03 : .36
    const h = w === .56 ? .33 : .13
    p(0, y, 0, w, h, .11, 'ffca35')
    p(0, y, 0, .11, h, w, 'ffdb48')
  }
  for (const sign of [-1, 1]) {
    p(sign * .14, .49, 0, .2, .05, .13, 'f79124')
    p(sign * .216, .54, 0, .055, .1, .13, 'ffba20')
    p(sign * .143, .64, 0, .19, .053, .13, 'fff478')
    p(sign * .081, .58, 0, .058, .07, .13, 'ffda38')
  }
  p(0, .49, 0, .145, .13, .16, 'ffed5f')
  return model.finish()
}

function mistletoe(p: Model['box'], side: number) {
  // A forked sprig hanging on each face of the lintel.
  for (const s of [-1, 1]) {
    p(s * .115, 1.27, side * .24, .18, .096, .09, '205938')
    p(s * .24, 1.22, side * .245, .17, .11, .085, '389347')
    p(s * .335, 1.29, side * .245, .12, .1, .082, '90d54c')
    p(s * .105, 1.13, side * .25, .085, .18, .088, '3db45a')
    p(s * .16, 1.09, side * .25, .09, .095, .08, '92df5f')
    p(s * .05, 1.19, side * .32, .085, .09, .082, 'ffffea')
    p(s * .113, 1.37, side * .27, .133, .118, .089, 'f02343')
    p(s * .137, 1.47, side * .267, .083, .05, .092, 'ff6960')
  }
  p(0, 1.115, side * .32, .085, .084, .081, 'fffbea')
  p(0, 1.335, side * .309, .125, .124, .085, 'ff5246')
}

export function frontDoor(active: boolean, path: PathAxis) {
  const model = new Model()
  const p = model.box
  p(0, .01, 0, 1, .095, .68, '554066')
  p(0, .105, 0, .97, .057, .61, active ? 'ffbb4a' : 'bd8391')
  p(0, .16, 0, .81, 1.2, .17, '552837')
  for (let i = -2; i <= 2; i++) p(i * .145, .17, 0, .134, 1.14, .19, i % 2 ? 'b44f34' : 'ca673c')
  for (const s of [-1, 1]) {
    p(s * .434, .1, 0, .15, 1.28, .33, '6f3946')
    p(s * .434, .16, 0, .09, 1.22, .346, 'a4563c')
    p(s * .434, .09, 0, .193, .18, .36, '70425a')
    p(s * .434, 1.185, 0, .18, .1, .38, 'd5894e')
  }
  // An inset four-pane window, brass handle and hinges, visible from both sides.
  p(0, .675, 0, .49, .46, .226, '693039')
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    p(x * .103, .812 + y * .1, 0, .169, .157, .24, active ? 'fff9a4' : '455281')
    p(x * .103, .812 + y * .1, 0, .169, .042, .25, active ? 'ffb933' : '687daf')
  }
  for (const y of [.29, 1.04]) p(-.298, y, 0, .135, .062, .223, '472941')
  p(.262, .416, 0, .092, .175, .236, '743638')
  p(.262, .481, 0, .116, .101, .341, 'ffcb47')
  p(0, 1.29, 0, 1.06, .16, .439, '774146')
  p(0, 1.45, 0, 1.116, .092, .481, 'd4e7ff')
  p(0, 1.542, 0, 1.01, .06, .415, 'fffaff')
  for (const side of [-1, 1]) mistletoe(p, side)
  if (active) {
    p(0, .23, 0, .096, .346, .272, 'ffffb5')
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      p(s * (.024 + .042 * i), .537 - .042 * i, 0, .079, .079, .274, 'ffffd3')
    }
  }
  const door = model.finish()
  if (path === 'east-west') door.rotateY(Math.PI / 2)
  return door
}

function fir(box: Model['box'], scale: number) {
  const p: Model['box'] = (x, y, z, w, h, d, c) =>
    box(x * scale, y * scale, z * scale, w * scale, h * scale, d * scale, c)
  p(0, 0, 0, .25, .48, .25, '7a4351')
  for (let tier = 0; tier < 3; tier++) {
    const y = .2 + tier * .32, w = .95 - .21 * tier
    p(0, y, 0, w, .19, w * .72, '155161')
    p(0, y, 0, w * .72, .18, w, '16625f')
    p(0, y + .14, 0, w * .85, .13, w * .85, '248675')
    p(0, y + .27, 0, w * .76, .079, w * .76, 'c9ebff')
    for (const s of [-1, 1]) {
      p(s * .27 * w, y + .16, s * .38 * w, .127, .116, .12, 'e4faff')
      p(s * .49 * w, y + .118, -s * .16 * w, .094, .096, .088, tier === 1 ? 'fff291' : 'ff5964')
      p(-s * .18 * w, y + .105, s * .48 * w, .082, .098, .09, tier === 1 ? 'ff5964' : 'ffdc64')
    }
  }
  p(0, 1.18, 0, .249, .14, .249, 'edfbff')
  p(0, 1.32, 0, .119, .133, .119, 'fffaff')
}

export function snow(col: number, row: number, { grid, heights }: Level) {
  const model = new Model()
  const p = model.box
  const wall = grid[row][col] === '#'
  let seed = 60 + row * grid[0].length + col
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const bottom = -.54 - rnd() * .15 - heights[row][col] * STEP
  p(0, bottom, 0, .935, .18, .935, '383e78')
  p(0, bottom + .12, 0, .982, -bottom - .21, .982, '5a78b6')
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    const u = i * .194 - .39, depth = .24 + rnd() * .22
    const paint = ['7ea9db', '93c9ed', '82bdec'][i % 3]
    p(u, -depth, s * .493, .168, depth - .12, .013, paint)
    p(s * .493, -depth, u, .013, depth - .12, .168, paint)
  }
  p(0, -.19, 0, 1, .126, 1, 'bfe4ff')
  p(0, -.079, 0, .997, .059, .997, wall ? 'abc7ef' : '779ed3')
  p(0, -.033, 0, .95, .034, .95, wall ? 'eeffff' : 'cdedff')
  for (let i = 0; i < 8; i++) {
    const u = Math.round(rnd() * 26 - 13) / 32
    const v = Math.round(rnd() * 26 - 13) / 32
    p(u, .001, v, .09375, .005, .03125, i % 2 ? 'faffff' : 'b1d5f3')
  }
  if (wall) {
    const nearDoor = grid[row][col + 1] === 'G' ||
      grid[row][col - 1] === 'G' || grid[row - 1]?.[col] === 'G' || grid[row + 1]?.[col] === 'G'
    if (!nearDoor && (col === 0 || (row === 0 && col % 2))) {
      fir(p, .85 + rnd() * .17)
    } else {
      // Low snow-covered holly hedges leave the path easy to read.
      p(0, 0, 0, .79, .24, .79, '195564')
      for (const x of [-.2, .2]) for (const z of [-.2, .2]) {
        const h = .232 + rnd() * .13
        p(x, .12, z, .43, h - .08, .43, '278375')
        p(x, h + .04, z, .41, .099, .41, 'c6ecff')
        p(x, h + .139, z, .316, .063, .316, 'f4fcff')
        p(x * 2.07, h - .05, z, .085, .08, .08, 'ff5364')
        p(x, h - .074, z * 2.07, .08, .08, .085, 'ff7361')
      }
    }
  }
  return model.finish()
}
