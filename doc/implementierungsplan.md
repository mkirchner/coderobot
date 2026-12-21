# Implementierungsplan für Roboter auf Kurs

## Übergabe · Spielbare v0

**Codebasis** · [Roboter auf Kurs lokal starten](../README.md#lokal-starten). Die Browser-App bietet 40 frei wählbare Level in zehn Kapiteln. M0 bis M3 sind für v0 umgesetzt. Der Spielablauf reicht von der Auswahl bis zum gespeicherten Erfolg. M4 liefert eine vereinfachte Lösungsprüfung.

**Entscheidungen** · Es bleibt bei einem Spielmodus mit Registergrenzen je Bereich. Ein zusätzliches Knobelbudget ist zurückgestellt. Das aktive Portal beendet den Lauf sofort. Die Lizenzwahl bleibt bis vor der Veröffentlichung offen. Es gelten die [Spielspezifikation 0.13](spielspec.md) und die [Stilreferenz](stil.md).

**Nächster Schritt** · Für M5 zuerst einen statischen Werkstattentwurf mit Zeichenwerkzeugen, Kameramodus, Probespiel und Prüfbericht besprechen. Danach eine eigene Treppe bauen und mit dem vorhandenen Prüfer testen. Parallel kann der Spieltest mit Kindern aus M6 beginnen.

**Früherer Teststand** · Bei `dabcf95` mit 16 Leveln bestanden 123 Tests mit Vitest und 11 Browserabläufe mit Playwright in Chromium. Für den aktuellen Stand führt `npm run check` Build und Tests aus. Eine vollständige Geräteabnahme einschließlich Safari steht aus.

## Stand und Reihenfolge

| Etappe | Stand | Nächster Prüfpunkt |
|---|---|---|
| M0 · Entscheidungen | Für v0 festgelegt | Lizenz und Herkunft vor Veröffentlichung klären |
| M1 · Regelkern | Umgesetzt | Referenzläufe bei Regeländerungen wiederholen |
| M2 · Spielansicht | Spielbar | Kameragesten und Pult auf echten Touchgeräten prüfen |
| M3 · Bedienung und Spielstände | Kampagne nutzbar | Mehrere Funktionen, Tempo, Barrierefreiheit und Wiederherstellung prüfen |
| M4 · Einfacher Prüfer | Eine Lösung für jedes Kampagnenlevel nachspielbar | In M5 nur aktuelle Prüfberichte anzeigen |
| M5 · Werkstatt | Offen, als Nächstes beginnen | Entwurf, Editor und Probespiel mit M1 bis M4 |
| M6 · Lernkurve | 16 Einstiegsaufgaben, 16 mittelschwere Rätsel und 8 Brückenrätsel | Mit Kindern erproben und Rückmeldungen auswerten |
| Formale Prüfung | Offen | Mindestkosten, Eindeutigkeit und Funktionsbedarf für M5 und M7 nachweisen |
| M7 · Generator | Offen | Nach Ausbau des Prüfers zuerst das Profil „Einfach“ umsetzen |
| M8 · Offlinebetrieb und Freigabe | Offen | Offlinebetrieb, Geräteabnahme und Lizenzen abschließen |

## M0 · Entscheidungen für Fassung 0.12

- R1, R2 und R4 bis R9 sind bestätigt. R3 wird zurückgestellt. Es gibt eine Variante pro Aufgabe und nur die Registergrenzen je Bereich. Die Felder für spätere Prüfaufträge bleiben im Austauschformat.
- Nach S05 gewinnt der Roboter beim Betreten des aktiven Portals sofort. Auf `>G` mit `FL` bleibt er nach dem ersten Schritt im Portal. Die zweite Kachel bleibt im Entwurf. Die Regel gilt auch in Funktionen.
- Der Stack aus T01 und T04, Silber, Mittel und die Zeitwerte aus P04 bilden die Ausgangsbasis. Vor Veröffentlichung bleiben Lizenzwahl und Herkunftsnachweise nach T09 zu klären. Änderungen an ausführbaren Regeln erhalten eine eigene Regelfassung.

**Erweiterung 0.13** · Für Karten mit Zugbrücken gelten zusätzlich S07 und D07. Ohne Brücken behält eine Karte die Regelfassung 0.12 und ihren bisherigen Spielstand. Die Version der Leveldatei bleibt bei 1.

## M1 · Regelkern und Leveldateien

Der [Regelkern](../src/core) validiert Level und Programme und führt die fünf Grundbefehle und Funktionsaufrufe schrittweise aus. Die [Dateitests](../src/core/level.test.ts) prüfen unter anderem das Größenlimit, doppelte Schlüssel und den Fingerabdruck. Die [Brückentests](../src/core/bridges.test.ts) prüfen die Zuordnungen in den Leveldaten, das Schalten bei jeder Landung und das Sperren beider Bewegungsbefehle (A70–A72). Die Werkstatt braucht zusätzlich eine eigene Ablage für unvollständige Entwürfe.

**Referenzfall A09** · Auf [Level 16](../public/levels/treppenlicht.json) kostet `AAA` mit `A = LSRF` sieben Plätze und läuft zwölf Schritte. Die drei Aufrufe enden auf `(4,2,1)`, `(3,3,2)` und `(2,4,3)` mit null, einem und zwei Kristallen. Die [Programmtests](../src/core/program.test.ts) prüfen die Zwischenstände und den sofortigen Erfolg auch innerhalb einer Funktion.

## M2 · Spielansicht

Im [Spiel](../src/app/Game.tsx) lassen sich Befehle setzen, ändern und als Funktion aufrufen. Start, Schritt, Stop und Reset steuern denselben Lauf. Die Welt lässt sich bei festem Maßstab drehen. Die [Erfolgstafel](bilder/erfolg.png) zeigt Kristalle und Schritte ohne vorausgewählte Aktion.

**Belegt** · Die [Browserabläufe](../src/app/play.e2e.ts) prüfen unter anderem Level 16 mit Stop, Einzelschritt, Fortsetzung und Reset sowie die Fehlerkorrektur bei 360 CSS-Pixeln. Eigene Tests prüfen [Kamera und Kompass](../src/world/world.e2e.ts) und die [Ausrichtung des Portals](../src/world/portal.test.ts).

**Offen** · Auf Touchgeräten während des Laufs drehen und ohne verlorenen Schritt fortsetzen (A18). Vom Pult auf die Welt wischen und prüfen, dass Kamera, Cursor und Programm unverändert bleiben (A38).

## M3 · Bedienung, Menüs und Spielstände

In der [Levelauswahl](../src/menus/Menus.tsx) scrollen die Kapitel unabhängig von der Vorschau. Ein grünes Häkchen kennzeichnet jedes gelöste Level. Die [Profilverwaltung](../src/menus/ProfileSettings.tsx) zeigt die lokalen Profile mit Avatar und Namen in einer eigenen Liste. Für jedes Profil stehen acht Avatare zur Wahl. Die [IndexedDB](../src/app/storage.ts) speichert Welt, Roboter, Tempo, Ton, letzte Levelauswahl, Programme und Lösungsstatus je Profil. Robo übernimmt bisherige Daten. Löschen und Zurücksetzen erfordern eine Bestätigung. Bei Speicherfehlern bietet die App einen Sicherungsdownload an. Der Import dieser Sicherung fehlt.

**Belegt** · Die [Pulttests im Browser](../src/pult/pult.e2e.ts) umfassen Tastatur, Touch, Funktionswahl, Rückgängig und Wiederholen. Die [Spieltests](../src/app/play.e2e.ts) prüfen unter anderem Entwurf, Fortschritt, Tempo und Ton nach dem Neuladen.

**Offen** · Die Kampagne nutzt höchstens eine Funktion. Mit zwei und drei Funktionen noch Scrollen, Bearbeiten und Fokus samt Screenreader prüfen (A41, A42, A48, A50, A56). Für Level 16 die Laufzeiten von 12, 6 und 3 Sekunden mit kontrollierter Uhr vergleichen (A58). Gesperrten Speicher, Wiederherstellung und Wechsel der Regelfassung testen.

## M4 · Vereinfachte Lösungsprüfung

„Level prüfen“ startet die [Schnellprüfung](../src/solver/README.md) im Web Worker. Sie prüft gerichtete Erreichbarkeit, sucht eine gemeinsame Route über alle Kristalle und spielt das gefundene Programm im Regelkern nach. Vorprüfung und Routensuche unterscheiden Besuche desselben Felds mit unterschiedlichen Brückenstellungen (A75). Abbruch, Suchlimit oder eine erste Route, die sich nicht in die Register einpassen lässt, ergeben „ungeklärt“.

**Belegt** · Die [Prüfertests](../src/solver/verify.test.ts) suchen für alle 40 Aufgaben ohne Lösungshinweis ein Programm und spielen es nach. Sie unterscheiden ein unerreichbares Portal (A04) von einzeln erreichbaren Zielen ohne gemeinsame Route (A24). Der [Worker-Test](../src/solver/worker.e2e.ts) prüft den Abbruch in Chromium.

**Grenze** · Die gemeldeten Kosten gelten für die gefundene Lösung. Mindestkosten, Eindeutigkeit und die Notwendigkeit einer Funktion bleiben offen. Für den Editor und das Probespielen genügt M4.

## M5 · Werkstatt und Dateien

1. **Statischer Entwurf** · Das 6 × 5-Raster mit Werkzeugwahl, Höhenanzeige, Kameramodus und „Probespielen“ skizzieren. Den Prüfbericht für „Lösung gefunden“, „nicht spielbar“ und „ungeklärt“ zeigen. Anhand einer Treppe besprechen, wie man mit Maus und Touch dreht, ohne Felder zu verändern.
2. **Editor und Probespiel** · Raster, Höhen, Start mit Blickrichtung, Kristalle, Portal, Hindernisse und Register nach E01 bis E03 bearbeiten. Nach einer Drehung die sichtbare Oberfläche treffen. Striche und Größenänderungen rückgängig machen können. Eine gültige Karte im [Spieler](../src/app/Game.tsx) mit eigenem Testprogramm öffnen. Bei Rückkehr bleiben Karte, Werkzeug und Verlauf erhalten. Der Kampagnenfortschritt bleibt unberührt.
3. **Schnellprüfung und Entwürfe** · Bei Änderungen den Bericht sofort verwerfen. Auch nach Rückgängig nur Antworten mit aktueller Auftragskennung und passendem Fingerabdruck übernehmen (A11). Unvollständige und ungeklärte Entwürfe sichern und wieder öffnen. Beim Import Größe, doppelte Schlüssel, Version, Schema und fachliche Regeln prüfen. Bei ID-Konflikten eine Kopie anbieten.
4. **Freigabe und Austausch** · Als spielbares Level nur nach allen geforderten Nachweisen exportieren. Für weitergehende Aussagen nach E05 den formalen Prüfer ergänzen. Nach dem Import neu prüfen und Karte, Höhen, Registergrenzen und Lösungsmengen vergleichen (A13, A19, A31).

**Erste Abnahme** · Eine eigene Treppe zeichnen, drehen, probespielen und prüfen. Eine Säule anheben, die Änderung rückgängig machen und erneut prüfen. Nur der letzte Auftrag darf den Bericht setzen. Dieser Ablauf kann vor der formalen Prüfung umgesetzt werden.

## M6 · Lernkurve

Die [40 Aufgaben](../src/menus/levels.ts) besitzen stabile IDs. Die [Referenzprogramme](../src/menus/levels.test.ts) lösen die ersten drei Kapitel ohne Funktionen in höchstens zwölf Grundbefehlen. Kapitel vier führt von einer ausgeschriebenen Treppe zu wiederholten Aufrufen. In Kapitel fünf bis acht verbinden die Spielenden das Sammeln und Wenden mit Höhenwechseln und wiederkehrenden Wegstücken. In „Zugbrücken“ beobachten sie, was beim Betreten und beim erneuten Besuch eines Hebels geschieht. Im Kapitel „Schaltwege“ finden sie die Zuordnungen mehrerer Hebel heraus.

**Offen** · Im Spieltest mit Kindern nach L05 beobachten, wie sie eine falsche Drehung korrigieren, ein aktives Portal erkennen und Plätze von Schritten unterscheiden. Beobachtungen je Level festhalten und die Reihenfolge bei Bedarf anpassen. Zusätzliche Knobelvarianten gehören derzeit nicht zur Abnahme.

## Ausblick · Formale Prüfung nach M4

| Schritt | Aufgabe | Nachweis |
|---|---|---|
| 1 | Gerichtete Erreichbarkeit aus M4 nach V01 wiederverwenden | Eine Fallkante kann einen Rückweg ausschließen. A24 muss die Vorprüfung bestehen und an der vollständigen Route scheitern. |
| 2 | Grundbefehle in Schichten nach Kosten durchsuchen | Auch verschiedene Folgen zählen, die denselben Zustand erreichen. `UF` auf `<G` bleibt optimal eindeutig, bei drei Plätzen gibt es weitere Lösungen. |
| 3 | Hauptprogramm und Funktionsdefinitionen nach Gesamtkosten untersuchen | Zuerst konkrete Platzgrenzen prüfen, erst danach Funktionsnamen für den Vergleich vereinheitlichen. Ganze gültige Programme einschließlich übersprungener Enden vergleichen. Für Aktionen und Wege nur die tatsächlich ausgeführten Schritte bis zum Erfolg auswerten. |
| 4 | Prüfaufträge nach D04 und V08 auswerten | Bei geforderter Funktion die Suche ohne Aufruf im selben Budget abschließen. Für optimale Eindeutigkeit alle geringeren und gleich hohen Kosten abdecken, für Budgeteindeutigkeit den gesamten zulässigen Bereich. |
| 5 | Berichte und Abbruch im vorhandenen Web Worker erweitern | Jede Lösung mit M1 nachspielen. Gültige Gegenbeispiele aufbewahren. Offene Aussagen nach Abbruch oder Suchgrenze bleiben „ungeklärt“. |

**Prüfung des Prüfers** · Für kleine Karten und knappe Register unabhängig alle erlaubten Programme aufzählen und mit der optimierten Suche vergleichen. Dabei die Ausführung aus M1 wiederverwenden, die Aufzählung getrennt schreiben. Besonders A08, A32 und A33 schützen vor falscher Gleichsetzung von Programmen. Die zusätzlichen Vorgaben der JSON-Beispielkarte für Level 16 nur im gesonderten Prüfauftrag untersuchen. In der Kampagne lässt sich die Treppe auch mit zwölf ausgeschriebenen Befehlen lösen.

**Leistungsrisiko** · Früh Knotenanzahl, Laufzeit und Abbruchverhalten für Level 16, ungleiche Funktionslängen und mehrere Funktionen messen. Bei Überschreitung der vorgeschlagenen Million Suchknoten die Engstelle bestimmen und jede Optimierung erneut mit der vollständigen Aufzählung vergleichen. Ein offener Pflichtnachweis verhindert die Freigabe.

## M7 · Rätselgenerator

1. Die Auswahl der Profile und die Anzeige des Prüfstatus mit einem statischen Entwurf abstimmen. „Einfach“ zuerst vollständig von der Erzeugung bis zum spielbaren Ergebnis entwickeln. Danach „Umwege“ und „Muster“ ergänzen.
2. Mit Startwert, Generatorversion und Parametern reproduzierbar Wege oder Funktionsmuster erzeugen. Karten, Höhen, Kristalle und Alternativen daraus ableiten. Rotierte und gespiegelte Duplikate einschließlich Höhen nach G03 filtern.
3. Jeden Kandidaten mit dem erweiterten formalen Prüfer untersuchen. Drehungen und Höhenwechsel müssen für alle optimalen Programme genügen. Zwei Beispielprogramme allein belegen das nicht. Die Suche muss die jeweiligen Minima über alle optimalen Lösungen bestimmen oder Gegenbeispiele ausschließen.
4. Abbruch, höchstens 500 Kandidaten pro Auftrag, widersprüchliche Vorgaben und ausbleibende Treffer sichtbar behandeln. Anforderungen nie still lockern. Freigegebene Ergebnisse spielen, speichern, bearbeiten oder neu erzeugen lassen.

**Abnahme** · Eine feste Liste von 100 Startwerten je Profil mit dokumentierter Ausschlussliste erneut ausführen. Treffer, fehlende Treffer, ungeklärte Prüfungen und fehlerhafte Ausgaben getrennt ausweisen. Ziel laut Spec sind mindestens 95 Treffer je Profil und keine ungeprüfte oder ungültige Ausgabe. Jede ausgegebene Aufgabe erneut prüfen und die Lösung nachspielen.

## M8 · Offlinebetrieb und Freigabe

- Service Worker und versionierten Cache für Oberfläche, Karten, Welten, Skins, Töne und Worker einrichten. Nach dem Erstladen offline neu starten und ein Rätsel erstellen, bearbeiten, prüfen, speichern und wieder öffnen. Ein Update mit ungesichertem Entwurf testen.
- Die bestehende Prüfung mit `npm run check` für jeden Freigabestand automatisieren. Die Zielbrowser und Geräte aus T08 einschließlich Safari auf iPadOS und Chrome auf Android zusätzlich direkt prüfen. Tastatur, Screenreader, Graustufen, Touch und die [Sichtprüfung](stil.md) einbeziehen.
- Prüferabbruch innerhalb einer Sekunde bestätigen. Die gespeicherten Lösungen der Kampagne und die Generatorstichprobe reproduzieren. Lizenzentscheidungen und Herkunft der Assets dokumentieren. Die lokale Startanleitung um die statische HTTPS-Auslieferung ergänzen.

**Freigabe** · Die Abnahmefälle aus Abschnitt 14, die Kampagnenberichte, die Generatorstichprobe und die manuellen Geräteprüfungen mit Ergebnis und getesteter Version festhalten. Offene Punkte als solche ausweisen.

## Zuordnung der Abnahmefälle

Jede Kennung hat eine federführende Etappe. Frühere Teilprüfungen bleiben als Regressionstests erhalten. Die Tabelle trennt den ersten spielbaren Stand von späteren Vorhaben. Sie enthält keine Testergebnisse.

| Etappe | Fälle aus [Abschnitt 14](spielspec.md#14--abnahmebeispiele-und-review) |
|---|---|
| M1 · Regeln | A06, A07, A09, A15, A20–A23, A28, A46, A47, A70–A72 |
| M2 · Spielbare Fassung | A17, A18, A25, A27, A37, A38, A40, A43, A44, A49, A51, A60–A62, A66, A73 |
| M3 · Vollständige Bedienung | A12, A26, A29, A30, A35, A36, A39, A41, A42, A45, A48, A50, A52–A59, A63–A65, A67–A68, A74 |
| M4 · Einfacher Prüfer | A04, A10, A24, A33, A75 |
| Später · Formale Prüfung und Budgets | A01–A03, A05, A08, A32 |
| M5 · Werkstatt | A11, A13, A16, A19, A31, A34 |
| M6 · Lernkurve | A69 |
| M8 · Offlinebetrieb | A14 |

Für M7 gelten zusätzlich die Stichproben zum Generator am Ende von Abschnitt 14. In M8 werden alle Fälle auf den jeweils relevanten Zielgeräten erneut geprüft.
