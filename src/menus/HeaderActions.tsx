import type { ReactNode } from 'react'
import type { Profile } from '../app/storage'
import { Avatar } from './Avatar'

export type HeaderProps = {
  profile: Profile
  onHelp: () => void
  onSettings: (section: 'prefs' | 'profiles') => void
}

export function HeaderAction({ name, onClick, children, game }: {
  name: string; onClick: () => void; children: ReactNode; game?: boolean
}) {
  return <div className="header-action">
    <button className={game ? 'game-plate' : 'm-plate'} aria-label={name} onClick={onClick}>{children}</button>
    <span role="tooltip">{name}</span>
  </div>
}

export function HeaderActions({ profile, onHelp, onSettings, game, settings }: HeaderProps & {
  game?: boolean; settings?: boolean
}) {
  return <>
    <HeaderAction game={game} name="Hilfe" onClick={onHelp}>?</HeaderAction>
    {!settings && <HeaderAction game={game} name="Einstellungen" onClick={() => onSettings('prefs')}>
      <img alt="" className="m-gear" src={import.meta.env.BASE_URL + 'menus/gear.png'} draggable={false} />
    </HeaderAction>}
    <HeaderAction game={game} name={'Profil von ' + profile.name} onClick={() => onSettings('profiles')}>
      <Avatar name={profile.avatar} />
    </HeaderAction>
  </>
}
