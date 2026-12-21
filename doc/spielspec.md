# Roboter auf Kurs

**Spielspezifikation 0.1 · Entwurf für unser gemeinsames Review · 21.12.2026**

## 01 · Spielidee und Entscheidungen

Ein Kind legt Befehle in eine Reihe, startet seinen Roboter und sieht, wie er das Programm Feld für Feld ausführt. Er sammelt Kristalle und erreicht ein Portal. Biegt er zu früh ab, zeigt das Spiel den entscheidenden Befehl. Das Kind ändert ihn und versucht es erneut. Später lernt es, wiederkehrende Wege als Funktion zu speichern.

Dasselbe Rätsel lässt sich auf einer Raumstation oder mit einem Roboter-Einhorn im Zauberwald spielen. Wer neue Rätsel möchte, kann selbst eine Karte malen oder sich eine erzeugen lassen. Der Editor prüft vor der Freigabe, ob die Aufgabe unter den vorgegebenen Regeln lösbar ist.

**Vereinbarter Rahmen.** Browser-Spiel, programmierbarer Roboter, wechselbare Pixelwelten, viele Level, Editor und Generator mit formaler Prüfung. Das Projekt erhält eigene Figuren, Grafiken, Aufgaben und Regeln. Der Titel ist ein Arbeitstitel. Die Recherche zum WDR-Spiel steht separat.

**Vorschläge für unser Review.** Alle nachfolgenden Detailregeln sind Entwürfe. Die Kennungen helfen uns, einzelne Entscheidungen zu ändern, bevor wir mit der Umsetzung beginnen.

| ID | Vorschlag | Warum wir darüber sprechen sollten |
|---|---|---|
| R1 | Für Kinder ab etwa sechs Jahren, Einstieg auch gemeinsam mit Erwachsenen. | Bestimmt Textmenge, Hilfe und Touch-Bedienung. |
| R2 | Alle Kristalle sind Pflicht. Das Portal darf vorher überquert werden. | Macht Umwege und die Reihenfolge der Besuche wichtig. |
| R3 | Üben mit viel Platz, Knobeln mit knappem Budget. | Ein Kind kann denselben Weg erst verstehen und dann verkürzen. |
| R4 | Eine Funktion A, keine Schleifen oder Bedingungen in Version 1. | Ermöglicht Wiederholung bei überschaubarer Bedienung. |
| R5 | Eindeutigkeit bezieht sich standardmäßig auf das kürzeste Programm. | Zwei verschiedene Programme können dieselbe Bewegung auslösen. |
| R6 | Lokale Spielstände, Export als Datei, kein Konto. | Funktioniert offline. Gerätewechsel erfolgt von Hand. |

**Lesepfade.** Für eine erste Runde reichen die Entscheidungen hier, die Spielregeln in 02 und 03 und das spielbare Papierbeispiel in 08. Für die Werkstatt sind 06 und 09 bis 11 zentral. Die technische Aufteilung steht in 12 und 13. Abschnitt 14 enthält die Abnahmefälle.

**Stand.** Diese Spezifikation beschreibt den geplanten ersten spielbaren Release. Vor der Implementierung prüfen wir gemeinsam insbesondere R1 bis R6.

## 02 · Spielfeld und Regeln

**S01 · Karte.** Wir sehen ein rechteckiges Raster von oben. Jede Zelle ist Boden oder ein undurchquerbares Hindernis. Auf Boden können ein Start, ein Kristall oder ein Portal liegen. Es gibt genau einen Start mit Blickrichtung, genau ein Portal und null bis zwölf Kristalle. Eine Zelle enthält höchstens eines dieser Elemente. Der Start bleibt nach dem Verlassen begehbar.

**S02 · Richtungen.** Norden ist oben. Der Roboter blickt nach Norden, Osten, Süden oder Westen. Ein Schritt geht in seine aktuelle Blickrichtung. Links und rechts beziehen sich immer auf den Roboter. Die Kamera dreht sich nie mit. Der Roboter zeigt seine Blickrichtung auch im Stillstand durch eine gut sichtbare Spitze.

| Symbol im Programm | Aktion | Wirkung eines ausgeführten Befehls |
|---|---|---|
| F · Vor | Vorwärts | Ein Feld geradeaus gehen. |
| L · Links | Linksdrehung | Auf dem Feld um 90° gegen den Uhrzeigersinn drehen. |
| R · Rechts | Rechtsdrehung | Auf dem Feld um 90° im Uhrzeigersinn drehen. |
| A · Funktion | Aufrufen | Die Befehle in A ausführen und danach im Hauptprogramm fortfahren. |

**S03 · Kollision.** Ein Schritt über den Kartenrand oder in ein Hindernis stoppt den Versuch vor der Bewegung. Die Figur bleibt stehen. Der fehlerhafte Befehl und die blockierte Kante werden markiert. Drehen ist immer erlaubt.

**S04 · Sammeln.** Beim Betreten eines Kristallfelds wird dieser einmal automatisch eingesammelt. Die Anzeige nennt gesammelte und benötigte Anzahl. Alle Kristalle dürfen in beliebiger Reihenfolge besucht werden. Der letzte Kristall aktiviert das Portal. Bei null Kristallen ist es von Beginn an aktiv.

**S05 · Erfolg.** Der erste Schritt auf das aktive Portal muss der letzte ausführbare Schritt des Programms sein. Sind noch Befehle übrig, stoppt der Versuch mit „Du bist schon da. Entferne die übrigen Befehle.“ Die Oberfläche bietet an, einen überflüssigen Rest im Hauptprogramm zu entfernen. Wenn dadurch A ungenutzt bleibt, entfernt sie mit derselben rückgängig zu machenden Änderung auch dessen Definition. Innerhalb von A markiert sie den Rest, ohne die Funktion zu verändern.

