# Roboter auf Kurs

**Spielspezifikation 0.13 · Zugbrücken und Hebel**

## 01 · Spielidee und Entscheidungen

Ein Kind tippt auf Befehlskacheln. Der goldene Cursor zeigt, in welches Register der nächste Befehl kommt. Das Kind startet seinen Roboter und sieht, wie er das Programm Feld für Feld über die Stufen einer dreidimensionalen Blockwelt ausführt. Er sammelt Kristalle und erreicht ein Portal. Biegt er zu früh ab, zeigt das Spiel den entscheidenden Befehl. Das Kind ändert ihn und versucht es erneut. Später lernt es, wiederkehrende Wege als Funktion zu speichern.

Der gleiche Roboter löst Rätsel im Zauberwald, auf der Raumstation und als Robo-Santa im Schnee. Sein Gehäuse lässt sich unabhängig von der Welt gestalten. In der Weihnachtswelt sammelt er Geschenke und bringt sie zur Haustür. Im Regelwerk entsprechen die Geschenke den Kristallen und die Haustür dem Portal. In einer späteren Ausbaustufe können Spielende eine Karte malen oder sich eine erzeugen lassen. Der Editor soll die Lösbarkeit vor der Freigabe prüfen.

**Vereinbarter Rahmen.** Browser-Spiel, programmierbarer Roboter, eigene Befehle für Sprung und 180°-Wende, gefahrloses Fallen, horizontal drehbare isometrische Ansicht mit fester Neigung, wechselbare Pixelwelten, viele Level, Editor und Generator mit formaler Prüfung. Das Projekt erhält einen eigenen Roboter, Grafiken, Aufgaben und Regeln. Der Titel ist ein Arbeitstitel. Die Recherche zum WDR-Spiel steht separat.

**Umfang 0.13.** Die Kampagne umfasst 40 direkt wählbare Level in zehn Kapiteln. Die letzten acht Aufgaben führen Zugbrücken mit je einem Hebel ein. Karten ohne Brücken behalten die Regelfassung 0.12. Es gibt einen Spielmodus. Nur die vorhandenen Register begrenzen die Programme. Auf dem aktiven Portal endet der Versuch sofort mit Erfolg. Der einfache Prüfer sucht eine nachspielbare Lösung. Werkstatt, Generator, zusätzlicher Knobelmodus und formale Nachweise sind spätere Ausbaustufen. Die [Stilreferenz](stil.md) und die Einstellungen mit Silber und mittlerem Tempo als Vorgaben gelten für die erste Fassung.

| ID | Regel | Begründung |
|---|---|---|
| R1 ✓ | Für Kinder ab etwa sechs Jahren, Einstieg auch gemeinsam mit Erwachsenen. | Bestimmt Textmenge, Hilfe und Touch-Bedienung. |
| R2 ✓ | Alle Kristalle sind Pflicht. Das Portal darf vorher überquert werden. | Macht Umwege und die Reihenfolge der Besuche wichtig. |
| R3 | Zunächst eine Variante je Level. Ein gesonderter Knobelmodus ist zurückgestellt. | Kinder können jeden Weg im Rahmen der eingerichteten Register ausprobieren. |
| R4 ✓ | In Version 1 genügen Funktionsaufrufe für Wiederholungen. Schleifen und Bedingungen folgen gegebenenfalls später. | So bleibt die Befehlsauswahl überschaubar. |
| R5 ✓ | Für die spätere formale Prüfung bezieht sich Eindeutigkeit standardmäßig auf das kürzeste Programm. | Zwei verschiedene Programme können dieselbe Bewegung auslösen. |
| R6 ✓ | Lokale Spielstände, Export als Datei, kein Konto. | Funktioniert offline. Gerätewechsel erfolgt von Hand. |
| R7 ✓ | Eine Stufe hinauf mit „Sprung“. Mit „Vor“ fällt der Roboter gefahrlos auf tiefer gelegene Felder. | Tiefe Absätze können den direkten Rückweg versperren. |
| R8 ✓ | Isometrische Ansicht mit fester Neigung. Seitliches Ziehen dreht die Welt, der Kompass unten rechts stellt die Standardansicht wieder her. | Gleich große Felder erleichtern das Zählen und Planen. |
| R9 ✓ | Ein Tipp auf eine Kachel schreibt den Befehl ins goldumrandete Register. Der Cursor rückt automatisch weiter. Hauptprogrammlänge, Anzahl und Länge der Funktionen sind je Level einstellbar. | Standard sind zwölf Hauptregister und eine Funktion `{1}` mit vier Plätzen. |
| R10 ✓ | Der Roboter schaltet beim Betreten eines Hebelfelds genau eine Brücke um. Die Zuordnung bleibt verborgen. | Die Spielenden können durch Beobachten herausfinden, wie sie sich den Weg öffnen. |

**Lesepfade.** Für eine erste Runde reichen die Entscheidungen hier, die Spielregeln in 02 und 03 und das spielbare Papierbeispiel in 08. Für die Werkstatt sind 06 und 09 bis 11 zentral. Die technische Aufteilung steht in 12 und 13. Abschnitt 14 enthält die Abnahmefälle.

**Stand.** Der [Implementierungsplan](implementierungsplan.md) trennt den spielbaren Umfang M1 bis M4 von späteren Vorhaben. Die Lizenz bleibt bis vor der Veröffentlichung offen.

## 02 · Spielfeld und Regeln

**S01 · Karte.** Die Karte besteht aus einem rechteckigen Raster von Blocksäulen. Jede Säule hat eine ganzzahlige Höhe z von 0 bis 7. Ihre Oberseite ist begehbarer Boden oder ein gesperrtes Feld. Die Position der Figur wird als (x, y, z) beschrieben. Jede Grundposition (x, y) besitzt in Version 1 eine einzige Oberfläche. Damit sind Terrassen, Täler und Treppen möglich. Überhängende Wege, Tunnel unter anderen Wegen und freies Fliegen bleiben für später. Auf einem Bodenfeld kann ein Start, ein Kristall, ein Portal, ein Hebel oder eine Zugbrücke liegen. Es gibt genau einen Start mit Blickrichtung, genau ein Portal und null bis zwölf Kristalle. Eine Zelle enthält höchstens eines dieser Elemente. Der Start bleibt nach dem Verlassen begehbar.

**S02 · Richtungen.** Norden bedeutet abnehmendes y, Osten zunehmendes x. Der Kompass zeigt die Lage von Norden im Bild. Der Roboter blickt nach Norden, Osten, Süden oder Westen. „Vor“ und „Sprung“ führen jeweils auf das unmittelbar benachbarte Feld in Blickrichtung. Links und rechts beziehen sich immer auf den Roboter. Nur die Spielenden drehen die Kamera. Weder ein Richtungswechsel der Figur noch ein Funktionsaufruf dreht das Bild automatisch. Der Roboter zeigt seine Blickrichtung auch im Stillstand durch eine gut sichtbare Spitze.

| Kürzel oder Symbol | Aktion | Wirkung eines ausgeführten Befehls |
|---|---|---|
| F · Vor | Gehen oder fallen | Auf ein gleich hohes oder tieferes Feld gehen. |
| S · Sprung | Eine Stufe hinaufspringen | Auf das genau eine Stufe höhere Feld direkt voraus springen. |
| L · Links | Linksdrehung | Auf dem Feld um 90° gegen den Uhrzeigersinn drehen. |
| R · Rechts | Rechtsdrehung | Auf dem Feld um 90° im Uhrzeigersinn drehen. |
| U · Wende | Auf der Stelle wenden | Um 180° drehen. Die Figur blickt danach in die entgegengesetzte Richtung. |
| `{}` · Funktion | Aufrufen | Auf `{}` tippen und die Nummer wählen. Beim Ausführen die gewählte Funktion durchlaufen und im nächsten Hauptregister fortfahren. |

**Wende.** Der U-förmige Pfeil steht für einen Grundbefehl. Er belegt ein Register und dauert einen Einzelschritt, auch innerhalb einer Funktion. Norden wird zu Süden, Osten zu Westen und umgekehrt. Position, Höhe, Sammelstand und Kamera bleiben gleich. Die Wende ist auch vor einer Wand oder am Kartenrand möglich. „Schritt“ zeigt die vollständige Wende. „Stop“ hält erst danach an. `LL` und `RR` bleiben zulässig und kosten jeweils zwei Register und zwei Schritte.

**S03 · Höhenwechsel und Kollisionen.** Zuerst prüft das Spiel das Feld unmittelbar vor der Figur. Kartenrand und gesperrte Felder stoppen beide Bewegungsbefehle. Der Roboter kann kein Feld überspringen. Für ein begehbares Nachbarfeld entscheidet die Höhe.

| Feld voraus | F · Vor | S · Sprung |
|---|---|---|
| Gleich hoch | Gehen | Stopp, hier genügt „Vor“ |
| Eine Stufe höher | Stopp, hier braucht es „Sprung“ | Hinaufspringen |
| Zwei oder mehr Stufen höher | Stopp, zu hoch | Stopp, zu hoch |
| Beliebig viele Stufen tiefer | Über die Kante gehen und sicher landen | Stopp, hier genügt „Vor“ |

Ein Sprung führt in einem Bogen vorwärts und aufwärts. Beim Fallen bewegt sich der Roboter über die Kante und landet auf der Oberfläche der Nachbarsäule. Die Fallhöhe spielt keine Rolle. Er nimmt keinen Schaden. Es gibt keinen zusätzlichen Fallbefehl. Gehen, Springen und Fallen kosten jeweils einen Platz und einen Einzelbefehl. Die Blickrichtung bleibt erhalten. Kristalle, Hebel und Portal werden bei der Landung ausgewertet, bevor der nächste Befehl beginnt. „Schritt“ und „Stop“ halten erst nach der Landung an.

Bei einem ungültigen Befehl stoppt der Versuch vor der Bewegung. Die Figur bleibt stehen. Das Spiel markiert die Karte und das betroffene Feld beziehungsweise die Kante. Drehen ist immer erlaubt und verändert z nicht.

**S04 · Sammeln.** Beim Betreten eines Kristallfelds wird dieser einmal automatisch eingesammelt. Die Anzeige nennt gesammelte und benötigte Anzahl. Alle Kristalle dürfen in beliebiger Reihenfolge besucht werden. Der letzte Kristall aktiviert das Portal. Bei null Kristallen ist es von Beginn an aktiv.

**S05 · Erfolg.** Sobald der Roboter auf dem aktiven Portal landet, ist das Level geschafft. Der Lauf endet nach der Landung, auch mitten in einer Funktion. Verbleibende Befehle in dieser Funktion und im Hauptprogramm werden übersprungen. Der Entwurf bleibt unverändert. Auf `>G` gewinnt `FL` nach genau einem Schritt, der Roboter blickt weiterhin nach Osten.

**S06 · Ende.** Läuft das Programm vorher aus, bleibt der Roboter sichtbar stehen. Auf dem inaktiven Portal lautet der Hinweis „Sammle erst alle Kristalle.“ Bei Robo-Santa heißt es „Sammle erst alle Geschenke.“ Sonst lautet er „Dein Programm ist zu Ende. Wie geht es weiter?“ Keine Leben, Zeitlimits oder Punktabzüge.

**S07 · Zugbrücken und Hebel.** Jede Brücke belegt ein Feld und hat genau einen Hebel auf einem anderen Feld. Hochgezogen sperrt sie das Brückenfeld für F und S unabhängig von der Höhe. Abgesenkt ist das Feld nach den Höhenregeln aus S03 begehbar.

Bei jeder Landung auf einem Hebelfeld wechselt die zugehörige Brücke ihre Stellung. Das gilt beim Gehen, Springen und Fallen. Die Änderung gehört zum selben Schritt und gilt schon für den nächsten Befehl. Alle anderen Brücken behalten ihre Stellung. Drehen, Stehenbleiben, Verlassen des Felds und gescheiterte Bewegungen betätigen den Hebel nicht. Wer zurückkehrt, schaltet erneut.

## 03 · Programmieren und Ausführen

**P01 · Befehle eintippen.** Oben im Pult stehen Vor, Sprung, Links, Rechts und Wende in dieser Reihenfolge. Sobald das Level Funktionen anbietet, kommt rechts genau eine Kachel `{}` hinzu. Darunter liegen standardmäßig zwölf Hauptregister in drei Zeilen zu vier Feldern. Jede Funktion hat einen eigenen Kasten, im Standardfall ist es einer mit vier Registern.

