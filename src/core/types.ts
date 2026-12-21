/** Nullbasierte Koordinaten [x, y]. Der Hebel schaltet genau diese Brücke. */
export type Bridge = {
  deck: [number, number]
  lever: [number, number]
  raised: boolean
}

export type Level = {
  version: 1
  id: string
  title?: string
  grid: string[]
  heights: number[][]
  bridges?: Bridge[]
  mainSlots: number
  functionSlots: number[]
  challengeBudget: number | null
  uniqueness: 'none' | 'optimal' | 'budget'
  requireFunction: boolean
}

export type Basic = 'F' | 'S' | 'L' | 'R' | 'U'
export type Command = Basic | 'A' | 'B' | 'C'
export type Program = { main: Command[]; functions: Basic[][] }
export type Direction = 'N' | 'E' | 'S' | 'W'

export type RobotState = {
  x: number
  y: number
  z: number
  dir: Direction
  /** Indizes y * Breite + x in der Reihenfolge des Einsammelns. */
  collected: number[]
  /** Wie Level.bridges geordnet. true sperrt das Brückenfeld. */
  raised?: boolean[]
}

export type StepResult = {
  state: RobotState
  error?: string
  won: boolean
  event?: 'blocked' | 'turn' | 'walk' | 'fall' | 'jump'
  /** Feldindex des gerade eingesammelten Kristalls. */
  pickedUp?: number
}
export type ExpandedCommand = {
  command: Basic
  mainIndex: number
  functionIndex?: number
  slotIndex?: number
}