**S06 · Ende.** Läuft das Programm vorher aus, bleibt der Roboter sichtbar stehen. Auf dem inaktiven Portal lautet der Hinweis „Sammle erst alle Kristalle.“ Sonst lautet er „Dein Programm ist zu Ende. Wie geht es weiter?“ Keine Leben, Zeitlimits oder Punktabzüge.

## 03 · Programmieren und Ausführen

**P01 · Bearbeiten.** Die Befehle sind große Bildkarten mit Symbol und kurzem Namen. Antippen hängt einen Befehl an der Einfügemarke an. Ein Tipp auf eine belegte Stelle wählt sie aus. Danach kann das Kind ersetzen, davor einfügen, löschen oder mit Pfeilen verschieben. Ziehen ist optional. Rückgängig und Wiederholen umfassen mindestens 50 Änderungen pro Aufgabe. „Alles löschen“ ist rückgängig zu machen.

**P02 · Funktionen.** Wenn ein Level A erlaubt, gibt es eine zweite, separat anwählbare Reihe mit eigenem Platzlimit. A enthält nur F, L und R. Jeder Aufruf beginnt mit der aktuellen Position, Blickrichtung und den bereits eingesammelten Kristallen. A darf mehrfach aufgerufen werden. Ein Aufruf einer leeren Funktion ist ungültig. Eine ungenutzte Definition bleibt als Entwurf sichtbar und muss vor dem Start entfernt oder aufgerufen werden. Es gibt keine Rekursion.

**P03 · Budget.** Jedes Symbol der Hauptreihe und jedes Symbol in A zählt genau einmal. A-Aufrufe kosten jeweils einen Platz. Das Budget umfasst beide Reihen zusammen. Die Zahl der ausgeführten Bewegungen kann größer sein. Die Anzeige unterscheidet „Plätze“ und „Schritte“. Ein volles Budget verhindert weiteres Einfügen und erlaubt weiterhin Löschen und Ersetzen.

**Beispiel.** Hauptreihe `AAA`, Funktion `LFRF`. Drei Aufrufe und vier Funktionskarten belegen sieben Plätze. Die Figur führt zwölf Einzelbefehle aus. Eine Drehung zählt als Schritt. Der Aufruf selbst verbraucht keinen zusätzlichen Bewegungsschritt.

**P04 · Steuerung.** Start führt ab der Ausgangslage aus. Pause hält vor dem nächsten Einzelbefehl. Weiter setzt fort. Einzelschritt führt genau einen Grundbefehl aus, auch in A. In A leuchten Aufrufstelle und aktuelle Karte zugleich. Tempo ist zwischen 1, 2 und 4 Schritten pro Sekunde wählbar. Standard ist 2.

**P05 · Korrigieren.** Neustart stellt Figur und Kristalle zurück und behält das Programm. Bearbeiten während der Ausführung ist gesperrt. Die erste Änderung nach Pause, Fehler oder Erfolg stellt die Ausgangslage wieder her. Ein leerer Entwurf darf gespeichert werden. Start ist erst mit gültigem Programm möglich. Die Oberfläche erklärt jeweils, was fehlt.

## 04 · Was die Spielenden sehen

**U01 · Einstieg.** Die Startseite bietet „Weiterspielen“, „Level wählen“, „Rätsel erzeugen“ und „Werkstatt“. Ohne Spielstand öffnet „Losspielen“ direkt die erste Aufgabe. Die Welt lässt sich jederzeit wählen. Eine Hilfe erklärt die Symbole anhand eines einzelnen Schritts und einer Drehung.

**U02 · Spielansicht.** Im Querformat stehen Spielfeld und Programm nebeneinander. Im Hochformat folgt das Programm unter dem Feld. Der Aufbau bleibt in beiden Pixelwelten gleich.

```text
‹ Level       03  Um die Ecke        Welt · Hilfe
┌─────────────────────┐   ┌────────────────────────┐
│  ·  ·  ·  ·  ◎      │   │ Programm     3 von 7  │
│  ·  ▓  ▓  ·  ·      │   │ [↑] [↑] [↑] [ ] …     │
│  ▶  ·  ◆  ·  ·      │   │ Vor  Links  Rechts    │
│  Kristalle  0 / 1   │   │ Zurück   Löschen      │
└─────────────────────┘   └────────────────────────┘
  Hinweis zur Aufgabe       Start   Schritt   Neu
```

Die Skizze illustriert die Anordnung. Sie zeigt keine fertige Lösung. Pfeil, Raute, Ring und Block stehen für Figur, Kristall, Portal und Hindernis.

**U03 · Rückmeldung.** Während des Laufs bleiben Figur, Blickrichtung, ausgeführte Karte und Sammelstand sichtbar. Bei Kollision erscheint beispielsweise „Hier ist eine Wand. Prüfe Schritt 4.“ Das Kind kann die Stelle direkt auswählen. Erfolg bietet „Noch einmal“, „Knobelaufgabe“ sofern vorhanden und „Weiter“. Nach dem letzten Level geht es zur Werkstatt oder zum Generator.

**U04 · Hilfe.** Auf Wunsch zuerst die Blickrichtung und das Feld davor hervorheben. Ein zweiter Tipp demonstriert den nächsten Grundbefehl einer geprüften Lösung ab Start in einer getrennten Vorschau. Die Vorschau überschreibt keinen Entwurf. Keine automatische Musterlösung nach einem Fehlversuch.