- **Schreiben.** Der goldene Cursor umrandet anfangs Hauptregister 01, bei einem gespeicherten Programm das erste freie Hauptregister. Ein Tipp oder Klick auf eine Befehlskachel trägt den Befehl dort ein. Der Cursor geht einen Platz weiter, von links nach rechts und dann in die nächste Zeile. Dreimal „Vor“ ergibt `FFF`.
- **Platz wählen.** Ein Tipp auf ein Register setzt den Cursor dorthin. Tippt man hinter eine Lücke, springt er zum ersten freien Platz im selben Kasten. Auf einem belegten Platz ersetzt der nächste Befehl die vorhandene Kachel. Alle anderen Kacheln bleiben an ihrem Platz.
- **Am Ende.** Nach dem letzten Platz wechselt die goldene Markierung auf den Zähler des vollen Kastens. Ein weiterer Befehl fordert zur Platzwahl auf. Der Cursor wechselt nur auf Wunsch in einen anderen Kasten.
- **Löschen.** „Kachel löschen“ entfernt die markierte Kachel, am Ende der Folge die letzte. Die folgenden Kacheln rücken auf. Die Rücktaste löscht den Befehl vor dem Cursor. „Alles löschen“ leert alle Kästen.
- **Tastatur.** Mit den Pfeiltasten wandert der Fokus. Eingabe oder Leertaste aktiviert den fokussierten Befehl oder setzt den Cursor ins gewählte Register.
- **Einfügen und Verschieben.** Umschalt beim Klicken oder Bestätigen mit Eingabe gedrückt halten. Auf einer Befehlskachel fügt man so vor dem Cursor ein, sofern Platz ist. Auf einem Register verschiebt man die markierte Kachel dorthin. Dabei gelten die Platzgrenzen und die Regeln für Funktionsaufrufe.
- **Rückgängig.** Ein Wechsel des Cursors allein ändert den Entwurf nicht. Rückgängig und Wiederholen stellen Programm und Cursor für mindestens 50 Änderungen pro Aufgabe wieder her. Auch Verschieben und „Alles löschen“ zählen jeweils als eine Änderung.

**P02 · Funktionen.** Die Leiste zeigt immer `{}` ohne Nummer. Die Funktionskästen und die Aufrufe im Hauptprogramm tragen die Kennungen `{1}`, `{2}` und `{3}`. Die erste Funktion heißt auch dann `{1}`, wenn sie die einzige ist.

1. **Öffnen.** Steht der Cursor auf einem gültigen Hauptregister, öffnet ein Tipp auf `{}` dort ein kleines Popup. Es zeigt ausschließlich die nummerierten Kacheln, ohne sichtbaren Titel und ohne Schließkreuz. „Funktion wählen“ ist sein zugänglicher Name für Screenreader. Es bleibt vollständig sichtbar und verdeckt das Ziel nicht. Es bietet genau die eingerichteten Funktionen in numerischer Reihenfolge an, auch bei nur einer Funktion.
2. **Auswählen.** Antippen, Anklicken oder Pfeiltasten und Eingabe bestätigen die Nummer. Erst jetzt schreibt das Pult den Aufruf, aktualisiert den Zähler und bewegt den Cursor weiter. Der Fokus kehrt zu `{}` zurück. Die gesamte Eingabe zählt als eine Änderung.
3. **Abbrechen.** Ein Tipp oder Klick außerhalb des Popups oder Escape schließt es. Das Spiel fängt die auslösende Eingabe vollständig ab, auch wenn sie auf „Start“, einem Register oder der Welt landet. Der Fokus kehrt zum gewählten Register zurück. Cursor, Programm, Belegung, Rückgängig-Verlauf und ein angehaltener Lauf bleiben unverändert. Solange die Auswahl offen ist, nimmt nur sie Eingaben entgegen.
4. **Ändern.** Für eine andere Nummer den Aufruf antippen, dann auf `{}` tippen und neu wählen. Beim Verschieben behält ein Aufruf seine Nummer. Im gespeicherten Programm stehen ausschließlich zugewiesene Aufrufe.

A, B und C sind die Kurzschreibweise für `{1}`, `{2}` und `{3}` in dieser Spezifikation und in Prüfberichten. Das Beispiel `AAA` erscheint im Spiel als drei aufeinanderfolgende `{1}`-Kacheln.

Jedes Hauptregister nimmt einen Grundbefehl oder einen der verfügbaren Aufrufe auf. Funktionsregister erlauben nur F, S, L, R und U. Damit sind weder verschachtelte Aufrufe noch Rekursion möglich. Bei jedem Aufruf führt der Roboter die belegten Register der gewählten Funktion der Reihe nach aus. Position, Höhe, Blickrichtung, Sammelstand und Brückenstellungen bleiben beim Wechsel erhalten. Danach fährt er mit dem nächsten Hauptregister fort.

Leere, unbenutzte Funktionen sind erlaubt. Aufrufe leerer Funktionen und belegte Funktionen ohne Aufruf dürfen im Entwurf stehen. Vor dem Start markiert das Pult diese Stellen und erklärt, was zu ändern ist.

**P03 · Platz und Laufzeit.** Die Leveldatei legt drei Größen fest. Die Standardwerte entsprechen der Abbildung in Abschnitt 04. Die folgenden Grenzen sind ein Vorschlag für die erste Version.

| Einstellung | Standard | Vorgeschlagener Bereich |
|---|---|---|
| Länge des Hauptprogramms | 12 | 1 bis 24 Register |
| Anzahl der Funktionen | 1 | 0 bis 3 Funktionen, A bis C |
| Länge je Funktion | 4 | 1 bis 8 Register, je Funktion separat einstellbar |

Freie Register sind nicht zwischen den Bereichen übertragbar. Die Oberfläche zeigt die Belegung jedes Bereichs getrennt. Der Zähler zeigt die belegten Plätze. Beim Ersetzen bleibt er gleich. Bei `{}` zählt ein neuer Aufruf erst nach der Funktionswahl.

Für die Bewertung zählt die Summe der belegten Register. Jeder Aufruf belegt genau einen Platz im Hauptprogramm. Jede Funktionsdefinition zählt einmal. Die Summe beschreibt den Platzbedarf des gesamten Entwurfs, auch bei frühem Erfolg. In der Kampagne gilt kein zusätzliches Gesamtbudget. Die maximale Zahl ausgeführter Einzelbefehle ist die Länge des Hauptprogramms multipliziert mit der größten Funktionslänge, ohne Funktionen einfach die Länge des Hauptprogramms. Der Standard erlaubt bis zu 48 Einzelbefehle. Ein Aufruf selbst erzeugt keinen weiteren Bewegungsschritt.

**Beispiel.** Hauptprogramm `AAA`, Funktion `LSRF`. Die Anzeige meldet 3/12 und 4/4. Die Lösung belegt insgesamt sieben Register und führt zwölf Einzelbefehle aus.

**P04 · Steuerung.** Am unteren Bildschirmrand des Pults liegen vier gleich große Symboltasten nebeneinander. Breite, Höhe und Trefferfläche sind identisch. Die Reihenfolge von links nach rechts ist fest.

| Name in Hilfe und Tooltip | Symbol und Farbe | Wirkung |
|---|---|---|
| Start | Dreieck nach rechts, grün | Beginnt beim ersten Befehl oder setzt einen angehaltenen Lauf beim nächsten Befehl fort. |
| Schritt | Dreieck mit senkrechtem Balken, blau | Führt genau einen Grundbefehl aus, auch innerhalb einer Funktion, und hält anschließend an. |
| Stop | Gefülltes Quadrat, rot | Hält nach dem aktuellen Grundbefehl an. Roboter, Kristalle, Brückenstellungen, Aufrufstelle und nächster Befehl bleiben erhalten. |
| Reset | Kreispfeil, cremefarben | Beendet den Versuch, setzt Roboter, Kristalle und Brücken auf den Anfang und stellt den Programmzeiger vor den ersten Befehl. Die Kacheln bleiben erhalten. |

Während der automatischen Ausführung sind „Start“ und „Schritt“ inaktiv. Während der Roboter steht, ist „Stop“ inaktiv. Alle vier Tasten behalten auch in inaktivem Zustand ihre Position und Größe. Nach Erfolg oder Fehler beginnt „Start“ einen neuen Versuch. Nach „Stop“ oder „Schritt“ setzt „Start“ den aktuellen Versuch fort. Eine eigene Taste für „Weiter“ entfällt.

In einer Funktion leuchten Aufrufstelle und aktuelle Karte zugleich. Nach der Rückkehr wandert die Markierung ins nächste Hauptregister. Für den automatischen Lauf stehen „Langsam“, „Mittel“ und „Schnell“ zur Wahl. Standard ist „Mittel“.

**Zeit je Grundbefehl.** Es gelten 1.000 ms für „Langsam“, 500 ms für „Mittel“ und 250 ms für „Schnell“. Diese Werte dienen der Umsetzung. Im Menü stehen nur die Namen. Interpreter, Bewegung und Registermarkierung folgen demselben Takt. Ein Funktionsaufruf hat keine eigene Wartezeit. Der Renderer zeichnet unabhängig davon mit der verfügbaren Bildrate. Bei einem langsamen Gerät darf die Darstellung länger dauern. Kein Befehl wird übersprungen. Ein Wechsel wirkt ab dem nächsten Grundbefehl. „Schritt“ führt genau einen Grundbefehl im gewählten Tempo aus und wartet dann wieder.

**P05 · Korrigieren.** Bearbeiten während der Ausführung ist gesperrt. Die erste Änderung nach einem Halt, Fehler oder Erfolg stellt die Ausgangslage wieder her. Ein leerer Entwurf darf gespeichert werden. „Start“ und „Schritt“ sind erst mit gültigem Programm möglich. Die Oberfläche erklärt jeweils, was fehlt. Zum Entfernen der Kacheln dient die separate, rückgängig zu machende Aktion „Alles löschen“.

## 04 · Was die Spielenden sehen

**U01 · Startbildschirm mit Levelauswahl.** Links lässt sich die Liste der zehn Kapitel mit je vier Leveln vertikal scrollen. Die Vorschau und die grüne Spieltaste stehen rechts, auf schmalen Bildschirmen über der Liste. Beim Scrollen bleibt die gewählte Karte sichtbar. Oben rechts stehen Fragezeichen, Zahnrad und Avatar in dieser Reihenfolge. Sie öffnen die Hilfe, die Einstellungen und die Profilauswahl. Auch auf dem Telefon bleiben alle drei Symbole in einer Zeile mit dem Logo.

![Vorschau von Level 20 mit drei Kristallen. Grüne Haken markieren die gelösten Level 01 bis 03 und 16. Der goldene Pfeil weist auf weitere Kapitel hin.](bilder/start.png)

- **Erster Besuch.** Level 01 ist ausgewählt. „Losspielen“ öffnet die erste Aufgabe. Jede andere Nummer lässt sich direkt wählen. Ein Tipp aktualisiert die Vorschau mit Levelnummer, Kristallzahl und Karte in der gewählten Welt. Die grüne Taste öffnet die Aufgabe. Die Ausführung beginnt erst im Spiel mit „Start“ oder „Schritt“.
- **Rückkehr.** Das zuletzt gewählte Level bleibt mit seiner Kapitelüberschrift sichtbar. Bei einem vorhandenen Entwurf heißt die grüne Taste „Weiterspielen“. Sie öffnet das zugehörige Programm nach T05. Gibt es keinen Entwurf, steht dort „Losspielen“. Ein Blick auf ein anderes Level verwirft den bisherigen Entwurf nicht.
- **Navigation.** Ein Tipp auf das Raster mit der Levelnummer führt direkt zur Levelauswahl. Escape hat dieselbe Wirkung. Ist ein Dialog oder die Funktionswahl offen, schließt Escape nur das oberste Fenster.

**U07 · Fortschritt in der Levelauswahl.** Die Liste beginnt direkt mit dem ersten Kapitel. Die Titelleiste „Levelauswahl“ und der Gesamtzähler entfallen. Ein grünes Häkchen an der Nummer zeigt, dass das aktive Profil dieses Level gelöst hat. Der goldene Rahmen auf Creme zeigt die gewählte Nummer. Beide Merkmale können zugleich sichtbar sein.

Die Pfeiltasten wechseln zwischen den Nummern. Pos1 wählt Level 01, Ende wählt Level 40. Tab erreicht die übrigen Elemente. Screenreader nennen Nummer, Auswahl und Lösungsstatus.

**U08 · Persönliche Einstellungen.** Die Taste „Profil“ zeigt Avatar und Namen des aktiven Profils. Sie öffnet eine Liste im Pixelstil des Spiels. Jede Zeile zeigt Avatar und Namen eines lokalen Profils. Die Pfeiltasten markieren einen Eintrag. Ein Tipp auf die Zeile oder eine Bestätigung mit Eingabe oder Leertaste lädt den Spielstand. Escape schließt nur die Liste und lässt das Profil unverändert.

„+ Neu“ legt unter einem freien Namen ein Profil mit den Vorgaben an und wählt es aus. Ein Profilwechsel öffnet im Spiel das zuletzt gewählte Level dieses Profils mit dem Roboter am Start. Die Bearbeitungshistorie beginnt neu.

„Zurücksetzen“ verwirft nach Bestätigung Programme, Erfolge, Levelauswahl und Einstellungen des aktiven Profils. Name und Avatar bleiben erhalten. Das Spiel beginnt wieder mit Level 01 und dem ersten Hinweis. „Löschen“ entfernt nach Bestätigung das aktive Profil mitsamt allen Daten und wählt das erste verbleibende Profil aus. Das letzte Profil lässt sich nur zurücksetzen.

![Geöffnete Profilliste mit Avatar und Namen für Robo, Mia und Alex. Der grüne Haken zeigt, dass Robo aktiv ist.](bilder/einstellungen.png)

| Auswahl | Vorgabe | Verhalten |
|---|---|---|
| Profil | Robo | Alle Profile sind auf diesem Gerät im selben Browser auswählbar. |
| Avatar | Roboter | Acht Bilder stehen zur Wahl. Das gewählte Bild erscheint ganz rechts oben. |
| Spielwelt | Zauberwald | Je eine Karte für Zauberwald, Raumstation und Robo-Santa. Der ganze Bildbereich samt Name ist auswählbar. Weitere Welten ergänzen die Liste nach W03. |
| Roboter-Skin | Silber | Silber oder Regenbogen. Die Vorschau zeigt denselben Roboter mit anderer Lackierung. Jeder Skin ist mit jeder Welt kombinierbar. |
| Spieltempo | Mittel | Langsam, Mittel oder Schnell. Das Tempo steuert die Befehlsausführung und die dazugehörige Bewegung nach P04. |
| Ton | An | Schaltet sämtliche Spielgeräusche um. Ausschalten beendet laufende Klänge sofort. |

