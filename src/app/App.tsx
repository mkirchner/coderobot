import { controlKey } from '../pult/Artwork'
import { useState } from 'react'
import type { Level } from '../core'
import { Home, levels, Settings } from '../menus'
import Game from './Game'
import { Dialog, Help } from './Dialog'
import { levelKey, newProfile, saveProfiles, type Change, type Profile, type Profiles } from './storage'

export default function App({ initial }: { initial: Profiles }) {
  const [data, setData] = useState(initial)
  const [inGame, setInGame] = useState(false)
  const [settings, setSettings] = useState<'prefs' | 'profiles' | null>(null)
  const [help, setHelp] = useState(false)
  const [warning, setWarning] = useState(false)
  const { activeId, profiles } = data
  const profile = profiles.find(item => item.id === activeId)!
  const { prefs, selectedId, rotated } = profile.settings
  const level = levels.find(item => item.id === selectedId) ?? levels[0]
  const key = levelKey(level)
  const draft = profile.drafts[key]

  function save(change: Change) {
    setData(change)
    saveProfiles(change).catch(() => setWarning(true))
  }

  function edit(update: (profile: Profile) => Profile) {
    save(state => ({
      ...state,
      profiles: state.profiles.map(item => item.id === activeId ? update(item) : item),
    }))
  }

  function selectProfile(id: string) {
    save(state => state.profiles.some(item => item.id === id) ? { ...state, activeId: id } : state)
  }

  function addProfile(name: string) {
    const created = newProfile(name)
    save(state => ({ activeId: created.id, profiles: [...state.profiles, created] }))
  }

  function deleteProfile() {
    save(state => {
      const remaining = state.profiles.filter(item => item.id !== activeId)
      return remaining.length ? { activeId: remaining[0].id, profiles: remaining } : state
    })
  }

  function resetProfile() {
    // A fresh id also discards undo history, timers and pending writes.
    const fresh = newProfile(profile.name, profile.avatar)
    save(state => ({
      activeId: state.activeId === activeId ? fresh.id : state.activeId,
      profiles: state.profiles.map(item => item.id === activeId ? fresh : item),
    }))
  }

  const select = (item: Level) => edit(p => ({ ...p, settings: { ...p.settings, selectedId: item.id } }))
  const solved = (item: Level) => !!profile.solved[levelKey(item)]
  const sky = 'sky ' + prefs.world

  return <>
    <div className={sky} />
    {inGame ?
      <Game key={activeId + key} level={level} draft={draft} prefs={prefs} profile={profile}
        onChange={program => edit(p => ({ ...p, drafts: { ...p.drafts, [key]: program } }))}
        onWin={() => { if (!solved(level)) edit(p => ({ ...p, solved: { ...p.solved, [key]: true } })) }}
        onSettings={setSettings} onHome={() => setInGame(false)}
        onNext={select} firstView={!rotated && !settings}
        onViewed={() => edit(p => ({ ...p, settings: { ...p.settings, rotated: true } }))} />
      : <Home levels={levels} selected={level} prefs={prefs} profile={profile} onSelect={select} solved={solved}
        onPlay={() => setInGame(true)} hasDraft={!!draft} onSettings={setSettings} onHelp={() => setHelp(true)} />}
    {settings && <Dialog title="Einstellungen" full onClose={() => setSettings(null)}>
      <div className={sky} />
      <Settings prefs={prefs} onChange={prefs => edit(p => ({ ...p, settings: { ...p.settings, prefs } }))}
        profile={profile} profiles={profiles} focusProfiles={settings === 'profiles'}
        onSelect={selectProfile} onAdd={addProfile} onDelete={deleteProfile} onReset={resetProfile}
        onAvatar={avatar => edit(p => ({ ...p, avatar }))}
        onBack={() => setSettings(null)} onHelp={() => setHelp(true)} />
    </Dialog>}
    {help && <Help world={prefs.world} section={settings ? 'prefs' : 'home'} onClose={() => setHelp(false)} />}
    {warning && <Dialog title="Speichern fehlgeschlagen" onClose={() => setWarning(false)}>
      <p>Deine Änderungen bleiben nur bis zum Schließen oder Neuladen erhalten.</p>
      <a {...controlKey()} download="roboter-spielstand.json"
        href={'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile))}>
        Spielstand von {profile.name} sichern
      </a>
    </Dialog>}
  </>
}
