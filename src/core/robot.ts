import type { Basic, Direction, Level, RobotState, StepResult } from './types'

const directions: Direction[] = ['N', 'E', 'S', 'W']
const deltas: Record<Direction, [number, number]> = {
  N: [0, -1],
  E: [1, 0],
  S: [0, 1],
  W: [-1, 0],
}
const turns = { L: -1, R: 1, U: 2 }

function initialBridges({ bridges }: Level): boolean[] | undefined {
  return bridges?.length ? bridges.map(bridge => bridge.raised) : undefined
}

export function initialState(level: Level): RobotState {
  for (const [y, row] of level.grid.entries()) {
    const x = row.search(/[<>^v]/)
    if (x >= 0) {
      const dir = directions['^>v<'.indexOf(row[x])]
      const state: RobotState = { x, y, z: level.heights[y][x], dir, collected: [] }
      if (level.bridges?.length) state.raised = initialBridges(level)
      return state
    }
  }
  throw new Error('Das Startfeld fehlt.')
}

export function crystalCount(level: Level): number {
  return level.grid.join('').split('*').length - 1
}

/** Ein Grundbefehl. Nur der Interpreter kennt den verbleibenden Programmrest. */
export function step(level: Level, state: RobotState, cmd: Basic): StepResult {
  if (cmd === 'L' || cmd === 'R' || cmd === 'U') {
    const dir = directions[(directions.indexOf(state.dir) + turns[cmd] + 4) % 4]
    return { state: { ...state, dir }, won: false, event: 'turn' }
  }

  const [dx, dy] = deltas[state.dir]
  const x = state.x + dx
  const y = state.y + dy
  const cell = level.grid[y]?.[x]
  const blocked = (error: string): StepResult => ({ state, won: false, error, event: 'blocked' })
  if (!cell) return blocked('Hier endet die Karte. Dreh dich um.')
  if (cell === '#') return blocked('Hier ist eine Wand. Dreh dich.')
  const raised = state.raised ?? initialBridges(level)
  if (level.bridges?.some(({ deck }, i) => raised?.[i] && deck[0] === x && deck[1] === y)) {
    return blocked('Die Brücke ist oben. Betätige den Hebel.')
  }
  const z = level.heights[y][x]
  const rise = z - state.z
  if (rise > 1) return blocked('Diese Stufe ist zu hoch.')
  if (cmd === 'F' && rise === 1) return blocked('Hier brauchst du „Sprung“.')
  if (cmd === 'S' && rise <= 0) return blocked('Hier genügt „Vor“.')

  const index = y * level.grid[0].length + x
  const pickup = cell === '*' && !state.collected.includes(index)
  const collected = pickup ? [...state.collected, index] : state.collected
  const next: RobotState = { x, y, z, dir: state.dir, collected }
  if (raised && level.bridges) {
    const lever = level.bridges.findIndex(({ lever }) => lever[0] === x && lever[1] === y)
    next.raised = lever < 0 ? raised : raised.map((up, i) => i === lever ? !up : up)
  }
  return {
    state: next,
    event: rise < 0 ? 'fall' : rise > 0 ? 'jump' : 'walk',
    ...(pickup ? { pickedUp: index } : {}),
    won: cell === 'G' && collected.length === crystalCount(level),
  }
}
