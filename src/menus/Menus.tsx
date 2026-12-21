import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { crystalCount, initialState, type Level } from '../core'
import { Dialog } from '../app/Dialog'
import { Gift, itemLabel } from '../app/Icons'
import type { WorldProps } from '../world/stage'
import World from '../world/World'
import { HeaderActions, type HeaderProps } from './HeaderActions'
import { ProfileSettings, type ProfileProps } from './ProfileSettings'
import { chapters } from './levels'
import './menus.css'

export type Preferences = {
  world: WorldProps['world']
  skin: WorldProps['skin']
  speed: 1 | 2 | 4
  sound: boolean
}

type HomeProps = HeaderProps & {
  levels: Level[]
  selected: Level
  prefs: Preferences
  onSelect: (level: Level) => void
  onPlay: () => void
  solved: (level: Level) => boolean
  hasDraft: boolean
}

type SettingsProps = ProfileProps & {
  focusProfiles: boolean
  prefs: Preferences
  onChange: (p: Preferences) => void
  onBack: () => void
  onHelp: () => void
}

const artwork = (name: string) => `${import.meta.env.BASE_URL}menus/${name}.png`
const number = (index: number) => String(index + 1).padStart(2, '0')

function Icon({ name }: { name: string }) {
  return <img alt="" className={`m-icon m-${name}`} src={artwork(name)} draggable={false} />
}

export function Home({ profile, levels, selected, prefs, onSelect, onPlay, onSettings, onHelp, solved, hasDraft }: HomeProps) {
  const list = useRef<HTMLDivElement>(null)
  const tiles = useRef<(HTMLButtonElement | null)[]>([])
  const active = levels.findIndex(level => level.id === selected.id)
  const state = useMemo(() => initialState(selected), [selected])
  const crystals = crystalCount(selected)
  const completed = levels.map(solved)

  useLayoutEffect(() => {
    const container = list.current
    const chapter = tiles.current[active]?.closest('section')
    if (!chapter || !container) return
    const showOverflow = () => {
      const { scrollHeight, clientHeight, scrollTop } = container
      container.toggleAttribute('data-more', scrollHeight - clientHeight > scrollTop + 1)
    }
    // Beim Zurückkehren und beim Drehen des Geräts auch die Kapitelüberschrift zeigen.
    const observer = new ResizeObserver(() => {
      chapter.scrollIntoView({ block: 'nearest' })
      showOverflow()
    })
    observer.observe(container)
    container.addEventListener('scroll', showOverflow)
    return () => {
      observer.disconnect()
      container.removeEventListener('scroll', showOverflow)
    }
  }, [active])

  function navigate(event: KeyboardEvent, from: number) {
    const moves: Record<string, number> = {
      ArrowLeft: from - 1, ArrowRight: from + 1, ArrowUp: from - 4, ArrowDown: from + 4,
      Home: 0, End: levels.length - 1,
    }
    const to = moves[event.key]
    if (to == null) return
    event.preventDefault()
    const level = levels[to]
    if (level) {
      onSelect(level)
      tiles.current[to]?.focus({ preventScroll: true })
    }
  }

  return <main className="m-screen">
    <div className="m-stage m-landing">
      <header className="m-title">
        <h1><img src={artwork('logo')} alt="Roboter auf Kurs" draggable={false} /></h1>
        <HeaderActions profile={profile} onHelp={onHelp} onSettings={onSettings} />
      </header>
      <div className="m-home">
        <section className="m-panel m-levels" aria-label="Levelauswahl">
          <div className="m-chapters" ref={list}>
            {chapters.map((title, row) => <section key={title}>
              <h2>{title}</h2>
              <div className="m-row">
                {levels.slice(row * 4, row * 4 + 4).map((level, column) => {
                  const index = row * 4 + column
                  return <button key={level.id} className="m-plate m-level"
                    ref={node => { tiles.current[index] = node }}
                    aria-label={`Level ${number(index)}, ${completed[index] ? 'gelöst' : 'noch offen'}`}
                    aria-pressed={index === active} tabIndex={index === active ? 0 : -1}
                    onKeyDown={event => navigate(event, index)}
                    onClick={() => onSelect(level)}>
                    {number(index)}{completed[index] && <Icon name="badge" />}
                  </button>
                })}
              </div>
            </section>)}
          </div>
          <svg className="m-more" viewBox="0 0 9 5" shapeRendering="crispEdges" aria-hidden="true">
            <path fill="currentColor" d="M0 0h3v1h1v1h1V1h1V0h3v1H8v1H7v1H6v1H5v1H4V4H3V3H2V2H1V1H0Z" />
          </svg>
        </section>
        <section className="m-preview" aria-label="Levelvorschau">
          <h2 className="m-plate m-summary" aria-live="polite" aria-atomic="true">
            <span>{number(active)}</span>
            <span role="img" aria-label={itemLabel(prefs.world, crystals)}>
              {prefs.world === 'santa' ? <Gift /> : <Icon name="gem" />}{crystals}
            </span>
          </h2>
          <div className="m-map">
            <World level={selected} state={state} world={prefs.world} skin={prefs.skin} duration={0} preview />
          </div>
          <button className="m-plate m-go" onClick={onPlay}>
            <Icon name="play" />{hasDraft ? 'Weiterspielen' : 'Losspielen'}
          </button>
        </section>
      </div>
    </div>
  </main>
}

