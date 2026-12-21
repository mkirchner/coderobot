import {
  Box3,
  BufferGeometry,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Ray,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
} from 'three'
import type { Level, RobotState } from '../core'
import { crystal, marker, portal, portalPath, robot, shadow, STEP, terrain } from './models'
import { renderer } from './renderer'

export type WorldProps = {
  level: Level
  state: RobotState
  previous?: RobotState
  world: 'forest' | 'space'
  skin: 'silver' | 'rainbow'
  duration: number
  onRotate?: () => void
  preview?: boolean
  onCell?: (x: number, y: number) => void
  onStrokeEnd?: () => void
  cursor?: { x: number; y: number }
  guides?: boolean
  collision?: boolean
  hint?: boolean
}

type Part = Mesh<BufferGeometry, MeshBasicMaterial>
type Cell = { body: Part; bounds: Box3; x: number; y: number; index: number }
const quarter = Math.PI / 2
const jumpLift = 0.49, walkLift = 0.061
const sinPitch = 1 / Math.sqrt(3),
  cosPitch = Math.sqrt(2 / 3)
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))
const mix = (from: number, to: number, t: number) => from + (to - from) * t
const ease = (t: number) => t * t * (3 - 2 * t)
const heading = (dir: RobotState['dir']) => ({ N: -1, E: -2, S: 1, W: 0 })[dir]
const delta = (turns: number) => (((turns % 4) + 5) % 4) - 1
const cardinals = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
]

// A vertex at distance r from the rotation axis sweeps from -r to r
// horizontally. At fixed pitch its vertical excursion is ±r sin(pitch).
function orbit({ geometry, position }: Part) {
  let low = Infinity, high = -Infinity, radius = 0
  const points = geometry.getAttribute('position')
  for (let i = 0; i < points.count; i++) {
    const r = Math.hypot(position.x + points.getX(i), position.z + points.getZ(i))
    const v = -(position.y + points.getY(i)) * cosPitch
    radius = Math.max(radius, r)
    low = Math.min(low, v - r * sinPitch)
    high = Math.max(high, v + r * sinPitch)
  }
  return { low, high, radius }
}

function drawCompass(canvas: HTMLCanvasElement, yaw: number) {
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, 33, 33)
  const angle = Math.atan2(Math.cos(yaw) * sinPitch, -Math.sin(yaw))
  const nx = Math.cos(angle),
    ny = Math.sin(angle)
  for (let i = -16; i <= 16; i++)
    for (let j = -16; j <= 16; j++) {
      const r = Math.hypot(i, j)
      if (r > 15.7) continue
      let color =
        r > 14.1 ? '#100f2b' : r > 13 ? '#f2ae60' : r > 11.8 ? '#fff0b0' : r > 10.9 ? '#1e163b' : '#34335d'
      if (r < 10.5 && (!i || !j)) color = '#aaa1d8'
      if (r < 10.5 && r > 8 && Math.abs(i) === Math.abs(j)) color = '#9792be'
      const f = nx * i + ny * j,
        t = ny * i - nx * j
      if (Math.abs(f) * 0.38 + Math.abs(t) < 4.4) color = '#140e2a'
      if (Math.abs(f) * 0.35 + Math.abs(t) < 3.55)
        color = f > 0 ? (t < 0 ? '#ff8b79' : '#e65154') : t > 0 ? '#fff4d8' : '#b8bfda'
      if (r < 2.1) color = '#302843'
      if (r < 1.6) color = '#ffd45a'
      ctx.fillStyle = color
      ctx.fillRect(i + 16, j + 16, 1, 1)
    }
}

