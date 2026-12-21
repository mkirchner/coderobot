# Schnellprüfung für „Roboter auf Kurs“

**Level prüfen** pausiert den laufenden Versuch und sucht vom Startfeld aus eine Lösung für die vorgegebenen Register. Der [Dialog](../app/Check.tsx) übergibt nur das Level und ein Abbruchsignal. Das Programm auf dem Pult bleibt unverändert, auch wenn du **Eine Lösung zeigen** wählst. Beim Schließen bricht der Dialog eine laufende Prüfung ab.

## Prüfbericht lesen

Die [Schnittstelle](index.ts) bietet `verify(level, options)` für synchrone Aufrufe und `verifyAsync(level, options)` für den Browser. Beide liefern denselben [Bericht](verify.ts) mit der Prüferkennung `witness-v1`, im Browser als `Promise<Report>`. **Lies `status` und `reason` zusammen.** Der Grund `exhausted` hat zwei Bedeutungen.

| `status` | `reason` | Aussage |
| --- | --- | --- |
| `passed` | `found` | Der Regelkern hat ein gültiges Programm erfolgreich nachgespielt. |
| `failed` | `invalid` | Die Leveldaten sind ungültig. |
| `failed` | `unreachable` | Mindestens ein Kristall oder das Portal ist vom Start aus unerreichbar. |
| `failed` | `exhausted` | Innerhalb der maximal möglichen Schrittzahl gibt es keine gemeinsame Route zu allen Kristallen und anschließend zum Portal. |
| `unknown` | `exhausted` | Die erste gefundene Route passt nicht in die Register. Andere Routen bleiben ungeprüft. |
| `unknown` | `limit` | Die Suche bräuchte weitere Suchknoten. |
| `unknown` | `cancelled` | Der Auftrag wurde vor oder während der Ausführung abgebrochen. |

Nur bei `passed` enthalten `program` und `cost` Werte, sonst sind beide `null`. Die Kosten zählen alle belegten Plätze im Hauptprogramm und in jeder Funktionsdefinition, einschließlich übersprungener Befehle. Jeder Aufruf belegt einen Platz. `errors` und `warnings` erklären Befunde. Warnungen sind auch bei erfolgreicher Prüfung möglich.

## Ablauf und Grenzen

1. [`validateLevel`](../core/level.ts) prüft das [Schema](../core/level.schema.json) und Zusammenhänge wie Rastergröße, Höhenmatrix, Brückenpositionen und die zulässigen Kombinationen der Felder `challengeBudget`, `uniqueness` und `requireFunction`.
2. [`reachability`](search.ts) prüft die Ziele einzeln, ohne Schrittgrenze. Von jedem erreichten Feld aus versucht der Roboter **Vor** und **Sprung** in allen vier Richtungen. Ein tiefer Fall kann den Rückweg versperren. Unerreichbare Bodenfelder, Hebel oder Brücken ergeben Warnungen.
3. Liegt ein `hint` vom Typ `Program` vor, spielt [`run`](../core/program.ts) ihn nach. Gewinnt er, endet die Prüfung mit `nodes: 0`. Sonst beginnt die Suche.
4. Eine [Breitensuche](search.ts) probiert die Grundbefehle `F`, `S`, `L`, `R` und `U`. Sie merkt sich je Position, Brückenstellung, Blickrichtung und Menge gesammelter Kristalle nur die erste Befehlsfolge. Die Obergrenze beträgt `mainSlots * Math.max(1, ...functionSlots)` Grundbefehle, höchstens 192.
5. Die Suche versucht nur die erste erfolgreiche Route in die Register zu schreiben. Passt sie direkt ins Hauptprogramm, bleibt jede Funktion leer. Sonst probiert die Suche Aufrufe und Grundbefehle innerhalb der jeweiligen Platzgrenzen. Der [Regelkern](../core/program.ts) spielt das Ergebnis nach. Das aktive Portal beendet den Lauf sofort, auch mitten im letzten Aufruf.

Beide Suchen unterscheiden die Stellungen aller bis zu acht Zugbrücken. Jede Landung auf einem Hebel schaltet genau seine Brücke um. So kann der Roboter auf der flachen Karte `.>.G` mit Hebel bei `(0, 0)` und hochgezogener Brücke bei `(2, 0)` durch `UFUFFF` gewinnen. Beim zweiten Besuch des Startfelds blickt er wieder nach rechts und die Brücke ist unten.

### Warum eine lösbare Karte offen bleiben kann

