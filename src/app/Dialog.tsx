import type { WorldProps } from '../world/stage'
import { controlKey } from '../pult/Artwork'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Glyph, names, type GlyphCode } from '../pult/Glyph'

interface ModalProps {
  title: string
  children: ReactNode
  onClose: () => void
}

export function Modal({ title, className, children, onClose, closeOnBackdrop }: ModalProps & { className: string; closeOnBackdrop?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = ref.current!
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={ref} className={className} aria-label={title}
    onClick={event => {
      if (closeOnBackdrop && event.target === event.currentTarget) onClose()
    }}
    onCancel={event => {
      event.preventDefault()
      // React also forwards events from portalled dialogs to their parent.
      event.stopPropagation()
      onClose()
    }}>
    {children}
  </dialog>
}

export function Dialog({ title, full, children, onClose }: ModalProps & { full?: boolean }) {
  return <Modal title={title} className={full ? 'game-full' : 'game-dialog p-frame'} onClose={onClose}>
    {!full && <header><h2>{title}</h2><button {...controlKey()} aria-label="Schließen" onClick={onClose}>×</button></header>}
    {children}
  </Modal>
}

const legend: [GlyphCode, string][] = [
  ['F', 'Gehe ein Feld vor. Du kannst sicher nach unten fallen.'],
  ['S', 'Springe genau eine Stufe hoch.'],
  ['L', 'Drehe dich nach links.'],
  ['R', 'Drehe dich nach rechts.'],
  ['U', 'Schau in die entgegengesetzte Richtung.'],
  ['call', 'Wähle die Nummer. Der Roboter führt alle Befehle dieser Funktion aus.'],
  ['play', 'Starte dein Programm oder setze es fort.'],
  ['step', 'Führe genau einen Befehl aus.'],
  ['stop', 'Halte nach diesem Befehl an.'],
  ['reset', 'Zurück zum Start. Deine Kacheln bleiben liegen.'],
]

interface HelpProps {
  world: WorldProps['world']
  total?: number
  section: 'game' | 'home' | 'prefs'
  onClose: () => void
  hasFunctions?: boolean
  hasBridges?: boolean
  onHint?: () => void
}

export function Help({ section, world, total, onClose, hasFunctions, hasBridges, onHint }: HelpProps) {
  return <Dialog title="Hilfe" onClose={onClose}>
    {section === 'game' ? <>
      {world === 'santa' ? <p>{total
        ? 'Sammle mit Robo-Santa alle Geschenke ein und bring sie zur Haustür mit dem Mistelzweig. Das Fenster leuchtet, sobald du alle Geschenke hast.'
        : 'Robo-Santas Sack ist schon gepackt. Bring ihn zur leuchtenden Haustür mit dem Mistelzweig.'}</p>
        : <p>Sammle alle Kristalle und erreiche das Portal. Sobald du dort bist, ist das Level geschafft.</p>}
      {hasBridges && <p>Jedes Mal, wenn du ein Feld mit einem Hebel betrittst, klappt eine Brücke hoch oder runter. Nur wenn sie unten ist, kannst du hinüber. Probiere mit „Schritt“ aus, welche Brücke sich bewegt.</p>}
      <p>Tippe oben auf einen Befehl. Er kommt auf den Platz mit dem goldenen Rahmen. Der Rahmen springt von selbst weiter.</p>
      <p>Zum Ersetzen tippe auf eine Kachel im Programm und dann oben auf den neuen Befehl.</p>
      {hasFunctions && <p>Tippe auf einen Platz in der Funktion und gib ihre Befehle ein. Tippe dann auf einen Platz im Hauptprogramm, auf <b>{'{}'}</b> und auf die Nummer der Funktion. Escape bricht die Auswahl ab.</p>}
      <p>Die Löschtaste entfernt die gewählte Kachel oder am Ende die letzte. Der Papierkorb leert alle Plätze. Die kleinen Pfeile machen Änderungen rückgängig oder wiederholen sie.</p>
      <button {...controlKey()} onClick={onHint}>Blickrichtung zeigen</button>
      <ul className="game-legend">
        {legend.map(([code, description]) => code === 'call' && !hasFunctions ? null :
          <li key={code}><Glyph code={code} scale={2}/><span><b>{names[code]}</b> · {description}</span></li>)}
      </ul>
      <p>Mit den Pfeiltasten und Eingabe kannst du Plätze und Befehle auswählen. Halte die Umschalttaste gedrückt, um einen Befehl einzufügen oder die gewählte Kachel auf einen anderen Platz zu verschieben.</p>
      <p>Ziehe die Welt zur Seite oder drücke Q oder E, um sie zu drehen. Der Kompass bringt dich zur Startansicht.</p>
      <p>Tippe auf die Levelnummer, um direkt zur Levelauswahl zu kommen. Escape schließt das offene Fenster oder führt dich aus dem Spiel zur Levelauswahl.</p>
      <p>Die Lupe mit Haken sucht nach einer Lösung für das Level. Deine Kacheln bleiben liegen. Das Zahnrad öffnet die Einstellungen. Mit dem Avatar ganz rechts wechselst du dein Profil.</p>
    </> : section === 'home' ? <>
      <p>Wähle eine Nummer und sieh dir die Aufgabe an. Mit „Losspielen“ öffnest du das Level.</p>
      {world === 'santa' && <p>Hilf Robo-Santa, die Geschenke zur Haustür mit dem Mistelzweig zu bringen. Das Päckchen bei der Levelnummer zeigt, wie viele du unterwegs einsammelst.</p>}
      <p>Die Pfeiltasten wechseln zwischen den Nummern. Ein Haken zeigt, welche Aufgaben du schon gelöst hast.</p>
      <p>Tippe oben rechts auf deinen Avatar, um dein Profil zu wählen. Deine Kacheln bleiben auf diesem Gerät gespeichert. Mit „Weiterspielen“ kannst du deine Idee wieder ausprobieren.</p>
    </> : <>
      <p>Wähle dein Profil oder lege mit „+ Neu“ eines an. Tippe auf eines der acht Bilder für deinen Avatar. Jedes Profil hat eigene Programme, Erfolge und Einstellungen.</p>
      <p>„Zurücksetzen“ löscht deine Programme und Erfolge. Du startest mit den ursprünglichen Einstellungen bei Level 01. Name und Avatar bleiben erhalten. „Löschen“ entfernt das ganze Profil. Beides musst du vorher bestätigen.</p>
      <p>Wähle deine Spielwelt und den Anstrich deines Roboters. Du kannst beide frei kombinieren. In der Welt „Robo-Santa“ trägt dein Roboter eine rote Mütze und bringt Geschenke zur Haustür.</p>
      <p>Das Spieltempo bestimmt, wie schnell der Roboter deine Befehle ausführt. Mit Ton kannst du Bewegungen und Erfolge hören.</p>
      <p>Die Änderungen gelten sofort. Mit „Zurück“ oder Escape kommst du wieder zur letzten Ansicht.</p>
    </>}
    <button {...controlKey('green')} onClick={onClose}>Verstanden</button>
  </Dialog>
}