**U05 · Bedienbarkeit.** Ziele mindestens 44 × 44 CSS-Pixel, deutliche Fokusmarkierung, Textkontrast mindestens 4,5 zu 1. Alle Aktionen sind per Tastatur und ohne Ziehen erreichbar. Richtungen, Portalzustand und Fehler bleiben ohne Farbe oder Ton erkennbar. Eine Textansicht beschreibt Position, Richtung, Nachbarfelder und Sammelstand. Reduzierte Bewegung deaktiviert Übergänge und Partikeleffekte.

## 05 · Level und Lernkurve

**L01 · Startumfang.** Vorgesehen sind 16 eigene, von Hand kuratierte Aufgaben in vier Kapiteln. Jedes Kapitel beginnt mit einer neuen Idee, bietet zwei Übungen und endet mit einer Kombination. Alle Aufgaben sind direkt anwählbar. Die Reihenfolge ist eine Empfehlung.

| Kapitel | Vier Aufgaben in Reihenfolge | Lernziel |
|---|---|---|
| 1 · Erste Schritte | Geradeaus, erster Kristall, Linkskurve, Rechtskurve | Programmieren und Beobachten unterscheiden. |
| 2 · Orientierung | Start nach Süden, um eine Wand, Sackgasse, zwei Kristalle | Aus Sicht der Figur planen und Fehler finden. |
| 3 · Umwege | Portal überqueren, Reihenfolge wählen, Kreuzung erneut besuchen, knapper Weg | Verstehen, dass der kürzeste Weg zum Portal nicht immer genügt. |
| 4 · Muster | Treppe ausschreiben, eine Stufe als A, A versetzt wiederholen, Treppe mit engem Budget | Ein Muster erkennen und als Funktion nutzen. |

**L02 · Üben.** Jeder Level startet im Übungsmodus mit genügend Platz für eine Lösung ohne Funktion. Bis zu 64 Karten sind zulässig. Die ersten drei Kapitel bieten nur Grundbefehle. In Kapitel 4 wird A nach der ausgeschriebenen Treppe eingeführt. Die Figur bewegt sich erst auf Start oder Einzelschritt. Das Kind kann beliebig oft probieren.

**L03 · Knobeln.** Mindestens acht der 16 Aufgaben haben ein zusätzliches knappes Budget. Die Karte bleibt identisch. Bei einer Aufgabe zum Erlernen von A muss der Prüfer zeigen, dass innerhalb des Knobelbudgets keine reine Folge aus F, L und R genügt. Bereits gelöste Übungsaufgaben bleiben beim Moduswechsel erhalten.

**L04 · Fortschritt.** Die Levelauswahl zeigt getrennt, welche Übungs- und Knobelaufgaben geschafft sind. Es gibt keine Rangliste. Für den Wechsel zwischen beiden Modi werden getrennte Programmentwürfe aufbewahrt. „Programm übernehmen“ kopiert auf Wunsch eine Lösung in den anderen Modus, wenn sie in dessen Grenzen passt. Eigene Aufgaben und erzeugte Rätsel haben eine separate Sammlung.

**L05 · Ausprobieren mit Kindern.** Im Review mit Testspielenden beobachten wir, ob sie nach einer falschen Drehung die Ursache finden, ob sie erkennen, wann das Portal aktiv ist, und ob sie den Unterschied zwischen Plätzen und Schritten erklären können. Die formale Prüfung beantwortet diese Fragen nicht.

## 06 · Werkstatt für eigene Level

**E01 · Einstieg.** „Neu“ öffnet ein leeres 6 × 5-Raster. Daneben gibt es „Öffnen“, „Kopie bearbeiten“ und „Datei importieren“. Mitgelieferte Aufgaben bleiben erhalten. Ein erzeugtes Rätsel lässt sich als Entwurf übernehmen.

**E02 · Zeichnen.** Werkzeuge sind Boden, Wand, Start mit Blickrichtung, Kristall, Portal und Radierer. Antippen oder Streichen setzt Zellen. Pfeiltasten bewegen den Rastercursor, Eingabe wendet das Werkzeug an. Ein neuer Start oder ein neues Portal versetzt das bisherige. Radieren ergibt Boden. Ein Strich zählt als eine rückgängig zu machende Änderung. Vor dem Abschneiden belegter Felder beim Verkleinern zeigt die Werkstatt die betroffenen Zellen und verlangt Bestätigung.

**E03 · Konfiguration.** Einstellbar sind Titel, Rastergröße, Übungsbudget, optionales Knobelbudget, Größe von A, Eindeutigkeitsziel und die Vorgabe „Funktion erforderlich“. Ein Weltwechsel verändert nur die Vorschau. Die Werkstatt zeigt strukturelle Fehler sofort mit anklickbarer Position.

**E04 · Testen.** „Probespielen“ öffnet den aktuellen Stand im normalen Spieler mit eigenem Testprogramm. Die Rückkehr bewahrt Karte, Werkzeug und Änderungshistorie. Testläufe verändern keinen regulären Fortschritt. Das Spiel darf schon vor der vollständigen Suche getestet werden, sobald die Karte regelkonform ist.

**E05 · Prüfen.** Die Werkstatt zeigt pro Modus Spielbarkeit, Lösbarkeit, minimale Kosten, Eindeutigkeit und gegebenenfalls die Notwendigkeit von A. Bei Mehrdeutigkeit lassen sich zwei verschiedene Programme schrittweise vergleichen. Eine zustandsverändernde Bearbeitung entwertet den Prüfbericht sofort. Ein verspätetes Ergebnis einer älteren Fassung wird ignoriert.

