import { initialState, step } from './robot'
import type { Basic, Command, ExpandedCommand, Level, Program, RobotState, StepResult } from './types'

export const MISSING_CRYSTALS = 'Sammle erst alle Kristalle.'
export const CALLS = ['A', 'B', 'C'] as const
export const BASICS = ['F', 'S', 'L', 'R', 'U'] as const

function isBasic(cmd: Command): cmd is Basic {
  return BASICS.some(basic => basic === cmd)
}

export function cost(program: Program): number {
  return program.functions.reduce((total, fn) => total + fn.length, program.main.length)
}

export function validateProgram(level: Level, program: Program, challenge = false): string[] {
  const errors: string[] = []
  const { main, functions } = program
  if (!main.length) errors.push('Lege zuerst einen Befehl ins Hauptprogramm.')
  if (main.length > level.mainSlots) errors.push('Das Hauptprogramm ist zu lang.')
  if (functions.length > level.functionSlots.length) errors.push('Es gibt zu viele Funktionen.')

  for (const [index, cmd] of main.entries()) {
    if (isBasic(cmd)) continue
    const fn = CALLS.indexOf(cmd)
    if (fn < 0 || fn >= level.functionSlots.length) {
      errors.push(`Der Befehl auf Platz ${index + 1} ist hier nicht erlaubt.`)
    } else if (!functions[fn]?.length) {
      errors.push(`Funktion {${fn + 1}} ist noch leer.`)
    }
  }

  for (const [i, fn] of functions.entries()) {
    if (fn.length > level.functionSlots[i]!) errors.push(`Funktion {${i + 1}} ist zu lang.`)
    if (!fn.every(isBasic)) errors.push(`In Funktion {${i + 1}} sind nur Grundbefehle erlaubt.`)
    if (fn.length && !main.includes(CALLS[i]!)) {
      errors.push(`Rufe Funktion {${i + 1}} auf oder leere sie.`)
    }
  }

  if (challenge) {
    if (level.challengeBudget === null) errors.push('Hier kannst du nur üben.')
    else if (cost(program) > level.challengeBudget) {
      errors.push(`Beim Knobeln hast du insgesamt ${level.challengeBudget} Plätze.`)
    }
  }
  return [...new Set(errors)]
}

/** Jeder ausführbare Befehl trägt die Position seiner Kachel und ggf. seines Aufrufs. */
export function expand(program: Program): ExpandedCommand[] {
  const commands: ExpandedCommand[] = []
  for (const [mainIndex, cmd] of program.main.entries()) {
    if (isBasic(cmd)) {
      commands.push({ command: cmd, mainIndex })
    } else {
      const functionIndex = CALLS.indexOf(cmd)
      const fn = program.functions[functionIndex]
      if (!fn?.length) throw new Error('Der Funktionsaufruf hat keine Befehle.')
      for (const [slotIndex, command] of fn.entries()) {
        commands.push({ command, mainIndex, functionIndex, slotIndex })
      }
    }
  }
  return commands
}

/** S05/S06 gelten auch beim Einzelschritt und innerhalb einer Funktion. */
export function executeStep(
  level: Level,
  state: RobotState,
  commands: readonly ExpandedCommand[],
  index: number,
): StepResult {
  const current = commands[index]
  if (!current) throw new RangeError('Hier gibt es keinen weiteren Befehl.')
  const result = step(level, state, current.command)
  if (result.error || result.won) return result
  if (index === commands.length - 1) {
    const { x, y } = result.state
    const error = level.grid[y]![x] === 'G'
      ? MISSING_CRYSTALS
      : 'Dein Programm ist zu Ende. Wie geht es weiter?'
    return { ...result, error }
  }
  return result
}

export function run(level: Level, program: Program, challenge = false): StepResult {
  const state = initialState(level)
  const [error] = validateProgram(level, program, challenge)
  if (error) return { state, won: false, error }

  const commands = expand(program)
  let result: StepResult = { state, won: false }
  for (let i = 0; i < commands.length; i++) {
    result = executeStep(level, result.state, commands, i)
    if (result.error || result.won) break
  }
  return result
}