Das folgende Beispiel lässt sich in [`verify.test.ts`](verify.test.ts) mit den dortigen Importen ausprobieren.

```ts
test('Eine andere Route passt in die Register', () => {
  const level: Level = {
    version: 1, id: 'umweg', grid: ['>G', '*.'], heights: [[0, 0], [0, 0]],
    mainSlots: 2, functionSlots: [4],
    challengeBudget: null, uniqueness: 'none', requireFunction: false,
  }
  expect(verify(level)).toMatchObject({ status: 'unknown', reason: 'exhausted' })
  const report = verify(level, {
    hint: { main: ['A', 'A'], functions: [['R', 'F', 'U', 'F']] },
  })
  expect(report).toMatchObject({ status: 'passed', cost: 6, nodes: 0 })
})
```

Die Suche findet zuerst `RFLFLF`. Dafür reichen zwei Hauptplätze und eine Funktion mit vier Plätzen nicht aus. Mit `A = RFUF` holt der erste Aufruf den Kristall und führt zurück zum Start. Beim zweiten Aufruf erreicht der Roboter schon nach `RF` das Portal. Die letzten beiden Befehle entfallen.

## Suchgrenze und Abbruch

`maxNodes` begrenzt gemeinsam die versuchten Grundbefehle der Breitensuche und die Suchschritte beim Belegen der Register. Die Vorgabe ist 1.000.000. Werte außerhalb der nichtnegativen sicheren Ganzzahlen behandelt der Prüfer wie 0. Datenprüfung, Erreichbarkeit und Nachspielen zählen separat. Auch mit `maxNodes: 0` kann ein Hinweis daher gewinnen.

`onProgress(nodes)` meldet jedes Vielfache von 4096. [`verifyAsync`](index.ts) startet je Auftrag einen [Web Worker](worker.ts). Ein Abbruch über `signal` beendet den Worker und liefert den zuletzt gemeldeten Zähler, vor der ersten Meldung 0. Bei einem Worker-Fehler wird das Promise abgelehnt. Der Dialog zeigt dann eine Fehlermeldung.

## Eigene Level prüfen

Die 40 Kampagnenlevel stehen in [levels.ts](../menus/levels.ts). Die [Kampagnentests](../menus/levels.test.ts) spielen die von Hand hinterlegten Lösungen nach. Die [Prüfertests](verify.test.ts) suchen unabhängig davon für jede Aufgabe ohne Hinweis eine Lösung und prüfen sie anschließend auch als Hinweis.

Für eine eigene JSON-Datei liest [`parseLevel(text)`](../core/level.ts) den Originaltext ein. So werden zusätzlich die Grenze von 64 KiB in UTF-8 und doppelte Schlüssel geprüft. Übergib das Ergebnis an `verify`.

Die [Beispieldatei für Level 16](../../public/levels/treppenlicht.json) enthält `challengeBudget: 7`, `uniqueness: "budget"` und `requireFunction: true`. In der Kampagne stehen dort `null`, `"none"` und `false`. Diese drei Felder gehören zum Dateiformat. Sie ändern weder die Spielregeln noch die Suche. Für beide Fassungen gelten zwölf Hauptplätze und vier Plätze für Funktion A.

```sh
npm test -- src/solver/verify.test.ts src/menus/levels.test.ts
npm run test:e2e -- src/solver/worker.e2e.ts
```

## Was noch aussteht

Die Schnellprüfung belegt mit einem Treffer die Lösbarkeit im aktuellen Spielmodus. Mindestkosten, Eindeutigkeit und die Notwendigkeit einer Funktion bleiben offen. Die geplante formale Prüfung muss dafür auch unterschiedliche Programme berücksichtigen, die denselben Spielzustand erreichen. Der geplante Rätselgenerator braucht solche Nachweise für seine Schwierigkeitsprofile.

Für den geplanten Level-Editor soll nach Änderungen nur der jüngste Auftrag mit passendem `fingerprint(level)` gelten. Der Fingerabdruck enthält Regelfassung, Dateiversion, Raster, Höhen, Registergrenzen, die drei oben genannten Dateifelder und die geordneten Brückenpaare samt Anfangsstellungen. ID und Titel bleiben außen vor. Mit Brücken gilt die Regelfassung 0.13, ohne Brücken weiterhin 0.12. Die [Spielspezifikation](../../doc/spielspec.md) beschreibt die Prüfziele und der [Implementierungsplan](../../doc/implementierungsplan.md) die nächsten Schritte.
