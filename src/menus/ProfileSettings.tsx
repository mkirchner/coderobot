import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { Dialog } from '../app/Dialog'
import type { Profile } from '../app/storage'
import { controlKey } from '../pult/Artwork'
import { Avatar, avatars, type AvatarName } from './Avatar'
import './profilePicker.css'

export type ProfileProps = {
  profile: Profile
  profiles: Profile[]
  onSelect: (id: string) => void
  onAdd: (name: string) => void
  onDelete: () => void
  onReset: () => void
  onAvatar: (name: AvatarName) => void
}

function CreateProfile({ profiles, onAdd, close }: Pick<ProfileProps, 'profiles' | 'onAdd'> & { close: () => void }) {
  const [input, setInput] = useState('')
  const name = input.trim().normalize()
  const taken = profiles.some(item => item.name.localeCompare(name, 'de', { sensitivity: 'accent' }) === 0)
  return <Dialog title="Profil anlegen" onClose={close}>
    <form className="profile-form" onSubmit={event => {
      event.preventDefault()
      if (name && !taken) { onAdd(name); close() }
    }}>
      <label>Name
        <input autoFocus required maxLength={20} autoComplete="off" value={input} onChange={event => setInput(event.target.value)} />
      </label>
      {taken && <p role="alert">Diesen Namen gibt es schon.</p>}
      <div className="profile-actions">
        <button {...controlKey()} type="button" onClick={close}>Abbrechen</button>
        <button {...controlKey('green')} disabled={!name || taken}>Anlegen</button>
      </div>
    </form>
  </Dialog>
}

type Selector = { selector: RefObject<HTMLButtonElement | null> }

function ProfilePicker({ profile, profiles, onSelect, selector }: Pick<ProfileProps, 'profile' | 'profiles' | 'onSelect'> & Selector) {
  const picker = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [highlight, setHighlight] = useState<number | null>(null)
  const open = highlight !== null
  const selected = profiles.findIndex(item => item.id === profile.id)

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (!picker.current?.contains(event.target as Node)) setHighlight(null)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  useLayoutEffect(() => {
    if (open) list.current?.scrollIntoView({ block: 'nearest' })
  }, [open])

  useLayoutEffect(() => {
    if (highlight !== null) list.current?.children[highlight]?.scrollIntoView({ block: 'nearest' })
  }, [highlight])

  function choose(item: Profile) {
    setHighlight(null)
    selector.current?.focus()
    if (item.id !== profile.id) onSelect(item.id)
  }

  function navigate(event: KeyboardEvent) {
    const index = highlight ?? selected
    switch (event.key) {
      case 'ArrowUp': setHighlight(Math.max(0, index - 1)); break
      case 'ArrowDown': setHighlight(Math.min(profiles.length - 1, index + 1)); break
      case 'Home': setHighlight(0); break
      case 'End': setHighlight(profiles.length - 1); break
      case 'Enter':
      case ' ':
        if (!open) return
        choose(profiles[highlight])
        break
      case 'Escape':
        if (!open) return
        setHighlight(null)
        break
      default: return
    }
    event.preventDefault()
  }

  return <div className="m-profile-picker" ref={picker}>
    <button id="m-profile" ref={selector} role="combobox" aria-expanded={open}
      aria-controls={open ? 'm-profile-list' : undefined}
      aria-activedescendant={open ? 'm-profile-' + highlight : undefined}
      onBlur={() => setHighlight(null)} onKeyDown={navigate}
      onClick={event => {
        event.currentTarget.focus()
        setHighlight(open ? null : selected)
      }}>
      <Avatar name={profile.avatar} />
      <span>{profile.name}</span>
      <svg className="m-chevron" viewBox="0 0 9 5" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d="M0 0h2v1h1v1h1v1h1V2h1V1h1V0h2v1H8v1H7v1H6v1H5v1H4V4H3V3H2V2H1V1H0Z" />
      </svg>
    </button>
    {open && <div id="m-profile-list" role="listbox" aria-labelledby="m-profile-label" tabIndex={-1}
      ref={list} onMouseDown={event => event.preventDefault()}>
      {profiles.map((item, index) => <div key={item.id} id={'m-profile-' + index} role="option"
        aria-selected={index === selected} data-highlight={index === highlight}
        onPointerMove={event => { if (event.pointerType === 'mouse') setHighlight(index) }}
        onClick={() => choose(item)}>
        <Avatar name={item.avatar} />
        <span>{item.name}</span>
        {index === selected && <img alt="" className="m-badge" src={import.meta.env.BASE_URL + 'menus/badge.png'} />}
      </div>)}
    </div>}
  </div>
}

export function ProfileSettings({ profile, profiles, onSelect, onAdd, onDelete, onReset, onAvatar, selector }: ProfileProps & Selector) {
  const [dialog, setDialog] = useState<'add' | 'delete' | 'reset' | null>(null)
  const close = () => setDialog(null)
  const reset = dialog === 'reset'
  return <>
    <section className="m-panel m-profile" aria-label="Profile">
      <h2><label id="m-profile-label" htmlFor="m-profile">Profil</label></h2>
      <ProfilePicker profile={profile} profiles={profiles} onSelect={onSelect} selector={selector} />
      <div className="m-row">
        <button className="m-plate" aria-label="Profil anlegen" onClick={() => setDialog('add')}>+ Neu</button>
        <button className="m-plate" aria-label="Profil löschen" disabled={profiles.length === 1}
          onClick={() => setDialog('delete')}>Löschen</button>
        <button className="m-plate" onClick={() => setDialog('reset')}>Zurücksetzen</button>
      </div>
    </section>
    <section className="m-panel m-avatars" aria-label="Avatar">
      <h2>Avatar</h2>
      <div className="m-avatar-grid">
        {avatars.map(name => <button key={name} className="m-plate" aria-label={'Avatar ' + name} title={name}
          aria-pressed={name === profile.avatar} onClick={() => onAvatar(name)}>
          <Avatar name={name} />
        </button>)}
      </div>
    </section>
    {dialog === 'add' && createPortal(<CreateProfile profiles={profiles} onAdd={onAdd} close={close} />, document.body)}
    {(reset || dialog === 'delete') && createPortal(<Dialog title={reset ? 'Profil zurücksetzen' : 'Profil löschen'} onClose={close}>
      <p>{reset
        ? <>Alle Programme und Erfolge von <b>{profile.name}</b> löschen und die Einstellungen zurücksetzen? Name und Avatar bleiben erhalten.</>
        : <>Das Profil <b>{profile.name}</b> mit allen Programmen, Erfolgen und Einstellungen löschen?</>}</p>
      <div className="profile-actions">
        <button {...controlKey()} onClick={close}>Abbrechen</button>
        <button {...controlKey('red')} onClick={() => {
          if (reset) onReset()
          else onDelete()
          close()
        }}>{reset ? 'Zurücksetzen' : 'Löschen'}</button>
      </div>
    </Dialog>, document.body)}
  </>
}
