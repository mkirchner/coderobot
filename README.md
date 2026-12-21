# Roboter auf Kurs

[Im Browser spielen](https://mkirchner.github.io/coderobot/)

Programmiere den Roboter mit Befehlskacheln. Sammle alle Kristalle und erreiche das Portal. Alle **40 Level in zehn Kapiteln** sind frei wählbar.

## Dein erstes Programm

1. Wähle auf dem [Startbildschirm](doc/bilder/start.png) **Level 01** und drücke **Losspielen**.
2. Tippe dreimal auf **Vor**. Jeder Befehl landet auf dem goldumrandeten Platz. Der Rahmen rückt von selbst weiter.
3. Drücke **Start**. Auf der [Erfolgstafel](doc/bilder/erfolg.png) siehst du die Zahl der Schritte und Kristalle. Der Pfeil nach rechts führt zu Level 02.

Ab Level 02 sammelt der Roboter Kristalle beim Betreten der Felder automatisch ein. Du kannst das Portal unterwegs überqueren. Sobald der Roboter dort mit allen Kristallen ankommt, endet der Lauf sofort.

## Programmierpult und Steuerung

| Aktion | Bedienung |
| --- | --- |
| Gehen und drehen | Mit **Vor** geht der Roboter ein Feld geradeaus, auch gefahrlos bergab. **Sprung** führt genau eine Stufe hinauf. **Links**, **Rechts** und **Wende um 180°** drehen den Roboter auf der Stelle. |
| Korrigieren | Tippe auf die belegte Kachel und dann auf den neuen Befehl oder auf **Kachel löschen**. Die kleinen Pfeile machen Änderungen rückgängig oder wiederholen sie. |
| Testen | **Schritt** führt einen Grundbefehl aus, auch in einer Funktion. **Stop** hält nach dem aktuellen Befehl an. **Start** setzt den Lauf fort. |
| Neu versuchen | **Reset** setzt Roboter, Kristalle und Brücken zurück. Die Kacheln bleiben liegen. Der Papierkorb leert alle Plätze. |
| Ansicht drehen | Ziehe seitlich oder drücke **Q** oder **E**. Der Kompass stellt die Startansicht wieder her. |
| Level wechseln | Tippe auf die Levelnummer oder drücke **Escape**, wenn kein Dialog offen ist. Ein Häkchen kennzeichnet gelöste Level. |

Mit den **Pfeiltasten** bewegst du den Fokus, mit **Eingabe** oder **Leertaste** bestätigst du. **Umschalt+Eingabe** auf einer Befehlskachel fügt sie vor dem Cursor ein. Auf einem Programmplatz verschiebst du damit die markierte Kachel dorthin.

In Level 14 gibt es zum ersten Mal eine Funktion. Damit kannst du eine Folge von Grundbefehlen mehrfach aufrufen.

<details>
<summary>Beispiel für Funktionen in Level 16 anzeigen</summary>

Wähle Platz 01 in Funktion `{1}` und gib **Links**, **Sprung**, **Rechts**, **Vor** ein. Wähle dann Platz 01 im Hauptprogramm. Tippe dreimal auf `{}` und wähle jedes Mal `{1}`. Mit sieben belegten Plätzen führt der Roboter zwölf Grundbefehle aus und sammelt zwei Kristalle.

</details>

Ab [Level 33](doc/bilder/bridge.png) gibt es **Zugbrücken**. Du kannst sie nur überqueren, wenn sie unten sind. Jedes Mal, wenn der Roboter ein Hebelfeld betritt, klappt die zugehörige Brücke hoch oder runter. Drehen auf dem Feld hat keine Wirkung. Mit **Schritt** siehst du, welche Brücke reagiert.

**Level prüfen** (Lupe mit Haken) sucht vom Startfeld aus nach einer Lösung. **Eine Lösung zeigen** lässt deinen Entwurf unverändert. Bleibt das Ergebnis offen, konnte die [Schnellprüfung](src/solver/README.md) die Lösbarkeit nicht klären.

## Profile und Spielstand

Du beginnst mit **Robo**. Tippe auf den Avatar und dann in den [Einstellungen](doc/bilder/einstellungen.png) auf den Profilnamen, um das Profil zu wechseln. Mit **+ Neu** legst du ein Profil an.

- **Weiterspielen** lädt den Entwurf mit dem Roboter am Start. Programme, Erfolge, Levelauswahl und Einstellungen liegen je Profil lokal in der IndexedDB. Nutze dasselbe Browserprofil und dieselbe Adresse einschließlich Port.
- Bei einem Speicherfehler kannst du das aktive Profil als JSON-Datei sichern. Einen Import gibt es bisher nicht.
- **Zurücksetzen** löscht Programme und Erfolge und stellt die Standardeinstellungen wieder her. Name und Avatar bleiben erhalten. **Löschen** entfernt das ganze Profil, sofern ein weiteres existiert. Beides musst du bestätigen.

Das Fragezeichen öffnet die Hilfe. Über das Zahnrad wählst du Spielwelt, Roboter-Skin, Tempo und Ton. Im Zauberwald und auf der Raumstation sammelst du Kristalle. Als [Robo-Santa](doc/bilder/robo-santa.png) bringst du Geschenke zur Haustür mit dem Mistelzweig. Regeln und Spielstand bleiben gleich.

## Lokal starten

Verwende Node.js 24 mit npm wie im GitHub-Workflow. Starte das Spiel im Projektordner mit diesen Befehlen.

```sh
npm ci
npm run dev
```

Öffne die von Vite angezeigte Adresse im Browser, normalerweise [http://localhost:5173](http://localhost:5173). Auch der Produktionsbuild benötigt einen Webserver.

## Entwicklung und Tests

Die [Browser-App](src/main.tsx) nutzt React, TypeScript und Vite. Three.js zeichnet die orthografische Welt. Ohne WebGL 2 übernimmt ein [Softwarerenderer](src/world/renderer.ts). Das [Tonmodul](src/app/audio.ts) erzeugt die Klänge mit der Web Audio API.

Die [Kampagne](src/menus/levels.ts) legt Karten und Programmplätze fest. Das [JSON-Beispiel für Level 16](public/levels/treppenlicht.json) verwendet dieselbe Karte mit zusätzlichen Knobelvorgaben. In der Kampagne gelten `challengeBudget: null`, `uniqueness: "none"` und `requireFunction: false`. Die [Leveltests](src/menus/levels.test.ts) vergleichen beide Fassungen und spielen für jedes Level eine Lösung durch.

Die [package.json](package.json) enthält die Befehle und Abhängigkeiten. Die genauen Paketversionen stehen in [package-lock.json](package-lock.json).

| Befehl | Wirkung |
| --- | --- |
| `npm run typecheck` | Prüft die TypeScript-Typen. |
| `npm test` | Führt die Vitest-Tests aus. |
| `npm run test:e2e` | Startet die Playwright-Tests in Chromium mit Vite. |
| `npm run build` | Prüft die Typen und baut die App in `dist/`. |
| `npm run preview` | Zeigt den letzten Produktionsbuild lokal an. |
| `npm run check` | Führt Build, Vitest und Playwright nacheinander aus. |

Vor dem ersten Browser-Test installierst du Chromium mit `npx playwright install chromium`. Das entfällt bei vorhandenem `/usr/bin/chromium` oder einem über `CHROMIUM_PATH` angegebenen Browser. Der [Testserver](playwright.config.ts) verwendet Port 4173. Mit `PLAYWRIGHT_PORT` kannst du ihn ändern.

## Auf GitHub Pages veröffentlichen

Wähle im Repository unter **Settings → Pages → Build and deployment → Source** einmalig **GitHub Actions**. Der [Workflow](.github/workflows/deploy.yml) prüft die Typen, führt Unit- und Browser-Tests aus und baut das Spiel mit `npm run build -- --base=/coderobot/`.

Nach einem erfolgreichen Lauf auf `main` veröffentlicht GitHub Pages den Inhalt von `dist/`. Ein Push auf `main` startet den Ablauf automatisch. Für eine erneute Veröffentlichung wähle **Actions → GitHub Pages → Run workflow → main**. Pull Requests durchlaufen Prüfungen und Build ohne Veröffentlichung. Versionstags wie `v0.1.0` lösen den Workflow nicht aus.

Der Workflow setzt `VITE_SOURCE_URL` beim Build auf die GitHub-Adresse des gebauten Commits (`…/tree/<commit>`). So führt **Einstellungen → Quellcode und Lizenzen → Quellcode dieser Version** zum passenden Quellcode. Für eigene Veröffentlichungen setze die Variable auf die öffentlich zugängliche Quelle deiner Fassung. Ohne die Variable zeigt die App **Projekt auf GitHub** mit einem Link zum [Originalprojekt](https://github.com/mkirchner/coderobot).

## Dokumentation

- Die [Spielspezifikation](doc/spielspec.md) beschreibt Regeln, Bedienung und das [Austauschformat für Level](doc/spielspec.md#08--austauschformat-für-level). Dazu gehört das [JSON-Schema](src/core/level.schema.json).
- Der [Implementierungsplan](doc/implementierungsplan.md) zeigt den Stand der Umsetzung und die nächsten Etappen. Werkstatt, Generator, Knobelmodus, formale Lösungsnachweise und Offlinebetrieb per Service Worker sind noch offen.
- Die [Stilreferenz](doc/stil.md) erläutert Spielansicht und Menüs.

## Lizenzen

© CodeRobot contributors · [Roboter auf Kurs](https://github.com/mkirchner/coderobot). Die folgenden Lizenzen gelten, soweit die Mitwirkenden die jeweiligen Rechte besitzen.

| Bestandteil | Lizenz |
| --- | --- |
| Eigener Programmcode einschließlich TypeScript, TSX, CSS, HTML, Levelschema, Tests und Buildskripten sowie die Texte der Projektdokumentation | [GNU Affero General Public License, Version 3 oder später](LICENSE) (`AGPL-3.0-or-later`) |
| Eigene Grafiken und Medien, darunter die PNG- und SVG-Dateien in [`public/menus/`](public/menus/), [`src/app/`](src/app/) und [`src/pult/`](src/pult/) sowie die [Spielaufnahmen und Entwürfe](doc/bilder/) | [CC BY-NC-SA 4.0 International](public/CC-BY-NC-SA-4.0.txt) |
| Eigenständig geschützte Gestaltung der Karten im [Beispiellevel](public/levels/treppenlicht.json) und in der [Kampagne](src/menus/levels.ts) einschließlich ihrer kreativen Zusammenstellung | [CC BY-NC-SA 4.0 International](public/CC-BY-NC-SA-4.0.txt) |

**Software.** Die AGPL erlaubt auch die kommerzielle Nutzung des Codes. Dazu gehören die TypeScript-Anweisungen in [`levels.ts`](src/menus/levels.ts), die Modellierung, die Zeichenfunktionen und die Tonerzeugung. Für ein kommerzielles Spiel kannst du die CC-lizenzierten Inhalte durch eigene Grafiken, Level und weitere eigene Werke ersetzen oder eine gesonderte Erlaubnis einholen.

Wenn du einen Build weitergibst, stelle den vollständigen zugehörigen Quellcode gemäß Abschnitt 6 der AGPL bereit. Bietest du eine geänderte Version über ein Netzwerk an, musst du allen, die darüber mit ihr interagieren, den vollständigen zugehörigen Quellcode dieser Version gut sichtbar und kostenlos zum Download anbieten (Abschnitt 13).

**Spielinhalte.** CC BY-NC-SA 4.0 erlaubt die Nutzung, Bearbeitung und Weitergabe nur für nichtkommerzielle Zwecke. Veröffentlichst du eine Bearbeitung, musst du deine Beiträge unter denselben Bedingungen weitergeben (ShareAlike). Zulässig sind CC BY-NC-SA 4.0, eine spätere Version oder eine von Creative Commons anerkannte kompatible Lizenz. ShareAlike erstreckt sich weder auf den Programmcode noch auf eine bloße Sammlung eigenständiger Werke.

**Namensnennung.** Nenne bei der Weitergabe der Inhalte die Urheber, verlinke Quelle und Lizenz und kennzeichne Änderungen. Behalte vorhandene Urheberrechtsvermerke, Haftungsausschlüsse und Hinweise auf frühere Änderungen bei. Für einen Bildausschnitt kannst du zum Beispiel diese Angabe verwenden.

> [Roboter auf Kurs – Zauberwald](https://github.com/mkirchner/coderobot/blob/main/src/app/forest.png) © CodeRobot contributors · [CC BY-NC-SA 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/) · Bild zugeschnitten.

**Weitere Rechte.** Für fremde Inhalte und Bibliotheken gelten ihre jeweiligen Lizenzen. Die [Hinweise zu Drittanbietern](public/THIRD-PARTY-NOTICES.txt) führen die mitgelieferten Komponenten auf. Eigene Programme, Level und Exporte der Spielenden erhalten durch die Nutzung des Spiels keine automatische Lizenz.

Die Pixelschrift [Jersey 10](https://github.com/scfried/soft-type-jersey) von The Soft Type Project Authors (© 2023) ist [lokal eingebunden](src/app/app.css). Die [WOFF2-Datei](public/fonts/jersey-10-latin-400-normal.woff2) (Latin, Regular) und der Lizenztext der [SIL Open Font License 1.1](public/fonts/jersey-10-OFL.txt) stammen unverändert aus [@fontsource/jersey-10 5.3.1](https://registry.npmjs.org/@fontsource/jersey-10/5.3.1).
