import { controlKey } from '../pult/Artwork'
import { useState } from 'react'
import type { Level, Program } from '../core'
import { Home, levels, Settings } from '../menus'
import Game from './Game'
import { Dialog, Help } from './Dialog'
import { levelKey, saveEntry, type Profile } from './storage'

export default function App({ initial }: { initial: Profile }) {
  const [profile, setProfile] = useState(initial)
  const [inGame, setInGame] = useState(false)
  const [settings, setSettings] = useState(false)
  const [help, setHelp] = useState(false)
  const [warning, setWarning] = useState(false)
  const { prefs, selectedId, rotated } = profile.settings
  const level = levels.find(item => item.id === selectedId) ?? levels[0]
  const key = levelKey(level)
  const draft = profile.drafts[key]

  function store<S extends keyof Profile>(name: S, key: keyof Profile[S] & string, value: Profile[S][typeof key]) {
    setProfile(previous => ({ ...previous, [name]: { ...previous[name], [key]: value } }))
    saveEntry(name, key, value).catch(() => setWarning(true))
  }

  const select = (item: Level) => store('settings', 'selectedId', item.id)
  const solved = (item: Level) => !!profile.solved[levelKey(item)]
  const openSettings = () => setSettings(true)
  const sky = 'sky ' + prefs.world

  return <>
    <div className={sky} />
    {inGame ?
      <Game key={key} level={level} draft={draft} prefs={prefs}
        onChange={(program: Program) => store('drafts', key, program)}
        onWin={() => { if (!solved(level)) store('solved', key, true) }}
        onSettings={openSettings} onHome={() => setInGame(false)}
        onNext={select} firstView={!rotated} onViewed={() => store('settings', 'rotated', true)} />
      : <Home levels={levels} selected={level} prefs={prefs} onSelect={select} solved={solved}
        onPlay={() => setInGame(true)} hasDraft={!!draft} onSettings={openSettings} onHelp={() => setHelp(true)} />}
    {settings && <Dialog title="Einstellungen" full onClose={() => setSettings(false)}>
      <div className={sky} />
      <Settings prefs={prefs} onChange={value => store('settings', 'prefs', value)}
        onBack={() => setSettings(false)} onHelp={() => setHelp(true)} />
    </Dialog>}
    {help && <Help section={settings ? 'prefs' : 'home'} onClose={() => setHelp(false)} />}
    {warning && <Dialog title="Speichern fehlgeschlagen" onClose={() => setWarning(false)}>
      <p>Deine Änderungen bleiben nur bis zum Schließen oder Neuladen erhalten.</p>
      <a {...controlKey()} download="roboter-spielstand.json"
        href={'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile))}>
        Spielstand sichern
      </a>
    </Dialog>}
  </>
}
