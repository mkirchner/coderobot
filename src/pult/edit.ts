import { BASICS, type Basic, type Command, type Program } from '../core'

// Group zero is the main program. Groups 1–3 use the numbers printed on the frames.
export type Slot = { group: number; index: number }
export type Tile = { code: Command | 'call'; from?: Slot }
export type Drop = { slot: Slot; rows: (Command | 'call')[][] }

export function at(a?: Slot, b?: Slot) {
  return !!a && !!b && a.group === b.group && a.index === b.index
}

export function groupName(group: number) {
  return group ? `Funktion ${group}` : 'Hauptprogramm'
}

export function rowsOf(program: Program) {
  return [program.main, ...program.functions]
}

// A drag, keyboard action and two taps all use the same insertion plan. It never
// touches the saved arrays. Only the preview may contain an unassigned call.
export function planDrop(program: Program, limits: number[], tile: Tile, target: Slot, replace = false): Drop | string {
  const { group, index } = target
  const rows: Drop['rows'] = rowsOf(program).map(row => [...row])
  const row = rows[group]
  if (!row || index < 0 || index >= limits[group]) return 'Wähle ein freies Register.'
  if (group && !BASICS.some(cmd => tile.code === cmd)) {
    return 'Funktionen kannst du nur im Hauptprogramm aufrufen.'
  }
  if (tile.from) rows[tile.from.group].splice(tile.from.index, 1)
  if (row.length >= limits[group] && !replace) {
    return `${groupName(group)} ist voll. Wähle eine Kachel zum Ersetzen.`
  }
  const slot = { group, index: Math.min(row.length, index) }
  row.splice(slot.index, replace ? 1 : 0, tile.code)
  return { rows, slot }
}

export function complete(drop: Drop, choice?: 'A' | 'B' | 'C'): Program {
  const [main, ...functions] = drop.rows
  return {
    main: main.map(cmd => {
      if (cmd !== 'call') return cmd
      if (!choice) throw new Error('Wähle zuerst eine Funktion.')
      return choice
    }),
    functions: functions.map(row => row.filter((cmd): cmd is Basic => BASICS.some(b => b === cmd))),
  }
}

export function removeTile(program: Program, slot: Slot): Program {
  const rows = rowsOf(program).map(row => [...row])
  rows[slot.group].splice(slot.index, 1)
  return complete({ rows, slot })
}
