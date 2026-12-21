# Implementierungsplan für Roboter auf Kurs

**Planungsstand** · [Spielspezifikation 0.11](spielspec.md) und [Stilreferenz](stil.md) aus Commit `b744c90`. Alle Etappen sind geplant. Die Umsetzung beginnt nach dem gemeinsamen Review.

**Erstes spielbares Ziel** · Im Browser das Level [Treppenlicht](bilder/programm.png) mit der Maus oder per Touch programmieren, schrittweise ausführen, korrigieren und lösen. Der Weg vom leeren Programm zum leuchtenden Portal erprobt die wichtigsten Entscheidungen zum Spielgefühl, bevor die übrigen Level entstehen.

## Reihenfolge

| Etappe | Ergebnis für das Review | Benötigt |
|---|---|---|
| M0 | Abgestimmte Regeln und technische Entscheidungen | Spec 0.11 |
| M1 | Reproduzierbare Spielzüge für Treppenlicht und kleine Testkarten | M0 |
| M2 | Treppenlicht im Browser spielbar | M1 |
| M3 | Vollständiges Pult, Startseite, Einstellungen und lokale Spielstände | M2 |
| M4 | Prüfer mit nachspielbaren Lösungen und überprüfbaren Aussagen zur Eindeutigkeit | M1 |
| M5 | Werkstatt mit Probespiel, Prüfbericht und Dateiaustausch | M3 und M4 |
| M6 | 16 Kampagnenlevel und mindestens acht Knobelvarianten | M3 und M4 |
| M7 | Generator für geprüfte Aufgaben in drei Profilen | M4 und Einbindung in M5 |
| M8 | Offline nutzbare, getestete erste Version | M5 bis M7 |

M4 kann nach M1 parallel zur Oberfläche entstehen. Früh untersuchen, wie teuer die Suche mit Funktionen wird. Für M6 können Karten direkt im Austauschformat entstehen, sobald der Prüfer bereitsteht. Die Werkstatt erleichtert anschließend den Feinschliff.

## M0 · Gemeinsames Review

- R1 bis R6 und S05 anhand von drei Beispielen klären. Auf `>G` mit `FL` entscheidet sich, was bei einer frühen Zielankunft passiert. Auf `<G` mit drei Plätzen unterscheiden sich optimale Eindeutigkeit und Eindeutigkeit im Budget. Treppenlicht zeigt den Unterschied zwischen belegten Registern und ausgeführten Schritten.
- Den Stack aus T01 und T04, die Vorgaben für Silber und Mittel sowie die vorgeschlagenen Zeitwerte aus P04 bestätigen oder korrigieren. Lizenzwahl und Herkunftsnachweise nach T09 vor einer Veröffentlichung abschließen.
- Entscheidungen in der Spec nachführen. Änderungen an ausführbaren Regeln mit einer Regelfassung kennzeichnen, damit spätere Prüfberichte nachvollziehbar bleiben.

## M1 · Regelkern und Leveldateien

**Erste Arbeitspakete in Commit-Reihenfolge**

1. TypeScript mit strikter Typprüfung, Vite, React und Vitest einrichten. Installation über eine festgeschriebene Abhängigkeitsliste reproduzierbar machen. Typprüfung, Tests und Produktionsbuild in der automatischen Prüfung ausführen.
2. Treppenlicht aus D01 als Testdatei übernehmen. JSON Schema 2020-12 für die Struktur und zusätzliche Prüfungen für Raster, Höhen, Start, Portal und Budget umsetzen. Entwürfe dürfen unvollständig sein. Zum Spielen ist ein gültiger Stand nötig.
3. Einen deterministischen Einzelschritt für F, S, L, R und U entwickeln. Er erhält Karte und Spielzustand und liefert Folgezustand sowie Ereignisse für Bewegung, Landung, Sammeln, Fehler und Erfolg. Zustand und Ereignisse sind unabhängig von Browser, Kamera und Zeit.
4. Hauptprogramm und Funktionsregister prüfen. Aufrufstelle und nächsten Grundbefehl als Teil des Laufzustands führen. Kosten, Einzelschritt, Pausieren, Fortsetzen und Reset separat testen. Die vom Interpreter gelieferte Schrittfolge dient später der Wiedergabe von Prüfergebnissen.