Die Auswahl wirkt sofort und wird lokal nach T06 gespeichert. Bei geschlossener Profilliste führen „Zurück“ und Escape zur vorherigen Ansicht mit derselben Auswahl, Scrollposition und demselben Fokus. Ein pausierter Versuch wartet auf „Start“ oder „Schritt“. Die Einstellungen verändern weder Levelgrenzen noch Prüfberichte. Programmlänge und Funktionen sind in der Leveldatei festgelegt. Über „?“ sind die Wirkungen der Optionen erklärt. Die [Stilreferenz](stil.md) beschreibt die Anordnung auf kleinen Bildschirmen.

**U02 · Standard-Spieloberfläche.** Im Querformat steht das Programmierpult links und die isometrische Welt rechts. Im schmalen Hochformat steht das Pult unter dem Spielfeld. Im Pult gibt es drei Bereiche ohne sichtbare Überschriften. Geschlossene Rahmen gruppieren die Kacheln. Die Belegungszähler sitzen am Rahmen. Die Bereiche behalten zugängliche Namen für Screenreader.

1. **Oben fest** bleibt die Befehlsleiste. Die Kacheln zeigen ausschließlich ihre Symbole. Auch bei mehreren Funktionen bleiben alle verfügbaren Befehle erreichbar. Bei geringer Breite darf die Leiste auf zwei Zeilen umbrechen.
2. **In der Mitte** teilen sich Hauptregister und sämtliche Funktionskästen einen vertikalen Scrollbereich. Die Reihenfolge ist Hauptprogramm, `{1}`, `{2}`, `{3}`, soweit eingerichtet. Sobald der Inhalt die verfügbare Höhe übersteigt, lässt er sich per Mausrad, Wischen oder Tastatur durchlaufen. Die anderen Bereiche und die Spielwelt bleiben an ihrem Platz.
3. **Unten am Bildschirmrand** bleibt die Leiste aus P04 stehen. Auf Geräten mit Systemgesten liegen alle vier Tasten im sicheren Bildschirmbereich. Der Bereich für die Systemgesten bleibt transparent.

**Kopfleiste über der Welt.** Links steht die Levelnummer mit Raster. Rechts folgen in derselben Zeile der Kristallzähler und vier Symboltasten. Auf die Lupe mit Haken für „Level prüfen“ folgen Hilfe, Einstellungen und der Avatar für die Profilauswahl. Die Tab-Reihenfolge entspricht der Anzeige. Alle vier Aktionen pausieren einen laufenden Versuch nach dem aktuellen Befehl. Beim Überfahren mit dem Mauszeiger oder bei Tastaturfokus erscheint der Name der jeweiligen Taste als Tooltip. Beim Raster lautet er „Levelauswahl“.

![Spielansicht mit dem goldenen Cursor am aktuellen Register.](bilder/spiel-cursor.png)

*Der [frühere Entwurf](bilder/programm.png) mit gezogener Kachel ist überholt. Die älteren Detailbilder unten veranschaulichen nur noch den Aufbau von Scrollbereich und Funktionswahl.*

**Feste Leisten und Register.** Befehlsleiste und Steuerleiste haben denselben warmen dunkelbraunen Hintergrund und dieselbe goldene Einfassung mit abgesetzten Ecken. Unter der Steuerleiste bleibt der Hintergrund der Spielwelt sichtbar. Die scrollenden Register dazwischen sitzen in dünn umrandeten, dunklen Kästen. So sind die Funktionskästen auch dann erkennbar, wenn sie direkt unter die Befehlsleiste scrollen.

- Oben tragen alle Befehle dasselbe Creme und dieselbe dunkle Symbolfarbe wie „Reset“. Lichtkante und dunkler Absatz heben die Tasten vom Hintergrund ab.
- Vorwärts-, Links-, Rechts- und U-Pfeil haben gleich breite Schäfte und ausgefüllte, direkt angesetzte Spitzen. Der U-Pfeil beginnt unten links, führt im Bogen über die Mitte und zeigt rechts nach unten. Der offene Bogen unterscheidet ihn vom Kreispfeil für „Reset“ in der unteren Leiste.
- Im Hauptprogramm und in allen Funktionen sind die eingetragenen Kacheln einheitlich lavendelfarben. Sie sitzen flach im Register. Die fünf Grundbefehle behalten ihr Symbol. Bei `{}` kommt die gewählte Nummer hinzu.
- Die vier Tasten der Steuerleiste behalten die Farben und Symbole aus P04.

**Anpassung an das Level.** Das Pult zeigt genau die konfigurierten Register. Nach vier Feldern beginnt eine neue Zeile. Überzählige Plätze in der letzten Zeile bleiben frei und sind nicht anwählbar. Ohne Funktionen entfallen Funktionskästen und Aufrufkacheln. Bei mehreren Funktionen hat jeder Kasten einen eigenen Zähler und die passende Nummer aus P02.

**Scrollen mit zwei Funktionen.** Links steht der Scrollbereich am Anfang, rechts am Ende. Die obere und die untere Leiste bleiben an derselben Stelle. Auch ein vollständig gefüllter Funktionskasten bleibt durch den schmalen Rahmen, die flachen Kacheln und die Funktionsnummer von der Befehlsleiste unterscheidbar. Die Liste scrollt bei Bedarf zum Cursor, zum Tastaturfokus oder beim Ausführen zum aktiven Befehl. Keine feste Leiste verdeckt das Register.

![Dasselbe Pult mit zwei Funktionen vor und nach dem Scrollen. Nur die Register zwischen den beiden Leisten haben sich verschoben.](bilder/register-scroll.png)

**Beispiel Level 16.** Zwei Aufrufe liegen bereits im Hauptprogramm. Der Cursor steht auf Register 03. Das Kind tippt auf `{}` und wählt `{1}`. Erst dann erscheint die dritte lavendelfarbene `{1}` und der Zähler wechselt von 2/12 auf 3/12. Die Quelle und die vier Register der Funktion bleiben unverändert. „Start“ führt die Stufe dreimal aus. Die Karte und der Weg sind in Abschnitt 08 beschrieben.

**Funktionswahl bei zwei Funktionen.** Links sieht man das Popup nach dem Tipp auf `{}` am Register 03. Der goldene Rahmen markiert den Fokus auf `{2}`. Rechts ist die Auswahl bestätigt. Die obere Leiste bleibt in beiden Fällen gleich.

![Links die Auswahl zwischen Funktion 1 und 2 am dritten Register. Rechts steht dort der gewählte Aufruf von Funktion 2.](bilder/funktionswahl.png)

**Dialoge und Hinweise im Spielfeld.** Rahmen, Ecken und Nieten entsprechen der Steuerleiste. Die Tasten haben dieselbe Lichtkante und denselben dunklen Absatz wie die Steuertasten. Das gilt auch für die Funktionswahl und die Korrektur bei einem Fehler.

**U03 · Rückmeldung.** Während des Laufs bleiben Figur, Blickrichtung, ausgeführte Karte und Sammelstand sichtbar. Bei Kollision erscheint beispielsweise „Hier ist eine Wand. Prüfe Schritt 4.“ Das Kind kann die Stelle direkt auswählen. Der goldene Cursor kennzeichnet den Platz für die Eingabe. Während der Ausführung übernimmt ein mintgrüner Pfeil die Markierung des laufenden Befehls. Bei einem Fehler wird die Markierung rot.

**Erfolgsbildschirm.** Nach der Landung auf dem aktiven Portal öffnet sich die Tafel „Geschafft!“ im Pixelstil. Eine Reihe zeigt die Zahl der gesammelten Kristalle mit einem Diamanten dahinter und die Zahl der ausgeführten Grundbefehle mit Fußspuren dahinter. Auch null Kristalle erhalten eine Pixelziffer.

Darunter stehen von links nach rechts drei Symboltasten. Das Raster öffnet die „Levelauswahl“. Der Kreispfeil „Noch einmal“ bringt den Roboter mit demselben Programm an den Ausgangspunkt zurück. Der Rechtspfeil „Weiter“ öffnet das nächste Level. Im letzten Level bleibt der Rechtspfeil sichtbar und inaktiv. Beim Öffnen liegt der Fokus auf der Überschrift. Erst Tab wählt die erste Taste an. Die Namen der Tasten sind für Screenreader verfügbar. Auch bei Fokus und unter dem Mauszeiger bleiben die Tasten reine Symbole. Escape oder ein Tipp neben die Tafel schließt sie ohne weitere Aktion. Der Roboter bleibt am Ziel.

![Erfolgstafel mit Roboterkopf, Schriftzug „Geschafft!“, einem Kristall und vier Schritten.](bilder/erfolg.png)

**U04 · Hilfe.** Unter den Befehlskacheln stehen keine Beschriftungen. Beim Überfahren mit dem Mauszeiger oder bei Tastaturfokus erscheint der Name als Tooltip, etwa „Sprung“, „Wende um 180°“ oder „Funktion aufrufen“. Bei einem zugewiesenen Aufruf nennt der Tooltip die Nummer, etwa „Funktion 1 aufrufen“. Beim Verlassen oder Drücken von Escape verschwindet er. Das gilt auch für die vier Steuertasten. Die Symbolnamen bleiben für Screenreader verfügbar.

Das Fragezeichen oben rechts öffnet eine Legende mit Symbol, Name und Wirkung aller verfügbaren Befehle und Steuertasten. So sind alle Erklärungen auf Touchgeräten ohne Hover zugänglich. Die Hilfe erklärt Cursor, Korrekturen und Funktionswahl. Sie zeigt, wie man die Welt dreht und die Ansicht über den Kompass zurücksetzt. Beim Schließen bleiben Programmentwurf und Scrollposition erhalten.

Beim ersten Öffnen von [Level 33](bilder/bridge.png) erscheint der Hinweis „Geh auf das Feld mit dem Hebel. Was bewegt sich?“ Die Hilfe der Brückenlevel erklärt S07 und empfiehlt „Schritt“ zum Beobachten. Vorschau, Spiel, Hilfetexte und Fehlermeldungen geben keine Zuordnungen vor. Die Beschreibung für Screenreader nennt die Felder in Rasterreihenfolge und zu jeder Brücke deren Stellung.

Auf Wunsch zuerst die Blickrichtung und das Feld davor hervorheben. Ein zweiter Tipp demonstriert den nächsten Grundbefehl einer geprüften Lösung ab Start in einer getrennten Vorschau. Die Vorschau überschreibt keinen Entwurf. Keine automatische Musterlösung nach einem Fehlversuch.

**U05 · Bedienbarkeit.** Ziele mindestens 44 × 44 CSS-Pixel, deutliche Fokusmarkierung, Textkontrast mindestens 4,5 zu 1. Alle Aktionen sind per Tastatur und ohne Ziehen erreichbar. Richtungen, Portalzustand, Brückenstellungen und Fehler bleiben ohne Farbe oder Ton erkennbar.

**U06 · Welt drehen.** In der Spielansicht dreht horizontales Ziehen mit Maus oder Finger direkt auf der Grafik die Welt um die senkrechte Achse. Sie folgt der horizontalen Bewegung in beide Richtungen über volle 360°. Beim Loslassen rastet die Ansicht in der nächsten der vier Eckansichten ein. Vertikales Ziehen verändert die Neigung nie. Mausrad, Zweifingergesten sowie die Plus- und Minustaste ändern den Maßstab der Spielwelt nicht. In der Werkstatt gilt die Geste im Kameramodus aus E02.

Ein kleiner Kompass unten rechts im Spielfeld zeigt Norden an. Antippen oder Anklicken stellt die Standardansicht aus W07 wieder her. Dabei bleiben Programm und Spielfortschritt erhalten. Der Kompass ist das einzige sichtbare Bedienelement zur Ausrichtung der Kamera. Die Drehpfeile der Befehlsleiste steuern ausschließlich den Roboter. Per Tastatur drehen Q und E außerhalb von Texteingaben die Ansicht um jeweils 90°. Der fokussierte Kompass reagiert auf Eingabe und Leertaste.

Nur eine auf der Welt begonnene Geste dreht die Kamera. Wischen in der Registerliste dient dem Scrollen. Ein kurzer Hinweis bei der ersten Nutzung erklärt „Ziehe die Welt nach links oder rechts. Tippe auf den Kompass für die Startansicht.“

Die Drehung verändert ausschließlich die Ansicht. Sie kostet keinen Programmschritt und beeinflusst weder Programm noch Position, Blickrichtung, Sammelstand, Brückenstellungen, Lösung oder Prüfbericht. Bei laufendem Programm pausiert die Ausführung an der nächsten Befehlsgrenze. Nach dem Drehen setzt „Start“ sie dort fort. Vordergrundblöcke, die die Figur verdecken, werden vorübergehend durchsichtig. Für verdeckte Kristalle und Portal bleiben Umriss und Feldmarkierung sichtbar.

## 05 · Level und Lernkurve