**E06 · Speichern und Teilen.** Entwürfe dürfen unvollständig sein. „Als spielbares Level exportieren“ setzt bestandene Prüfungen für alle angebotenen Modi voraus. Bei zu engem Budget zeigt der Editor nach Möglichkeit die kleinste nachgewiesene Lockerung. Ohne vollständiges Ergebnis bleibt der Entwurf erhalten. Teilen erfolgt über eine JSON-Datei. Ein Import startet eine eigene Prüfung.

## 07 · Pixelwelten und Darstellung

**W01 · Eine Bildsprache für viele Welten.** Zauberwald und Raumstation sind die ersten beiden Beispiele. Jede weitere Welt besetzt dieselben Rollen und lässt sich mit allen Leveln kombinieren. Die gleiche Spielposition muss in jeder Welt sofort lesbar sein. Das Einhorn ist eine eigene Roboterfigur mit mechanischen Gelenken. Das sichtbare Motiv kann sich ändern, die Bedeutung eines Feldes bleibt erhalten.

| Rolle | Raumstation | Zauberwald |
|---|---|---|
| Figur | Kleiner Erkundungsroboter mit Visier | Roboter-Einhorn mit leuchtendem Horn |
| Boden | Stahlplatten mit Fugen | Gepflasterter Waldweg |
| Hindernis | Geschlossene Frachtkiste | Dichte Dornenhecke |
| Kristall | Leuchtender Energiekristall | Funkelnder Mondstein |
| Inaktives Portal | Offener Ring mit dunklem Kern | Steinbogen mit leerer Fassung |
| Aktives Portal | Geschlossener Ring mit Pfeil | Leuchtender Bogen mit Pfeil |

**W02 · Grafische Regeln.** Vorbild ist die verspielte Pixelkunst koreanischer 2D-Online-Rollenspiele der frühen 2000er. Kleine Figuren mit großen Köpfen und erkennbarer Blickrichtung, abgerundete Formen, farbige Konturen und warmes Licht von links oben prägen alle Welten. Details wie Pilze, Blüten, Kabel und Antennen sitzen vor allem am Bildrand. Die Lauffläche bleibt ruhig.

Orthogonale Draufsicht auf das Raster, leicht von vorn gezeichnete Figuren und Objekte, quadratische Kacheln mit 32 × 32 Bildpunkten als Grundmaß und scharfe Pixelkanten. Die Figur hat vier eindeutig unterscheidbare Ansichten. Boden, Wand und Sammelobjekt haben verschiedene Silhouetten. Dekoration darf keine Zelle verdecken. Eine Karte wird nach Möglichkeit ganz angezeigt. Bei großen Karten sind Zoom, Verschieben und automatische Nachführung vorgesehen.

**W03 · Schnittstelle.** Die Auswahl liest alle mitgelieferten Welten aus einem gemeinsamen Verzeichnis. Ein Skin liefert eine stabile Kennung, Anzeigenamen, Umgebungsfarben, Bildatlas mit Ausschnitten je Rolle und Richtung sowie optionale kurze Geräusche für Bewegung, Drehen, Sammeln, Fehler und Erfolg. Ein neutraler geometrischer Ersatz stellt jede fehlende Rolle dar. Nur mitgelieferte Pakete dürfen geladen werden. Level enthalten keine Grafikpfade oder Skripte.

**W04 · Wechsel.** Die Auswahl wirkt sofort auf Spieler, Vorschaubilder und Werkstatt. Ein laufender Versuch pausiert am nächsten Befehlsübergang und kann an derselben Stelle fortgesetzt werden. Programm, Weltposition, Blickrichtung, Kristalle, Budget, Laufindex und Prüfergebnis bleiben erhalten. Die zuletzt verwendete Welt wird lokal gespeichert.

**W05 · Ton.** Ton ist abschaltbar. Alle nötigen Informationen stehen auch visuell und als Text zur Verfügung. Beim Wechsel in einen anderen Browser-Tab pausieren Ausführung und Ton. Die Rückkehr erfordert ein bewusstes Fortsetzen.

**W06 · Gemeinsame Palette zum Review.** Die folgenden fünf Grundfarben behalten in allen Welten ihre Rolle. Helligkeitsstufen für Licht und Schatten sind erlaubt. Auf dem Spielfeld bleiben die leuchtendsten Gold- und Türkistöne für Kristall und aktives Ziel reserviert.

| Rolle | Grundfarbe | Wiedererkennbares Merkmal |
|---|---|---|
| Konturen und tiefste Schatten | Indigo `#27233F` | Einheitliche Umrisse |
| Spitzlichter | Elfenbein `#FFF2CF` | Lichtkante oben links |
| Spielfigur | Koralle `#F57779` | Mähne, Schal oder anderes sichtbares Detail |
| Sammelobjekt | Gold `#FFD45A` | Funkelnde Raute |
| Aktives Portal | Türkis `#54E3D0` | Leuchtende Öffnung mit Pfeil |

Jede Welt ergänzt eine eigene Reihe aus Schatten, Mittelton und Licht. Für den Zauberwald schlagen wir `#205564`, `#429472`, `#A5D96E` vor, für die Raumstation `#514873`, `#9186C2`, `#D8CEF1`. Ein späterer Wüstenhafen könnte rostrote Dächer und sandfarbene Wege bekommen. Der Kristall behält dort seine goldene Raute und hebt sich durch einen dunklen Rand vom Sand ab.

**Sichtprüfung einer neuen Welt.** Dieselbe Karte in jeder Welt in Originalgröße und in Graustufen prüfen. Blickrichtung, Kristall, Hindernis und beide Portalzustände müssen anhand der Form erkennbar bleiben.

## 08 · Austauschformat für Level