**Abnahme** · `AAA` mit `A = LSRF` kostet sieben Plätze und läuft zwölf Schritte. Die drei Aufrufe enden auf `(4,2,1)`, `(3,3,2)` und `(2,4,3)` mit null, einem und zwei Kristallen. Auf dem letzten Feld meldet der Kern Erfolg. Jeder Zwischenzustand lässt sich ab Start reproduzieren.

## M2 · Erste spielbare Fassung

- Treppenlicht direkt öffnen. Three.js zeichnet die isometrische Blockwelt mit Zauberwald, silbernem Roboter, zwei Kristallen und Portal. Die Kamera lässt sich horizontal drehen. Kompass, Verdeckung und feste Neigung nach U06 und W07 umsetzen.
- Das Pult als zugängliche HTML-Bedienelemente neben der Welt aufbauen. Zunächst zwölf Hauptregister und eine Viererfunktion aus der Leveldatei verwenden. Kacheln ziehen oder antippen, einfügen, löschen und umordnen. Beim Ablegen von `{}` die [kompakte Funktionswahl](bilder/funktionswahl.png) öffnen.
- Start, Schritt, Stop und Reset an denselben Interpreter anbinden. Bewegung und Markierung folgen den Ereignissen aus M1. Die Bildrate darf weder Schritte verschlucken noch zusätzliche Grundbefehle auslösen. Kollision und Erfolg sichtbar erklären.
- Playwright für den vollständigen Weg vom leeren Pult bis zum Erfolg einrichten. Auf einem Touchgerät prüfen, dass das Ziehen einer Kachel die Welt nie dreht.

**Review im Browser** · Die erste Funktion anlegen und dreimal aufrufen. Nach Schritt fünf anhalten, die Welt drehen, einen Schritt ausführen und fortsetzen. Nach dem Erfolg zurücksetzen, eine falsche Karte einsetzen, die Rückmeldung lesen und die Lösung wiederherstellen. Mit der [Standardansicht](bilder/programm.png) vergleichen.

## M3 · Bedienung, Menüs und Spielstände

- Alle Registerkonfigurationen aus D03, mehrere Funktionen, die [scrollende Mitte](bilder/register-scroll.png), automatisches Scrollen beim Ziehen, Abbrechen ohne Änderung und mindestens 50 Änderungen für Rückgängig und Wiederholen abdecken. Tastatur, Fokus, Hilfe und Touch von 360 CSS-Pixeln an prüfen.
- [Levelauswahl](bilder/start.png) mit ersten Testkarten aufbauen. Modus, Vorschau, Lösungsstatus, Entwurf und letzte Auswahl getrennt führen. Die restlichen Kapitel folgen in M6.
- Die vier Gruppen der [Einstellungen](bilder/einstellungen.png) umsetzen. Zauberwald und Raumstation mit Silber und Regenbogen kombinieren. Die drei Tempostufen mit einer kontrollierbaren Testuhr prüfen. Ton und Lauf beim Tabwechsel pausieren.
- IndexedDB mit getrennten Bereichen für Einstellungen, eigene Karten, Programme und Fortschritt integrieren. Speicherfehler, Wiederherstellung und Wechsel der Regelfassung testen. Lokale Daten beim Aktualisieren der App schützen.

**Abnahme** · Ein Entwurf überlebt das Neuladen. Weltwechsel, Skinwechsel und Tempoänderungen lassen ihn unverändert. Im Knobelmodus bleibt ein eigener Entwurf erhalten. Bei voller Registerliste sind alle Funktionen und die vier Steuertasten erreichbar.

## M4 · Formaler Prüfer

