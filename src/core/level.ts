import Ajv2020 from 'ajv/dist/2020'
import type { ErrorObject } from 'ajv'
import schema from './level.schema.json'
import { crystalCount } from './robot'
import type { Bridge, Level } from './types'

const checkSchema = new Ajv2020({ allErrors: true, ownProperties: true }).compile<Level>(schema)
const fieldErrors: Record<keyof Level, string> = {
  version: 'Unbekannte Levelversion. Unterstützt wird Version 1.',
  id: 'Die ID braucht 1 bis 64 Kleinbuchstaben (a–z), Ziffern oder Bindestriche.',
  title: 'Der Titel muss 1 bis 80 Zeichen lang sein.',
  grid: 'Das Raster darf 1 bis 16 Zeilen und Spalten mit den Zeichen . # * G ^ > v < enthalten.',
  heights: 'Die Höhen müssen in einer Matrix mit 1 bis 16 Zeilen und Spalten als ganze Zahlen von 0 bis 7 stehen.',
  bridges: 'Erlaubt sind bis zu acht Brücken mit je zwei Feldern [x, y] und einer Anfangsstellung (true oder false).',
  mainSlots: 'Das Hauptprogramm braucht 1 bis 24 Plätze.',
  functionSlots: 'Erlaubt sind bis zu drei Funktionen mit je 1 bis 8 Plätzen.',
  challengeBudget: 'Das Knobelbudget muss eine positive ganze Zahl oder null sein.',
  uniqueness: 'Für die Eindeutigkeit sind nur „none“, „optimal“ und „budget“ erlaubt.',
  requireFunction: 'Die Vorgabe für Funktionen muss true oder false sein.',
}

function explain(error: ErrorObject): string {
  if (error.keyword === 'required') return `Das Feld „${error.params.missingProperty}“ fehlt.`
  if (error.keyword === 'additionalProperties') {
    return `Das zusätzliche Feld „${error.params.additionalProperty}“ ist nicht erlaubt.`
  }
  const field = error.instancePath.split('/')[1] as keyof Level
  return fieldErrors[field] ?? 'Ein Level muss ein JSON-Objekt sein.'
}

function trimTitle(input: unknown): unknown {
  if (input && typeof input === 'object' && !Array.isArray(input)
    && 'title' in input && typeof input.title === 'string') {
    return { ...input, title: input.title.trim() }
  }
  return input
}

/** Die Zufahrten müssen einander gegenüberliegen. Der Kartenrand zählt wie eine Wand. */
export function bridgeAxis(grid: string[], [x, y]: Bridge['deck']): 'x' | 'y' | undefined {
  const open = (cell?: string) => !!cell && cell !== '#'
  const left = open(grid[y]?.[x - 1])
  const right = open(grid[y]?.[x + 1])
  const above = open(grid[y - 1]?.[x])
  const below = open(grid[y + 1]?.[x])
  if (left && right && !above && !below) return 'x'
  if (above && below && !left && !right) return 'y'
}

function checkBridges({ grid, bridges = [] }: Level): string[] {
  const errors: string[] = []
  const occupied = new Set<string>()
  for (const { deck, lever } of bridges) {
    for (const [x, y] of [deck, lever]) {
      const position = `(${x}, ${y})`
      if (grid[y]?.[x] !== '.') {
        errors.push(`Brücken und Hebel brauchen ein freies Bodenfeld bei ${position}.`)
      } else if (occupied.has(position)) {
        errors.push(`Bei ${position} überlappen sich Brücken oder Hebel.`)
      }
      occupied.add(position)
    }
    if (!bridgeAxis(grid, deck)) {
      errors.push(`Die Brücke bei (${deck.join(', ')}) braucht genau zwei gegenüberliegende Zufahrten.`)
    }
  }
  return errors
}