// A Stage lives as long as its canvas. React sends the next logical state at a
// command boundary. Nothing here changes the level, the interpreter or its clock.
export class Stage {
  private scene = new Scene()
  private camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  private solid = new MeshBasicMaterial({ vertexColors: true })
  private faded = this.solid.clone()
  private engine: ReturnType<typeof renderer>
  private props!: WorldProps
  private mapKey = ''
  private cells: Cell[] = []
  private gems = new Map<number, Part>()
  private gates: Part[] = []
  private actor!: Part
  private footprint!: Part
  private hilite!: Part
  private fault!: Part
  private rim!: Part
  private previous!: RobotState
  private start = 0
  private duration = 0
  private width = 1
  private height = 1
  private framing!: { low: number; high: number; spanX: number }
  private scale = 1
  private zoom = 1
  private pan = new Vector2()
  private turn = 0
  private spin?: { from: number; to: number; start: number }
  private frame = 0
  private observer: ResizeObserver
  private canvas: HTMLCanvasElement
  private compass: HTMLCanvasElement | null
  private overlay: HTMLCanvasElement
  private viewVector = new Vector3()
  private pressed = new Map<number, Vector2>()
  private drawing = false
  private moved = false
  private visited = new Set<number>()

  constructor(
    canvas: HTMLCanvasElement,
    overlay: HTMLCanvasElement,
    compass: HTMLCanvasElement | null,
    props: WorldProps,
  ) {
    this.canvas = canvas
    this.overlay = overlay
    this.compass = compass
    this.engine = renderer(canvas)
    // Dither only the intervening blocks, maintaining crisp edges and correct
    // depth where translucent leaves, brick layers and the robot overlap.
    this.faded.name = 'faded'
    this.faded.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        'if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 3.0) > 0.5) discard;',
      )
    }
    this.update(props)
    this.observer = new ResizeObserver(this.resize)
    this.observer.observe(canvas)
    this.resize()
    canvas.addEventListener('webglcontextrestored', this.request)
    if (!props.preview) {
      window.addEventListener('keydown', this.key)
      canvas.addEventListener('wheel', this.wheel, { passive: false })
      canvas.addEventListener('pointerdown', this.down)
      canvas.addEventListener('pointermove', this.move)
      canvas.addEventListener('pointercancel', this.up)
      canvas.addEventListener('pointerup', this.up)
    }
  }

  private clear() {
    this.scene.traverse((mesh) => {
      if (mesh instanceof Mesh) mesh.geometry.dispose()
    })
    this.scene.clear()
    this.cells = []
    this.gems.clear()
    this.gates = []
  }

  dispose() {
    cancelAnimationFrame(this.frame)
    this.observer.disconnect()
    this.clear()
    this.solid.dispose()
    this.faded.dispose()
    this.engine.dispose()
    window.removeEventListener('keydown', this.key)
    this.canvas.removeEventListener('webglcontextrestored', this.request)
    this.canvas.removeEventListener('wheel', this.wheel)
    this.canvas.removeEventListener('pointerdown', this.down)
    this.canvas.removeEventListener('pointermove', this.move)
    this.canvas.removeEventListener('pointercancel', this.up)
    this.canvas.removeEventListener('pointerup', this.up)
  }

  private resize = () => {
    this.width = Math.max(1, this.canvas.clientWidth)
    this.height = Math.max(1, this.canvas.clientHeight)
    const pixel = this.width >= 750 && this.height >= 550 ? 2 : 1
    this.engine.setSize(Math.ceil(this.width / pixel), Math.ceil(this.height / pixel))
    this.overlay.width = this.width
    this.overlay.height = this.height
    this.render(performance.now())
  }

  private part(geometry: BufferGeometry, position?: Vector3) {
    const object = new Mesh(geometry, this.solid)
    if (position) object.position.copy(position)
    this.scene.add(object)
    return object
  }

  private build() {
    this.clear()
    const { level, skin, world } = this.props
    const space = world === 'space'
    const rows = level.grid.length,
      cols = level.grid[0].length
    level.grid.forEach((line, y) =>
      [...line].forEach((symbol, x) => {
        const index = y * cols + x
        const position = new Vector3((cols - 1) / 2 - x, level.heights[y][x] * STEP, (rows - 1) / 2 - y)
        const geometry = terrain(x, y, level, space)
        const body = this.part(geometry, position)
        const bounds = new Box3().setFromObject(body)
        this.cells.push({ index, x, y, body, bounds })
        if (symbol === '*') this.gems.set(index, this.part(crystal(space), position))
        if (symbol === 'G') {
          const path = portalPath(level, x, y)
          for (const active of [false, true]) this.gates.push(this.part(portal(space, active, path), position))
        }
      }),
    )
    this.actor = this.part(robot(skin === 'rainbow'))
    this.framing = this.props.preview ? this.previewFrame() : this.rotationFrame()
    this.footprint = this.part(shadow(space))
    this.hilite = this.part(marker('54f0e2'))
    this.fault = this.part(marker('ff5353'))
    this.rim = this.part(marker('ff5353', true))
  }

  // The menu always shows the starting diagonal and keeps its closer crop.
  private previewFrame() {
    const { level } = this.props
    const diagonal = Math.SQRT1_2
    let low = Infinity,
      high = -Infinity
    for (const { body, bounds, x, y } of this.cells) {
      const v = (body.position.x + body.position.z) * diagonal * sinPitch
      const symbol = level.grid[y][x]
      const extra = symbol === 'G' ? 1.43 : /[<>^v]/.test(symbol) ? 1.33 : symbol === '*' ? 0.81 : 0
      low = Math.min(
        low,
        v - diagonal * sinPitch - bounds.max.y * cosPitch,
        v - (body.position.y + extra) * cosPitch - 0.1,
      )
      high = Math.max(high, v + diagonal * sinPitch - bounds.min.y * cosPitch)
    }
    return { low, high, spanX: diagonal * (level.grid[0].length + level.grid.length) }
  }

  private rotationFrame() {
    const { grid, heights } = this.props.level
    const robot = orbit(this.actor)
    let low = Infinity, high = -Infinity, radius = 0
    // Include both gates and all gems before animation or collection.
    for (const part of [...this.gates, ...this.gems.values(), ...this.cells.map(cell => cell.body)]) {
      const bounds = orbit(part)
      radius = Math.max(radius, bounds.radius)
      low = Math.min(low, bounds.low)
      high = Math.max(high, bounds.high)
    }
    for (const { body, x, y } of this.cells) {
      if (grid[y][x] === '#') continue
      // Allow for the robot facing any direction on every walkable tile.
      const jump = cardinals.some(([dx, dy]) =>
        grid[y + dy]?.[x + dx] !== '#' && Math.abs(heights[y + dy]?.[x + dx] - heights[y][x]) === 1,
      )
      const center = Math.hypot(body.position.x, body.position.z)
      const peak = body.position.y + (jump ? jumpLift : walkLift)
      radius = Math.max(radius, center + robot.radius)
      low = Math.min(low, robot.low - center * sinPitch - peak * cosPitch)
    }
    return { low, high, spanX: 2 * radius }
  }

  update(props: WorldProps) {
    const last = this.props
    this.props = props
    const { state, level, world, skin } = props
    const mapKey = JSON.stringify([level.grid, level.heights, world, skin])
    if (mapKey !== this.mapKey) {
      this.mapKey = mapKey
      this.build()
      this.previous = state
      this.duration = 0
    } else if (state !== last.state || (!props.duration && last.duration)) {
      this.previous = props.previous ?? last.state
      this.duration = props.duration
      this.start = performance.now()
      if (this.duration > 0) this.pan.set(0, 0)
    } else if (
      props.collision === last.collision &&
      props.hint === last.hint &&
      props.guides === last.guides &&
      props.cursor === last.cursor
    ) {
      return
    }
    this.request()
  }

  private request = () => {
    if (!this.frame)
      this.frame = requestAnimationFrame((time) => {
        this.frame = 0
        this.render(time)
      })
  }

  private pose(now: number) {
    const { level, state, cursor } = this.props
    const from = this.previous
    const t = this.duration ? clamp((now - this.start) / this.duration, 0, 1) : 1
    if (t < 1) this.request()
    const progress = ease(t)
    const src = this.cells[from.y * level.grid[0].length + from.x]
    const dst = this.cells[state.y * level.grid[0].length + state.x]
    const actor = this.actor
    actor.visible = this.footprint.visible =
      !!(dst && src) && (!cursor || /[<>^v]/.test(level.grid[state.y]?.[state.x] ?? ''))
    if (actor.visible) {
      const diff = state.z - from.z
      const move = diff < 0 ? ease(Math.min(1, t * 1.6)) : progress
      const time = diff < 0 ? Math.max(0, (t - 0.48) / 0.52) ** 2 : progress
      const lift = diff > 0 ? jumpLift : diff < 0 ? 0.035 : src !== dst ? walkLift : 0
      actor.position.lerpVectors(src.body.position, dst.body.position, move)
      actor.position.y = STEP * mix(from.z, state.z, time) + Math.sin(Math.PI * t) * lift
      actor.rotation.y = quarter * (heading(from.dir) + progress * delta(heading(state.dir) - heading(from.dir)))
      this.footprint.position.copy(actor.position)
      this.footprint.position.y = STEP * (move < 0.5 ? from.z : state.z)
      this.footprint.scale.setScalar(1 - lift * Math.sin(Math.PI * t))
    }
    let remaining = 0
    this.gems.forEach((gem, index) => {
      const collected = state.collected.includes(index)
      const picking = collected && !from.collected.includes(index) && t < 1
      gem.visible = !collected || picking
      if (gem.visible) remaining++
      gem.scale.setScalar(picking ? Math.min(1, 3 * (1 - t)) : 1)
      gem.position.y = this.cells[index].body.position.y + (picking ? Math.max(0, t - 0.65) * 1.6 : 0)
    })
    this.gates.forEach((gate, i) => {
      gate.visible = i % 2 === (remaining ? 0 : 1)
      gate.material = actor.visible && gate.position.distanceTo(actor.position) < 0.73 ? this.faded : this.solid
    })
    const [dx, dy] = cardinals['NESW'.indexOf(state.dir)]
    const ahead = this.cells.find((c) => c.x === state.x + dx && c.y === state.y + dy)
    const selected = cursor ? this.cells.find((c) => c.x === cursor.x && c.y === cursor.y) : ahead
    this.hilite.visible = !!selected && !!(cursor || this.props.hint)
    if (selected) this.hilite.position.copy(selected.body.position)
    this.fault.visible = !!(ahead && this.props.collision)
    if (ahead) this.fault.position.copy(ahead.body.position)
    this.rim.visible = !!(dst && (this.props.collision || (!ahead && this.props.hint)))
    if (dst) {
      this.rim.position.copy(dst.body.position)
      this.rim.rotation.y = quarter * heading(state.dir)
    }
  }

  private aim(now: number) {
    if (this.spin) {
      const t = clamp((now - this.spin.start) / 245, 0, 1)
      this.turn = mix(this.spin.from, this.spin.to, ease(t))
      if (t < 1) this.request()
      else this.spin = undefined
    }
    const yaw = quarter * (0.5 + this.turn),
      s = Math.sin(yaw),
      c = Math.cos(yaw)
    this.viewVector.set(cosPitch * s, sinPitch, cosPitch * c)
    if (this.compass) drawCompass(this.compass, yaw)
    const { preview, cursor } = this.props
    const { width: w, height: h, camera } = this
    const { low, high, spanX } = this.framing
    const compact = h < 475
    const top = preview || cursor ? h * 0.028 : compact ? Math.min(h * 0.29, 60) : Math.min(h * 0.2, 135)
    const bottom = preview || cursor ? h * 0.028 : compact ? h * 0.055 : Math.min(h * 0.12, 96)
    const maxScale = preview ? Infinity : Math.max(120, w * 0.19)
    this.scale =
      this.zoom *
      Math.min(maxScale, (w * (preview ? 0.96 : 0.92)) / (spanX + 0.055), (h - top - bottom) / (high - low))
    const focus = this.actor.visible ? this.actor.position : this.cells[0].body.position
    const track = this.zoom > 1 && !cursor ? 1 - 1 / this.zoom : 0
    const cx = (focus.x * c - focus.z * s) * track - this.pan.x / this.scale
    const cy =
      mix((low + high) * 0.5, (focus.x * s + focus.z * c) * sinPitch - (focus.y + 0.45) * cosPitch, track) -
      ((top - bottom) / 2 + this.pan.y) / this.scale
    camera.position.copy(this.viewVector).multiplyScalar(44)
    camera.lookAt(0, 0, 0)
    camera.left = cx - (w * 0.5) / this.scale
    camera.right = cx + (w * 0.5) / this.scale
    camera.top = -cy + (h * 0.5) / this.scale
    camera.bottom = -cy - (h * 0.5) / this.scale
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    this.canvas.dataset.turn = String(((this.turn % 4) + 4) % 4)
  }

  private reveal() {
    const sight = new Ray(new Vector3(), this.viewVector)
    const hit = new Vector3()
    const targets = [this.actor, ...this.gems.values(), ...this.gates].filter((obj) => obj.visible)
    for (const { body, bounds } of this.cells) {
      const blocked = targets.some((obj) => {
        sight.origin.copy(obj.position)
        sight.origin.y += obj === this.actor ? 0.075 : 0.16
        if (bounds.containsPoint(sight.origin)) return false
        return !!sight.intersectBox(bounds, hit)
      })
      body.material = blocked ? this.faded : this.solid
    }
  }

  private guides() {
    const ctx = this.overlay.getContext('2d')!
    ctx.clearRect(0, 0, this.width, this.height)
    if (!this.props.guides) return
    const { level } = this.props
    const project = (point: Vector3) => {
      const v = point.clone().project(this.camera)
      return new Vector2(((1 + v.x) * this.width) / 2, ((1 - v.y) * this.height) / 2)
    }
    const size = clamp(this.scale * 0.32, 17, 32)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = size + 'px ' + getComputedStyle(this.overlay).fontFamily
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#27233f'
    ctx.fillStyle = '#ffedcb'
    ctx.lineWidth = 3
    for (const { body, x, y } of this.cells) {
      const h = level.heights[y][x]
      const p = project(body.position)
      ctx.strokeText(String(h), p.x, p.y)
      ctx.fillText(String(h), p.x, p.y)
      if (level.grid[y][x] === '#') continue
      for (const [dx, dy] of cardinals) {
        const dz = level.heights[y + dy]?.[x + dx] - h
        if (level.grid[y + dy]?.[x + dx] === '#' || !(dz === 1 || dz <= -2)) continue
        const n = project(body.position.clone().add(new Vector3(-dx * 0.39, 0, -dy * 0.39)))
        ctx.save()
        ctx.translate(n.x, n.y)
        ctx.rotate(Math.atan2(n.y - p.y, n.x - p.x))
        const symbol = dz === 1 ? '↷' : '➜'
        ctx.strokeText(symbol, 0, 0)
        ctx.fillText(symbol, 0, 0)
        ctx.restore()
      }
    }
  }

  private render(now: number) {
    this.pose(now)
    this.aim(now)
    this.reveal()
    this.engine.render(this.scene, this.camera)
    this.guides()
  }

  private rotate(target: number) {
    this.props.onRotate?.()
    this.spin = { from: this.turn, to: target, start: performance.now() }
    this.request()
  }

  reset = () => {
    this.pan.set(0, 0)
    this.rotate(Math.round(this.turn / 4) * 4)
  }

  private key = (event: KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      (event.target instanceof Element && event.target.closest('input,textarea,select,[contenteditable=true]')) ||
      this.canvas.closest('[inert],[hidden]') ||
      document.querySelector('dialog[open],[aria-modal=true]')
    )
      return
    const key = event.key.toLowerCase()
    const base = Math.round(this.spin?.to ?? this.turn)
    if (key === 'q' || key === 'e') this.rotate(base + (key === 'q' ? -1 : 1))
    else if (key === '+' || key === '-') this.magnify(key === '+' ? 1.2 : 1 / 1.2)
    else return
    event.preventDefault()
  }

  private magnify(factor: number) {
    this.zoom = clamp(this.zoom * factor, 1, 4)
    if (this.zoom === 1) this.pan.set(0, 0)
    this.request()
  }

  private wheel = (event: WheelEvent) => {
    if (event.ctrlKey || event.metaKey) return
    event.preventDefault()
    this.magnify(Math.exp(-event.deltaY * 0.0017))
  }

  private paint(point: Vector2) {
    const bounds = this.canvas.getBoundingClientRect()
    const raycaster = new Raycaster()
    raycaster.setFromCamera(
      new Vector2(
        (2 * (point.x - bounds.left)) / bounds.width - 1,
        1 - (2 * (point.y - bounds.top)) / bounds.height,
      ),
      this.camera,
    )
    const { ray } = raycaster
    let best = Infinity,
      cell: Cell | undefined
    const p = new Vector3()
    for (const c of this.cells) {
      const { x, y, z } = c.body.position
      const t = (y - ray.origin.y) / ray.direction.y
      ray.at(t, p)
      if (t < best && Math.abs(p.x - x) <= 0.5 && Math.abs(p.z - z) <= 0.5) {
        best = t
        cell = c
      }
    }
    if (cell && !this.visited.has(cell.index)) {
      this.visited.add(cell.index)
      this.props.onCell?.(cell.x, cell.y)
    }
  }

  private down = (e: PointerEvent) => {
    if (e.button !== 0) return
    this.canvas.setPointerCapture(e.pointerId)
    const point = new Vector2(e.clientX, e.clientY)
    this.pressed.set(e.pointerId, point)
    if (this.pressed.size > 1) return
    this.moved = false
    this.drawing = !!this.props.onCell && !e.shiftKey
    if (this.drawing) {
      this.visited.clear()
      this.paint(point)
    }
  }

  private move = (e: PointerEvent) => {
    const point = this.pressed.get(e.pointerId)
    if (!point) return
    const next = new Vector2(e.clientX, e.clientY)
    const dx = next.x - point.x,
      dy = next.y - point.y
    const other = [...this.pressed.values()].find((p) => p !== point)
    if (other || e.shiftKey) {
      if (other) this.magnify(next.distanceTo(other) / Math.max(1, point.distanceTo(other)))
      if (this.zoom > 1) {
        this.pan.x = clamp(
          this.pan.x + dx / (other ? 2 : 1),
          (-this.width * this.zoom) / 2,
          (this.width * this.zoom) / 2,
        )
        this.pan.y = clamp(
          this.pan.y + dy / (other ? 2 : 1),
          (-this.height * this.zoom) / 2,
          (this.height * this.zoom) / 2,
        )
        this.request()
      }
    } else if (this.drawing) {
      this.paint(next)
    } else if (dx) {
      if (!this.moved) {
        if (Math.abs(dx) < 4) return
        this.moved = true
        this.props.onRotate?.()
        this.spin = undefined
      }
      this.turn -= dx / (this.width * 0.32)
      this.request()
    }
    point.copy(next)
  }

  private up = (e: PointerEvent) => {
    if (!this.pressed.delete(e.pointerId) || this.pressed.size) return
    if (this.drawing) this.props.onStrokeEnd?.()
    if (this.moved) {
      this.spin = { from: this.turn, to: Math.round(this.turn), start: performance.now() }
      this.request()
    }
    this.moved = this.drawing = false
  }
}