| Schritt | Aufgabe | Nachweis |
|---|---|---|
| 1 | Gerichtete Erreichbarkeit mit Höhen nach V01 prüfen | Eine Fallkante kann einen Rückweg ausschließen. A24 muss die Vorprüfung bestehen und an der vollständigen Route scheitern. |
| 2 | Grundbefehle in Schichten nach Kosten durchsuchen | Auch verschiedene Folgen zählen, die denselben Zustand erreichen. `UF` auf `<G` bleibt optimal eindeutig, bei drei Plätzen gibt es weitere Lösungen. |
| 3 | Hauptprogramm und Funktionsdefinitionen nach Gesamtkosten untersuchen | Zuerst konkrete Platzgrenzen prüfen, erst danach Funktionsnamen für den Vergleich vereinheitlichen. Programme, ausgeschriebene Aktionen und Wege getrennt auswerten. |
| 4 | Prüfaufträge nach D04 und V08 auswerten | Bei geforderter Funktion die Suche ohne Aufruf im selben Budget abschließen. Für optimale Eindeutigkeit alle geringeren und gleich hohen Kosten abdecken, für Budgeteindeutigkeit den gesamten zulässigen Bereich. |
| 5 | Berichte und Abbruch im Web Worker einbinden | Jede Lösung mit M1 nachspielen. Gültige Gegenbeispiele aufbewahren. Offene Aussagen nach Abbruch oder Suchgrenze bleiben „ungeklärt“. |

**Prüfung des Prüfers** · Für kleine Karten und knappe Register unabhängig alle erlaubten Programme aufzählen und mit der optimierten Suche vergleichen. Dabei die Ausführung aus M1 wiederverwenden, die Aufzählung getrennt schreiben. Besonders A08, A32 und A33 schützen vor falscher Gleichsetzung von Programmen. Für Treppenlicht minimale Kosten, Eindeutigkeit im Budget und erforderliche Funktion erneut nachweisen.

**Leistungsrisiko** · Früh Knotenanzahl, Laufzeit und Abbruchverhalten für Treppenlicht, ungleiche Funktionslängen und mehrere Funktionen messen. Bei Überschreitung der vorgeschlagenen Million Suchknoten die Engstelle bestimmen und jede Optimierung erneut mit der vollständigen Aufzählung vergleichen. Ein offener Pflichtnachweis verhindert die Freigabe.

## M5 · Werkstatt und Dateien

- Vor dem Bau der Werkstatt die Platzierung von Werkzeugen, Kameraumschaltung, Testlauf und Prüfbericht als statischen Entwurf im gemeinsamen Stil reviewen.
- Raster, Höhenwerkzeuge, Blickrichtung, Kristalle, Portal und Hindernisse nach E01 bis E03 umsetzen. Die Projektion aus M2 für die Auswahl der sichtbaren Oberfläche verwenden. Bearbeitungen einschließlich Größenänderungen rückgängig machen können.
- Probespielen mit dem normalen Spieler und eigenem Testprogramm ermöglichen. Bei Rückkehr bleibt der Entwurf erhalten. Jeder Prüfauftrag trägt eine Auftragskennung und den Fingerabdruck der geprüften Fassung. Überholte Antworten verwerfen, auch nach Rückgängig.
- Entwurfssicherung und Export geprüfter Level trennen. Import vor dem Speichern auf Größenlimit, doppelte Schlüssel, Version, Schema und fachliche Regeln prüfen. Bei ID-Konflikten eine Kopie anbieten. Importierte Level neu prüfen.

**Abnahme** · Eine eigene Treppe zeichnen, drehen, testen, ändern und erneut prüfen. Eine ungeklärte Karte lässt sich als Entwurf sichern. Ein freigegebenes Level lässt sich exportieren, neu importieren und mit identischen Ergebnissen nachspielen.

## M6 · Kampagne und Lernkurve

Vier Kapitel mit je vier direkt anwählbaren Aufgaben nach L01 bis L04 erstellen. Jede Karte erhält eine stabile ID, Lernziel, Referenzlösung und Prüfauftrag. Referenzlösungen und Berichte getrennt von den spielbaren Leveldateien ablegen. Die ersten drei Kapitel ohne Funktionen in höchstens zwölf Grundbefehlen nachweisen. Zum Erlernen von Funktionen gezielt Aufgaben einsetzen, deren Knobelbudget ohne Aufruf nicht reicht.

**Abnahme** · Alle 16 Aufgaben und mindestens acht Knobelvarianten bestehen die Prüfung. Für das Review mit Kindern nach L05 beobachten, ob sie eine falsche Drehung korrigieren, ein aktives Portal erkennen und Plätze von Schritten unterscheiden können.

