import { BASICS, type Basic, type Command, type Program } from '../core'

// Group zero is the main program. Groups 1–3 use the numbers printed on the frames.
// At the end of a full group the cursor is one past its last slot. Only choosing
// a slot explicitly allows the next command to replace an existing tile there.
export type Slot = { group: number; index: number }
export type Source = Basic | 'call'
export type Edit = { slot: Slot; rows: (Command | 'call')[][] }

export function at(a: Slot, b: Slot) {
  return a.group === b.group && a.index === b.index
}

export function groupName(group: number) {
  return group ? `Funktion ${group}` : 'Hauptprogramm'
}

export function rowsOf(program: Program) {
  return [program.main, ...program.functions]
}

export function selectSlot(program: Program, {group,index}: Slot): Slot {
  return { group, index: Math.min(rowsOf(program)[group].length, index) }
}

// A call stays in this temporary edit until the player chooses its number.
// Shift on a command inserts, Shift on a destination moves the selected tile.
export function planEdit(program: Program, limits: number[], target: Slot, source: Source | Slot, insert = false): Edit | string {
  const { group, index } = selectSlot(program,target)
  const rows: Edit['rows'] = rowsOf(program).map(row => [...row])
  const row = rows[group]
  const code = typeof source === 'string' ? source : rows[source.group].splice(source.index,1)[0]
  if (!code) return 'Wähle zuerst eine Kachel zum Verschieben.'
  if (group && !BASICS.some(cmd => code === cmd)) {
    return 'Funktionen kannst du nur im Hauptprogramm aufrufen.'
  }
  const replace = !insert && typeof source === 'string'
  if (index >= limits[group] || (!replace && row.length >= limits[group])) {
    return `${groupName(group)} ist voll. Wähle eine Kachel zum Ersetzen.`
  }
  const slot = { group, index: Math.min(index,row.length) }
  row.splice(slot.index, replace ? 1 : 0, code)
  return { rows, slot }
}

export function complete(edit: Edit, choice?: 'A' | 'B' | 'C'): Program {
  const [main, ...functions] = edit.rows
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
