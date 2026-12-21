import { controlKey } from '../pult/Artwork'
import { useEffect, useState } from 'react'
import type { Level } from '../core'
import { Glyph, names } from '../pult/Glyph'
import { verifyAsync, type Report } from '../solver'
import { Dialog } from './Dialog'

export default function Check({ level, onClose }: { level: Level; onClose: () => void }) {
  const [report, setReport] = useState<Report>()
  const [failed, setFailed] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    verifyAsync(level, { signal: controller.signal }).then(result => {
      if (!controller.signal.aborted) setReport(result)
    }).catch(() => setFailed(true))
    return () => controller.abort()
  }, [level])

  const program = report?.program
  const working = !report && !failed
  return <Dialog title="Level prüfen" onClose={onClose}>
    <p role="status">{working ? 'Ich suche einen Weg für den Roboter …' :
      failed ? 'Die Prüfung konnte nicht gestartet werden.' :
      program ? 'Für dieses Level gibt es eine Lösung.' :
      report?.status === 'failed' ? 'Die Aufgabe ist nicht spielbar.' : 'Das Ergebnis ist noch offen.'}</p>
    {report && [...report.errors, ...report.warnings].map(note => <p key={note}>{note}</p>)}
    {program && (!show
      ? <button {...controlKey()} onClick={() => setShow(true)}>Eine Lösung zeigen</button>
      : [program.main, ...program.functions].map((row, i) => row.length > 0 &&
          <section key={i}>
            <h3>{i === 0 ? 'Hauptprogramm' : 'Funktion ' + i}</h3>
            <div className="game-solution">{row.map((code, index) =>
              <span role="img" aria-label={names[code]} key={index}><Glyph code={code} scale={2}/></span>)}
            </div>
          </section>))}
    <p><button {...controlKey('green')} onClick={onClose}>{working ? 'Abbrechen' : 'Zurück zum Spiel'}</button></p>
  </Dialog>
}
