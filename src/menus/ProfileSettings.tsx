import { useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { Dialog } from '../app/Dialog'
import type { Profile } from '../app/storage'
import { controlKey } from '../pult/Artwork'
import { Avatar, avatars, type AvatarName } from './Avatar'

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

export function ProfileSettings({ profile, profiles, onSelect, onAdd, onDelete, onReset, onAvatar, selector }: ProfileProps & {
  selector: RefObject<HTMLSelectElement | null>
}) {
  const [dialog, setDialog] = useState<'add' | 'delete' | 'reset' | null>(null)
  const close = () => setDialog(null)
  const reset = dialog === 'reset'
  return <>
    <section className="m-panel m-profile" aria-label="Profile">
      <h2><label htmlFor="m-profile">Profil</label></h2>
      <select id="m-profile" ref={selector} value={profile.id} onChange={event => onSelect(event.target.value)}>
        {profiles.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}
      </select>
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