**D01 · Datei.** Ein Level ist ein UTF-8-JSON-Objekt, maximal 64 KiB. Der Vorschlag für Version 1 enthält genau die folgenden Felder. Die Karte „Treppenlicht“ ist ein eigenes Beispiel für das gemeinsame Review.

```json
{
  "version": 1,
  "id": "treppenlicht",
  "title": "Treppenlicht",
  "grid": ["##.###", "#....<", "####..", "##.*..", "##G*.."],
  "practiceBudget": 16,
  "challengeBudget": 7,
  "functionSlots": 4,
  "uniqueness": "budget",
  "requireFunction": true
}
```

**Treppenlicht am Tisch durchspielen.** Die Figur startet rechts oben auf dem Pfeil und blickt nach Westen. Für eine Stufe dreht sie sich nach links, geht vor, dreht sich nach rechts und geht wieder vor. So kommt sie jeweils ein Feld nach unten und eines nach links.

```text
        x   0  1  2  3  4  5
    y
    0       #  #  .  #  #  #
    1       #  .  .  .  .  <
    2       #  #  #  #  .  .
    3       #  #  .  *  .  .
    4       #  #  G  *  .  .
```

| Zeitpunkt | Durchlaufene Felder (x, y) | Blick | Kristalle |
|---|---|---|---|
| Start | (5, 1) | West | 0 von 2 |
| Nach dem ersten A | (5, 2) → (4, 2) | West | 0 von 2 |
| Nach dem zweiten A | (4, 3) → (3, 3) | West | 1 von 2 |
| Nach dem dritten A | (3, 4) → (2, 4) | West | 2 von 2, im Portal |

Im Übungsmodus passt die ausgeschriebene Folge `LFRF LFRF LFRF` in 16 Plätze. Beim Knobeln passt `AAA` mit `A = LFRF` in sieben Plätze. Diese Vorführung zeigt eine Lösung. Die Eindeutigkeit muss der Prüfer gesondert nachweisen.

**D02 · Raster.** Die erste Zeichenkette ist die oberste Zeile. Ursprung links oben, x nach rechts, y nach unten, Zählung ab null. Ein Zeichen pro Feld, gleiche Zeilenlängen, jeweils 1 bis 16 Spalten und Zeilen. Punkt bedeutet Boden, `#` Wand, `*` Kristall, `G` Portal. Genau eines von `^`, `>`, `v`, `<` markiert Start und Blickrichtung. Weitere Zeichen sind unzulässig.

**D03 · Grenzen.** `id` enthält 1 bis 64 Kleinbuchstaben a–z, Ziffern oder Bindestriche. Titel sind reiner Text mit 1 bis 80 Zeichen nach Entfernen äußerer Leerzeichen. Budgets sind ganzzahlig. Üben erlaubt 1 bis 64 Plätze. Knobeln erlaubt 1 bis 24 Plätze, höchstens so viele wie Üben, oder `null` für keinen Knobelmodus. `functionSlots` von 0 bis 6 gilt in beiden Modi. Null deaktiviert A.

**D04 · Prüfauftrag.** `uniqueness` ist `none`, `optimal` oder `budget`. Die Vorgabe gilt für den Knobelmodus. Ohne diesen sind nur `none` und `requireFunction: false` zulässig. `requireFunction: true` verlangt mindestens einen Funktionsplatz und eine Aufgabe, die im Knobelmodus ohne A unmöglich ist. Der Aufruf wird nicht künstlich erzwungen.

**D05 · Import.** Unbekannte Versionen, doppelte Schlüssel, fehlende oder zusätzliche Felder und Grenzverletzungen führen zu verständlichen Fehlermeldungen. Bei gleicher ID und anderem Inhalt wird eine Kopie mit neuer ID angeboten. Datei und Fortschritt werden nie still überschrieben. Lösungen, Prüfnachweise, Skin und Spielstand gehören nicht in die Leveldatei.

## 09 · Was der Prüfer nachweisen muss

**V01 · Formale Spielbarkeit.** Eine Karte ist strukturell gültig, wenn sie D01 bis D04 und S01 erfüllt. Vom Start müssen Portal und alle Kristalle auf begehbaren, horizontal oder vertikal benachbarten Feldern erreichbar sein. Eine Flutfüllung prüft das unabhängig vom Befehlsbudget. Abgetrennte leere Bodenflächen sind eine Warnung. Unerreichbare Ziele sind ein Fehler.

**V02 · Lösbarkeit.** Eine Lösung besteht aus dem geordneten Paar Hauptreihe und Definition A. Fehlt A, ist ihre Definition leer. Das Programm erfüllt P01 bis P03 und erreicht genau nach seiner letzten Aktion den Erfolg S05. Der Prüfer muss eine konkrete Lösung liefern, die sich mit den Regeln des Spielers nachspielen lässt. Für den Übungsmodus muss er zusätzlich eine Lösung nur aus Grundbefehlen innerhalb des Übungsbudgets finden.

**V03 · Drei verschiedene Vergleiche.**

| Vergleich | Was gilt als gleich? | Zweck |
|---|---|---|
| Programm | Beide Reihen sind Zeichen für Zeichen identisch. | Maßgeblich für die Freigabe. |
| Aktionen | Nach Ausschreiben aller A-Aufrufe steht dieselbe Folge aus F, L und R. | Zeigt unterschiedliche Schreibweisen derselben Bewegung. |
| Weg | Dieselben besuchten Koordinaten in derselben Reihenfolge, inklusive Start und Wiederbesuchen, ohne Drehungen. | Zeigt alternative Routen. |

Die Auswertung von Aktionen und Wegen bezieht sich jeweils auf dieselbe untersuchte Programmmenge. Ein optimales Programm minimiert belegte Plätze. Es muss weder den kürzesten Weg noch die wenigsten ausgeführten Schritte haben.

