import { controlKey } from '../pult/Artwork'
import Check from './Check'
import { Diamond, Gift, itemLabel, LevelCheck, LevelGrid } from './Icons'
import Success from './Success'
import { useEffect, useMemo, useState } from 'react'
import { crystalCount, MISSING_CRYSTALS, type Level, type Program } from '../core'
import { levels, type Preferences } from '../menus'
import { HeaderAction, HeaderActions, type HeaderProps } from '../menus/HeaderActions'
import Pult from '../pult/Pult'
import World from '../world/World'
import { Help } from './Dialog'
import { usePlayer } from './usePlayer'

const firstBridgeLevel = levels.find(level => level.bridges?.length)

interface Props extends Omit<HeaderProps, 'onHelp'> {
  level: Level
  prefs: Preferences
  draft?: Program
  onChange: (program: Program) => void
  onWin: () => void
  onNext: (level: Level) => void
  onHome: () => void
  firstView: boolean
  onViewed: () => void
}

export default function Game({ profile, level, prefs, draft, onChange, onSettings, onNext, onHome, onWin, firstView, onViewed }: Props) {
  const empty = useMemo<Program>(() => ({ main: [], functions: level.functionSlots.map(() => []) }), [level])
  const program = draft ?? empty
  const player = usePlayer(level, program, prefs)
  const [panel, setPanel] = useState<'help' | 'success' | 'check' | null>(null)
  const [hint, setHint] = useState(false)
  const number = levels.indexOf(level) + 1
  const label = String(number).padStart(2, '0')
  const total = crystalCount(level)
  const santa = prefs.world === 'santa'
  const bridgeIntro = level === firstBridgeLevel && !draft
  const tip = bridgeIntro ? 'Geh auf das Feld mit dem Hebel. Was bewegt sich?'
    : firstView && 'Ziehe die Welt nach links oder rechts. Tippe auf den Kompass für die Startansicht.'
  const close = () => setPanel(null)

  function open(panel: 'help' | 'check' | 'prefs' | 'profiles') {
    player.pause()
    if (panel === 'prefs' || panel === 'profiles') onSettings(panel)
    else setPanel(panel)
  }

  useEffect(() => {
    if (!firstView || bridgeIntro) return
    const id = window.setTimeout(onViewed, 6000)
    return () => window.clearTimeout(id)
  }, [firstView, bridgeIntro])

  useEffect(() => {
    if (player.won) { onWin(); setPanel('success') }
  }, [player.won])

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.repeat && !event.defaultPrevented && !document.querySelector('dialog[open]')) {
        event.preventDefault()
        onHome()
      }
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [onHome])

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
          aria-label={'Level ' + label} aria-describedby="level-tip" onClick={onHome}>
          <LevelGrid />{label}
        </button>
        <span id="level-tip" role="tooltip">Levelauswahl</span>
        <div className="game-plate game-gems" role="status" aria-label={itemLabel(prefs.world, total, player.count)}>
          {santa ? <Gift /> : <Diamond />}
          {player.count} / {total}
        </div>
        <HeaderAction game name="Level prüfen" onClick={() => open('check')}><LevelCheck /></HeaderAction>
        <HeaderActions game profile={profile} onHelp={() => open('help')} onSettings={open} />
      </header>
      {player.error ?
        <div className="game-message p-frame" role="alert">
          {santa && player.error === MISSING_CRYSTALS ? 'Sammle erst alle Geschenke.' : player.error}
          {player.collision && <button {...controlKey()} onClick={() => {
            const active = player.active
            const target = ((active.functionIndex ?? -1) + 1) + ':' + (active.slotIndex ?? active.mainIndex)
            const slot = document.querySelector<HTMLElement>('[data-slot="' + target + '"]')
            slot?.click()
            slot?.focus()
          }}>Prüfe Schritt {player.index + 1}.</button>}
        </div>
        : tip && <div className="game-message p-frame" role="status">{tip}</div>}
    </div>
    {panel === 'check' && <Check level={level} onClose={close} />}
    {panel === 'help' && <Help section="game" world={prefs.world} total={total} hasFunctions={level.functionSlots.length > 0}
      hasBridges={!!level.bridges?.length} onClose={close} onHint={() => { setHint(true); close() }} />}
    {panel === 'success' && <Success world={prefs.world} crystals={player.count} steps={player.index + 1}
      onNext={levels[number] ? () => onNext(levels[number]) : undefined}
      onReplay={() => { player.reset(); close() }} onHome={onHome} onClose={close} />}
  </main>
}
