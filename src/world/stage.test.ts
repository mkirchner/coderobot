import { Mesh, Raycaster, type OrthographicCamera, type Scene, Vector3 } from 'three'
import { afterEach, expect, test, vi } from 'vitest'
import { initialState, step } from '../core'
import { levels } from '../menus/levels'
import { Stage, type WorldProps } from './stage'

// Keep the actual camera, geometry and input handlers. Only replace the display.
const render = vi.fn<(scene: Scene, camera: OrthographicCamera) => void>()
vi.mock('./renderer', () => ({ renderer: () => ({ render, setSize() {}, dispose() {} }) }))
afterEach(() => {
  render.mockClear()
  vi.unstubAllGlobals()
})

function setup(level: WorldProps['level'], width: number, height: number, options?: Partial<Pick<WorldProps, 'world' | 'preview'>>) {
  let frame: FrameRequestCallback
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    frame = cb
    return 1
  })
  vi.stubGlobal('cancelAnimationFrame', () => {})
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  vi.stubGlobal('window', new EventTarget())
  const canvas = Object.assign(new EventTarget(), {
    clientWidth: width, clientHeight: height, dataset: { turn: '' }, setPointerCapture() {},
    getContext: () => ({ clearRect() {} }),
  }) as unknown as HTMLCanvasElement
  const props: WorldProps = { level, state: initialState(level), duration: 0, world: 'forest', skin: 'silver', ...options }
  const stage = new Stage(canvas, canvas, null, props)
  const camera = render.mock.calls[0][1]
  function measure() {
    // A vertical edge has the same projected length at every yaw.
    const origin = new Vector3().project(camera)
    const tip = new Vector3(0, 1, 0).project(camera)
    return { center: origin.y, pixels: (tip.y - origin.y) * height / 2 }
  }
  function pointer(type: string, fraction: number, pointerId = 1) {
    canvas.dispatchEvent(Object.assign(new Event(type), {
      pointerId, button: 0, clientX: fraction * width, clientY: height / 2,
    }))
  }
  const draw = (delay = 0) => frame(performance.now() + delay)
  return { canvas, stage, props, pointer, measure, draw }
}

test.each([
  [levels[0], 910, 888],
  [levels[15], 360, 294],
  [levels[15], 360, 720],
] as const)('Maßstab und Mitte beim Ziehen und Einrasten – %s, %i × %i', (level, w, h) => {
  const { stage, canvas, measure, pointer, draw } = setup(level, w, h)
  const start = measure()
  expect(start.pixels).toBeGreaterThan(0)
  pointer('pointerdown', 0.1)
  for (const fraction of [0.18, 0.26, 0.35, 0.42, 0.67, 0.82]) {
    pointer('pointermove', fraction)
    draw()
    expect(measure().pixels).toBeCloseTo(start.pixels, 8)
    expect(measure().center).toBeCloseTo(start.center, 8)
  }
  expect(Number(canvas.dataset.turn)).toBeCloseTo(1.75)
  pointer('pointerup', 0.82)
  draw(120)
  expect(measure().pixels).toBeCloseTo(start.pixels, 8)
  draw(300)
  expect(canvas.dataset.turn).toBe('2')
  expect(measure().pixels).toBeCloseTo(start.pixels, 8)
  stage.dispose()
})

test.each(levels)('Die Vorschau von Robo-Santa zeigt die ganze Insel in $id', level => {
  const { stage } = setup(level, 320, 165, { world: 'santa', preview: true })
  const [scene, camera] = render.mock.calls[0]
  const point = new Vector3()
  let extent = 0
  scene.updateMatrixWorld()
  scene.traverseVisible(mesh => {
    if (!(mesh instanceof Mesh)) return
    const points = mesh.geometry.getAttribute('position')
    for (let i = 0; i < points.count; i++) {
      point.fromBufferAttribute(points, i).applyMatrix4(mesh.matrixWorld).project(camera)
      extent = Math.max(extent, Math.abs(point.x), Math.abs(point.y))
    }
  })
  expect(extent).toBeGreaterThan(0)
  expect(extent).toBeLessThan(1)
  stage.dispose()
})

test.each(['forest', 'space', 'santa'] as const)('Treppenlicht behält den Maßstab beim Sammeln, am Ziel und beim Drehen in %s', world => {
  const { stage, canvas, props, measure, pointer, draw } = setup(levels[15], 910, 888, { world })
  const start = measure()
  let state = props.state
  const climb = ['L', 'S', 'R', 'F'] as const
  for (const command of [...climb, ...climb, ...climb]) {
    state = step(props.level, state, command).state
    stage.update({ ...props, state })
    draw()
    expect(measure().pixels).toBeCloseTo(start.pixels, 8)
    expect(measure().center).toBeCloseTo(start.center, 8)
  }
  expect(state.collected).toHaveLength(2)
  pointer('pointerdown', 0.1)
  pointer('pointermove', 0.34)
  draw()
  expect(measure().pixels).toBeCloseTo(start.pixels, 8)
  pointer('pointerup', 0.34)
  stage.reset()
  draw(120)
  expect(measure().pixels).toBeCloseTo(start.pixels, 8)
  draw(300)
  expect(canvas.dataset.turn).toBe('0')
  expect(measure().pixels).toBeCloseTo(start.pixels, 8)
  stage.dispose()
})

