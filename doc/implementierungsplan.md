# Implementierungsplan für Roboter auf Kurs

**Grundlage** · [Spielspezifikation 0.12](spielspec.md) und [Stilreferenz](stil.md). M1 bis M4 bilden den ersten spielbaren Stand. Werkstatt, umfassende formale Nachweise, Knobelvarianten, Generator und Offlinebetrieb folgen später.

**Spielbares Ziel** · Im Browser eine von 16 Aufgaben wählen, ein Programm mit Maus, Touch oder Tastatur zusammenstellen und den Roboter schrittweise oder automatisch zum Portal führen. Level 16 ist die Referenz für das Zusammenspiel von Funktionen, Sprüngen und Kristallen.

## Reihenfolge

| Etappe | Ergebnis für das Review | Benötigt |
|---|---|---|
| M0 | Abgestimmte Regeln und technische Entscheidungen | Spec 0.12 |
| M1 | Reproduzierbare Spielzüge für Level 16 und kleine Testkarten | M0 |
| M2 | Level 16 im Browser spielbar | M1 |
| M3 | Pult, Startseite mit 16 Aufgaben, Einstellungen und lokale Spielstände | M2 |
| M4 | Einfacher Prüfer mit einer nachspielbaren Lösung und erweiterbarer Schnittstelle | M1 |
| Später · Formale Prüfung | Nachweise für optimale Kosten, Eindeutigkeit und Funktionsbedarf | M4 |
| M5 | Werkstatt mit Probespiel, Prüfbericht und Dateiaustausch | M3 und erweiterter Prüfer |
| M6 | Lernkurve prüfen und optionale Knobelvarianten erproben | M3 und erweiterter Prüfer |
| M7 | Generator für geprüfte Aufgaben in drei Profilen | Erweiterter Prüfer und Einbindung in M5 |
| M8 | Offlinebetrieb und Freigabe | M5 bis M7 |

## M0 · Entscheidungen für Fassung 0.12

- R1, R2 und R4 bis R9 sind bestätigt. R3 wird zurückgestellt. Es gibt eine Variante pro Aufgabe und nur die Registergrenzen je Bereich. Die Felder für spätere Prüfaufträge bleiben im Austauschformat.
- Nach S05 gewinnt der Roboter beim Betreten des aktiven Portals sofort. Auf `>G` mit `FL` bleibt er nach dem ersten Schritt im Portal. Die zweite Kachel bleibt im Entwurf. Die Regel gilt auch in Funktionen.
- Der Stack aus T01 und T04, Silber, Mittel und die Zeitwerte aus P04 bilden die Ausgangsbasis. Vor Veröffentlichung bleiben Lizenzwahl und Herkunftsnachweise nach T09 zu klären. Änderungen an ausführbaren Regeln erhalten eine eigene Regelfassung.

## M1 · Regelkern und Leveldateien

**Arbeitspakete**

1. TypeScript mit strikter Typprüfung, Vite, React und Vitest einrichten. Installation über eine festgeschriebene Abhängigkeitsliste reproduzierbar machen. Typprüfung, Tests und Produktionsbuild in der automatischen Prüfung ausführen.
2. Level 16 aus D01 als Testdatei übernehmen. JSON Schema 2020-12 für die Struktur und zusätzliche Prüfungen für Raster, Höhen, Start, Portal und Budget umsetzen. Entwürfe dürfen unvollständig sein. Zum Spielen ist ein gültiger Stand nötig.
3. Einen deterministischen Einzelschritt für F, S, L, R und U entwickeln. Er erhält Karte und Spielzustand und liefert Folgezustand sowie Ereignisse für Bewegung, Landung, Sammeln, Fehler und Erfolg. Zustand und Ereignisse sind unabhängig von Browser, Kamera und Zeit.
4. Hauptprogramm und Funktionsregister prüfen. Aufrufstelle und nächsten Grundbefehl als Teil des Laufzustands führen. Kosten, Einzelschritt, Pausieren, Fortsetzen und Reset separat testen. Die vom Interpreter gelieferte Schrittfolge dient später der Wiedergabe von Prüfergebnissen.

**Abnahme** · `AAA` mit `A = LSRF` kostet sieben Plätze und läuft zwölf Schritte. Die drei Aufrufe enden auf `(4,2,1)`, `(3,3,2)` und `(2,4,3)` mit null, einem und zwei Kristallen. Beim Betreten des aktiven Portals meldet der Kern sofort Erfolg, auch wenn Befehle übrig sind. Jeder Zwischenzustand lässt sich ab Start reproduzieren.

## M2 · Erste spielbare Fassung

