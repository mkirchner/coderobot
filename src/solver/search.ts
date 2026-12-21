import {
  BASICS, CALLS, initialState, step,
  type Basic, type Direction, type Level, type Program, type RobotState,
} from '../core'

/** V01 prüft jedes Ziel einzeln. Drehungen kosten hier noch keinen Platz. */
export function reachability(level: Level) {
  const width = level.grid[0].length
  const index = (s: RobotState) => s.y * width + s.x
  const queue = [initialState(level)]
  const seen = new Set([index(queue[0])])
  const directions: Direction[] = ['N', 'E', 'S', 'W']
  for (const cell of queue) {
    for (const dir of directions) {
      for (const command of ['F', 'S'] as const) {
        const { state, error } = step(level, { ...cell, dir }, command)
        if (error || seen.has(index(state))) continue
        seen.add(index(state))
        queue.push(state)
      }
    }
  }

  const errors: string[] = []
  const warnings: string[] = []
  for (const [i, cell] of [...level.grid.join('')].entries()) {
    if (cell === '#' || seen.has(i)) continue
    const name = cell === 'G' ? 'Portal' : cell === '*' ? 'Kristall' : 'Boden'
    const list = cell === '.' ? warnings : errors
    list.push(`${name} bei (${i % width}, ${Math.floor(i / width)}) ist unerreichbar.`)
  }
  return { errors, warnings }
}

/** Versucht, eine konkrete Befehlsfolge in die vorhandenen Register zu legen. */
function pack(level: Level, route: Basic[], visit: () => boolean): Program | null {
  const program: Program = { main: [], functions: level.functionSlots.map(() => []) }
  if (route.length <= level.mainSlots) return { ...program, main: route }
  const { main, functions } = program
  const maxWidth = Math.max(...level.functionSlots, 1)
  function place(at: number): boolean {
    if (at >= route.length) return true
    if (!visit() || (level.mainSlots - main.length) * maxWidth < route.length - at) return false
    for (const [i, capacity] of level.functionSlots.entries()) {
      const body = functions[i]
      main.push(CALLS[i])
      if (body.length) {
        // S05 erlaubt ein aktives Portal mitten im letzten Aufruf.
        const match = body.every((cmd, j) => at + j >= route.length || route[at + j] === cmd)
        if (match && place(at + body.length)) return true
      } else {
        for (let n = Math.min(capacity, route.length - at); n >= 2; n--) {
          functions[i] = route.slice(at, at + n)
          if (place(at + n)) return true
        }
        functions[i] = []
      }
      main.pop()
    }
    main.push(route[at])
    if (place(at + 1)) return true
    main.pop()
    return false
  }
  return place(0) ? program : null
}

type SearchResult = { reason: 'found'; program: Program } | { reason: 'limit' | 'no-route' | 'no-fit' }

/**
 * Breitensuche nach einer Route. Für die Schnellprüfung reicht ein Präfix je
 * Spielzustand. Andere Präfixe könnten sich besser als Funktionen schreiben.
 * Daher ist ein fehlgeschlagenes Packen kein Beweis der Unlösbarkeit.
 */
export function findProgram(level: Level, visit: () => boolean): SearchResult {
  const key = ({ x, y, dir, collected }: RobotState) =>
    `${x},${y},${dir}:${[...collected].sort().join(',')}`
  const start = initialState(level)
  const seen = new Set([key(start)])
  const maxLength = level.mainSlots * Math.max(1, ...level.functionSlots)
  let layer: { state: RobotState; route: Basic[] }[] = [{ state: start, route: [] }]
  for (let depth = 0; layer.length && depth < maxLength; depth++) {
    const next: typeof layer = []
    for (const node of layer) {
      for (const cmd of BASICS) {
        if (!visit()) return { reason: 'limit' }
        const { state, error, won } = step(level, node.state, cmd)
        if (error) continue
        if (won) {
          const program = pack(level, [...node.route, cmd], visit)
          return program ? { reason: 'found', program } : { reason: 'no-fit' }
        }
        const id = key(state)
        if (seen.has(id)) continue
        seen.add(id)
        next.push({ state, route: [...node.route, cmd] })
      }
    }
    layer = next
  }
  return { reason: 'no-route' }
}