test('Mausrad, Tasten und zwei Finger lassen die Kamera unverändert', () => {
  const { stage, canvas, measure, pointer, draw } = setup(levels[0], 360, 294)
  const start = measure()
  const wheel = (ctrlKey = false) => canvas.dispatchEvent(Object.assign(
    new Event('wheel', { cancelable: true }), { deltaY: -120, ctrlKey },
  ))
  expect(wheel()).toBe(true)
  expect(wheel(true)).toBe(false)
  for (const type of ['gesturestart', 'gesturechange']) {
    expect(canvas.dispatchEvent(new Event(type, { cancelable: true }))).toBe(false)
  }
  for (const key of ['+', '-']) {
    expect(window.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { key }))).toBe(true)
    draw()
    expect(measure()).toEqual(start)
  }
  pointer('pointerdown', .4)
  pointer('pointerdown', .6, 2)
  pointer('pointermove', .1)
  pointer('pointermove', .9, 2)
  pointer('pointerup', .9, 2)
  pointer('pointermove', .3)
  pointer('pointerup', .3)
  draw(300)
  expect(measure()).toEqual(start)
  expect(canvas.dataset.turn).toBe('0')
  stage.dispose()
  expect(wheel(true)).toBe(true)
})

test.each(['forest', 'space', 'santa'] as const)('Zugbrücken und Hebel folgen dem Spielzustand in %s', world => {
  const grid = ['>....', '####.', '####.', '####G']
  const level: WorldProps['level'] = {
    ...levels[0], grid, heights: grid.map(line => Array(line.length).fill(0)),
    bridges: [
      { deck: [2, 0], lever: [1, 0], raised: true },
      { deck: [4, 2], lever: [3, 0], raised: false },
    ],
  }
  const { stage, props, measure, draw } = setup(level, 720, 540, { world })
  const [scene] = render.mock.calls[0]
  const [first, second] = scene.children.filter(obj => obj.name === 'drawbridge')
  const [left, right] = scene.children.filter(obj => obj.name === 'lever')
  const start = measure()
  const raised = first.rotation.x
  const rest = left.rotation.z
  expect(raised).toBeLessThan(-1.4)
  expect(second.rotation.x).toBeCloseTo(0)
  expect(first.rotation.y - second.rotation.y).toBeCloseTo(Math.PI / 2)
  expect(right.rotation.z).toBe(rest)
  // Look straight down through the middle of the gap, clear of the hinges.
  const ray = new Raycaster(new Vector3(0, 2, 1.5), new Vector3(0, -1, 0))
  function surface() {
    scene.updateMatrixWorld()
    return ray.intersectObjects(scene.children.filter(obj => obj.visible))[0]?.object
  }
  expect(surface()).toBeUndefined()
  let state = step(level, props.state, 'F').state
  stage.update({ ...props, state, duration: 10000 })
  draw(6000)
  expect(first.rotation.x).toBeGreaterThan(raised)
  expect(first.rotation.x).toBeLessThan(0)
  expect(Math.abs(left.rotation.z)).toBeLessThan(Math.abs(rest))
  draw(10000)
  expect(first.rotation.x).toBeCloseTo(0)
  expect(surface()).toBe(first)
  expect(left.rotation.z).toBeCloseTo(-rest)
  expect(right.rotation.z).toBe(rest)
  expect(measure()).toEqual(start)

  // Walk over the lowered span and throw the other lever.
  state = step(level, state, 'F').state
  state = step(level, state, 'F').state
  stage.update({ ...props, state })
  draw()
  expect(first.rotation.x).toBeCloseTo(0)
  expect(second.rotation.x).toBeCloseTo(raised)
  expect(right.rotation.z).toBeCloseTo(-rest)
  expect(measure()).toEqual(start)
  stage.update(props)
  draw()
  expect(first.rotation.x).toBeCloseTo(raised)
  expect(second.rotation.x).toBeCloseTo(0)
  expect(left.rotation.z).toBe(rest)
  expect(right.rotation.z).toBe(rest)

  const plain = { ...level, bridges: undefined }
  stage.update({ ...props, level: plain, state: initialState(plain) })
  draw()
  expect(scene.getObjectByName('lever')).toBeUndefined()
  expect(scene.getObjectByName('drawbridge')).toBeUndefined()
  expect(surface()).toBeDefined()
  stage.dispose()
})