- Level 16 aus der Levelauswahl öffnen. Three.js zeichnet die isometrische Blockwelt mit Zauberwald, silbernem Roboter, zwei Kristallen und Portal. Das Portal steht nach W02 quer zum Weg. Seine Ausrichtung auf der Karte bleibt bei horizontaler Kameradrehung gleich. Kompass, Verdeckung und feste Neigung nach U06 und W07 umsetzen.
- Das Pult als zugängliche HTML-Bedienelemente neben der Welt aufbauen. Zunächst zwölf Hauptregister und eine Viererfunktion aus der Leveldatei verwenden. Den Cursor mit einem goldenen Rand anzeigen. Pro Tipp einen Befehl schreiben und ein Feld weiterrücken. Ersetzen, Löschen, Einfügen und Verschieben nach P01 umsetzen. Bei `{}` die Funktionswahl nach P02 öffnen.
- Start, Schritt, Stop und Reset an denselben Interpreter anbinden. Bewegung und Markierung folgen den Ereignissen aus M1. Die Bildrate darf weder Schritte verschlucken noch zusätzliche Grundbefehle auslösen. Bei Kollision die Ursache erklären. Bei Erfolg die [Tafel im Pixelstil](bilder/erfolg.png) mit Pixelziffern für Kristalle und ausgeführte Schritte zeigen. Darunter die drei Symboltasten aus U03 in einer Reihe anordnen.
- Playwright für den vollständigen Weg vom leeren Pult bis zum Erfolg einrichten. Auf einem Touchgerät prüfen, dass Wischen im Pult weder Befehle schreibt noch die Kamera dreht.

**Review im Browser** · Die erste Funktion anlegen und dreimal aufrufen. Nach Schritt fünf anhalten, die Welt drehen, einen Schritt ausführen und fortsetzen. Nach dem Erfolg zurücksetzen, eine falsche Karte einsetzen, die Rückmeldung lesen und die Lösung wiederherstellen. Mit der [Spielansicht mit Cursor](bilder/spiel-cursor.png) vergleichen.

## M3 · Bedienung, Menüs und Spielstände

- Alle Registerkonfigurationen aus D03, mehrere Funktionen, die scrollende Registerliste mit sichtbarem Cursor, Abbruch der Funktionswahl ohne Änderung und mindestens 50 Änderungen für Rückgängig und Wiederholen abdecken. Tastatur, Fokus, Hilfe und Touch von 360 CSS-Pixeln an prüfen.
- [Levelauswahl](bilder/start.png) mit vier Kapiteln zu je vier frei wählbaren Aufgaben aufbauen. Die im älteren Entwurf gezeigten Modustasten und Zugänge zu Sammlung, Generator und Werkstatt entfallen. Einen Fortschrittszähler, Vorschau, Lösungsstatus, Entwurf je Level und letzte Auswahl führen.
- Die vier Gruppen der [Einstellungen](bilder/einstellungen.png) umsetzen. Zauberwald und Raumstation mit Silber und Regenbogen kombinieren. Die drei Tempostufen mit einer kontrollierbaren Testuhr prüfen. Ton und Lauf beim Tabwechsel pausieren.
- IndexedDB mit getrennten Bereichen für Einstellungen, Programme und Fortschritt integrieren. Speicherfehler, Wiederherstellung und Wechsel der Regelfassung testen. Lokale Daten beim Aktualisieren der App schützen.

**Abnahme** · Ein Entwurf überlebt das Neuladen. Weltwechsel, Skinwechsel und Tempoänderungen lassen ihn unverändert. Ein Wechsel des Levels bewahrt den bisherigen Entwurf. Bei voller Registerliste sind alle Funktionen und die vier Steuertasten erreichbar.

## M4 · Einfacher Prüfer

1. Format und gerichtete Erreichbarkeit nach V01 prüfen. Unerreichbare Pflichtziele melden, bei unerreichbarem leerem Boden warnen.
2. Falls ein Lösungsprogramm vorliegt, dieses mit M1 nachspielen. Andernfalls eine gemeinsame Route über alle Kristalle suchen, bei Bedarf in Funktionen aufteilen und das vollständige Programm mit M1 bestätigen. Der erste Erfolg genügt.
3. Ergebnis, Regelfassung, Prüferkennung, Fingerabdruck, Aufwand, Abschlussgrund und gegebenenfalls das nachspielbare Programm mit seinem Platzbedarf zurückgeben. Eine abgebrochene oder begrenzte Suche bleibt ungeklärt. Passt die erste Route nicht in die Register, können andere Routen noch möglich sein.
4. Über dieselbe Schnittstelle später stärkere Nachweise ergänzen. Das Spiel bleibt unabhängig von der Suchstrategie.

