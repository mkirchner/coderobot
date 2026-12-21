import { type OrthographicCamera, Vector3 } from 'three'
import { afterEach, expect, test, vi } from 'vitest'
import { initialState, step } from '../core'
import { levels } from '../menus/levels'
import { Stage, type WorldProps } from './stage'

// Keep the actual camera, geometry and input handlers. Only replace the display.
const render = vi.fn<(_scene: unknown, camera: OrthographicCamera) => void>()
vi.mock('./renderer', () => ({ renderer: () => ({ render, setSize() {}, dispose() {} }) }))
afterEach(() => {
  render.mockClear()
  vi.unstubAllGlobals()
})

function setup(level: WorldProps['level'], width: number, height: number) {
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
  const props: WorldProps = { level, state: initialState(level), duration: 0, world: 'forest', skin: 'silver' }
  const stage = new Stage(canvas, canvas, null, props)
  const camera = render.mock.calls[0][1]
  function measure() {
    // A vertical edge has the same projected length at every yaw.
    const origin = new Vector3().project(camera)
    const tip = new Vector3(0, 1, 0).project(camera)
    return { center: origin.y, pixels: (tip.y - origin.y) * height / 2 }
  }
  function pointer(type: string, fraction: number) {
    canvas.dispatchEvent(Object.assign(new Event(type), {
      pointerId: 1, button: 0, clientX: fraction * width, clientY: height / 2,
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

test('Treppenlicht behält den Zoom bei Bewegung, Kristallen, Portal und Kompass', () => {
  const { stage, canvas, props, measure, pointer, draw } = setup(levels[15], 910, 888)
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
  canvas.dispatchEvent(Object.assign(new Event('wheel'), { deltaY: -120 }))
  draw()
  const zoom = measure().pixels
  expect(zoom).toBeGreaterThan(start.pixels)
  pointer('pointerdown', 0.1)
  pointer('pointermove', 0.34)
  draw()
  expect(measure().pixels).toBeCloseTo(zoom, 8)
  pointer('pointerup', 0.34)
  stage.reset()
  draw(120)
  expect(measure().pixels).toBeCloseTo(zoom, 8)
  draw(300)
  expect(canvas.dataset.turn).toBe('0')
  expect(measure().pixels).toBeCloseTo(zoom, 8)
  stage.dispose()
})
