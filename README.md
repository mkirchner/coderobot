# Roboter auf Kurs

Programmiere den Roboter, sammle alle Kristalle und erreiche das Portal. Alle **40 Level** sind im Browser frei wählbar. In den ersten 16 Leveln lernst du die Befehle und Funktionen kennen. In Level 17 bis 32 kombinierst du sie in 16 mittelschweren Rätseln. Ab Level 33 steuerst du Zugbrücken mit Hebeln.

[Im Browser spielen](https://mkirchner.github.io/coderobot/)

## Lokal starten

Du brauchst Node.js 22.12 oder neuer mit npm. Im Projektordner genügen zwei Befehle.

```sh
npm ci
npm run dev
```

Öffne die von Vite angezeigte Adresse im Browser, normalerweise [http://localhost:5173](http://localhost:5173). Die App wird über HTTP geladen. Auch für die gebaute Fassung ist ein lokaler oder statischer Webserver erforderlich.

## Spielen

1. Wähle auf dem [Startbildschirm](doc/bilder/start.png) eine Nummer. In der Liste kannst du durch alle zehn Kapitel scrollen. Gelöste Level erkennst du am grünen Häkchen. Die Vorschau zeigt Karte und Kristallzahl. Drücke **Losspielen**.
2. Tippe oben auf die Befehlskacheln. Jeder Tipp schreibt einen Befehl in das goldumrandete Register. Der Cursor rückt von selbst weiter. Für Level 01 genügt es, dreimal auf **Vor** zu tippen.
3. **Start** führt das Programm aus. **Schritt** führt genau einen Grundbefehl aus, auch in einer Funktion. **Stop** hält nach dem aktuellen Befehl an. **Reset** bringt den Roboter an den Start, stellt alle Brücken zurück und lässt die Kacheln liegen.
4. Der Torbogen steht quer zum Weg. Du kannst das Portal bei Bedarf mehrmals überqueren. Sobald du mit allen Kristallen dort landest, hast du gewonnen. Die [Erfolgstafel](doc/bilder/erfolg.png) zeigt neben dem Diamanten die gesammelten Kristalle und neben den Fußspuren die ausgeführten Schritte. Übrige Befehle werden übersprungen.
5. Auf der Erfolgstafel ist keine Aktion vorausgewählt. Mit Tab erreichst du die Symboltasten. Mit dem Raster kommst du zur Levelauswahl. Der Kreispfeil bringt den Roboter mit demselben Programm an den Start. Der Pfeil nach rechts öffnet das nächste Level und ist bei Level 40 inaktiv. Mit Escape oder einem Tipp neben die Tafel siehst du den Roboter wieder am Ziel.
6. Tippe auf die Levelnummer, um direkt zur Levelauswahl zurückzukehren. Escape führt ebenfalls dorthin, wenn kein Dialog offen ist. Die Lupe mit Haken startet **Level prüfen**. Das Fragezeichen öffnet die Hilfe, das Zahnrad die Einstellungen und der Avatar die Profilauswahl.
7. Mit seitlichem Ziehen oder Q und E drehst du die Welt. Der Kompass stellt die Startansicht wieder her. Die ganze Karte bleibt im Bild. Der Maßstab passt sich automatisch an die Fenstergröße an.

**Korrigieren.** Tippe auf ein belegtes Register und dann oben auf den neuen Befehl. **Kachel löschen** entfernt den markierten Befehl. Nach dem letzten Platz leuchtet der Zähler gold. Tippe dann auf den Platz, den du ändern möchtest.

**Tastatur.** Mit den Pfeiltasten bewegst du den Fokus, mit Eingabe oder Leertaste bestätigst du. Umschalt+Eingabe auf einer Befehlskachel fügt sie vor dem Cursor ein. Auf einem Register verschiebst du damit die markierte Kachel dorthin.

<details>
<summary>Level 16 mit einer Funktion lösen</summary>

Tippe auf Platz 01 der Funktion `{1}` und dann oben auf **Links**, **Sprung**, **Rechts** und **Vor**. Tippe nun auf Platz 01 im Hauptprogramm. Tippe dreimal auf `{}` und wähle jedes Mal `{1}`. Der Roboter führt zwölf Grundbefehle aus und sammelt zwei Kristalle. Du kannst den Weg auch in Einzelschritten verfolgen.

</details>

## Zugbrücken und Hebel

In [Level 33](doc/bilder/bridge.png) versperrt eine hochgezogene Brücke den Weg. Auch mit **Sprung** kommst du dort nicht weiter. Geh auf das Feld mit dem roten Hebel, um die Brücke zu senken. Drehst du dich auf dem Feld, bleibt die Brücke unten. Verlässt du es und kommst zurück, klappt sie wieder hoch.

Jede Brücke hat ihren eigenen Hebel. Alle Hebel sehen gleich aus. Welcher gehört zu welcher Brücke? Probiere **Schritt** aus und beobachte, was sich bewegt.

## Robo-Santa

Wähle unter **Einstellungen → Spielwelt** die Weihnachtswelt **[Robo-Santa](doc/bilder/robo-santa.png)**. Mit roter Mütze und Sack sammelst du Geschenke ein und bringst sie zur Haustür mit dem Mistelzweig. Sind alle Päckchen im Sack, leuchtet das Fenster und auf der Tür erscheint ein Pfeil. In Level 01 ist der Sack schon gepackt.

Dein Profil merkt sich die Welt und die Lackierung getrennt. Alle 40 Level, deine Programme und deine Erfolge bleiben beim Wechsel erhalten.

## Profile und Spielstand

Beim ersten Start bekommst du das Profil **Robo**. Wenn du schon gespielt hast, übernimmt Robo deinen bisherigen Spielstand und deine Einstellungen.

Tippe oben rechts auf den Avatar und dann in den [Einstellungen](doc/bilder/einstellungen.png) auf den Profilnamen. Die Liste zeigt zu jedem Namen den passenden Avatar. Wähle dein Profil, um deinen Spielstand zu laden.

Mit **+ Neu** legst du ein eigenes Profil an. Wähle dafür einen freien Namen und anschließend eines von acht Bildern. Das Spiel merkt sich, wer zuletzt gespielt hat.

**Zurücksetzen** in den Einstellungen löscht nach deiner Bestätigung alle Programme und Erfolge des aktiven Profils. Du beginnst wieder bei Level 01 mit den ursprünglichen Einstellungen. Name und Avatar bleiben erhalten. **Löschen** entfernt nach Bestätigung das ganze Profil. Mindestens ein Profil bleibt bestehen.

## Speichern und Prüfen

Das Spiel speichert Einstellungen, letzte Auswahl, Programme und gelöste Level für jedes Profil getrennt in der lokalen IndexedDB. Verwende denselben Browser und dieselbe Adresse einschließlich Port, damit der Spielstand wieder verfügbar ist. Nach dem Neuladen öffnet **Weiterspielen** das Programm mit dem Roboter am Start. Bei einem Speicherfehler steht ein Sicherungsdownload zur Verfügung. Ein Import dieser Sicherung ist noch offen.

Der einfache Prüfer läuft in einem Web Worker. Er prüft die Erreichbarkeit, sucht innerhalb einer festen Grenze nach einem Programm und spielt die gefundene Lösung mit dem Regelkern nach. **Eine Lösung zeigen** lässt deinen Entwurf unverändert. Ein offenes Ergebnis bedeutet, dass die Suche keine abschließende Aussage erlaubt. Optimalität und Eindeutigkeit bleiben offen.

## Entwicklung und Tests

Die Oberfläche nutzt React, TypeScript und Vite. Three.js zeichnet die orthografische Welt. Eine Softwaredarstellung steht für Browser ohne WebGL 2 bereit. Regelkern, Pult, Welt, Menüs und Prüfer liegen unter [src](src). Die Spieldaten stehen in [levels.ts](src/menus/levels.ts), [Level 16](public/levels/treppenlicht.json) dient als JSON-Beispiel. Das Feld `title` in älteren Leveldateien ist optional und bleibt im Spiel unsichtbar. Wie du Brücken und Hebel mit dem optionalen Feld `bridges` einträgst, zeigt das [Austauschformat](doc/spielspec.md#08--austauschformat-für-level).

| Befehl | Wirkung |
| --- | --- |
| `npm run typecheck` | Strikte TypeScript-Prüfung |
| `npm test` | Vitest-Tests |
| `npm run test:e2e` | Playwright-Tests in Chromium mit eigenem Vite-Server |
| `npm run build` | Typprüfung und Produktionsbuild in `dist/` |
| `npm run preview` | Lokale Vorschau des Produktionsbuilds |
| `npm run check` | Build, Vitest und Playwright nacheinander |

Für die Browser-Tests einmalig `npx playwright install chromium` ausführen, sofern Chromium nicht bereits unter `/usr/bin/chromium` installiert ist. Ein anderer Browserpfad lässt sich über `CHROMIUM_PATH` auswählen. Der Testserver verwendet standardmäßig Port 4173. Bei Bedarf lässt sich `PLAYWRIGHT_PORT` setzen.

## Auf GitHub Pages veröffentlichen

Wähle im Repository unter **Settings → Pages → Build and deployment → Source** einmalig **GitHub Actions** aus. Bei jedem Push auf `main` prüft der [Workflow](.github/workflows/deploy.yml) die Typen, führt die Unit- und Browser-Tests aus und baut das Spiel mit `npm run build -- --base=/coderobot/`. Erst nach erfolgreichem Build veröffentlicht er den Inhalt von `dist/`. Pull Requests durchlaufen dieselben Prüfungen und den Build ohne Veröffentlichung.

Um den aktuellen Stand erneut zu veröffentlichen, wähle **Actions → GitHub Pages → Run workflow** und den Branch `main`. Markiere freigegebene Versionen mit einem Git-Tag nach dem Muster `vMAJOR.MINOR.PATCH`, etwa `v0.1.0`. Tags lösen keine Veröffentlichung aus.

## Stand der Umsetzung

Die [Spielspezifikation 0.13](doc/spielspec.md) und der [Implementierungsplan](doc/implementierungsplan.md) beschreiben den spielbaren Stand M1 bis M4 und den Ausblick. Die [Stilreferenz](doc/stil.md) enthält Entwürfe der Spielansicht und der Menüs. Die Kampagne nutzt einen Modus mit den pro Level verfügbaren Registern. Werkstatt, Generator, zusätzlicher Knobelmodus, formale Nachweise und Offlinebetrieb per Service Worker sind für spätere Etappen vorgesehen. Die Lizenzwahl für das Spiel steht noch aus.

Die Pixelschrift [Jersey 10](https://github.com/scfried/soft-type-jersey) stammt von The Soft Type Project Authors (© 2023). Die unveränderte WOFF2-Datei (Latin, Regular) aus [@fontsource/jersey-10 5.3.1](https://www.npmjs.com/package/@fontsource/jersey-10/v/5.3.1) und die [SIL Open Font License 1.1](public/fonts/jersey-10-OFL.txt) liegen in `public/fonts/`. Der Browser lädt die Schrift direkt vom Spielserver.

Die [Recherche](doc/recherche.md) und das [Quellenprotokoll](doc/quellen.md) dokumentieren die Vorarbeiten.
