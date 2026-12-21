# Implementierungsplan für Roboter auf Kurs

## Spielbare v0

Die Kampagne umfasst 40 frei wählbare Level in zehn Kapiteln. Alle Aufgaben sind im Zauberwald, auf der Raumstation und in Robo-Santa spielbar. Die letzten acht Level führen Zugbrücken und Hebel ein. Jedes lokale Profil hat eigene Programme, Erfolge und Einstellungen. Der einfache Prüfer findet für jedes Kampagnenlevel eine nachspielbare Lösung.

[Im Browser spielen](https://mkirchner.github.io/coderobot/) · [Lokal starten](../README.md#lokal-starten) · [Spielspezifikation 0.13](spielspec.md) · [Stilreferenz](stil.md)

## Stand und nächste Schritte

| Etappe | Stand | Nächster Prüfpunkt |
|---|---|---|
| M0 · Entscheidungen | Spielregeln, Technik und [Lizenzen](../README.md#lizenzen) festgelegt | Bei neuen Komponenten Herkunft und Lizenz dokumentieren |
| M1 · Regelkern | Umgesetzt | Referenzläufe bei Regeländerungen wiederholen |
| M2 · Spielansicht | Spielbar | Kameragesten und Pult auf echten Touchgeräten prüfen |
| M3 · Bedienung und Spielstände | Pult, Menüs und lokale Profile umgesetzt | Sicherungsimport ergänzen, mehrere Funktionen und Barrierefreiheit prüfen |
| M4 · Einfacher Prüfer | Schnellprüfung im Web Worker umgesetzt | In M5 nur aktuelle Prüfberichte anzeigen |
| M5 · Werkstatt | Offen | Zuerst die Werkzeuge, den Kameramodus, das Probespiel und den Prüfbericht skizzieren |
| M6 · Lernkurve | Kampagne und Referenzprogramme vollständig | Parallel zu M5 mit Kindern erproben und Rückmeldungen auswerten |
| Formale Prüfung | Offen | Mindestkosten, Eindeutigkeit und Funktionsbedarf für M5 und M7 nachweisen |
| M7 · Generator | Offen | Nach Ausbau des Prüfers zuerst das Profil „Einfach“ umsetzen |
| M8 · Offlinebetrieb und Freigabe | Tests und Auslieferung über GitHub Pages automatisiert | Offlinebetrieb, Geräteabnahme und Quellcode-Link prüfen |

## M0 · Entscheidungen und Regelfassungen

- Die [Entscheidungen R1 bis R10](spielspec.md#01--spielidee-und-entscheidungen) bilden den Rahmen. Die Kampagne bietet einen Spielmodus mit getrennten Registergrenzen für Hauptprogramm und Funktionen. Ein zusätzliches Gesamtbudget ist zurückgestellt (R3). Die Felder für spätere Prüfaufträge bleiben im Austauschformat.
- Nach S05 gewinnt der Roboter beim Betreten des aktiven Portals sofort. Auf `>G` mit `FL` bleibt er nach dem ersten Schritt im Portal. Die zweite Kachel bleibt im Entwurf. Die Regel gilt auch in Funktionen.
- Für Karten mit Zugbrücken gelten die Regelfassung 0.13 und die Ergänzungen S07 und D07. Karten ohne Brücken behalten die Regelfassung 0.12 und damit bei unveränderten Spieldaten ihren bisherigen Spielstand. Das Dateiformat bleibt bei Version 1.
- Die statische Browser-App nutzt React, TypeScript, Vite und Three.js (T01). Neue Profile starten im Zauberwald mit der Lackierung Silber, dem Tempo „Mittel“ und eingeschaltetem Ton. Die Lackierungen Silber und Regenbogen sind unabhängig von der Welt wählbar.
- Für eigenen Programmcode und Dokumentationstexte gilt die GNU AGPL 3.0 oder später. Für eigene Grafiken, Medien und eigenständig geschützte Levelgestaltung gilt CC BY-NC-SA 4.0 International (T09). Die [Lizenzübersicht](../README.md#lizenzen) nennt die zugehörigen Dateien.

## M1 · Regelkern und Leveldateien

Der [Regelkern](../src/core) prüft Level und Programme. Er führt die fünf Grundbefehle schrittweise aus und löst Funktionsaufrufe in einzelne Befehle auf. Jede Landung auf einem Hebelfeld schaltet genau eine Brücke um. Eine hochgezogene Brücke sperrt „Vor“ und „Sprung“ unabhängig von der Höhe. Die [Brückentests](../src/core/bridges.test.ts) decken die Zuordnung der Paare, das Schalten und die Sperre ab (A70–A72).

[parseLevel](../src/core/level.ts) prüft JSON-Dateien auf Größe, doppelte Schlüssel, [Schema](../src/core/level.schema.json) und Spielregeln. Die [Dateitests](../src/core/level.test.ts) prüfen auch den Fingerabdruck, der unter anderem Raster, Höhen und Registergrenzen erfasst. Eine Oberfläche zum Import eigener Level gehört zu M5.

**Referenzfall A09** · Auf [Level 16](../public/levels/treppenlicht.json) kostet `AAA` mit `A = LSRF` sieben Plätze und läuft zwölf Schritte. Die drei Aufrufe enden auf `(4,2,1)`, `(3,3,2)` und `(2,4,3)` mit null, einem und zwei Kristallen. Die [Programmtests](../src/core/program.test.ts) prüfen die Zwischenstände und den sofortigen Erfolg auch innerhalb einer Funktion.

## M2 · Spielansicht

Im [Spiel](../src/app/Game.tsx) steuern „Start“, „Schritt“, „Stop“ und „Reset“ denselben Lauf. Beim Drehen der Welt pausiert die Ausführung nach dem aktuellen Befehl. Die Kamera behält Neigung und Maßstab bei. Der Kompass stellt die Startansicht wieder her. „Reset“ setzt Roboter, Sammelstand und Brücken zurück und erhält das Programm.

In Robo-Santa entsprechen Geschenke den Kristallen und die Haustür dem Portal. Ein Weltwechsel erhält den laufenden Versuch samt Brückenstellungen. Die [Erfolgstafel](bilder/erfolg.png) zeigt die Zahl der gesammelten Kristalle oder Geschenke und die ausgeführten Schritte. Keine Aktion ist vorausgewählt.

**Automatisierte Tests** · Die [Browserabläufe](../src/app/play.e2e.ts) prüfen unter anderem die Steuerung in Level 16, die Fehlerkorrektur bei 360 CSS-Pixeln sowie Weltwechsel und „Reset“ in Level 33. Weitere Tests prüfen [Kamera und Kompass](../src/world/world.e2e.ts), die [Ausrichtung des Portals](../src/world/portal.test.ts) und die [Bewegung der Brücken in allen drei Welten](../src/world/stage.test.ts).

**Offen** · Auf Touchgeräten während des Laufs drehen und ohne verlorenen Schritt fortsetzen (A18). Vom Pult auf die Welt wischen und prüfen, dass Kamera, Cursor und Programm unverändert bleiben (A38). Die Brückenstellungen in allen Welten in Graustufen vergleichen (A73).

## M3 · Bedienung, Menüs und Spielstände

**Pult** · Im [Programmierpult](../src/pult/Pult.tsx) schreibt ein Tipp den Befehl ins goldumrandete Register. Der Cursor rückt automatisch weiter. Bei `{}` zählt der Aufruf erst nach der Funktionswahl. Kacheln lassen sich ersetzen, einfügen, verschieben und löschen. Rückgängig und Wiederholen stellen Programm und Cursor wieder her. Eine Änderung nach einem Halt setzt den Versuch zurück.

**Menüs** · In der [Levelauswahl](../src/menus/Menus.tsx) scrollen die Kapitel unabhängig von der Vorschau. Ein grünes Häkchen kennzeichnet jedes gelöste Level. Die [Profilverwaltung](../src/menus/ProfileSettings.tsx) zeigt Namen und Avatar jedes Profils. Acht Avatare stehen zur Wahl. Zurücksetzen behält Name und Avatar. Löschen und Zurücksetzen erfordern eine Bestätigung. Das letzte Profil bleibt erhalten.

**Spielstände** · Die App merkt sich in der [IndexedDB](../src/app/storage.ts) das aktive Profil und speichert je Profil Welt, Lackierung, Tempo, Ton, letzte Levelauswahl, Programme und Lösungsstatus. Beim Wechsel auf Datenbankversion 2 übernimmt Robo die bisherigen Daten. Entwürfe und Erfolge sind an Level-ID, Regelfassung und Fingerabdruck gebunden. „Weiterspielen“ öffnet nach dem Neuladen den Entwurf mit dem Roboter am Start. Bei einem Speicherfehler bietet die App `roboter-spielstand.json` für das aktive Profil zum Download an.

**Automatisierte Tests** · Die [Pulttests](../src/pult/pult.e2e.ts) umfassen Tastatur, Touch, Funktionswahl, Rückgängig und Wiederholen. Die [Profiltests](../src/app/profiles.e2e.ts) prüfen die Übernahme eines Spielstands aus 0.12, getrennte Daten, Profilwechsel, Zurücksetzen und Löschen. Die [Spieltests](../src/app/play.e2e.ts) prüfen auch Entwurf, Fortschritt, Tempo und Ton nach dem Neuladen.

**Offen** · Den Import der Sicherung ergänzen. Gesperrten und vollen Speicher sowie die Wiederherstellung testen. Auf Testkarten mit zwei und drei Funktionen Scrollen, Bearbeiten und Fokus samt Screenreader prüfen (A36, A41, A42, A48, A50, A56). Für Level 16 die Laufzeiten von 12, 6 und 3 Sekunden mit kontrollierter Uhr vergleichen (A58).

## M4 · Vereinfachte Lösungsprüfung

„Level prüfen“ startet die [Schnellprüfung](../src/solver/README.md) im Web Worker. Sie prüft die gerichtete Erreichbarkeit und sucht eine gemeinsame Route über alle Kristalle zum Portal. Beide Verfahren unterscheiden Besuche desselben Felds mit unterschiedlichen Brückenstellungen (A75). Für Routensuche und Einpassen in die Register gilt zusammen eine Standardgrenze von einer Million Suchknoten.

- **Lösung gefunden** · Der Regelkern hat das Programm erfolgreich nachgespielt. „Eine Lösung zeigen“ lässt den eigenen Entwurf unverändert.
- **Nicht spielbar** · Die Leveldaten sind ungültig, ein Pflichtziel ist unerreichbar oder es gibt innerhalb der möglichen Schrittzahl keine gemeinsame Route.
- **Ungeklärt** · Der Auftrag wurde abgebrochen, die Suchgrenze ist erreicht oder die erste gefundene Route passt nicht in die Register. Im letzten Fall könnten andere Routen zum Erfolg führen.

**Automatisierte Tests** · Die [Prüfertests](../src/solver/verify.test.ts) suchen für alle 40 Aufgaben ohne Lösungshinweis ein Programm und spielen es nach. Sie unterscheiden ein unerreichbares Portal (A04) von einzeln erreichbaren Zielen ohne gemeinsame Route (A24). Der [Worker-Test](../src/solver/worker.e2e.ts) prüft in Chromium, ob der Abbruch nach einer Fortschrittsmeldung weniger als eine Sekunde dauert.

**Grenze** · Die Kosten im Prüfbericht gelten für das gefundene Programm. Mindestkosten, Eindeutigkeit und die Notwendigkeit einer Funktion bleiben offen. Für eine erste Werkstatt mit Probespiel genügt M4.

## M5 · Werkstatt und Dateien

Editor, Probespiel und Dateiaustausch sind noch offen. Die Werkstatt kann den Regelkern aus M1, die Spielansicht und das Pult aus M2 und M3 sowie die Schnellprüfung aus M4 verwenden.

1. **Statischer Entwurf** · Das 6 × 5-Raster mit Werkzeugwahl, Höhenanzeige, Kameramodus und „Probespielen“ skizzieren. Den Prüfbericht für „Lösung gefunden“, „nicht spielbar“ und „ungeklärt“ zeigen. Anhand einer Treppe besprechen, wie man mit Maus und Touch dreht, ohne Felder zu verändern.
2. **Editor und Probespiel** · Raster, Höhen, Start mit Blickrichtung, Kristalle, Portal, Hindernisse und Register nach E01 bis E03 bearbeiten. Nach einer Drehung die sichtbare Oberfläche treffen. Striche und Größenänderungen rückgängig machen können. Eine gültige Karte im [Spieler](../src/app/Game.tsx) mit eigenem Testprogramm öffnen. Bei Rückkehr bleiben Karte, Werkzeug und Verlauf erhalten. Der Kampagnenfortschritt bleibt unberührt.
3. **Schnellprüfung und Entwürfe** · Bei Änderungen den Bericht sofort verwerfen. Auch nach Rückgängig nur Antworten mit aktueller Auftragskennung und passendem Fingerabdruck übernehmen (A11). Für unvollständige oder ungeklärte Entwürfe eine eigene Ablage mit Wiederherstellung einrichten.
4. **Freigabe und Austausch** · Als spielbares Level nur nach allen geforderten Nachweisen exportieren. Für weitergehende Aussagen nach E05 den formalen Prüfer ergänzen. Beim Import die Dateiprüfung aus M1 verwenden und bei ID-Konflikten eine Kopie anbieten. Importierte Karten neu prüfen. Beim Abnahmetest auch Höhen, Brückenpaare, Anfangsstellungen, Registergrenzen und Lösungsmengen vor und nach dem Austausch vergleichen (A13, A19, A31).

**Erste Abnahme** · Eine eigene Treppe zeichnen, drehen, probespielen und prüfen. Eine Säule anheben, die Änderung rückgängig machen und erneut prüfen. Nur der letzte Auftrag darf den Bericht setzen. Dieser Ablauf kann vor der formalen Prüfung umgesetzt werden.

## M6 · Lernkurve

Die [40 Aufgaben](../src/menus/levels.ts) haben jeweils eine eigene ID. Die Kampagne nutzt höchstens eine Funktion pro Level.

| Level | Lernziel |
|---|---|
| 01–16 · Einstieg | Die ersten drei Kapitel sind ohne Funktionen in höchstens zwölf Grundbefehlen lösbar. Nach der ausgeschriebenen Treppe in Level 13 steht in Level 14 erstmals eine Funktion zur Verfügung. |
| 17–32 · Mittelschwere Rätsel | Sammeln und Wenden mit Höhenwechseln und wiederkehrenden Wegstücken verbinden. |
| 33–36 · Zugbrücken | Beobachten, wie ein Hebel eine Brücke schaltet und was beim erneuten Betreten geschieht. |
| 37–40 · Schaltwege | Herausfinden, welcher Hebel welche der zwei oder drei Brücken schaltet. |

**Automatisierte Tests (A69)** · Für jede Aufgabe gibt es ein [Referenzprogramm](../src/menus/levels.test.ts). Daneben sucht M4 für jede Karte selbst eine Lösung. Die [Browserabläufe](../src/app/play.e2e.ts) prüfen, dass „Weiter“ nach Level 32 zu Level 33 führt und nach Level 40 inaktiv ist.

**Offen** · Im Spieltest mit Kindern nach L05 beobachten, wie sie eine falsche Drehung korrigieren, ein aktives Portal erkennen und Plätze von Schritten unterscheiden. Ab Level 33 prüfen, wie sie die Hebel zuordnen und ob sie das erneute Schalten vorhersagen können. Beobachtungen je Level festhalten und die Reihenfolge bei Bedarf anpassen.

## Ausblick · Formale Prüfung nach M4

| Schritt | Aufgabe | Nachweis |
|---|---|---|
| 1 | Gerichtete Erreichbarkeit aus M4 nach V01 wiederverwenden | Eine Fallkante kann einen Rückweg ausschließen (A24). Verschiedene Brückenstellungen am selben Ort müssen unterscheidbar bleiben (A75). |
| 2 | Grundbefehle in Schichten nach Kosten durchsuchen | Auch verschiedene Folgen zählen, die denselben Zustand erreichen. `UF` auf `<G` bleibt optimal eindeutig, bei drei Plätzen gibt es weitere Lösungen. |
| 3 | Hauptprogramm und Funktionsdefinitionen nach Gesamtkosten untersuchen | Zuerst konkrete Platzgrenzen prüfen, erst danach Funktionsnamen für den Vergleich vereinheitlichen. Ganze gültige Programme einschließlich übersprungener Enden vergleichen. Für Aktionen und Wege nur die tatsächlich ausgeführten Schritte bis zum Erfolg auswerten. |
| 4 | Prüfaufträge nach D04 und V08 auswerten | Bei geforderter Funktion die Suche ohne Aufruf im selben Budget abschließen. Für optimale Eindeutigkeit alle geringeren und gleich hohen Kosten abdecken, für Budgeteindeutigkeit den gesamten zulässigen Bereich. |
| 5 | Berichte und Abbruch im vorhandenen Web Worker erweitern | Jede Lösung mit M1 nachspielen. Gültige Gegenbeispiele aufbewahren. Offene Aussagen nach Abbruch oder Suchgrenze bleiben „ungeklärt“. |

**Prüfung des Prüfers** · Für kleine Karten und knappe Register unabhängig alle erlaubten Programme aufzählen und mit der optimierten Suche vergleichen. Dabei die Ausführung aus M1 wiederverwenden, die Aufzählung getrennt schreiben. Besonders A08, A32 und A33 schützen vor falscher Gleichsetzung von Programmen.

**Testfall Level 16** · Die [JSON-Beispielkarte](../public/levels/treppenlicht.json) enthält einen gesonderten Prüfauftrag mit sieben Plätzen, Eindeutigkeit im Budget und erforderlicher Funktion. Diese Vorgaben sind noch nachzuweisen. Die Kampagne setzt `challengeBudget`, `uniqueness` und `requireFunction` in allen Leveln auf `null`, `"none"` und `false`. Dort lässt sich die Treppe auch mit zwölf ausgeschriebenen Befehlen lösen.

**Leistungsrisiko** · Früh Knotenanzahl, Laufzeit und Abbruchverhalten für Level 16, ungleiche Funktionslängen und mehrere Funktionen messen. Bei Überschreitung der vorgeschlagenen Million Suchknoten die Engstelle bestimmen und jede Optimierung erneut mit der vollständigen Aufzählung vergleichen. Ein offener Pflichtnachweis verhindert die Freigabe.

## M7 · Rätselgenerator

Der Generator setzt die formale Prüfung voraus. Die drei geplanten Generatorprofile bestimmen, welche Aufgaben entstehen. Sie sind unabhängig von den lokalen Spielprofilen aus M3.

1. Die Auswahl der Generatorprofile und die Anzeige des Prüfstatus mit einem statischen Entwurf abstimmen. „Einfach“ zuerst vollständig von der Erzeugung bis zum spielbaren Ergebnis entwickeln. Danach „Umwege“ und „Muster“ ergänzen.
2. Mit Startwert, Generatorversion, Parametern und Ausschlussliste reproduzierbar Wege oder Funktionsmuster erzeugen. Karten, Höhen, Kristalle und Alternativen daraus ableiten. Rotierte und gespiegelte Duplikate einschließlich Höhen nach G03 filtern.
3. Jeden Kandidaten mit dem erweiterten formalen Prüfer untersuchen. Drehungen und Höhenwechsel müssen für alle optimalen Programme genügen. Zwei Beispielprogramme allein belegen das nicht. Die Suche muss die jeweiligen Minima über alle optimalen Lösungen bestimmen oder Gegenbeispiele ausschließen.
4. Abbruch, höchstens 500 Kandidaten pro Auftrag, widersprüchliche Vorgaben und ausbleibende Treffer sichtbar behandeln. Anforderungen nie still lockern. Freigegebene Ergebnisse spielen, speichern, bearbeiten oder neu erzeugen lassen.

**Abnahme** · Eine feste Liste von 100 Startwerten je Generatorprofil mit dokumentierter Ausschlussliste erneut ausführen. Treffer, fehlende Treffer, ungeklärte Prüfungen und fehlerhafte Ausgaben getrennt ausweisen. Ziel sind mindestens 95 Treffer je Profil und keine ungeprüfte oder ungültige Ausgabe. Jede ausgegebene Aufgabe erneut prüfen und die Lösung nachspielen.

## M8 · Offlinebetrieb und Freigabe

**Umgesetzt** · Lokal führt [`npm run check`](../package.json) den Build mit Typprüfung, die Vitest-Tests und die Playwright-Tests in Chromium aus. Der [Workflow für GitHub Pages](../.github/workflows/deploy.yml) prüft die Typen, führt beide Testreihen aus und baut die App mit `--base=/coderobot/`. Bei einem Push auf `main` oder einem manuellen Start auf diesem Branch veröffentlicht er nach erfolgreichem Build den Inhalt von `dist/`. Pull Requests durchlaufen Prüfungen und Build ohne Veröffentlichung. Tags lösen den Workflow nicht aus.

Unter „Einstellungen → Quellcode und Lizenzen“ stehen die Lizenztexte und [Hinweise zu Drittanbietern](../public/THIRD-PARTY-NOTICES.txt) bereit. Der [Pages-Build](../README.md#auf-github-pages-veröffentlichen) verlinkt über `VITE_SOURCE_URL` den Quellcode des gebauten Commits. Ein [Browsertest](../src/app/licenses.e2e.ts) prüft den Quellcode-Link, die ausgelieferten Texte und die Rückkehr zur vorherigen Taste mit Escape.

**Offen**

- Einen Service Worker mit versioniertem Cache für die App, lokale Schrift, Welten, Kampagne und Prüf-Worker einrichten. Nach dem vollständigen Erstladen offline neu starten, ein Rätsel erzeugen, bearbeiten, prüfen, speichern und wieder öffnen (A14). Import, Export und ein Update mit ungesichertem Entwurf testen.
- Die Zielbrowser und Geräte aus T08 einschließlich Safari auf iPadOS und Chrome auf Android direkt prüfen. Tastatur, Screenreader, Graustufen, Touch und die [Sichtprüfung](stil.md) einbeziehen. Auf den Zielgeräten prüfen, ob die Oberfläche einen Abbruch innerhalb einer Sekunde bestätigt.
- Die Lösungen der Kampagne und die Generatorstichprobe reproduzieren. In der veröffentlichten Fassung prüfen, ob „Quellcode dieser Version“ zum richtigen Commit führt und die Lizenztexte samt aktuellen Hinweisen zu Drittanbietern erreichbar sind (T09).

**Freigabe** · Die Abnahmefälle aus Abschnitt 14, die Kampagnenberichte, die Generatorstichprobe und die manuellen Geräteprüfungen mit Ergebnis und getesteter Version festhalten. Offene Punkte als solche ausweisen.

## Zuordnung der Abnahmefälle

Jede Kennung hat eine federführende Etappe. Zum spielbaren Stand gehören die Fälle aus M1 bis M4 und A69 aus M6. Die Zuordnung beschreibt den Prüfumfang. Die einzelnen Testergebnisse werden bei der Abnahme festgehalten.

| Etappe | Fälle aus [Abschnitt 14](spielspec.md#14--abnahmebeispiele-und-review) |
|---|---|
| M1 · Regeln | A06, A07, A09, A15, A20–A23, A28, A46, A47, A70–A72 |
| M2 · Spielansicht | A17, A18, A25, A27, A37, A38, A40, A43, A44, A49, A51, A60–A62, A66, A73 |
| M3 · Bedienung und Spielstände | A12, A26, A29, A30, A35, A36, A39, A41, A42, A45, A48, A50, A52–A59, A63–A65, A67–A68, A74 |
| M4 · Einfacher Prüfer | A04, A10, A24, A33, A75 |
| Später · Formale Prüfung und Budgets | A01–A03, A05, A08, A32 |
| M5 · Werkstatt | A11, A13, A16, A19, A31, A34 |
| M6 · Lernkurve | A69 |
| M8 · Offlinebetrieb | A14 |

Für M7 gelten zusätzlich die Stichproben zum Generator am Ende von Abschnitt 14. In M8 werden alle Fälle auf den jeweils relevanten Zielgeräten erneut geprüft.