**L01 · Kampagne.** Alle 40 Aufgaben sind direkt anwählbar. Die Reihenfolge ist eine Empfehlung. Die ersten vier Kapitel führen die Befehle und Funktionen ein. Die vier folgenden Kapitel kombinieren das Gelernte in 16 mittelschweren Rätseln. In den letzten beiden Kapiteln verändern die Spielenden unterwegs die begehbaren Wege.

| Kapitel | Level | Vier Aufgaben in Reihenfolge | Lernziel |
|---|---|---|---|
| Erste Schritte | 01–04 | Geradeaus, erster Kristall, Linkskurve, Rechtskurve | Programmieren und Beobachten unterscheiden. |
| Orientierung | 05–08 | Wende nach Süden, erster Sprung, sicherer Fall, Rückweg um die Steilkante | Die Blickrichtung der Figur und die Höhe des nächsten Felds gemeinsam beachten. |
| Umwege | 09–12 | Portal überqueren, Reihenfolge wählen, Kreuzung erneut besuchen, knapper Weg | Verstehen, dass der kürzeste Weg zum Portal nicht immer genügt. |
| Muster | 13–16 | Treppe ausschreiben, eine Stufe als A, A versetzt wiederholen, drei Stufen überwinden | Ein Muster erkennen und als Funktion nutzen. |
| Rückwege | 17–20 | Hinter dem Portal sammeln, vor dem Abstieg wenden, zwei Seitenarme besuchen, drei Wege vom Mittelpunkt aus erkunden | Nach jeder Wende die neue Blickrichtung für den Rückweg einplanen. |
| Höhenwege | 21–24 | Vorsprung besuchen, Mulde durchqueren, Hochweg finden, zwei Anstiege verbinden | Vor einem tiefen Fall prüfen, welche Kristalle danach noch erreichbar sind. |
| Runden | 25–28 | Rundkurs, Spirale, Schlangenweg, Acht | Dieselbe Befehlsfolge aus verschiedenen Richtungen aufrufen. |
| Kombinationen | 29–32 | Vier Seitenarme besuchen, über den Kamm steigen, hinter dem Portal wenden, eine Gipfelrunde drehen | Wiederholte Wegstücke in eine Funktion legen und die übrigen Drehungen und Höhenwechsel im Hauptprogramm planen. |
| Zugbrücken | 33–36 | Im Vorbeigehen schalten, einen Seitenweg erkunden, auf einen Hebel springen, einen Hebel erneut betreten | Beim Planen des Rückwegs bedenken, wie sich die Stellung der Brücke ändert. |
| Schaltwege | 37–40 | Mehrere Brücken beobachten, Zuordnungen erkunden, Höhenwechsel einplanen, drei Brücken mit einer Funktion bewältigen | Herausfinden, welcher Hebel welche Brücke bewegt, und die Reihenfolge der Besuche planen. |

**L02 · Spielen.** Jedes Level startet mit den in der Leveldatei festgelegten Registergrenzen. Die ersten drei Kapitel sind ohne Funktion in höchstens zwölf Grundbefehlen lösbar. In Kapitel 4 führt die ausgeschriebene Treppe zur Funktion A. In Level 17 führt „Sprung, Wende, Vor“ zu einem Kristall und wieder vom Absatz herunter. Am zweiten Absatz kann der Roboter dieselbe Funktion erneut ausführen. Die Figur bewegt sich erst auf Start oder Einzelschritt. Das Kind kann beliebig oft probieren.

**L03 · Zurückgestellt.** Für eine spätere Variante könnte ein zusätzliches Gesamtbudget Anreize zum Kürzen des Programms schaffen. Die Felder dafür bleiben im Austauschformat. Die aktuelle Oberfläche bietet weder Moduswahl noch Budgetanzeige.

**L04 · Fortschritt.** Die Levelauswahl zeigt den Fortschritt nach U07. Für jedes Profil speichert das Spiel den letzten Entwurf und den Lösungsstatus jedes Levels. Das Häkchen bleibt auch nach einem weiteren Versuch erhalten. Es gibt keine Rangliste.

**L05 · Ausprobieren mit Kindern.** Im Review mit Testspielenden beobachten wir, ob sie nach einer falschen Drehung die Ursache finden, ob sie erkennen, wann das Portal aktiv ist, und ob sie den Unterschied zwischen Plätzen und Schritten erklären können. Ab Level 33 beobachten wir außerdem, wie sie eine Zuordnung herausfinden und ob sie vorhersagen können, was beim zweiten Besuch eines Hebels geschieht. Die formale Prüfung beantwortet diese Fragen nicht.

## 06 · Werkstatt für eigene Level

*Ausblick ab M5. Aussagen zu Knobelaufgaben und vollständigen Prüfberichten setzen die spätere formale Prüfung voraus.*

**E01 · Einstieg.** „Neu“ öffnet ein leeres 6 × 5-Raster. Daneben gibt es „Öffnen“, „Kopie bearbeiten“ und „Datei importieren“. Mitgelieferte Aufgaben bleiben erhalten. Ein erzeugtes Rätsel lässt sich als Entwurf übernehmen.

**E02 · Zeichnen.** Werkzeuge sind Boden, Wand, Höhe +1, Höhe −1, Start mit Blickrichtung, Kristall, Portal und Radierer. Neue Felder starten auf Höhe 0. Höhenwerkzeuge heben oder senken eine Säule samt Inhalt innerhalb der Grenzen 0 bis 7. Einblendbare Höhenzahlen, Sprungsymbole und Richtungspfeile zeigen die Wirkung. Ab zwei Stufen Unterschied weist ein Pfeil von der höheren zur tieferen Seite auf den einseitigen Übergang hin. Die Auswahl trifft die sichtbare Oberfläche auch nach Kameradrehung. Zum Drehen per Ziehen gibt es in der Werkstatt einen eigenen Kameramodus, damit dabei kein Feld bemalt wird. Antippen oder Streichen setzt Zellen. Pfeiltasten bewegen den Rastercursor, Eingabe wendet das Werkzeug an. Ein neuer Start oder ein neues Portal versetzt das bisherige. Radieren ergibt Boden auf der bisherigen Höhe. Ein Strich zählt als eine rückgängig zu machende Änderung. Vor dem Abschneiden belegter Felder beim Verkleinern zeigt die Werkstatt die betroffenen Zellen und verlangt Bestätigung.

**E03 · Konfiguration.** Einstellbar sind Rastergröße, Hauptprogrammlänge, Funktionsanzahl, Länge jeder Funktion, optionales Knobelbudget, Eindeutigkeitsziel und die Vorgabe „Funktion erforderlich“. Neue Funktionen erhalten zunächst vier Register. Bei null Funktionen ist die Vorgabe „Funktion erforderlich“ gesperrt. Die Vorschau zeigt sofort die verfügbaren Register. Beim Verkleinern weist die Werkstatt auf betroffene Testprogramme hin. Sie kürzt diese nie stillschweigend. Jede Änderung der Grenzwerte entwertet den Prüfbericht. Ein Weltwechsel verändert nur die Vorschau. Die Werkstatt zeigt strukturelle Fehler sofort mit anklickbarer Position.

**E04 · Testen.** „Probespielen“ öffnet den aktuellen Stand im normalen Spieler mit eigenem Testprogramm. Die Rückkehr bewahrt Karte, Werkzeug und Änderungshistorie. Testläufe verändern keinen regulären Fortschritt. Das Spiel darf schon vor der vollständigen Suche getestet werden, sobald die Karte regelkonform ist.

**E05 · Prüfen.** Die Werkstatt zeigt pro Modus Spielbarkeit, Lösbarkeit, minimale Kosten, Eindeutigkeit und gegebenenfalls die Notwendigkeit von Funktionsaufrufen. Bei Mehrdeutigkeit lassen sich zwei verschiedene Programme schrittweise vergleichen. Eine zustandsverändernde Bearbeitung entwertet den Prüfbericht sofort. Ein verspätetes Ergebnis einer älteren Fassung wird ignoriert.

**E06 · Speichern und Teilen.** Entwürfe dürfen unvollständig sein. „Als spielbares Level exportieren“ setzt bestandene Prüfungen für alle angebotenen Modi voraus. Bei zu engem Budget zeigt der Editor nach Möglichkeit die kleinste nachgewiesene Lockerung. Ohne vollständiges Ergebnis bleibt der Entwurf erhalten. Teilen erfolgt über eine JSON-Datei. Ein Import startet eine eigene Prüfung.

## 07 · Pixelwelten und Darstellung

**W01 · Eine Bildsprache für viele Welten.** Alle 40 Level sind in jeder Welt spielbar. Die Standardansicht zeigt den silbernen Roboter im Zauberwald. Beide Lackierungen lassen sich mit der Weihnachtsmütze kombinieren. Die Welt bestimmt die Ausstattung der Figur und das Aussehen der Felder.

| Rolle | Raumstation | Zauberwald | Robo-Santa |
|---|---|---|---|
| Roboter | Gewählter Skin | Derselbe Skin | Derselbe Skin mit roter Mütze und Sack |
| Boden | Stahlplatten mit Fugen | Gepflasterter Waldweg | Hellblauer Weg im Schnee |
| Hindernis | Geschlossene Frachtkiste | Dichte Dornenhecke | Verschneite Tanne oder Stechpalme |
| Kristall | Leuchtender Energiekristall | Funkelnder Mondstein | Geschenk mit goldener Schleife |
| Inaktives Portal | Offener Ring mit dunklem Kern | Steinbogen mit leerer Fassung | Holztür mit dunklem Fenster |
| Aktives Portal | Geschlossener Ring mit Pfeil | Leuchtender Bogen mit Pfeil | Warm erleuchtetes Fenster und Pfeil auf der Tür |

An beiden Seiten der Haustür hängt ein Mistelzweig mit weißen Beeren und roter Schleife. Das Päckchen am Sack gehört zur Figur. Der Zähler in Vorschau, Spiel und Erfolgstafel zählt nur die Geschenke auf dem Weg. Bei null Geschenken leuchtet das Fenster von Anfang an. Kartenzeichen, Sammelregeln und Spielstände gelten unverändert.

**W02 · Grafische Regeln.** Vorbild ist die verspielte Pixelkunst koreanischer 2D-Online-Rollenspiele der frühen 2000er. Der kleine Roboter mit großem Kopf und klarer Blickrichtung, abgerundete Formen, farbige Konturen und warmes Licht von links oben prägen alle Welten. Details wie Pilze, Blüten, Kabel und Antennen sitzen vor allem am Bildrand. Die Lauffläche bleibt ruhig.

Die Säulen, ihre Oberseiten und die bewegliche Figur werden räumlich dargestellt. Quadratische Oberseiten verwenden 32 × 32 Bildpunkte als Grundmaß für Pixeltexturen. Jede Höhenstufe ist im Modell etwa eine halbe Feldbreite hoch. Unterschiedlich helle Seitenflächen und klare Kanten machen Höhenwechsel erkennbar. Die Figur hat vier eindeutig unterscheidbare Ansichten. Boden, Wand und Sammelobjekt haben verschiedene Silhouetten. Dekoration darf keine Zelle verdecken. Die Kamera passt die gesamte Karte an die verfügbare Fläche an.

**Ausrichtung des Portals.** Torbogen und Haustür stehen quer zum Weg. Auf einem Ost-West-Weg stehen die Pfosten nördlich und südlich der Feldmitte, auf einem Nord-Süd-Weg westlich und östlich. Als Zugang zählt jedes begehbare Nachbarfeld, von dem der Roboter mit F oder S ins Portal gelangt. Die Achse mit mehr Zugängen bestimmt die Wegrichtung. Bei Gleichstand entscheidet die längere gerade Strecke auf Portalhöhe, danach die Nord-Süd-Achse. Das Tor bleibt beim Drehen der Kamera und beim Aktivieren fest auf dem Feld ausgerichtet. Die Figur kann das Portal weiterhin aus jeder nach S03 zulässigen Richtung betreten.

**Zugbrücken und Hebel.** Die Brücke liegt in Wegrichtung zwischen den beiden Zufahrten aus D07. Die Stellung der Brücke und die Neigung des Hebels sind sichtbar. Alle Brücken haben dieselbe Bauart, alle Hebel dieselbe Form. Farben, Nummern, Symbole oder Verbindungslinien dürfen keine Paare kennzeichnen. Das gilt ebenso für die Levelvorschau und die Darstellung ohne WebGL.

**W08 · Hintergrund und Sockel.** Ein dunkler, leicht verpixelter Hintergrund in Blau- und Violetttönen erinnert mit feinen, unbewegten Rasterzeilen und sanft abgedunkelten Rändern an einen Röhrenmonitor. Der Effekt bleibt im Hintergrund. Schrift, Kacheln und Spielfeld behalten klare Konturen. Das Bild flackert nicht. Im Zauberwald bilden ein Sternenhimmel und gestaffelte Waldsilhouetten die Kulisse. Bei Robo-Santa steht der Mond über einem verschneiten Bergdorf.

Die sichtbare Erdschicht unter der niedrigsten Ebene ist im Rendering rund 0,6 Feldbreiten dick. Die schlankere Basis ist rein dekorativ. Abstände zwischen begehbaren Höhenstufen, Sprungregeln und Kollisionsgrenzen bleiben unverändert.

**W07 · Isometrische Kamera.** Spieler und Werkstatt verwenden eine orthografische Kamera. Sie blickt diagonal auf das Raster, im Grundriss um 45° versetzt und um rund 35,264° zur Horizontalen geneigt. Die Parallelprojektion erhält die Größe gleicher Felder in der Ferne. Während der horizontalen Drehung bleibt die Projektion parallel. Auch zwischen den Rastpositionen und beim Ausrichten per Kompass bleibt der Maßstab gleich. An den vier Rastpositionen ist sie exakt isometrisch. Die Bedienung beschreibt U06.

