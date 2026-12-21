import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Glyph, names, type GlyphCode } from '../pult/Glyph'

interface DialogProps {
  title: string
  full?: boolean
  children: ReactNode
  onClose: () => void
}

export function Dialog({ title, full, children, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = ref.current!
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={ref} className={full ? 'game-full' : 'game-dialog'} aria-label={title}
    onCancel={event => { event.preventDefault(); onClose() }}>
    {!full && <header><h2>{title}</h2><button className="game-action" aria-label="Schließen" onClick={onClose}>×</button></header>}
    {children}
  </dialog>
}

const legend: [GlyphCode, string][] = [
  ['F', 'Gehe ein Feld vor. Du kannst sicher nach unten fallen.'],
  ['S', 'Springe genau eine Stufe hoch.'],
  ['L', 'Drehe dich nach links.'],
  ['R', 'Drehe dich nach rechts.'],
  ['U', 'Schau in die entgegengesetzte Richtung.'],
  ['call', 'Lege die Kachel ab und wähle die Nummer. Der Roboter führt alle Befehle dieser Funktion aus.'],
  ['play', 'Starte dein Programm oder setze es fort.'],
  ['step', 'Führe genau einen Befehl aus.'],
  ['stop', 'Halte nach diesem Befehl an.'],
  ['reset', 'Zurück zum Start. Deine Kacheln bleiben liegen.'],
]

interface HelpProps {
  section: 'game' | 'home' | 'prefs'
  onClose: () => void
  hasFunctions?: boolean
  onHint?: () => void
}

export function Help({ section, onClose, hasFunctions, onHint }: HelpProps) {
  return <Dialog title="Hilfe" onClose={onClose}>
    {section === 'game' ? <>
      <p>Sammle alle Kristalle und erreiche das Portal. Sobald du dort bist, ist das Level geschafft.</p>
      <p>Ziehe eine Kachel auf einen Platz oder tippe erst die Kachel und dann den Platz an. Mit Pfeiltasten und Eingabe geht das auch. Escape bricht ab.</p>
      <p>Zum Ersetzen tippe zuerst eine belegte Kachel und dann einen Befehl oben an. Die Löschtaste im Rahmen entfernt die Auswahl. Der Papierkorb leert alle Plätze. Mit den kleinen Pfeilen kannst du Änderungen rückgängig machen und wiederholen.</p>
      <button className="game-action" onClick={onHint}>Blickrichtung zeigen</button>
      <ul className="game-legend">
        {legend.map(([code, description]) => code === 'call' && !hasFunctions ? null :
          <li key={code}><Glyph code={code} scale={2}/><span><b>{names[code]}</b> · {description}</span></li>)}
      </ul>
      <p>Ziehe die Welt zur Seite oder drücke Q oder E, um sie zu drehen. Der Kompass bringt dich zur Startansicht.</p>
      <p>Tippe auf den Levelnamen oder drücke Escape für die Levelauswahl und Einstellungen.</p>
    </> : section === 'home' ? <>
      <p>Wähle eine Nummer und sieh dir die Aufgabe an. Mit „Losspielen“ öffnest du das Level.</p>
      <p>Die Pfeiltasten wechseln zwischen den Nummern. Ein Haken zeigt, welche Aufgaben du schon gelöst hast.</p>
      <p>Deine Kacheln bleiben auf diesem Gerät gespeichert. Mit „Weiterspielen“ kannst du deine Idee wieder ausprobieren.</p>
    </> : <>
      <p>Wähle deine Spielwelt und den Anstrich deines Roboters. Du kannst beide frei kombinieren.</p>
      <p>Das Spieltempo bestimmt, wie schnell der Roboter deine Befehle ausführt. Mit Ton kannst du Bewegungen und Erfolge hören.</p>
      <p>Die Änderungen gelten sofort. Mit „Zurück“ oder Escape kommst du wieder zur letzten Ansicht.</p>
    </>}
    <button className="game-action green" onClick={onClose}>Verstanden</button>
  </Dialog>
}