**Abnahme** · Lösungen aller 16 Aufgaben im Regelkern nachspielen. Auf `>#G` ist das Portal unerreichbar. Bei A24 sind beide Ziele einzeln erreichbar, eine gemeinsame Route fehlt. Ein Suchlimit ohne Treffer darf kein falsches Urteil „unlösbar“ erzeugen.

## Ausblick · Formale Prüfung nach M4

| Schritt | Aufgabe | Nachweis |
|---|---|---|
| 1 | Gerichtete Erreichbarkeit mit Höhen nach V01 prüfen | Eine Fallkante kann einen Rückweg ausschließen. A24 muss die Vorprüfung bestehen und an der vollständigen Route scheitern. |
| 2 | Grundbefehle in Schichten nach Kosten durchsuchen | Auch verschiedene Folgen zählen, die denselben Zustand erreichen. `UF` auf `<G` bleibt optimal eindeutig, bei drei Plätzen gibt es weitere Lösungen. |
| 3 | Hauptprogramm und Funktionsdefinitionen nach Gesamtkosten untersuchen | Zuerst konkrete Platzgrenzen prüfen, erst danach Funktionsnamen für den Vergleich vereinheitlichen. Ganze gültige Programme einschließlich übersprungener Enden vergleichen. Für Aktionen und Wege nur die tatsächlich ausgeführten Schritte bis zum Erfolg auswerten. |
| 4 | Prüfaufträge nach D04 und V08 auswerten | Bei geforderter Funktion die Suche ohne Aufruf im selben Budget abschließen. Für optimale Eindeutigkeit alle geringeren und gleich hohen Kosten abdecken, für Budgeteindeutigkeit den gesamten zulässigen Bereich. |
| 5 | Berichte und Abbruch im Web Worker einbinden | Jede Lösung mit M1 nachspielen. Gültige Gegenbeispiele aufbewahren. Offene Aussagen nach Abbruch oder Suchgrenze bleiben „ungeklärt“. |

**Prüfung des Prüfers** · Für kleine Karten und knappe Register unabhängig alle erlaubten Programme aufzählen und mit der optimierten Suche vergleichen. Dabei die Ausführung aus M1 wiederverwenden, die Aufzählung getrennt schreiben. Besonders A08, A32 und A33 schützen vor falscher Gleichsetzung von Programmen. Für Level 16 minimale Kosten, Eindeutigkeit im Budget und erforderliche Funktion erneut nachweisen.

**Leistungsrisiko** · Früh Knotenanzahl, Laufzeit und Abbruchverhalten für Level 16, ungleiche Funktionslängen und mehrere Funktionen messen. Bei Überschreitung der vorgeschlagenen Million Suchknoten die Engstelle bestimmen und jede Optimierung erneut mit der vollständigen Aufzählung vergleichen. Ein offener Pflichtnachweis verhindert die Freigabe.

## M5 · Werkstatt und Dateien

- Vor dem Bau der Werkstatt die Platzierung von Werkzeugen, Kameraumschaltung, Testlauf und Prüfbericht als statischen Entwurf im gemeinsamen Stil reviewen.
- Raster, Höhenwerkzeuge, Blickrichtung, Kristalle, Portal und Hindernisse nach E01 bis E03 umsetzen. Die Projektion aus M2 für die Auswahl der sichtbaren Oberfläche verwenden. Bearbeitungen einschließlich Größenänderungen rückgängig machen können.
- Probespielen mit dem normalen Spieler und eigenem Testprogramm ermöglichen. Bei Rückkehr bleibt der Entwurf erhalten. Jeder Prüfauftrag trägt eine Auftragskennung und den Fingerabdruck der geprüften Fassung. Überholte Antworten verwerfen, auch nach Rückgängig.
- Entwurfssicherung und Export geprüfter Level trennen. Import vor dem Speichern auf Größenlimit, doppelte Schlüssel, Version, Schema und fachliche Regeln prüfen. Bei ID-Konflikten eine Kopie anbieten. Importierte Level neu prüfen.

**Abnahme** · Eine eigene Treppe zeichnen, drehen, testen, ändern und erneut prüfen. Eine ungeklärte Karte lässt sich als Entwurf sichern. Ein freigegebenes Level lässt sich exportieren, neu importieren und mit identischen Ergebnissen nachspielen.

## M6 · Lernkurve und spätere Varianten

Die vier Kapitel mit je vier Aufgaben nach L01 bis L04 mit Kindern erproben. Bei Einführung eines Knobelmodus mindestens acht Varianten als Ausgangspunkt prüfen. Jede Karte erhält eine stabile ID, Lernziel, Referenzlösung und Prüfauftrag. Referenzlösungen und Berichte getrennt von den spielbaren Leveldateien ablegen. Die ersten drei Kapitel ohne Funktionen in höchstens zwölf Grundbefehlen nachweisen. Zum Erlernen von Funktionen gezielt Aufgaben einsetzen, deren Knobelbudget ohne Aufruf nicht reicht.