**V04 · Eindeutigkeit.** Für Budget B sei S die Menge aller zulässigen erfolgreichen Programme mit Kosten höchstens B. Bei leerem S ist das Level unlösbar. Sonst sei m die kleinste vorkommende Kostenzahl.

- **none** erfordert mindestens eine Lösung. Weitere sind willkommen.
- **optimal** erfordert genau ein Programm aus S mit Kosten m. Längere Lösungen sind erlaubt.
- **budget** erfordert genau ein Programm in ganz S. Das ist die strengste Einstellung.

**V05 · Gegenbeispiel.** Auf `<G` mit drei Plätzen und deaktiviertem A gewinnen `LLF` und `RRF`. Der Weg ist identisch, beide Programme sind optimal. Der Prüfer meldet „zwei oder mehr“, auch wenn beide am Ziel gleich aussehen.

## 10 · Suche, Nachweis und Grenzen

**V06 · Grundbefehle.** Ohne A sucht der Prüfer in Schichten nach der Zahl ausgeführter Befehle. Ein Zustand enthält Position, Richtung und die noch fehlenden Kristalle. Ein erfolgreicher Zustand hat keine Nachfolger. Kollisionen entfallen. Für die Eindeutigkeit müssen unterschiedliche Befehlsfolgen, die denselben Zustand erreichen, mitgezählt werden. Pro Schicht und Vergleich genügt die Unterscheidung zwischen null, einem und mindestens zwei verschiedenen Ergebnissen. Repräsentanten für unterschiedliche Wege müssen unabhängig von den Programmbeispielen erhalten bleiben. Die Prüfung des ganzen Budgets berücksichtigt auch längere Ankünfte und Drehungen, die sich wieder aufheben.

**V07 · Mit A.** Die Referenzsuche prüft steigende Gesamtkosten. Für jede erlaubte Länge von A betrachtet sie alle Wörter aus F, L und R und alle dazu passenden Hauptreihen aus F, L, R und A. Die leere Definition schließt Aufrufe aus. Nichtleere Definitionen müssen aufgerufen werden. Ein Aufruf wird mit denselben Einzelschritten wie im Spieler ausgewertet. Kollisionen und vorzeitige Zielankünfte mit Restbefehlen beenden den jeweiligen Zweig. Kein Teilprogramm darf sich selbst aufrufen. Damit ist der Suchraum endlich.

**V08 · Wann ist ein Ergebnis belastbar?**

- Ein gültiger nachgespielter Zeuge belegt Lösbarkeit. Zwei verschiedene Zeugen belegen Mehrdeutigkeit in ihrer jeweiligen Menge.
- Optimalität erfordert den Ausschluss aller geringeren Kosten. Optimale Eindeutigkeit erfordert zusätzlich den Ausschluss einer zweiten Lösung bei denselben Kosten.
- Eindeutigkeit im Budget oder Unlösbarkeit erfordert eine vollständige Suche im jeweiligen Bereich oder einen gleichwertigen mathematischen Nachweis.
- Ein abgebrochener oder erschöpfter Lauf liefert für offene Fragen **ungeklärt**. Bereits bewiesene Teilergebnisse bleiben sichtbar. Ein ungeklärtes Pflichtkriterium verhindert die Freigabe.

**V09 · Bericht.** Pro Modus stehen Regelversion, Prüferkennung, Fingerabdruck der geprüften Leveldaten, untersuchte Grenzen, Suchaufwand, Abschlussgrund, minimale Kosten soweit bekannt und bis zu zwei verschiedene Zeugen je Vergleich zur Verfügung. Beim Vergleich von Wegen werden die dazugehörigen Programme mitgeführt. Ein gespeicherter Bericht dient der Wiederholung und Diagnose. Ein Import vertraut ihm nicht.

**V10 · Suchgrenze.** Vorgeschlagen sind zunächst eine Million untersuchte Suchknoten pro Auftrag und ein sichtbarer Abbruchknopf. Die Werkstatt kann die Grenze ausdrücklich erhöhen. Ein Lauf im Hintergrund darf Eingaben nicht blockieren. Für die Freigabe zählt die Vollständigkeit des Nachweises, unabhängig von der Rechenzeit.

## 11 · Rätselgenerator

**G01 · Bedienelemente.** Schnellstart über „Einfach“, „Umwege“ oder „Muster“. Unter „Anpassen“ stehen Größe, Anzahl Kristalle, gewünschte Mindestzahl an Drehungen, Knobelbudget, Funktionsgröße, Eindeutigkeit und ein optionaler Startwert bereit. Der Startwert ist eine ganze Zahl von 0 bis 4294967295. Ohne Vorgabe erzeugt die App einen und zeigt ihn zum Teilen an.

| Vorgabe | Karte | Kristalle | Knobelplätze | Ziel |
|---|---|---|---|---|
| Einfach | 5 × 4 | 1 | 4–7 | Mindestens eine Drehung, A aus, optimal eindeutig |
| Umwege | 6 × 5 | 2 | 7–12 | Mindestens drei Drehungen, A aus, optimal eindeutig |
| Muster | 6 × 5 | 2 | 6–8 | A mit vier Plätzen nötig, im Budget eindeutig |

**G02 · Erzeugen.** Der Generator wählt zunächst eine lösbare Route oder ein wiederholtes Befehlsmuster, platziert die Figur, Kristalle und das Portal und ergänzt Hindernisse sowie alternative Wege. Die Zielroute ist nur ein Vorschlag. Der unabhängige Prüfer sucht auch nach Abkürzungen und alternativen Programmen. Die gewählte Schwierigkeit bezieht sich auf nachgewiesene Lösungen.