/** Prüft das Dateiformat (D01–D07, S01), unabhängig von Lösbarkeit und Knobelauftrag. */
function checkLevel(input: unknown): Level | string[] {
  const level = trimTitle(input)
  if (!checkSchema(level)) return [...new Set(checkSchema.errors!.map(explain))]
  const errors: string[] = []
  const { grid, heights, mainSlots, functionSlots, challengeBudget } = level
  const width = grid[0]!.length
  if (grid.some(row => row.length !== width)) {
    errors.push('Alle Zeilen im Raster müssen gleich lang sein.')
  }
  if (heights.length !== grid.length || heights.some(row => row.length !== width)) {
    errors.push('Die Höhenmatrix muss genauso groß wie das Raster sein.')
  }
  const cells = grid.join('')
  if (cells.match(/[<>^v]/g)?.length !== 1) errors.push('Die Karte braucht genau einen Startpfeil.')
  if (cells.match(/G/g)?.length !== 1) errors.push('Die Karte braucht genau ein Portal.')
  if (crystalCount(level) > 12) errors.push('Die Karte darf höchstens zwölf Kristalle enthalten.')
  errors.push(...checkBridges(level))

  const capacity = functionSlots.reduce((sum, size) => sum + size, mainSlots)
  if (challengeBudget === null) {
    if (level.uniqueness !== 'none' || level.requireFunction) {
      errors.push('Für Eindeutigkeit oder eine erforderliche Funktion fehlt das Knobelbudget.')
    }
  } else if (challengeBudget > capacity) {
    errors.push(`Das Knobelbudget darf höchstens ${capacity} Plätze betragen.`)
  }
  if (level.requireFunction && !functionSlots.length) {
    errors.push('Die Karte verlangt eine Funktion, bietet aber keine an.')
  }
  return errors.length ? errors : level
}

export function validateLevel(input: unknown): string[] {
  const result = checkLevel(input)
  return Array.isArray(result) ? result : []
}

// JSON.parse hat die Syntax bereits geprüft. Die Originalschreibweise bleibt für
// doppelte Schlüssel nötig, weil JSON.parse jeweils nur den letzten Wert behält.
function rejectDuplicateKeys(text: string): void {
  const scopes: Set<string>[] = []
  for (const [token, suffix] of text.matchAll(/"(?:[^"\\]|\\.)*"(\s*:)?|[{}]/g)) {
    if (token === '{') scopes.push(new Set())
    else if (token === '}') scopes.pop()
    else if (suffix) {
      const key: string = JSON.parse(token.slice(0, -suffix.length))
      const keys = scopes[scopes.length - 1]!
      if (keys.has(key)) throw new Error(`Doppelter Schlüssel „${key}“.`)
      keys.add(key)
    }
  }
}

export function parseLevel(text: string): Level {
  if (new TextEncoder().encode(text).byteLength > 64 * 1024) {
    throw new Error('Die Leveldatei darf höchstens 64 KiB groß sein.')
  }
  let input: unknown
  try {
    input = JSON.parse(text)
  } catch {
    throw new Error('Die Leveldatei enthält kein gültiges JSON.')
  }
  rejectDuplicateKeys(text)
  const result = checkLevel(input)
  if (Array.isArray(result)) throw new Error(result.join(' '))
  return result
}

export const RULE_VERSION = '0.13'

/** Level ohne Brücken behalten ihre bisherigen Fortschritts- und Prüfschlüssel. */
export function ruleVersion(level: Level): string {
  return level.bridges?.length ? RULE_VERSION : '0.12'
}

/** Geordnete Werte für Prüfberichte und Fortschritt, unabhängig von Titel und Feldreihenfolge. */
export function levelFingerprint(level: Level): string {
  const fields: unknown[] = [
    level.version, level.grid, level.heights, level.mainSlots, level.functionSlots,
    level.challengeBudget, level.uniqueness, level.requireFunction,
  ]
  // Prüfberichte berechnen diesen Wert schon vor der Validierung.
  if (Array.isArray(level.bridges) && level.bridges.length) {
    fields.push(level.bridges.map(b => [b?.deck, b?.lever, b?.raised]))
  }
  return JSON.stringify(fields)
}