**Abnahme** · Alle 16 Aufgaben und mindestens acht Knobelvarianten bestehen die Prüfung. Für das Review mit Kindern nach L05 beobachten, ob sie eine falsche Drehung korrigieren, ein aktives Portal erkennen und Plätze von Schritten unterscheiden können.

## M7 · Rätselgenerator

1. Die Auswahl der Profile und die Anzeige des Prüfstatus mit einem statischen Entwurf abstimmen. „Einfach“ zuerst vollständig von der Erzeugung bis zum spielbaren Ergebnis entwickeln. Danach „Umwege“ und „Muster“ ergänzen.
2. Mit Startwert, Generatorversion und Parametern reproduzierbar Wege oder Funktionsmuster erzeugen. Karten, Höhen, Kristalle und Alternativen daraus ableiten. Rotierte und gespiegelte Duplikate einschließlich Höhen nach G03 filtern.
3. Jeden Kandidaten mit dem erweiterten formalen Prüfer untersuchen. Drehungen und Höhenwechsel müssen für alle optimalen Programme genügen. Zwei Beispielprogramme allein belegen das nicht. Die Suche muss die jeweiligen Minima über alle optimalen Lösungen bestimmen oder Gegenbeispiele ausschließen.
4. Abbruch, höchstens 500 Kandidaten pro Auftrag, widersprüchliche Vorgaben und ausbleibende Treffer sichtbar behandeln. Anforderungen nie still lockern. Freigegebene Ergebnisse spielen, speichern, bearbeiten oder neu erzeugen lassen.

**Abnahme** · Eine feste Liste von 100 Startwerten je Profil mit dokumentierter Ausschlussliste erneut ausführen. Treffer, fehlende Treffer, ungeklärte Prüfungen und fehlerhafte Ausgaben getrennt ausweisen. Ziel laut Spec sind mindestens 95 Treffer je Profil und keine ungeprüfte oder ungültige Ausgabe. Jede ausgegebene Aufgabe erneut prüfen und die Lösung nachspielen.

## M8 · Offlinebetrieb und Freigabe

- Service Worker und versionierten Cache für Oberfläche, Karten, Welten, Skins, Töne und Worker einrichten. Nach dem Erstladen offline neu starten und ein Rätsel erstellen, bearbeiten, prüfen, speichern und wieder öffnen. Ein Update mit ungesichertem Entwurf testen.
- Typprüfung, Vitest, Produktionsbuild und Browserabläufe automatisieren. Die Zielbrowser und Geräte aus T08 einschließlich Safari auf iPadOS und Chrome auf Android zusätzlich direkt prüfen. Tastatur, Screenreader, Graustufen, Touch und die [Sichtprüfung](stil.md) einbeziehen.
- Prüferabbruch innerhalb einer Sekunde bestätigen. Die gespeicherten Lösungen der Kampagne und die Generatorstichprobe reproduzieren. Lizenzentscheidungen und Herkunft der Assets dokumentieren. Eine Anleitung für lokale Entwicklung und statische HTTPS-Auslieferung ergänzen.

**Freigabe** · Die Abnahmefälle aus Abschnitt 14, die Kampagnenberichte, die Generatorstichprobe und die manuellen Geräteprüfungen mit Ergebnis und getesteter Version festhalten. Offene Punkte als solche ausweisen.

## Zuordnung der 62 Abnahmefälle

Jede Kennung hat eine federführende Etappe. Frühere Teilprüfungen bleiben als Regressionstests erhalten. Die Tabelle trennt den ersten spielbaren Stand von späteren Vorhaben. Sie enthält keine Testergebnisse.

| Etappe | Fälle aus [Abschnitt 14](spielspec.md#14--abnahmebeispiele-und-review) |
|---|---|
| M1 · Regeln | A06, A07, A09, A15, A20–A23, A28, A46, A47 |
| M2 · Spielbare Fassung | A17, A18, A25, A27, A37, A38, A40, A43, A44, A49, A51, A60–A62 |
| M3 · Vollständige Bedienung | A12, A26, A29, A30, A35, A36, A39, A41, A42, A45, A48, A50, A52–A59 |
| M4 · Einfacher Prüfer | A04, A10, A24, A33 |
| Später · Formale Prüfung und Budgets | A01–A03, A05, A08, A32 |
| M5 · Werkstatt | A11, A13, A16, A19, A31, A34 |
| M8 · Offlinebetrieb | A14 |

Für M7 gelten zusätzlich die Stichproben zum Generator am Ende von Abschnitt 14. In M8 werden alle Fälle auf den jeweils relevanten Zielgeräten erneut geprüft.