**G03 · Auswählen.** Akzeptiert werden nur Kandidaten mit bestandenen Pflichtprüfungen, zusammenhängendem Boden, mindestens einer Richtungsänderung und mindestens drei verschiedenen betretenen Feldern. Im Profil „Muster“ muss die optimale Lösung A mindestens zweimal verwenden und Plätze sparen. Die Drehvorgabe gilt für jede kürzeste Programmlösung. Für die Profile gelten die angegebenen Kostenbereiche für das kürzeste Programm. Das Knobelbudget entspricht dort diesen Mindestkosten. Im Übungsmodus gibt es bis zu acht zusätzliche Plätze über der kürzesten Lösung ohne A, maximal 64. Von mehreren Kandidaten bevorzugt die Auswahl neue Wege und verschiedene Sammelreihenfolgen. Rotierte oder gespiegelte Duplikate der letzten 20 erzeugten Karten werden verworfen. Ein Prüfergebnis ersetzt keine pädagogische Erprobung.

**G04 · Wiederholbarkeit.** Gleiche Generatorversion, Parameter, Startwert und Ausschlussliste ergeben dasselbe Ergebnis. Die Ausschlussliste ist in einem expliziten Wiederholungsmodus leer. Zur exakten Weitergabe dient die Leveldatei. Pro Auftrag höchstens 500 Kandidaten. Vorschläge mit widersprüchlichen Parametern, etwa mehr Kristallen als freien Feldern, werden vor der Suche mit Begründung abgewiesen. Bei Abbruch oder ausbleibendem Treffer folgt eine Meldung mit konkreten Optionen wie „Mehr Plätze erlauben“. Kein stilles Lockern der Regeln.

**G05 · Ergebnis.** Angeboten werden Spielen, Speichern, Bearbeiten und Neu erzeugen. Das Spielergebnis verrät keine Lösung. In der Werkstatt ist der Prüfbericht einsehbar.

## 12 · Browser-Architektur und Betrieb