Im [früheren Kameravergleich](bilder/blockwelt.png) ist die linke Ansicht ausgewählt. Die rechte Ansicht bleibt als Entwurfsalternative dokumentiert. Im Spiel gibt es keinen Perspektivwechsel.

**W03 · Schnittstelle.** Die Auswahl führt getrennte Listen für Welten und Roboter-Skins. Eine Welt liefert eine stabile Kennung, Anzeigenamen, Umgebungsfarben, Blocktexturen für Oberseiten und Seitenflächen, Modelle oder Richtungsbilder für die Objekte sowie optionale kurze Geräusche für Bewegung, Drehen, Sammeln, Fehler und Erfolg. Ein neutraler geometrischer Ersatz stellt jede fehlende Rolle dar. Ein Roboter-Skin liefert eine stabile Kennung, einen Anzeigenamen und die Farben oder Texturen für das gemeinsame Modell. Jeder neue Skin steht automatisch in allen Welten bereit. Bei fehlender Lackierung greift das Spiel auf Silber zurück. Nur mitgelieferte Pakete dürfen geladen werden. Level enthalten keine Grafikpfade oder Skripte.

**W04 · Wechsel.** Die Auswahl wirkt sofort auf Spieler, Vorschaubilder und Werkstatt. Ein laufender Versuch pausiert am nächsten Befehlsübergang und kann an derselben Stelle fortgesetzt werden. Programm, Weltposition, Blickrichtung, Kristalle, Brückenstellungen, Laufindex und Prüfergebnis bleiben erhalten. Welt und Roboter-Skin werden getrennt lokal gespeichert. Beim Weltwechsel bleibt der Skin erhalten und umgekehrt.

**W05 · Ton.** Ton ist abschaltbar. Alle nötigen Informationen stehen auch visuell und als Text zur Verfügung. Beim Wechsel in einen anderen Browser-Tab pausieren Ausführung und Ton. Die Rückkehr erfordert ein bewusstes Fortsetzen.

**W06 · Gemeinsame Palette.** Die [Stilreferenz](stil.md) legt die Standardoberfläche und die Anwendung der Farben fest. Die Grundfarben gelten für Zauberwald und Raumstation. Bei Robo-Santa trägt das Geschenk eine goldene Schleife. Warmes Licht zeigt an, dass die Haustür aktiv ist. Helligkeitsstufen für Licht und Schatten sind erlaubt. Auf dem Spielfeld bleiben die leuchtendsten Gold- und Türkistöne für Kristall und aktives Ziel reserviert.

| Rolle | Grundfarbe | Wiedererkennbares Merkmal |
|---|---|---|
| Konturen und tiefste Schatten | Indigo `#27233F` | Einheitliche Umrisse |
| Spitzlichter | Elfenbein `#FFF2CF` | Lichtkante oben links |
| Spielfigur | Koralle `#F57779` | Schal und Antennenspitze |
| Sammelobjekt | Gold `#FFD45A` | Funkelnde Raute |
| Aktives Portal | Türkis `#54E3D0` | Leuchtende Öffnung mit Pfeil |

**Pultfarben für alle Welten.** Die Farbe der Befehlskacheln zeigt, woher die Kachel kommt und ob sie schon im Programm liegt. Alle Befehlsarten innerhalb eines Bereichs teilen dieselben Farben. Die Pultfarben bleiben beim Skinwechsel gleich.

| Ort | Fläche | Symbol | Form |
|---|---|---|---|
| Befehlskacheln oben | Creme `#FFEDCB` wie „Reset“ | Dunkelviolett `#302843` | Erhaben mit drei Punkten am unteren Rand |
| Belegte Register | Lavendel `#BDA9EF` | Indigo `#2F254D` | Flach mit schmaler Fassung |
| Hintergrund beider festen Leisten | Warmes Dunkelbraun `#5F4756` | Goldene Kante `#DFA96E` | Breiter Rahmen mit abgesetzten Ecken |

Jede Welt ergänzt eine eigene Reihe aus Schatten, Mittelton und Licht. Die Eisblöcke bei Robo-Santa verwenden `#383E78`, `#5A78B6` und `#CDEDFF`. Für den Zauberwald schlagen wir `#205564`, `#429472`, `#A5D96E` vor, für die Raumstation `#514873`, `#9186C2`, `#D8CEF1`. Ein späterer Wüstenhafen könnte rostrote Dächer und sandfarbene Wege bekommen. Der Kristall behält dort seine goldene Raute und hebt sich durch einen dunklen Rand vom Sand ab.

**Sichtprüfung einer neuen Welt.** Dieselbe Karte in jeder Welt in Originalgröße und in Graustufen prüfen. Blickrichtung, Kristall und Hindernis müssen anhand der Form erkennbar bleiben. Das gilt auch für beide Portalzustände und beide Stellungen von Brücke und Hebel.

## 08 · Austauschformat für Level

**D01 · Datei.** Ein Level ist ein UTF-8-JSON-Objekt, maximal 64 KiB. Das Dateiformat bleibt bei Version 1. Die folgenden Felder sind Pflicht. Optional sind `title` aus älteren Dateien und `bridges` nach D07. [Level 16](../public/levels/treppenlicht.json) dient zugleich als Testdatei.

```json
{
  "version": 1,
  "id": "treppenlicht",
  "grid": ["##.###", "#....<", "####..", "##.*..", "##G*.."],
  "heights": [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1],
    [0, 0, 0, 2, 2, 2],
    [0, 0, 3, 3, 3, 3]
  ],
  "mainSlots": 12,
  "functionSlots": [4],
  "challengeBudget": 7,
  "uniqueness": "budget",
  "requireFunction": true
}
```

**Level 16 am Tisch durchspielen.** Die Figur startet rechts oben auf dem Pfeil und blickt nach Westen. Für eine Stufe dreht sie sich nach links, springt eine Stufe hinauf, dreht sich nach rechts und geht auf gleicher Höhe vor. So kommt sie pro Aufruf in der Kartenskizze eine Zeile nach Süden und ein Feld nach Westen. Jeder Aufruf gewinnt eine Höhenstufe.

```text
        x   0  1  2  3  4  5
    y
    0       #  #  .  #  #  #
    1       #  .  .  .  .  <
    2       #  #  #  #  .  .
    3       #  #  .  *  .  .
    4       #  #  G  *  .  .
```

| Zeitpunkt | Durchlaufene Felder (x, y, z) | Blick | Kristalle |
|---|---|---|---|
| Start | (5, 1, 0) | West | 0 von 2 |
| Nach dem ersten A | (5, 2, 1) → (4, 2, 1) | West | 0 von 2 |
| Nach dem zweiten A | (4, 3, 2) → (3, 3, 2) | West | 1 von 2 |
| Nach dem dritten A | (3, 4, 3) → (2, 4, 3) | West | 2 von 2, im Portal |

Die ausgeschriebene Folge `LSRF LSRF LSRF` passt genau in die zwölf Hauptregister. `AAA` mit `A = LSRF` belegt insgesamt sieben Plätze. Beide Programme gewinnen in zwölf Schritten. Die drei letzten Felder der Datei bleiben als Testdaten für spätere Prüfaufträge erhalten. In der Kampagne stehen sie auf `null`, `"none"` und `false`. Beide Fassungen sind ohne zusätzliches Budget spielbar.

**D02 · Raster.** Die erste Zeichenkette ist die oberste Zeile. Ursprung links oben, x nach rechts, y nach unten, Zählung ab null. Ein Zeichen pro Feld, gleiche Zeilenlängen, jeweils 1 bis 16 Spalten und Zeilen. Punkt bedeutet Boden, `#` Wand, `*` Kristall, `G` Portal. Genau eines von `^`, `>`, `v`, `<` markiert Start und Blickrichtung. Weitere Zeichen sind unzulässig.

**D06 · Höhenmatrix.** `heights` enthält genau eine Zeile pro Rasterzeile und genauso viele Ganzzahlen je Zeile wie Felder in der Karte. `heights[y][x]` ist die Höhe z der Oberfläche und muss zwischen 0 und 7 liegen. Auch gesperrte Felder erhalten einen Wert für die Darstellung. Eine flache Karte verwendet ausschließlich Nullen. Die Kameraausrichtung ist eine lokale Einstellung und fehlt in der Leveldatei.

**D07 · Brücken.** Die optionale Liste `bridges` enthält bis zu acht Einträge. Jeder Eintrag enthält genau die drei Felder `deck` für das Brückenfeld, `lever` für das Hebelfeld und `raised` für die Anfangsstellung. Bei `true` ist die Brücke hochgezogen, bei `false` abgesenkt. Fehlt die Liste oder ist sie leer, gibt es keine Brücken.

Beide Positionen sind ganzzahlige Koordinaten `[x, y]` nach D02. Sämtliche Brücken und Hebel brauchen jeweils ein eigenes Bodenfeld (`.`). Unter den vier direkten Nachbarn des Brückenfelds müssen genau zwei gegenüberliegende Felder innerhalb der Karte liegen und von `#` verschieden sein. An den anderen beiden Seiten liegt eine Wand oder der Kartenrand. Die Höhen für die Bewegung stehen wie gewohnt in `heights`.

Für die flache Beispielkarte `>..G` genügt die folgende Ergänzung in der Leveldatei. Beim ersten F senkt der Roboter die Brücke. Mit dem zweiten F betritt er sie und mit dem dritten erreicht er das Portal.

```json
{
  "bridges": [
    { "deck": [2, 0], "lever": [1, 0], "raised": true }
  ]
}
```

**D03 · Grenzen.** `id` enthält 1 bis 64 Kleinbuchstaben a–z, Ziffern oder Bindestriche. Falls vorhanden, ist `title` reiner Text mit 1 bis 80 Zeichen nach Entfernen äußerer Leerzeichen. Das Spiel zeigt nur die Levelnummer. Der Titel beeinflusst den Spielstand nicht. `mainSlots` ist eine ganze Zahl von 1 bis 24. `functionSlots` ist eine Liste mit null bis drei ganzen Zahlen von jeweils 1 bis 8. Die Listenlänge bestimmt die Anzahl der Funktionen. Die Werte stehen in der Reihenfolge A, B, C. Damit gibt es keine widersprüchlichen Angaben zur Funktionsanzahl.

| Beispiel | `mainSlots` | `functionSlots` | Pult |
|---|---|---|---|
| Einstieg | 6 | `[]` | Sechs Hauptregister, keine Aufrufe |
| Level 16 | 12 | `[4]` | Zwölf Hauptregister, A mit vier Plätzen |
| Zwei Muster | 8 | `[3, 5]` | Acht Hauptregister, A mit drei und B mit fünf Plätzen |

`challengeBudget` ist entweder `null` oder eine ganze Zahl von 1 bis zur Summe aller konfigurierten Register. Erst eine spätere Knobelvariante würde die Summe der belegten Plätze zusätzlich begrenzen.

**D04 · Prüfauftrag für spätere Knobelvarianten.** `uniqueness` ist `none`, `optimal` oder `budget`. Die Vorgabe gilt für den Knobelmodus. Ohne diesen sind nur `none` und `requireFunction: false` zulässig. `requireFunction: true` setzt mindestens eine verfügbare Funktion voraus und verlangt eine Aufgabe, die im Knobelmodus ohne Funktionsaufruf unmöglich ist. Die Verwendung aller verfügbaren Funktionen ist freiwillig. Der Aufruf wird nicht künstlich erzwungen.

**D05 · Import.** Unbekannte Versionen, doppelte Schlüssel, fehlende Pflichtfelder, unbekannte Felder und Grenzverletzungen führen zu verständlichen Fehlermeldungen. Bei gleicher ID und anderem Inhalt wird eine Kopie mit neuer ID angeboten. Datei und Fortschritt werden nie still überschrieben. Lösungen, Prüfnachweise, persönliche Einstellungen und Spielstand gehören nicht in die Leveldatei.

## 09 · Was der Prüfer nachweisen muss

**Erster Durchgang (M4).** Nach der Erreichbarkeitsprüfung sucht der Prüfer innerhalb der Registergrenzen eine einzige Lösung und spielt sie mit dem Regelkern nach. Er darf beim ersten Treffer aufhören. Bleibt die begrenzte Suche ohne Nachweis, bleibt die Frage offen. Die Schnittstelle trennt Ergebnis, Programm und geprüfte Leveldaten, damit ein späterer Prüfer stärkere Aussagen ergänzen kann.

**V01 · Formale Spielbarkeit.** Eine Karte ist strukturell gültig, wenn sie D01 bis D04, D06, D07 und S01 erfüllt. Der Prüfer betrachtet begehbare Nachbarfelder in den vier Himmelsrichtungen. Er prüft jede Richtung getrennt nach S03. Gleich hoch oder abwärts gilt F, genau eine Stufe aufwärts gilt S. Bei größeren Höhenunterschieden führt die Verbindung nur abwärts. Schon die Vorprüfung unterscheidet Besuche desselben Felds mit verschiedenen Brückenstellungen. Für jeden Übergang gilt S07.

