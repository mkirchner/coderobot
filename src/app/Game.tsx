import { controlKey } from '../pult/Artwork'
import Check from './Check'
import { Diamond, LevelGrid } from './Icons'
import Success from './Success'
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
  const label = String(number).padStart(2, '0')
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
        <button className="game-plate game-title"
          aria-label={'Level ' + label} aria-describedby="menu-tip" onClick={() => open('menu')}>
          <LevelGrid />{label}
        </button>
        <span id="menu-tip" role="tooltip">Levelauswahl und Einstellungen</span>
        <div className="game-plate game-gems" role="status" aria-label={player.count + ' von ' + total + (total === 1 ? ' Kristall' : ' Kristallen')}>
          <Diamond />
          {player.count} / {total}
        </div>
        <button className="game-plate game-help" aria-label="Hilfe" onClick={() => open('help')}>?</button>
      </header>
      {player.error ?
        <div className="game-message p-frame" role="alert">
          {player.error}
          {player.collision && <button {...controlKey()} onClick={() => {
            const active = player.active
            const target = ((active.functionIndex ?? -1) + 1) + ':' + (active.slotIndex ?? active.mainIndex)
            const slot = document.querySelector<HTMLElement>('[data-slot="' + target + '"]')
            slot?.click()
            slot?.focus()
          }}>Prüfe Schritt {player.index + 1}.</button>}
        </div>
        : firstView && <div className="game-message p-frame" role="status">Ziehe die Welt nach links oder rechts. Tippe auf den Kompass für die Startansicht.</div>}
    </div>
    {panel === 'menu' && <Dialog title={'Level ' + label} onClose={close}>
      <div className="game-options">
        <button {...controlKey('green')} onClick={close}>Zurück zum Spiel</button>
        <button {...controlKey()} onClick={onHome}>Levelauswahl</button>
        <button {...controlKey()} onClick={() => { close(); onSettings() }}>Einstellungen</button>
        <button {...controlKey()} onClick={() => setPanel('check')}>Level prüfen</button>
      </div>
    </Dialog>}
    {panel === 'check' && <Check level={level} onClose={close} />}
    {panel === 'help' && <Help section="game" hasFunctions={level.functionSlots.length > 0}
      onClose={close} onHint={() => { setHint(true); close() }} />}
    {panel === 'success' && <Success crystals={player.count} steps={player.index + 1}
      onNext={levels[number] ? () => onNext(levels[number]) : undefined}
      onReplay={() => { player.reset(); close() }} onHome={onHome} onClose={close} />}
  </main>
}