**T01 · Stack-Vorschlag.** Eine statisch auslieferbare Browser-App mit TypeScript, [Vite](https://vite.dev/guide/) und [React](https://react.dev/learn/extracting-state-logic-into-a-reducer). React verwaltet Menüs, Programmreihen und Editorwerkzeuge. Canvas 2D zeichnet das Raster mit [scharfen Pixelkanten](https://developer.mozilla.org/en-US/docs/Games/Techniques/Crisp_pixel_art_look). Programm und Werkzeuge bleiben zugängliche HTML-Bedienelemente. Die kleinen Raster und die rundenweise Darstellung kommen ohne Physiksystem aus.

| Baustein | Verantwortung | Darf nicht entscheiden über |
|---|---|---|
| Regelkern | Level lesen, Programme prüfen, einen Befehl ausführen, Zustände und Ereignisse liefern | Animation, Ton und Dateizugriff |
| Spieler | Eingabe, Start, Pause, Tempo, Hilfen und Fortschritt | Eigene Varianten der Spielregeln |
| Werkstatt | Entwürfe, Werkzeuge, Änderungshistorie, Aufruf des Spielers und Prüfers | Abweichende Regeln beim Testen |
| Darstellung | Zustände in Kacheln, Figur, Ton und Textansicht übersetzen | Kollisionen und Gewinn |
| Prüfer | Gültigkeit, Suchraum, Lösungszeugen und Eindeutigkeit | Auswahl des Motivs |
| Generator | Vorschläge erstellen, Prüfer aufrufen, Kandidaten auswählen | Eigene Freigabe ohne Prüfung |

**T02 · Datenfluss.** Beim Start erhält der Regelkern eine unveränderliche Kopie der Karte und des Programms. Er liefert pro Einzelbefehl den Folgezustand und Ereignisse wie „Kristall eingesammelt“. Animationen folgen diesen Ereignissen. Spieler und Werkstatt verwenden dieselbe Darstellung. Der Prüfer nutzt denselben Regelkern unabhängig von der Bildrate.

**T03 · Hintergrundarbeit.** Suche und Generator laufen in einem [Web Worker](https://developer.mozilla.org/de/docs/Web/API/Web_Workers_API). Jeder Auftrag trägt eine Kennung und die Fassung der Eingabe. Fortschritt und Abbruch bleiben vom Hauptfenster aus zugänglich. Ein Wechsel des Skins löst keine neue Suche aus.

**T04 · Qualitätssicherung.** Vorgesehen sind [JSON Schema 2020-12](https://json-schema.org/draft/2020-12) für den Dateiaufbau mit ergänzender semantischer Prüfung, Vitest für Regelkern und Suche sowie Playwright für Browserabläufe. Kleine Suchräume werden zusätzlich mit einer unabhängig formulierten vollständigen Aufzählung verglichen.

## 13 · Speicherung, Plattformen und Projektgrenzen

**T05 · Lokale Daten.** [IndexedDB](https://developer.mozilla.org/de/docs/Web/API/IndexedDB_API) hält lokale Karten, Entwürfe, Einstellungen und Fortschritt. Der Schlüssel für Fortschritt enthält Level-ID, Regelfassung, spielrelevanten Karteninhalt und Modus. Umbenennen oder Skinwechsel lässt ihn bestehen. Änderungen an Raster oder Regeln ergeben einen eigenen Fortschritt. Laufende Programme werden nach einem Neuladen im Bearbeitungszustand ab Start geöffnet.

**T06 · Zuverlässigkeit.** Nach Änderungen wird binnen einer Sekunde lokal gespeichert. Die Werkstatt zeigt „Speichert“, „Gespeichert“ oder „Speichern fehlgeschlagen“. Ist Speicher gesperrt oder voll, bleiben die Daten bis zum Schließen im Arbeitsspeicher. Eine Warnung bietet eine lokale Sicherung an. Löschen eigener Level und Zurücksetzen des Fortschritts erfordern eine Bestätigung. Leveldateien transportieren nur spielbare Aufgaben. Für unfertige Arbeit gibt es eine getrennte, als Entwurf gekennzeichnete Sicherung mit Wiederherstellung in der Werkstatt.

**T07 · Offline und Datenschutz.** Nach erfolgreichem vollständigem Erstladen über HTTPS hält ein [Service Worker](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation) die App, alle mitgelieferten Welten und die Kampagne lokal bereit. Offline funktionieren auch Generator, Editor, Import und Export. Updates werden erst nach dem Sichern der Entwürfe aktiviert. Keine Konten, Werbung, Analyse-Tracker, externen Schriften oder automatischen Uploads von Kinder- oder Spieldaten.

**T08 · Zielgeräte.** Aktuelle und jeweils vorige Hauptversion von Chrome, Edge, Firefox und Safari einschließlich iPadOS und Android Chrome. Smartphone im Hochformat ab 360 CSS-Pixel Breite, Tablet und Desktop. Bei großen Karten darf das Raster scrollen, nie die ganze Seite horizontal. Abbruch eines laufenden Prüfvorgangs bestätigt die Oberfläche innerhalb einer Sekunde.

**T09 · Offenheit.** Vorschlag zur Entscheidung vor Veröffentlichung ist MIT für eigenen Code und CC BY 4.0 für selbst erstellte Welten, Dokumentation und Levelsets. Lizenz und Herkunft jeder Fremdkomponente werden gesondert dokumentiert. Diese Empfehlung erteilt noch keine Lizenz. Eigene Exporte der Spielenden erhalten keine automatische Veröffentlichung oder Lizenzzuweisung.

**Für später vorgemerkt.** Schleifen, Bedingungen, mehrere Roboter, bewegliche Hindernisse, öffentliche Levelgalerie, Cloud-Synchronisierung und importierbare Grafikpakete sind außerhalb des vorgeschlagenen ersten Releases.

## 14 · Abnahmebeispiele und Review

Die folgenden Beispiele sind **erwartetes Verhalten**. Sie sind keine Ergebnisse einer bereits abgenommenen Implementierung. Sofern nicht angegeben, ist A deaktiviert. Bei einzeiligen Karten bezeichnet jedes Zeichen ein Feld.

| ID | Eingabe oder Handlung | Erwartung |
|---|---|---|
| A01 | `>G`, Budget 1 | Nur F löst. Beide Eindeutigkeitskriterien sind erfüllt. |
| A02 | `>G`, Budget 3 | F ist optimal eindeutig. LRF und RLF sind weitere Lösungen im Budget. |
| A03 | `<G`, Budget 3 | LLF und RRF sind optimal. Zwei Programme, zwei Aktionsfolgen, ein Weg. |
| A04 | `>#G` | Portal nicht erreichbar. Strukturelle Prüfung weist die Karte zurück. |
| A05 | `>.G`, Knobelbudget 1 | Erreichbar, aber zu wenig Platz. FF braucht zwei Plätze. |
| A06 | `>G*`, Budget 5 | F reicht nicht. FFLLF holt den Kristall und kehrt zurück. |
| A07 | `>G`, Programm FL | Portal zu früh erreicht. Überzählige Karte L markieren. |
| A08 | `>.....G`, Budget 5, A bis 3 | Hauptreihe AAA mit A = FF und AA mit A = FFF sind optimal. Beide ergeben sechs Vorwärtsschritte. |
| A09 | Treppenlicht aus Abschnitt 08 | AAA mit A = LFRF sammelt beide Kristalle. Zwölf Einzelbefehle kosten sieben Plätze. |
| A10 | Prüfung vor dem ersten Nachweis abbrechen | Ergebnis ungeklärt, kein Export als geprüftes Level. |
| A11 | Während der Prüfung Wand setzen, rückgängig machen, erneut prüfen | Nur das Ergebnis der zuletzt angeforderten Fassung zählt. |
| A12 | Treppenlicht nach Schritt fünf auf Einhorn umstellen | Position, Richtung, Aufrufstelle und Sammelstand bleiben bestehen. Weiter führt zum identischen Ziel. |
| A13 | Exportieren, neu importieren, erneut prüfen | Gleiche Karte und Regeln, gleiche Lösungsmengen. |
| A14 | Offline neu laden und ein Rätsel erzeugen | Spielen, Prüfen, Speichern und Wiederöffnen ohne Netzwerk möglich. |

**Abnahme des ersten Releases.** Alle 16 Kampagnenkarten und mindestens acht Knobelvarianten bestehen ihre Prüfaufträge. Die Fälle A01 bis A14 laufen in den jeweils relevanten Zielbrowsern. Jeder Generatorvorschlag aus einer festen Stichprobe von 100 Startwerten je Profil wird nachgespielt und nachgeprüft. Als vorgeschlagene Mindestquote müssen je Profil 95 der 100 Aufträge mit den Standardparametern eine gültige Aufgabe liefern. Fehlende Treffer werden getrennt von ungültigen Ausgaben gezählt. Kein ungeprüftes Rätsel wird als bestanden angezeigt.

**Gemeinsames Review.** Zuerst klären wir R1 bis R6, die Regel für übrige Befehle in S05 und das Beispiel Treppenlicht. Danach lassen sich Umfang, Technik und Lizenz festlegen. Erst auf Basis dieses Reviews beginnt die Umsetzung.