Vom Start aus müssen alle Kristalle und das Portal erreichbar sein. Das ist eine notwendige Vorprüfung ohne Budget. Sie reicht allein nicht aus. Ein Fall in eine Senke kann den Rückweg zu einem anderen Kristall abschneiden. Erst eine vollständige Route mit allen Kristallen und anschließendem Zielbesuch belegt die Lösbarkeit. Unerreichbare Bodenfelder, Hebel oder Brücken ergeben eine Warnung. Unerreichbare Pflichtziele sind ein Fehler.

**V02 · Lösbarkeit.** Eine Lösung besteht aus dem Hauptprogramm und den Definitionen aller verfügbaren Funktionen. Das gesamte gespeicherte Programm erfüllt P01 bis P03. Beim Nachspielen erreicht der Roboter das aktive Portal nach S05. Der letzte ausgeführte Befehl darf vor dem letzten belegten Register liegen. Der Prüfer muss eine konkrete Lösung liefern, die sich mit den Regeln des Spielers nachspielen lässt. Er prüft die Länge des Hauptprogramms und jeder Funktion einzeln nach D03.

*Ausblick. Die folgenden Vergleiche V03 bis V10 beschreiben die spätere formale Prüfung. Sie sind keine Abnahmekriterien für M4.*

**V03 · Drei verschiedene Vergleiche.**

| Vergleich | Was gilt als gleich? | Zweck |
|---|---|---|
| Programm | Nach einheitlicher Benennung sind das gesamte gespeicherte Hauptprogramm und alle Definitionen identisch, einschließlich übersprungener Befehle. | Maßgeblich für die Freigabe. |
| Aktionen | Dieselbe Folge tatsächlich ausgeführter Grundbefehle bis zum Erfolg. | Zeigt unterschiedliche Schreibweisen derselben Bewegung. |
| Weg | Dieselben besuchten Koordinaten (x, y, z) in derselben Reihenfolge, inklusive Start und Wiederbesuchen, ohne Drehungen. | Zeigt alternative Routen. |

**Vertauschte Namen.** Der Prüfer kontrolliert zuerst die konkreten Platzgrenzen. Nur für den Vergleich gültiger Programme benennt er die Funktionen in der Reihenfolge ihres ersten Aufrufs um und ordnet ihre Definitionen entsprechend. `ABA` mit A = F und B = S zählt wie `BAB` mit A = S und B = F. Andere Aufteilungen derselben Aktionsfolge bleiben verschiedene Programme. Zum Nachspielen speichert der Bericht immer die gültige Originalbelegung.

Auf `>G` sind `F`, `FL` und `A` mit `A = FL` verschiedene Programme mit Kosten 1, 2 und 3. Alle führen nur `F` aus und nehmen denselben Weg. Die Auswertung von Aktionen und Wegen bezieht sich jeweils auf dieselbe untersuchte Programmmenge. Ein optimales Programm minimiert belegte Plätze. Es muss weder den kürzesten Weg noch die wenigsten ausgeführten Schritte haben.

**V04 · Eindeutigkeit.** Unter den erfolgreichen Programmen innerhalb aller Registergrenzen betrachten wir nur diejenigen, deren Gesamtzahl belegter Register das gewählte Budget einhält. Ohne zusätzliches Budget ist das die Summe der eingerichteten Register. Bleibt die Menge leer, ist der Modus unlösbar. Sonst sei m die kleinste vorkommende Kostenzahl.

- **none** erfordert mindestens eine Lösung. Weitere sind willkommen.
- **optimal** erfordert genau ein Programm aus dieser Menge mit Kosten m. Längere Lösungen sind erlaubt.
- **budget** erfordert genau ein Programm in der gesamten Menge. Das ist die strengste Einstellung.

**V05 · Beispiel für die beiden Eindeutigkeitsziele.** Auf `<G` blickt der Roboter vom Portal weg. `UF` ist mit zwei Plätzen die einzige optimale Lösung. Bei drei verfügbaren Plätzen gewinnen auch `LLF` und `RRF`. Auch `UFL` gewinnt mit drei belegten Plätzen, weil die letzte Drehung entfällt. Alle vier Programme nehmen denselben Weg. Das Level erfüllt `optimal`, verfehlt bei Budget 3 aber `budget`. Der Prüfer darf die beiden Vierteldrehungen weder vor dem Zählen noch beim Kostenvergleich zu U zusammenfassen.

## 10 · Suche, Nachweis und Grenzen

**V06 · Grundbefehle.** Ohne Funktionsaufrufe durchsucht der Prüfer die Folgen aus F, S, L, R und U in Schichten nach der Zahl ausgeführter Befehle. Ein Zustand enthält Position, Richtung, die noch fehlenden Kristalle und die Stellung jeder Brücke. Da jede Säule genau eine Oberfläche hat, ist z durch (x, y) festgelegt. Die Kamera geht nicht in den Suchzustand ein. Ein erfolgreicher Zustand hat keine weiteren Bewegungsschritte. Für den Programmvergleich im Budget zählen auch alle gültigen, noch bezahlbaren Ergänzungen hinter dem Erfolg. Kollisionen entfallen. Für die Eindeutigkeit müssen unterschiedliche Befehlsfolgen, die denselben Zustand erreichen, mitgezählt werden. Pro Schicht und Vergleich genügt die Unterscheidung zwischen null, einem und mindestens zwei verschiedenen Ergebnissen. Repräsentanten für unterschiedliche Wege müssen unabhängig von den Programmbeispielen erhalten bleiben. Die Prüfung des ganzen Budgets berücksichtigt auch längere Ankünfte und Drehungen, die sich wieder aufheben.

**V07 · Mit Funktionen.** Die Referenzsuche prüft steigende Gesamtkosten. Sie betrachtet Hauptprogramme innerhalb der vorgegebenen Länge aus F, S, L, R, U und den eingerichteten Aufrufen. Für jede aufgerufene Funktion prüft sie Definitionen aus Grundbefehlen von Länge eins bis zur jeweiligen Grenze. Unbenutzte Funktionen sind leer. Alle Aufrufe desselben Namens verwenden dieselbe Definition.

Eine Kollision vor dem Erfolg verwirft den jeweiligen Zweig. Beim Erreichen des aktiven Portals zählt das gesamte gültige Programm als Lösung. Zum Zählen der Programme sind auch unterschiedliche ungenutzte Enden von Funktionsdefinitionen und Hauptprogramm zu berücksichtigen. Für mehrere Funktionen gilt die Namensregel aus V03. Unterschiedliche Längen können die Belegung einschränken. Bei A mit zwei und B mit fünf Plätzen muss die Suche auch Lösungen erfassen, die zuerst B aufrufen. Das Suchlimit aus V10 gilt auch bei großen Konfigurationen.

**V08 · Wann ist ein Ergebnis belastbar?**

- Ein gültiger nachgespielter Zeuge belegt Lösbarkeit. Zwei verschiedene Zeugen belegen Mehrdeutigkeit in ihrer jeweiligen Menge.
- Optimalität erfordert den Ausschluss aller geringeren Kosten. Optimale Eindeutigkeit erfordert zusätzlich den Ausschluss einer zweiten Lösung bei denselben Kosten.
- Eindeutigkeit im Budget oder Unlösbarkeit erfordert eine vollständige Suche im jeweiligen Bereich oder einen gleichwertigen mathematischen Nachweis.
- Ein abgebrochener oder erschöpfter Lauf liefert für offene Fragen **ungeklärt**. Bereits bewiesene Teilergebnisse bleiben sichtbar. Ein ungeklärtes Pflichtkriterium verhindert die Freigabe.

**V09 · Bericht.** Der Fingerabdruck umfasst die Höhenmatrix und bei Brückenkarten alle Paare mit ihren Anfangsstellungen. Die Regelfassung 0.13 ergänzt S07. Für Karten ohne Brücken gilt weiterhin 0.12 mit sofortigem Erfolg nach S05. Im späteren vollständigen Bericht stehen Regelversion, Prüferkennung, Fingerabdruck der geprüften Leveldaten, untersuchte Grenzen, Suchaufwand, Abschlussgrund, minimale Kosten soweit bekannt und bis zu zwei verschiedene Zeugen je Vergleich zur Verfügung. Beim Vergleich von Wegen werden die dazugehörigen Programme mitgeführt. Ein gespeicherter Bericht dient der Wiederholung und Diagnose. Ein Import vertraut ihm nicht.

**V10 · Suchgrenze.** Vorgeschlagen sind zunächst eine Million untersuchte Suchknoten pro Auftrag und ein sichtbarer Abbruchknopf. Die Werkstatt kann die Grenze ausdrücklich erhöhen. Ein Lauf im Hintergrund darf Eingaben nicht blockieren. Für die Freigabe zählt die Vollständigkeit des Nachweises, unabhängig von der Rechenzeit.

## 11 · Rätselgenerator

*Ausblick ab M7. Die Profile setzen die spätere formale Prüfung voraus.*

**G01 · Bedienelemente.** Schnellstart über „Einfach“, „Umwege“ oder „Muster“. Unter „Anpassen“ stehen Größe, Anzahl Kristalle, höchste erlaubte Höhenlage (0 bis 7), Mindestzahl der Höhenwechsel, gewünschte Mindestzahl an Drehungen, Hauptprogrammlänge, Anzahl und Länge der Funktionen, Knobelbudget, Eindeutigkeit und ein optionaler Startwert bereit. Der Startwert ist eine ganze Zahl von 0 bis 4294967295. Ohne Vorgabe erzeugt die App einen und zeigt ihn zum Teilen an.

| Vorgabe | Karte | Kristalle | Knobelplätze | Ziel |
|---|---|---|---|---|
| Einfach | 5 × 4 | 1 | 4–7 | Mindestens eine Drehung, ohne Aufruf lösbar, optimal eindeutig |
| Umwege | 6 × 5 | 2 | 7–12 | Mindestens drei Drehungen, ohne Aufruf lösbar, optimal eindeutig |
| Muster | 6 × 5 | 2 | 6–8 | Funktionsaufruf erforderlich, im Budget eindeutig |

**G02 · Erzeugen.** Der Generator wählt zunächst eine lösbare Route oder ein wiederholtes Befehlsmuster, platziert die Figur, Kristalle und das Portal und ergänzt Hindernisse sowie alternative Wege. Auf der Zielroute führt S genau eine Stufe hinauf, F über ebene Flächen oder beliebig weit hinab auf das Nachbarfeld. Tiefe Absätze können Einbahnwege erzeugen. Der Prüfer berücksichtigt auch mögliche Abkürzungen durch Fallen und prüft, ob die Sammelreihenfolge noch zum Portal führt. „Einfach“ startet ebenerdig, „Umwege“ und „Muster“ verwenden standardmäßig die Höhen 0 bis 3 und mindestens einen Höhenwechsel. Die Zielroute ist nur ein Vorschlag. Der unabhängige Prüfer sucht auch nach Abkürzungen und alternativen Programmen. Die gewählte Schwierigkeit bezieht sich auf nachgewiesene Lösungen.

**G03 · Auswählen.** Akzeptiert werden nur Kandidaten mit bestandenen Pflichtprüfungen, vom Start aus erreichbaren Bodenfeldern, mindestens einer Richtungsänderung und mindestens drei verschiedenen betretenen Feldern. Im Profil „Muster“ muss die optimale Lösung mindestens eine Funktion zweimal oder häufiger verwenden und Plätze sparen. Ohne verfügbare Funktion ist dieses Profil gesperrt. Die Mindestzahlen für Drehungen und Höhenwechsel müssen für jede kürzeste Programmlösung gelten. Jedes ausgeführte L, R oder U zählt als eine Drehung, auch bei wiederholten Funktionsaufrufen. Ein Sprung und ein Fall zählen jeweils als ein Höhenwechsel, unabhängig von der Fallhöhe. Beim Prüfen auf Duplikate wird die Höhenmatrix zusammen mit den Feldern gedreht oder gespiegelt. Für die Profile gelten die angegebenen Kostenbereiche für das kürzeste Programm. Das Knobelbudget entspricht dort diesen Mindestkosten. Beim Spielen gelten die je Level gewählten Registergrenzen aus P03. Von mehreren Kandidaten bevorzugt die Auswahl neue Wege und verschiedene Sammelreihenfolgen. Rotierte oder gespiegelte Duplikate der letzten 20 erzeugten Karten werden verworfen. Ein Prüfergebnis ersetzt keine pädagogische Erprobung.

**G04 · Wiederholbarkeit.** Gleiche Generatorversion, Parameter, Startwert und Ausschlussliste ergeben dasselbe Ergebnis. Die Ausschlussliste ist in einem expliziten Wiederholungsmodus leer. Zur exakten Weitergabe dient die Leveldatei. Pro Auftrag höchstens 500 Kandidaten. Vorschläge mit widersprüchlichen Parametern, etwa mehr Kristallen als freien Feldern, werden vor der Suche mit Begründung abgewiesen. Bei Abbruch oder ausbleibendem Treffer folgt eine Meldung mit konkreten Optionen wie „Mehr Plätze erlauben“. Kein stilles Lockern der Regeln.

**G05 · Ergebnis.** Angeboten werden Spielen, Speichern, Bearbeiten und Neu erzeugen. Das Spielergebnis verrät keine Lösung. In der Werkstatt ist der Prüfbericht einsehbar.

## 12 · Browser-Architektur und Betrieb