function Gallery<T extends string>({ title, choices, current, onChoose }: {
  title: string
  choices: [T, string][]
  current: T
  onChoose: (choice: T) => void
}) {
  return <section className="m-panel m-gallery" aria-label={title}>
    <h2>{title}</h2>
    <div className="m-row">
      {choices.map(([value, name]) =>
        <button key={value} className="m-card" aria-pressed={current === value} onClick={() => onChoose(value)}>
          <img alt="" className="m-art" src={artwork(value)} draggable={false} />
          <span>{name}</span>
          {current === value && <Icon name="badge" />}
        </button>
      )}
    </div>
  </section>
}

function Licenses() {
  const [open, setOpen] = useState(false)
  const title = 'Quellcode und Lizenzen'
  const source = import.meta.env.VITE_SOURCE_URL?.trim()
  const base = import.meta.env.BASE_URL
  const newTab = { target: '_blank', rel: 'noopener noreferrer' }
  return <>
    <button className="m-plate m-licenses" aria-haspopup="dialog" onClick={() => setOpen(true)}>{title}</button>
    {open && createPortal(<Dialog title={title} onClose={() => setOpen(false)}>
      <div className="m-notices">
        © CodeRobot contributors
        <a {...newTab} href={source || 'https://github.com/mkirchner/coderobot'}>
          {source ? 'Quellcode dieser Version' : 'Projekt auf GitHub'}
        </a>
        <div>Code und Doku <a {...newTab} href={base + 'LICENSE.txt'}>GNU AGPL 3.0 oder später</a></div>
        <div>Eigene Grafiken und Levelgestaltung
          <a {...newTab} href={base + 'CC-BY-NC-SA-4.0.txt'}>CC BY-NC-SA 4.0 International</a>
        </div>
        <div>Schrift Jersey 10 <a {...newTab} href={base + 'fonts/jersey-10-OFL.txt'}>SIL OFL 1.1</a></div>
        <a {...newTab} href={base + 'THIRD-PARTY-NOTICES.txt'}>Hinweise zu Drittanbietern</a>
        <p>Du darfst das Spiel nach den Bedingungen der jeweiligen Lizenzen ändern und weitergeben.</p>
        <p>Soweit gesetzlich zulässig, besteht keine Gewährleistung.</p>
      </div>
    </Dialog>, document.body)}
  </>
}

const speeds = [[1, 'Langsam'], [2, 'Mittel'], [4, 'Schnell']] as const

export function Settings({ prefs, onChange, onBack, onHelp, focusProfiles, ...profiles }: SettingsProps) {
  const selector = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (focusProfiles) selector.current?.focus()
  }, [focusProfiles])
  return <div className="m-screen">
    <div className="m-stage m-preferences">
      <header className="m-title m-settings-title">
        <button className="m-plate m-return" onClick={onBack}><Icon name="back" />Zurück</button>
        <h1><Icon name="settings-gear" />Einstellungen</h1>
        <HeaderActions settings profile={profiles.profile} onHelp={onHelp} onSettings={() => selector.current?.focus()} />
      </header>
      <div className="m-settings">
        <ProfileSettings {...profiles} selector={selector} />
        <Gallery title="Spielwelt" current={prefs.world}
          choices={[['forest', 'Zauberwald'], ['space', 'Raumstation'], ['santa', 'Robo-Santa']]}
          onChoose={world => onChange({ ...prefs, world })} />
        <Gallery title="Roboter-Skin" current={prefs.skin}
          choices={[['silver', 'Silber'], ['rainbow', 'Regenbogen']]}
          onChoose={skin => onChange({ ...prefs, skin })} />
        <section className="m-panel m-speed" aria-label="Spieltempo">
          <h2><Icon name="tempo" />Spieltempo</h2>
          <div className="m-row">
            {speeds.map(([speed, name]) =>
              <button key={speed} className="m-plate" aria-pressed={prefs.speed === speed}
                onClick={() => onChange({ ...prefs, speed })}>
                {name}{prefs.speed === speed && <Icon name="tick" />}
              </button>)}
          </div>
        </section>
        <section className="m-panel m-audio" aria-label="Ton">
          <h2><Icon name="sound" />Ton</h2>
          <div className="m-row">
            <span id="m-sounds">Bewegungen und Spielsignale</span>
            <button role="switch" aria-label="Ton" aria-checked={prefs.sound} aria-describedby="m-sounds"
              onClick={() => onChange({ ...prefs, sound: !prefs.sound })}>
              {prefs.sound ? 'An' : 'Aus'}
            </button>
          </div>
        </section>
        <Licenses />
      </div>
    </div>
  </div>
}
