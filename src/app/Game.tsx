import Check from './Check'
import { useEffect, useMemo, useState } from 'react'
import { crystalCount, type Level, type Program } from '../core'
import { levels, type Preferences } from '../menus'
import Pult from '../pult/Pult'
import World from '../world/World'
import { Dialog, Help } from './Dialog'
import { usePlayer } from './usePlayer'

interface Props {
  level: Level
  prefs: Preferences
  draft?: Program
  onChange: (program: Program) => void
  onWin: () => void
  onSettings: () => void
  onNext: (level: Level) => void
  onHome: () => void
  firstView: boolean
  onViewed: () => void
}

export default function Game({ level, prefs, draft, onChange, onSettings, onNext, onHome, onWin, firstView, onViewed }: Props) {
  const empty = useMemo<Program>(() => ({ main: [], functions: level.functionSlots.map(() => []) }), [level])
  const program = draft ?? empty
  const player = usePlayer(level, program, prefs)
  const [panel, setPanel] = useState<'help' | 'menu' | 'success' | 'check' | null>(null)
  const [hint, setHint] = useState(false)
  const number = levels.indexOf(level) + 1
  const total = crystalCount(level)
  const close = () => setPanel(null)

  function open(panel: 'help' | 'menu') {
    player.pause()
    setPanel(panel)
  }

  useEffect(() => {
    if (!firstView) return
    const id = window.setTimeout(onViewed, 6000)
    return () => window.clearTimeout(id)
  }, [firstView])

  useEffect(() => {
    if (player.won) { onWin(); setPanel('success') }
  }, [player.won])

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented && !document.querySelector('dialog[open]')) {
        event.preventDefault()
        open('menu')
      }
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  })

  function run(continuous: boolean) {
    setHint(false)
    if (firstView) onViewed()
    player.start(continuous)
  }

  return <main className="game">
    <div className="game-deck">
      <Pult level={level} program={program} challenge={false}
        running={player.running} active={player.active} error={!!player.error}
        onChange={next => { player.reset(); onChange(next) }}
        onStart={() => run(true)} onStep={() => run(false)} onStop={player.pause} onReset={player.reset} />
    </div>
    <div className="game-stage">
      <World level={level} state={player.state} previous={player.previous} world={prefs.world} skin={prefs.skin}
        collision={player.collision} hint={hint} duration={player.duration}
        onRotate={() => { player.pause(); if (firstView) onViewed() }} />
      <header className="game-head">
        <button className="game-plate game-title" title="Levelauswahl und Einstellungen"
          aria-description="Levelauswahl und Einstellungen" onClick={() => open('menu')}>
          <strong>{String(number).padStart(2, '0')}</strong>
          <span>{level.title}</span>
        </button>
        <div className="game-plate game-gems" role="status" aria-label={player.count + ' von ' + total + ' Kristallen'}>
          <svg width="33" height="33" aria-hidden="true" viewBox="0 0 11 11" shapeRendering="crispEdges">
            <path fill="#302843" d="M5.5 0 11 5.5 5.5 11 0 5.5Z"/>
            <path fill="#ffd45a" d="M5.5 1 10 5.5 5.5 10 1 5.5Z"/>
            <path fill="#fffbda" d="M2 5h1V4h1V3h1V2h1v2H5v1H4v1H2Z"/>
            <path fill="#f78c40" d="M2 6h1v1h1v1h1v1h1V8h1V7h1V6h1V5h1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2Z"/>
          </svg>
          {player.count} / {total}
        </div>
        <button className="game-plate game-help" aria-label="Hilfe" onClick={() => open('help')}>?</button>
      </header>
      {player.error ?
        <div className="game-message" role="alert">
          {player.error}
          {player.collision && <button className="game-action" onClick={() => {
            const active = player.active
            const target = ((active.functionIndex ?? -1) + 1) + ':' + (active.slotIndex ?? active.mainIndex)
            document.querySelector<HTMLElement>('[data-slot="' + target + '"]')?.focus()
          }}>Prüfe Schritt {player.index + 1}.</button>}
        </div>
        : firstView && <div className="game-message" role="status">Ziehe die Welt nach links oder rechts. Tippe auf den Kompass für die Startansicht.</div>}
    </div>
    {panel === 'menu' && <Dialog title={level.title} onClose={close}>
      <div className="game-options">
        <button className="game-action green" onClick={close}>Zurück zum Spiel</button>
        <button className="game-action" onClick={onHome}>Levelauswahl</button>
        <button className="game-action" onClick={() => { close(); onSettings() }}>Einstellungen</button>
        <button className="game-action" onClick={() => setPanel('check')}>Level prüfen</button>
      </div>
    </Dialog>}
    {panel === 'check' && <Check level={level} onClose={close} />}
    {panel === 'help' && <Help section="game" hasFunctions={level.functionSlots.length > 0}
      onClose={close} onHint={() => { setHint(true); close() }} />}
    {panel === 'success' && <Dialog title="Geschafft!" onClose={close}>
      <p>{level.title} ist gelöst. Du hast das Portal in {player.index + 1} Schritten erreicht.</p>
      <div className="game-options">
        {levels[number] && <button className="game-action green" onClick={() => onNext(levels[number])}>Weiter</button>}
        <button className="game-action" onClick={() => { player.reset(); close() }}>Noch einmal</button>
        <button className="game-action" onClick={onHome}>Levelauswahl</button>
      </div>
    </Dialog>}
  </main>
}
