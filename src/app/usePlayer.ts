import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { executeStep, expand, initialState, validateProgram, type ExpandedCommand, type Level, type Program, type RobotState, type StepResult } from '../core'
import type { Preferences } from '../menus'
import { playTone, silence, unlockSound } from './audio'

interface Attempt {
  commands: ExpandedCommand[]
  index: number
  result: StepResult
  phase: 'ready' | 'moving' | 'paused' | 'finished'
  duration: number
  collision: boolean
  previous?: RobotState
}

function ready(level: Level): Attempt {
  return {
    result: { state: initialState(level), won: false }, commands: [], index: -1,
    phase: 'ready', duration: 0, collision: false,
  }
}

function advance(level: Level, prior: Attempt, duration: number): Attempt {
  const { commands, result: { state } } = prior
  const index = prior.index + 1
  const result = executeStep(level, state, commands, index)
  const collision = result.event === 'blocked'
  return { commands, index, result, phase: collision ? 'finished' : 'moving', duration,
    collision, previous: state }
}

export function usePlayer(level: Level, program: Program, prefs: Preferences) {
  const [attempt, setAttempt] = useState(() => ready(level))
  const auto = useRef(false)
  const { commands, index, result, phase, duration, collision } = attempt
  const running = phase === 'moving'
  const finished = phase === 'finished'
  const pause = () => { auto.current = false }
  const reset = () => { pause(); setAttempt(ready(level)) }

  function start(continuous: boolean) {
    if (running || validateProgram(level, program).length) return
    if (prefs.sound) unlockSound()
    auto.current = continuous
    const prior = phase === 'paused' ? attempt : { ...ready(level), commands: expand(program) }
    setAttempt(advance(level, prior, 1000 / prefs.speed))
  }

  useEffect(() => {
    function hide() {
      if (document.hidden) { pause(); silence() }
    }
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  useEffect(() => {
    if (!prefs.sound) silence()
  }, [prefs.sound])

  const finishBeat = useEffectEvent(() => {
    if (result.pickedUp !== undefined && prefs.sound) playTone([784, 1047])
    if (result.won || result.error) setAttempt({ ...attempt, phase: 'finished' })
    else if (!auto.current || document.hidden) setAttempt({ ...attempt, phase: 'paused' })
    else setAttempt(advance(level, attempt, 1000 / prefs.speed))
  })

  // Hold each animation for one full beat. A pause request never rewinds the current step.
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(finishBeat, duration)
    return () => window.clearTimeout(timer)
  }, [attempt, duration, running])

  useEffect(() => {
    if (!prefs.sound) return
    if (running) playTone([commands[index].command === 'S' ? 523 : 330])
    if (finished && result.won) playTone([523, 659, 784, 1047])
    else if (finished && result.error) playTone([220, 147])
  }, [attempt])

  return {
    start, pause, reset, running, duration, collision, active: commands[index], index,
    state: result.state, won: finished && result.won, error: finished ? result.error : undefined,
    previous: attempt.previous, count: (running ? attempt.previous! : result.state).collected.length,
  }
}