## M7 · Rätselgenerator

1. Die Auswahl der Profile und die Anzeige des Prüfstatus mit einem statischen Entwurf abstimmen. „Einfach“ zuerst vollständig von der Erzeugung bis zum spielbaren Ergebnis entwickeln. Danach „Umwege“ und „Muster“ ergänzen.
2. Mit Startwert, Generatorversion und Parametern reproduzierbar Wege oder Funktionsmuster erzeugen. Karten, Höhen, Kristalle und Alternativen daraus ableiten. Rotierte und gespiegelte Duplikate einschließlich Höhen nach G03 filtern.
3. Jeden Kandidaten mit M4 prüfen. Drehungen und Höhenwechsel müssen für alle optimalen Programme genügen. Zwei Beispielprogramme allein belegen das nicht. Die Suche muss die jeweiligen Minima über alle optimalen Lösungen bestimmen oder Gegenbeispiele ausschließen.
4. Abbruch, höchstens 500 Kandidaten pro Auftrag, widersprüchliche Vorgaben und ausbleibende Treffer sichtbar behandeln. Anforderungen nie still lockern. Freigegebene Ergebnisse spielen, speichern, bearbeiten oder neu erzeugen lassen.

**Abnahme** · Eine feste Liste von 100 Startwerten je Profil mit dokumentierter Ausschlussliste erneut ausführen. Treffer, fehlende Treffer, ungeklärte Prüfungen und fehlerhafte Ausgaben getrennt ausweisen. Ziel laut Spec sind mindestens 95 Treffer je Profil und keine ungeprüfte oder ungültige Ausgabe. Jede ausgegebene Aufgabe erneut prüfen und die Lösung nachspielen.

## M8 · Offlinebetrieb und Freigabe

- Service Worker und versionierten Cache für Oberfläche, Karten, Welten, Skins, Töne und Worker einrichten. Nach dem Erstladen offline neu starten und ein Rätsel erstellen, bearbeiten, prüfen, speichern und wieder öffnen. Ein Update mit ungesichertem Entwurf testen.
- Typprüfung, Vitest, Produktionsbuild und Browserabläufe automatisieren. Die Zielbrowser und Geräte aus T08 einschließlich Safari auf iPadOS und Chrome auf Android zusätzlich direkt prüfen. Tastatur, Screenreader, Graustufen, Touch und die [Sichtprüfung](stil.md) einbeziehen.
- Prüferabbruch innerhalb einer Sekunde bestätigen. Die gespeicherten Lösungen der Kampagne und die Generatorstichprobe reproduzieren. Lizenzentscheidungen und Herkunft der Assets dokumentieren. Eine Anleitung für lokale Entwicklung und statische HTTPS-Auslieferung ergänzen.

**Freigabe** · Die Abnahmefälle aus Abschnitt 14, die Kampagnenberichte, die Generatorstichprobe und die manuellen Geräteprüfungen mit Ergebnis und getesteter Version festhalten. Offene Punkte als solche ausweisen.

## Zuordnung der 59 Abnahmefälle

Jede Kennung hat eine federführende Etappe. Frühere Teilprüfungen bleiben als Regressionstests erhalten. Die Tabelle ist eine Planung und enthält noch keine Testergebnisse.

| Etappe | Fälle aus [Abschnitt 14](spielspec.md#14--abnahmebeispiele-und-review) |
|---|---|
| M1 · Regeln | A06, A07, A09, A15, A20–A23, A28, A46, A47 |
| M2 · Spielbare Fassung | A17, A18, A25, A27, A37, A38, A40, A43, A44, A49, A51 |
| M3 · Vollständige Bedienung | A12, A26, A29, A30, A35, A36, A39, A41, A42, A45, A48, A50, A52–A59 |
| M4 · Prüfer | A01–A05, A08, A10, A24, A32, A33 |
| M5 · Werkstatt | A11, A13, A16, A19, A31, A34 |
| M8 · Offlinebetrieb | A14 |

Für M6 und M7 gelten zusätzlich die mengenbezogenen Prüfungen zu Kampagne und Generator am Ende von Abschnitt 14. In M8 werden alle Fälle auf den jeweils relevanten Zielgeräten erneut geprüft.