**T01 · Technik.** Eine statisch auslieferbare Browser-App mit TypeScript, [Vite](https://vite.dev/guide/) und [React](https://react.dev/learn/extracting-state-logic-into-a-reducer). React verwaltet Menüs, Programmreihen und Editorwerkzeuge. [Three.js](https://threejs.org/) zeichnet die Blockwelt mit WebGL 2 und einer orthografischen Kamera. Der Drehpunkt liegt in der Kartenmitte. Pixeltexturen behalten durch Nächster-Nachbar-Filterung scharfe Kanten. Für die Feldwahl in der Werkstatt wird der Blickstrahl mit den Blockoberseiten geschnitten. Programm und Werkzeuge bleiben zugängliche HTML-Bedienelemente. Die kleinen Raster und die rundenweise Darstellung kommen ohne Physiksystem aus.

| Baustein | Verantwortung | Darf nicht entscheiden über |
|---|---|---|
| Regelkern | Level lesen, Programme prüfen, einen Befehl ausführen, Zustände und Ereignisse liefern | Animation, Ton und Dateizugriff |
| Spieler | Eingabe, Start, Pause, Tempo, Hilfen und Fortschritt | Eigene Varianten der Spielregeln |
| Werkstatt | Entwürfe, Werkzeuge, Änderungshistorie, Aufruf des Spielers und Prüfers | Abweichende Regeln beim Testen |
| Darstellung | Zustände als Kacheln, Roboterbewegungen, Hinweise und Töne darstellen | Kollisionen und Gewinn |
| Prüfer | Gültigkeit, Suchraum, Lösungszeugen und Eindeutigkeit | Auswahl des Motivs |
| Generator | Vorschläge erstellen, Prüfer aufrufen, Kandidaten auswählen | Eigene Freigabe ohne Prüfung |

**T02 · Datenfluss.** Beim Start erhält der Regelkern eine unveränderliche Kopie der Karte und des Programms. Er liefert pro Einzelbefehl den Folgezustand und Ereignisse wie „Kristall eingesammelt“. Animationen folgen diesen Ereignissen. Spieler und Werkstatt verwenden dieselbe Darstellung. Der Prüfer nutzt denselben Regelkern unabhängig von der Bildrate.

**T03 · Hintergrundarbeit.** Für die Suche steht ein [Web Worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) zur Verfügung. Auch die spätere formale Suche und der Generator laufen in einem [Web Worker](https://developer.mozilla.org/de/docs/Web/API/Web_Workers_API). Jeder Auftrag trägt eine Kennung und die Fassung der Eingabe. Fortschritt und Abbruch bleiben vom Hauptfenster aus zugänglich. Eine Änderung der persönlichen Einstellungen löst keine neue Suche aus.

**T04 · Qualitätssicherung.** Vorgesehen sind [JSON Schema 2020-12](https://json-schema.org/draft/2020-12) für den Dateiaufbau mit ergänzender semantischer Prüfung, Vitest für Regelkern und Suche sowie Playwright für Browserabläufe. Für die spätere formale Prüfung werden kleine Suchräume zusätzlich mit einer unabhängig formulierten vollständigen Aufzählung verglichen.

## 13 · Speicherung, Plattformen und Projektgrenzen

**T05 · Lokale Daten.** [IndexedDB](https://developer.mozilla.org/de/docs/Web/API/IndexedDB_API) speichert das zuletzt gewählte Profil und hält pro Profil Avatar, letzte Levelauswahl, Drehhinweis, Entwürfe, Einstellungen und Fortschritt fest. Beim ersten Start nach dem Wechsel auf Datenbankversion 2 übernimmt Robo alle bisherigen Daten in einer Transaktion. Eigene Karten kommen mit der Werkstatt hinzu. Der Schlüssel für Fortschritt enthält Level-ID, Regelfassung und spielrelevanten Karteninhalt. Umbenennen und Änderungen der persönlichen Einstellungen lassen ihn bestehen. Änderungen an Raster, Höhen, Brückenpaaren, Anfangsstellungen, Registergrenzen oder Regeln ergeben einen eigenen Fortschritt. Ohne Brücken bleibt der bisherige Schlüssel aus 0.12 gültig. Nach dem Neuladen öffnet das Spiel den Entwurf mit dem Roboter am Start und allen Brücken in ihrer Anfangsstellung.

**T06 · Zuverlässigkeit.** Nach Änderungen wird binnen einer Sekunde lokal gespeichert. Die Werkstatt zeigt „Speichert“, „Gespeichert“ oder „Speichern fehlgeschlagen“. Ist Speicher gesperrt oder voll, bleiben die Daten bis zum Schließen im Arbeitsspeicher. Eine Warnung bietet eine lokale Sicherung an. Löschen eigener Level und Zurücksetzen des Fortschritts erfordern eine Bestätigung. Leveldateien transportieren nur spielbare Aufgaben. Für unfertige Arbeit gibt es eine getrennte, als Entwurf gekennzeichnete Sicherung mit Wiederherstellung in der Werkstatt.

**T07 · Offline und Datenschutz.** Nach erfolgreichem vollständigem Erstladen über HTTPS hält ein [Service Worker](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation) die App, alle mitgelieferten Welten und die Kampagne lokal bereit. Offline funktionieren auch Generator, Editor, Import und Export. Updates werden erst nach dem Sichern der Entwürfe aktiviert. Keine Konten, Werbung, Analyse-Tracker, externen Schriften oder automatischen Uploads von Kinder- oder Spieldaten.

**T08 · Zielgeräte.** Aktuelle und jeweils vorige Hauptversion von Chrome, Edge, Firefox und Safari einschließlich iPadOS und Android Chrome. Smartphone im Hochformat ab 360 CSS-Pixel Breite, Tablet und Desktop. Bei großen Karten darf das Raster scrollen, nie die ganze Seite horizontal. Abbruch eines laufenden Prüfvorgangs bestätigt die Oberfläche innerhalb einer Sekunde.

**T09 · Offenheit.** Vorschlag zur Entscheidung vor Veröffentlichung ist MIT für eigenen Code und CC BY 4.0 für selbst erstellte Welten, Dokumentation und Levelsets. Lizenz und Herkunft jeder Fremdkomponente werden gesondert dokumentiert. Diese Empfehlung erteilt noch keine Lizenz. Eigene Exporte der Spielenden erhalten keine automatische Veröffentlichung oder Lizenzzuweisung.

**Für später vorgemerkt.** Schleifen, Bedingungen, mehrere Roboter, bewegliche Hindernisse, öffentliche Levelgalerie, Cloud-Synchronisierung und importierbare Grafikpakete sind außerhalb des vorgeschlagenen ersten Releases.

## 14 · Abnahmebeispiele und Review

Die folgenden Beispiele sind **erwartetes Verhalten**. Für 0.13 gelten die Fälle aus M1 bis M4 und der Kampagnentest A69 aus M6 nach [Implementierungsplan](implementierungsplan.md). Vergleiche von Eindeutigkeit und Budgets sind für die spätere formale Prüfung reserviert. Sie sind keine Ergebnisse einer bereits abgenommenen Implementierung. Sofern nicht anders angegeben, verwenden die Fälle zwölf Hauptregister und vier Register für A. Bei einzeiligen Karten bezeichnet jedes Zeichen ein Feld. Ohne gesonderte Höhenangabe sind alle Beispielhöhen null.

| ID | Eingabe oder Handlung | Erwartung |
|---|---|---|
| A01 | `>G`, Budget 1 | Nur F löst. Beide Eindeutigkeitskriterien sind erfüllt. |
| A02 | `>G`, Budget 3 | F ist optimal eindeutig. FL, LRF, RLF und UUF sind weitere Lösungen im Budget. FL führt nur F aus. |
| A03 | `<G`, Budget 3 | UF ist mit Kosten 2 optimal eindeutig. LLF und RRF benötigen je drei Plätze. Das Budget erlaubt mehrere Lösungen mit demselben Weg. |
| A04 | `>#G` | Portal nicht erreichbar. Die gerichtete Erreichbarkeitsprüfung scheitert. |
| A05 | `>.G`, Knobelbudget 1 | Erreichbar, aber zu wenig Platz. FF braucht zwei Plätze. |
| A06 | `>G*`, fünf Hauptregister | F reicht nicht. FFUF holt den Kristall und kehrt in vier Schritten zurück. FFLLF braucht fünf. |
| A07 | `>G`, Programm FL | Erfolg nach einem Schritt. L bleibt im Programm und wird übersprungen. Dasselbe gilt für A mit A = FL. |
| A08 | `>.....G`, Budget 5 | Hauptprogramm AAA mit A = FF und AA mit A = FFF sind optimal. Beide ergeben sechs Vorwärtsschritte. |
| A09 | Level 16 aus Abschnitt 08 | AAA mit A = LSRF sammelt beide Kristalle. Zwölf Einzelbefehle kosten sieben Plätze. |
| A10 | Prüfung vor dem ersten Nachweis abbrechen | Ergebnis ungeklärt, kein Export als geprüftes Level. |
| A11 | Während der Prüfung Wand setzen, rückgängig machen, erneut prüfen | Nur das Ergebnis der zuletzt angeforderten Fassung zählt. |
| A12 | In Level 16 nach Schritt fünf von Silber zu Regenbogen wechseln | Nur die Lackierung ändert sich. Position, Richtung, Aufrufstelle und Sammelstand bleiben bestehen. Die weitere Ausführung führt zum selben Ziel. |
| A13 | Exportieren, neu importieren, erneut prüfen | Gleiche Karte und Regeln, gleiche Lösungsmengen. |
| A14 | Offline neu laden und ein Rätsel erzeugen | Spielen, Prüfen, Speichern und Wiederöffnen ohne Netzwerk möglich. |
| A15 | `>.*G`, Höhen 0, 1, 2, 1 | SSF sammelt oben den Kristall und landet im Portal. |
| A16 | `>G`, Höhen 0, 2 oder 2, 0 | Von 0 auf 2 scheitern F und S. Von 2 auf 0 genügt F. Der Editor zeigt den Einbahnweg. |
| A17 | Level 16 viermal um 90° drehen | Ursprünglicher Bildwinkel kehrt zurück. Die Neigung bleibt gleich. AAA besucht dieselben Raumkoordinaten wie in D01. |
| A18 | Während eines Laufs die Welt horizontal drehen, danach vertikal ziehen | Pause an der Befehlsgrenze, keine Neigungsänderung. „Start“ setzt ohne verlorenen oder doppelten Schritt fort. |
| A19 | Eine Säule im gedrehten Editor anheben, bis sie einen Weg sperrt | Die richtige Zelle ändert sich. Der alte Bericht verfällt. Export und Import erhalten die Höhen. |
| A20 | `>G`, Höhen 0, 1 | F stoppt mit Sprunghinweis. S allein löst. |
| A21 | `>*G`, Höhen 7, 0, 0 | FF löst. Der erste Schritt endet nach dem Fall ohne Schaden mit eingesammeltem Kristall. |
| A22 | `>G`, Höhen 1, 1 oder 1, 0 | S stoppt ohne Ortswechsel. F löst. |
| A23 | `>#G`, Höhen 0, 0, 1 | S kann die Wand auch dann nicht überspringen, wenn das Portal eine Stufe höher liegt. |
| A24 | `*>G`, Höhen 0, 2, 0 | Kristall und Portal sind jeweils vom Start erreichbar. Nach dem Fall zum Kristall gibt es keinen Rückweg. Der Prüfer findet keine gemeinsame Lösung. |
| A25 | Bei zwei Aufrufen und Cursor auf Hauptregister 03 auf `{}` tippen | Die Auswahl zeigt nur `{1}`. Erst nach Bestätigung steigt der Zähler von 2/12 auf 3/12 und der Cursor geht auf 04. Die Definition bleibt gleich. |
| A26 | Nach dem letzten Haupt- oder Funktionsregister erneut „Vor“ antippen | Der goldene Zähler markiert das Ende. Das Programm bleibt unverändert. Nach Wahl eines belegten Registers ist Ersetzen möglich. |
| A27 | Bei Cursor in einer Funktion oder am Ende des vollen Hauptprogramms auf `{}` tippen | Kein Popup und keine Änderung am Programm. |
| A28 | Auf Level 16 mit A = LS und Hauptprogramm AF drei Einzelschritte ausführen | Nach L und S kehrt die Markierung zum zweiten Hauptregister zurück. Dort folgt F. |
| A29 | Im Hauptprogramm `FLF` auf 02 tippen, dann „Rechts“ wählen und rückgängig machen | `FRF` mit Cursor auf 03, danach wieder `FLF` mit Cursor auf 02. Der Zähler bleibt bei 3/12. |
| A30 | Sechs Hauptregister und `[]` | Sechs verfügbare Plätze, keine Funktionsbereiche oder Aufrufkacheln. |
| A31 | Acht Hauptregister und `[3, 5]` | Ein vierter Befehl passt in B, nicht in A. Nach Export und Import bleiben alle drei Grenzen erhalten. |
| A32 | Auf `>..G` mit Höhen 0, 0, 1, 1 und `[1, 1]` die zwei Programme aus V03 vergleichen | Beide führen FSF aus. Allein durch das Vertauschen der Namen entsteht keine zweite Lösung. |
| A33 | Auf `>...G` mit einem Hauptregister und `[2, 4]` | B mit FFFF löst. Eine auf den ersten Aufruf A beschränkte Suche würde die Lösung übersehen. |
| A34 | Level 16 mit derselben Karte von `[4]` auf `[]` umstellen | Der bisherige Nachweis für AAA verfällt. Die Knobelvorgabe „Funktion erforderlich“ ist mit dieser Einstellung unzulässig. |
| A35 | Standardpult in Quer- und Hochformat ansehen | Oben liegen die Befehle, darunter die zwölf Hauptregister und der Viererkasten. Eigene Rahmen trennen die Gruppen. Keine sichtbaren Bereichsüberschriften oder Trennlinien. |
| A36 | Nacheinander eine, zwei und drei Funktionen konfigurieren | Oben bleibt genau eine Kachel `{}`. Nur die Zahl der nummerierten Funktionskästen und der Optionen im Popup ändert sich. |
| A37 | Auf der Welt nach links oder rechts ziehen, dann den Kompass unten rechts antippen | Die Ansicht dreht sich horizontal und kehrt zur Startausrichtung zurück. Roboter, Programm und Sammelstand bleiben unverändert. |
| A38 | Eine Wischbewegung auf einer Befehlskachel beginnen und auf dem Spielfeld beenden | Keine schwebende Kachel. Kamera, Cursor und Programm bleiben unverändert. |
| A39 | Befehle und Steuertasten mit Maus und Tastatur ansteuern, danach „?“ auf einem Touchgerät öffnen | Keine dauerhaften Textzeilen unter den Symbolen. Tooltip und Legende nennen dieselben Funktionen. |
| A40 | Die vier Tasten in Quer- und Hochformat vergleichen | Gleiche Abmessungen, unveränderte Reihenfolge, am unteren Bildschirmrand. „Start“ ist grün, „Stop“ zeigt ein Quadrat auf Rot. |
| A41 | Mit zwei oder drei Funktionen von ganz oben zur letzten Funktion scrollen | Nur der mittlere Bereich verschiebt sich. Befehle, Steuertasten und Spielwelt bleiben fest. Alle Register lassen sich vollständig anzeigen. |
| A42 | Zur letzten Funktion scrollen, ihren ersten Platz antippen und viermal „Vor“ wählen | Bei vier Registern ergibt das `FFFF` und einen goldenen Zähler 4/4. Die Befehlsleiste bleibt erreichbar. Das Hauptprogramm bleibt unverändert. |
| A43 | Level 16 innerhalb der ersten Funktion mit „Stop“ anhalten, „Schritt“, „Start“ und dann „Reset“ betätigen | Ein Befehl im Einzelschritt, danach Fortsetzung an der richtigen Stelle. „Reset“ stellt die Ausgangslage wieder her und bewahrt alle Kacheln. |
| A44 | Alle sechs Kacheln oben nacheinander antippen, für `{}` die Funktion `{1}` wählen | Alle Quellen sind cremefarben wie „Reset“. Alle belegten Register sind lavendelfarben. Nur der Aufruf erhält eine Nummer. |
| A45 | Einen vollen Funktionskasten direkt unter die Befehlsleiste scrollen und in Graustufen prüfen | Die erhabenen Tasten mit drei Punkten, die flachen Register und der gemeinsame Rahmen der Steuerung bleiben erkennbar. |
| A46 | U an einer Kante aus jeder Blickrichtung im Einzelschritt ausführen | Nach einem Schritt blickt der Roboter genau entgegengesetzt. Feld, Höhe, Kristalle und Kamera bleiben gleich. Ein zweites U stellt die Ausgangsrichtung wieder her. |
| A47 | `<G` mit einem Hauptregister, `[2]` und A = UF, Hauptprogramm A | Nach Schritt eins blickt der Roboter nach Osten, nach Schritt zwei steht er im Portal. Die Lösung kostet drei Register. |
| A48 | Bei zwei Funktionen ein belegtes Hauptregister markieren. Mit Umschalt+Eingabe auf `{}` einen Aufruf einfügen und `{2}` wählen | Erst beim Bestätigen rückt die Karte nach rechts. Einmal Rückgängig stellt die alte Reihenfolge wieder her. |
| A49 | Beim Ersetzen einer Kachel die Funktionswahl mit Escape oder einem Tipp auf „Start“ außerhalb abbrechen | Nur die nummerierten Optionen sind sichtbar. Das Popup schließt. Kein Programmstart. Belegung, Reihenfolge, Laufzustand und Rückgängig-Verlauf bleiben erhalten. |
| A50 | Bei zwei Funktionen eine vorhandene `{2}` markieren und mit Umschalt+Klick auf ein anderes Hauptregister verschieben | Die Nummer bleibt erhalten. Es öffnet sich kein Popup. |
| A51 | Vor, Links, Rechts und Wende oben und in den Registern vergleichen | Bei allen vier Pfeilen schließen Spitze und Schaft ohne Lücke aneinander an. Der U-Pfeil unterscheidet sich sichtbar vom Kreispfeil für „Reset“. |
| A52 | Erster Besuch, dann Level 16 antippen | Zunächst ist 01 gewählt. Die Vorschau wechselt auf Level 16 mit zwei Kristallen. „Losspielen“ öffnet das gewählte Level ohne automatischen Lauf. |
| A53 | Gelöstes Level wählen, ein anderes öffnen und zum ersten zurückkehren | Das grüne Häkchen bleibt neben der gewählten Nummer sichtbar. Der Entwurf bleibt erhalten. |
| A54 | Aus einem laufenden Versuch über das Zahnrad zu den Einstellungen gehen. Mit Regenbogen zur Raumstation wechseln, dort Silber wählen und zurückkehren. | Beim Weltwechsel bleibt Regenbogen aktiv. Beim Skinwechsel bleibt die Raumstation sichtbar. Programm und Zustand bleiben erhalten. Der Lauf wartet auf bewusste Fortsetzung. |
| A55 | „Schnell“ und Ton aus wählen, dann neu laden und „Schritt“ betätigen | Beide Einstellungen bleiben erhalten. Genau ein Grundbefehl läuft ohne Ton. |
| A56 | Funktionswahl mit Tastatur und Screenreader bei drei Funktionen öffnen | Der zugängliche Name wird vorgelesen. Sichtbar sind nur `{1}`, `{2}` und `{3}`. Escape schließt nur das Popup und stellt den Fokus wieder her. |
| A57 | Startbildschirm, Einstellungen und Spiel bei 360 CSS-Pixel Breite bedienen | Keine horizontale Seitennavigation nötig. Alle Ziele sind mindestens 44 × 44 CSS-Pixel groß. Die Levelauswahl und die Einstellungsgruppen sind vollständig erreichbar. |
| A58 | Level 16 mit `AAA` und `A = LSRF` in allen drei Tempostufen ausführen | Ausgehend von den Zeitwerten aus P04 dauern die zwölf Grundbefehle ohne Verzögerungen 12, 6 und 3 Sekunden. Registerfolge, Sammelstand und Ziel sind gleich. |
| A59 | Einstellungen beim ersten Besuch und nach dem Wechsel beider Skins prüfen | Die sechs Gruppen umfassen Profil, Avatar, Spielwelt, Roboter-Skin, Spieltempo und Ton. Die Vorschau zeigt denselben Roboter. Das Tempo bietet ausschließlich „Langsam“, „Mittel“ und „Schnell“. „Mittel“ ist vorausgewählt. |
| A60 | Leeres Hauptprogramm öffnen, dreimal „Vor“ und dann Hauptregister 09 antippen | Goldener Rand zuerst auf 01, nach jedem Tipp ein Feld weiter bis 04. Auch nach Wahl von 09 bleibt er auf 04. Das Programm lautet `FFF`. |
| A61 | Level 16 und Level 08 in Vorschau und Spiel ansehen, Kamera drehen und Portal aktivieren | Der Torbogen steht in Level 16 quer zum Weg von Osten, in Level 08 quer zum Weg von Süden. Die Ausrichtung auf der Karte bleibt in allen vier Ansichten gleich. |
| A62 | Level 01 mit `FFFL` und Level 16 mit `AAA`, A = `LSRF` lösen, auch bei 360 CSS-Pixeln Breite | Die Pixelzähler zeigen 0 Kristalle und 3 Schritte bzw. 2 Kristalle und 12 Schritte. Alle drei Symboltasten stehen in einer Reihe, ohne Vorauswahl oder eingeblendete Beschriftung. „Weiter“ führt von Level 16 zu Level 17. „Noch einmal“ erhält das Programm. |
| A63 | In Level 02 „Vor“ eingeben. Prüfung, Hilfe, Einstellungen und Profilauswahl jeweils direkt öffnen und mit Escape schließen. Über die Levelnummer zurückkehren, weiterspielen und Escape drücken. | Nach jedem Dialog bleibt das Spiel offen. Levelnummer und Escape im Spiel führen direkt zur Auswahl mit markierter 02. „Weiterspielen“ erhält den Befehl. |
| A64 | Mit einem alten Spielstand starten, ein zweites Profil anlegen, einen Avatar wählen und neu laden. | Robo behält alle früheren Daten. Das neue Profil bleibt ausgewählt und hat eigene Programme, Erfolge und Einstellungen. |
| A65 | Ein Profil zurücksetzen und anschließend löschen. Beide Vorgänge zuerst abbrechen. | Abbrechen erhält alle Daten. Nach dem Zurücksetzen bleiben Name und Avatar. Nach dem Löschen ist das Profil entfernt. Andere Profile bleiben unverändert. |
| A66 | In Robo-Santa Level 09 mit `FF` und dann mit `FFFUF` spielen. Nach dem Einsammeln die Welt wechseln und zurückkehren. | Zuerst fehlt das Geschenk. Beim zweiten Versuch leuchtet nach dem dritten Schritt die Tür. Der Sammelstand bleibt erhalten. Die Erfolgstafel zeigt 1 Geschenk und 5 Schritte. |
| A67 | In der Levelauswahl bis zum letzten Kapitel scrollen, Level 40 öffnen und zur Auswahl zurückkehren. Mit Pos1 und Ende zwischen dem ersten und letzten Level wechseln. | Nur die Kapitel scrollen. Die gewählte Nummer ist bei der Rückkehr sichtbar. Die Liste enthält weder Titelleiste noch Gesamtzähler. |
| A68 | Mit zwei Profilen die Liste öffnen, per Pfeiltaste das andere Profil markieren und Escape drücken. Erneut öffnen und die Wahl mit Eingabe bestätigen. | Beide Einträge zeigen Avatar und Namen. Beim Markieren bleibt der Haken am aktiven Profil. Escape lässt die Einstellungen offen. Erst nach Bestätigung wechseln Spielstand und Haken. |
| A69 | Für Level 17 bis 40 jeweils ein gültiges Programm ausführen und die Schnellprüfung ohne Hinweis starten. | Jede Aufgabe lässt sich mit den vorgesehenen Registern lösen. Der Prüfer findet eine nachspielbare Lösung. „Weiter“ führt von Level 32 zu Level 33 und ist nach Level 40 inaktiv. |
| A70 | Auf der Karte aus D07 zuerst `FFF`, dann ab Start `FUFUFF` ausführen. Beim zweiten Versuch den letzten Befehl auch durch S ersetzen. | `FFF` gewinnt. Beim zweiten Besuch des Hebels geht die Brücke wieder hoch. Sowohl F als auch S stoppen vor ihr. Die Wenden schalten nichts um. |
| A71 | Auf der Karte aus D07 mit Höhen 0, 1, 1, 1 das Programm `SFF` und mit Höhen 2, 0, 0, 0 das Programm `FFF` ausführen. | Die Landung auf dem Hebel senkt die Brücke beim Sprung ebenso wie beim Fall. Beide Läufe gewinnen in drei Schritten. |
| A72 | In D07 die Felder überlappen lassen, ein Feld auf den Start versetzen oder seitlich an die Brücke eine dritte Zufahrt setzen. | Die Levelprüfung weist jede dieser Karten zurück. |
| A73 | Eine Karte mit mehreren Brücken in Vorschau und Spiel ansehen. In allen Welten einen Hebel im Einzelschritt betreten. | Genau eine Brücke bewegt sich. Form und Farbe verraten die Zuordnung vorab nicht. Die Stellungen sind auch in Graustufen zu unterscheiden. |
| A74 | Nach dem Umschalten anhalten, die Welt wechseln und fortsetzen. Dann „Reset“ drücken. Einen früheren Spielstand aus 0.12 öffnen. | Die Brücken behalten ihre Stellung über die Pause hinweg. „Reset“ stellt die Anfangslage wieder her. Entwürfe und Erfolge alter Level bleiben erhalten. |
| A75 | Auf `.>.G` liegt der Hebel bei (0, 0), die hochgezogene Brücke bei (2, 0). Die Schnellprüfung ohne Hinweis starten. Danach auf `>..G` die Brücke bei (1, 0) vor den Hebel bei (2, 0) setzen und erneut prüfen. | Im ersten Fall findet der Prüfer einen Weg wie `UFUFFF`. Der Roboter besucht den Start mit gleicher Blickrichtung und gesenkter Brücke erneut. Im zweiten Fall ist das Portal unerreichbar. |

**Spielbarer Stand.** Alle 40 Aufgaben sind direkt anwählbar. Ihre Lösungen lassen sich im Spieler ausführen. Die prüfbaren Fälle und die noch ausstehenden Geräteprüfungen sind getrennt zu dokumentieren.

**Spätere Freigabe.** Nach Ausbau der Werkstatt, der formalen Prüfung und des Generators werden auch die dafür vorgesehenen Fälle geprüft. Für den Generator sind je Profil 100 feste Startwerte vorgesehen. Ziel sind mindestens 95 gültige Aufgaben pro Profil. Fehlende Treffer werden getrennt von ungültigen Ausgaben gezählt. Kein ungeprüftes Rätsel wird als bestanden angezeigt.
