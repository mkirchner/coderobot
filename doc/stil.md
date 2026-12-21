# Roboter auf Kurs · Stilreferenz

Die Browseraufnahmen zeigen den [Startbildschirm](bilder/start.png), die [Einstellungen](bilder/einstellungen.png), das Spiel in allen drei Welten und die [Erfolgstafel](bilder/erfolg.png). Die [Spielspezifikation](spielspec.md#04--was-die-spielenden-sehen) beschreibt die Bedienung. Die historischen Entwürfe sind am Ende getrennt aufgeführt.

![Level 16 im Zauberwald. Zwei Aufrufe von Funktion 1 liegen im Hauptprogramm. Der goldene Cursor steht auf Register 03.](bilder/spiel-cursor.png)

## 1 · Bildsprache

Die Welt erinnert an die farbenfrohen koreanischen Online-Rollenspiele der frühen 2000er. Der kleine Roboter trägt einen korallroten Schal, hat einen übergroßen Kopf und zwei helle Augen hinter einem dunklen Visier. Klare Silhouetten, gestufte Kanten und Licht von links oben machen Spielobjekte auch in der verkleinerten Levelvorschau erkennbar. Ein paar Blüten, Antennen und Lichtpunkte an den Rändern reichen aus. Freie Laufwege bleiben ruhig.

- **Tiefe.** Jede Höhenstufe misst 0,52 Feldbreiten, der Sockel rund 0,6 Feldbreiten. Die orthografische Kamera blickt in den vier Rastpositionen im Winkel von 45° zum Raster und mit rund 35,264° Neigung auf die Insel. Die Vorschau zeigt die Startansicht mit engerem Ausschnitt. Im Spiel drehen horizontales Ziehen oder Q und E die Welt bei festem Maßstab. Der Kompass stellt die Startansicht wieder her. Wenn ein Block die Sicht etwa auf den Roboter verdeckt, lässt ein feines Punktraster die Figur durchscheinen.
- **Ziel.** Torbogen und Haustür stehen quer zum Weg. Ihre Positionen auf dem Raster bleiben bei Drehung der Kamera und Aktivierung des Ziels gleich. Bei mehreren Zugängen gilt W02 der [Spielspezifikation](spielspec.md#07--pixelwelten-und-darstellung).
- **Hintergrund.** Jede Welt hat eine eigene Kulisse mit 720 × 444 Bildpunkten. Bei 1440 × 888 füllt sie in doppelter Größe den Bildschirm. Ein dezentes unbewegtes Raster und abgedunkelte Ecken erinnern an einen Röhrenmonitor. Figur, Spielfelder, Schrift und Tasten behalten klare Konturen.
- **Kanten.** Pixelgrafiken und Symbole behalten beim Skalieren harte Kanten. Kleine Ecken in zwei bis drei Pixelstufen abschneiden. Oben sitzt eine helle Lichtkante, unten ein dunkler Absatz. Tasten wirken greifbar. Eingelegte Kacheln sind flach und sitzen innerhalb der Registerfassung.

**Zauberwald und [Raumstation](bilder/raumstation.png).** Im Wald führen sandfarbene Wege zwischen blühenden Hecken und Bäumen hindurch. Auf der Raumstation liegen helle Metallplatten zwischen Technikblöcken und Antennen. In beiden Welten schweben goldene Kristalle über dem Weg. Nach dem letzten Kristall leuchtet das Portal türkis. Ein heller Pfeil ersetzt die Raute.

**Robo-Santa.** Am weißen Saum der roten Mütze steckt ein kleiner Stechpalmenzweig. Die Spitze über dem Visier zeigt die Blickrichtung. Am Rücken sitzt ein zugebundener Sack. Auf den Hecken liegt der Schnee in seitlich versetzten Wehen. Grüne Blätter und rote Beeren schauen hervor. Der hellblaue Weg bleibt frei.

Über der Holztür hängt auf beiden Seiten ein grüner Mistelzweig mit weißen Beeren und roter Schleife. Helle Scheiben und ein Pfeil zeigen, wann die Tür aktiv ist. In Level 01 leuchtet das Fenster von Anfang an. Nur die Geschenke auf dem Weg zählen für die Anzeige. Das Päckchen am Sack gehört zur Figur.

![Robo-Santa in Level 33. Hinter der Zugbrücke liegt ein Geschenk vor der Haustür mit dem Mistelzweig.](bilder/robo-santa.png)

**Zugbrücken und Hebel.** In allen drei Welten liegen hölzerne Planken quer zur Laufrichtung. Beim Hochklappen öffnet sich unter der Brücke eine Lücke. Jeder Hebel hat einen roten Griff auf einem Metallsockel. Alle Griffe starten in derselben Neigung, auch wenn manche Brücken schon unten sind. Beim Betreten kippt der Griff zur anderen Seite, dann bewegt sich die Brücke. Jede Brücke hat dieselbe gelb-schwarze Kante. Weder Nummern noch Farbpaare oder Verbindungslinien verraten die Zuordnung.

![Level 33 im Zauberwald. Vor dem Roboter steht ein roter Hebel. Die hochgezogene Brücke sperrt den Weg zum Kristall.](bilder/bridge.png)

## 2 · Aufbau der Standardansicht

Die Maße beziehen sich auf die Aufnahme von Level 16 bei 1440 × 888 CSS-Pixeln. Der Ursprung liegt oben links. Alle Maße sind gerundet. Das [Pult](../src/pult/pult.css) passt sich der verfügbaren Breite und Höhe an.

| Bereich | Referenzmaß in Pixeln | Verhalten |
|---|---|---|
| Befehlsleiste | x 20, y 29, 494 × 124 | Fest. Sechs Tasten à 65 × 79 mit 10 Pixeln Abstand. Ohne Funktion fünf breitere Tasten. |
| Registerliste | x 12, y 169, 512 × 606 | Nur dieser Teil des Pults scrollt. Cursor, Tastaturfokus oder laufender Befehl holen die zugehörige Zeile ins Bild. |
| Hauptprogramm | x 28, y 202, 478 × 326 | Hier drei Reihen mit je vier Plätzen. Jedes Register misst 98 × 80, Abstand 12 horizontal und 14 vertikal. Zähler oben rechts. |
| Funktion 1 | x 28, y 582, 478 × 144 | Hier vier Plätze. Nummer links und Zähler rechts unterbrechen den oberen Rahmen. |
| Steuerleiste | x 20, y 786, 494 × 102 | Bündig unten. Vier gleich große Tasten à 107 × 76. Reihenfolge Start, Schritt, Stop, Reset. |
| Spielfeld | rechts vom Pult | Die Karte bleibt beim Drehen zwischen Kopfleiste und Kompass sichtbar. |
| Kopfleiste und Kompass | Tafeln ab y 32, Höhe 69. Kompasszentrum bei x 1360, y 808 | Links führt die Levelnummer mit Raster zur Auswahl. Rechts folgen Sammelstand, Lupe mit Haken, Fragezeichen, Zahnrad und Avatar. Der Kompass sitzt rechts unten. |

Die Befehlsleiste beginnt mit „Vor“, „Sprung“, „Links“, „Rechts“ und „Wende um 180°“. In Leveln mit Funktion folgt die Taste `{}`. Der Pfeilschaft ist drei Symbolpixel breit. Die gefüllte Spitze berührt den Schaft. Der U-Pfeil ist unten offen und zeigt rechts nach unten. Reset bildet einen fast geschlossenen Kreis. Die [Befehlssymbole](../src/pult/Glyph.tsx) entstehen auf einem kleinen Raster und erscheinen in der oberen Leiste der Referenz dreifach vergrößert.

In den [40 Leveln](../src/menus/levels.ts) stehen im Hauptprogramm 4 bis 12 Plätze zur Verfügung. Ab Level 14 kommt in ausgewählten Aufgaben eine Funktion mit 3 bis 5 Plätzen hinzu. Nach vier Plätzen beginnt eine neue Zeile. So steht in Level 40 der fünfte Platz von Funktion 1 allein in der zweiten Zeile.

## 3 · Farben und Schrift

| Verwendung | Grundfarbe | Zeichen oder Kante |
|---|---|---|
| Feste Leisten, Dialoge und Hinweise im Spielfeld | Braun `#5F4756` | Gold `#DFA96E`, Licht `#FFE6AD`, vier Nieten |
| Registerkasten | Nachtviolett `#252441` | Rahmen `#827BB2`, bei Funktionen `#B699FB` |
| Freier Platz | `#1A1B37` | Nummer `#9C9AC4` |
| Befehlstasten, Reset und Funktionswahl | Creme `#FFEDCB` | Symbol `#302843`, Schatten `#C59268`, Licht `#FFFBE1` |
| Eingelegte Kachel | Lavendel `#BDA9EF` | Symbol `#2F254D`, Licht `#DCD0FF` |
| Start, Schritt, Stop | Grün `#6FE2A1`, Blau `#8DD0FC`, Rot `#FF817F` | Dunkelviolett `#302843` |
| Menütaste und Tafel | Pflaume `#43375F` | Haupttext `#FFF4D8`, Lichtkante `#746695` |
| Cursor und Auswahl | Gold `#FFD45A` | Dunkle Fuge zum Inhalt. Aktuelle Auswahl zusätzlich mit Haken oder heller Fläche. |
| Erläuterung im Menü | Kasten `#252441` | Hellviolett `#CDC6ED` |

**Schrift.** Bedien- und Lesetexte einschließlich der Register, Zähler und Tooltips verwenden die lokal mitgelieferte Pixelschrift Jersey 10. Das Titellogo, „Geschafft!“, die Ziffern der Erfolgstafel und die Befehlssymbole behalten ihre handgesetzten Pixel. Bei 1440 × 888 und einer Grundschrift von 16 px messen die Schriftgrade für Tooltips und Belegungszähler 24 und 26 px, für Hilfetexte und Register 28 und 30 px, für Kapitel rund 33 px, für Levelnummern rund 42 px und für „Einstellungen“ rund 43 px. Bei 360 × 740 ist der Fließtext der Hilfe 24 px groß. Die Abnahmeziele aus U05 sind mindestens 4,5 zu 1 Textkontrast und 44 × 44 CSS-Pixel pro Bedienziel.

## 4 · Zustände im Pult

| Zustand | Sichtbare Rückmeldung |
|---|---|
| Eingabe | Drei dunkle Punkte am unteren Rand kennzeichnen die cremefarbenen Befehlstasten. Ein Tipp setzt eine Kachel am goldenen Cursor. Er rückt zum nächsten Platz. Nach dem letzten Platz im Kasten trägt der Zähler die goldene Markierung. |
| Ersetzen | Ein Tipp auf eine belegte Kachel setzt den Cursor darauf. Das Symbol bleibt lesbar. Beim Ersetzen bleibt der Zähler gleich. Wählt man einen freien Platz hinter einer Lücke, springt der Cursor zum ersten freien Register. |
| Bearbeiten | Sobald ein Programm oder eine Bearbeitungshistorie vorliegt, erscheinen oben links am Hauptprogramm „Rückgängig“, „Wiederholen“, „Kachel löschen“ und „Alles löschen“. Inaktive Symbole sind blasser. Mit gedrückter Umschalttaste fügt man über die Befehlsleiste eine Kachel ein oder verschiebt die gewählte Kachel durch Antippen eines Zielplatzes. |
| Tastaturfokus | Eine hellblaue Kontur kennzeichnet den Fokus im Pult. Die Pfeiltasten bewegen ihn unabhängig vom goldenen Cursor. Eingabe oder Leertaste bestätigt die Wahl. Bei Fokus oder unter dem Mauszeiger erscheint der Name des Befehls als Tooltip. |
| Funktionswahl | `{}` öffnet am Ziel im Hauptprogramm einen braunen Kasten mit Goldrand, vier Nieten und einer Spitze zum Register. Die cremefarbene Taste `{1}` misst in der Standardansicht 107 × 76 Pixel und hat den Fokus. Erst nach der Bestätigung liegt der Aufruf als lavendelfarbene Kachel im Register. Ein Tipp außerhalb oder Escape bricht ab. |
| Unvollständige Funktion | Ein Ausrufezeichen am Funktionskasten zeigt, dass Inhalt oder Aufruf fehlt. Auch der Aufruf einer leeren Funktion trägt ein Ausrufezeichen. „Start“ und „Schritt“ erklären beim Antippen den Fehler. |
| Lauf | Ein mintgrüner Rand mit Pfeil kennzeichnet den aktiven Grundbefehl. In einer Funktion bleibt auch die Aufrufstelle markiert. Während der Bewegung ist die Eingabe gesperrt. Nach „Schritt“ oder „Stop“ bleibt die Markierung stehen. „Reset“ setzt den Versuch zurück und erhält die Kacheln. |
| Fehler | Die Markierung des Befehls wird rot. Bei einer Kollision sind zusätzlich die Feldkante und, falls vorhanden, das Feld davor markiert. Unter der Karte erscheint die Ursache. „Prüfe Schritt …“ führt direkt zur betroffenen Kachel. |

## 5 · Menüs und Dialoge

**[Startbildschirm](bilder/start.png).** Neben dem Logo mit Roboterkopf stehen rechts Fragezeichen, Zahnrad und Avatar. Der Avatar zeigt das Bild des aktiven Profils und trägt dessen Namen für Screenreader. Links beginnt die Liste mit „Erste Schritte“. Jedes der zehn Kapitel hat eine Überschrift und vier Nummerntasten. Ein goldener Pfeil am unteren Rand weist auf weitere Kapitel hin. Die gewählte Nummer steht auf Creme mit goldenem Rahmen. Der grüne Haken oben rechts auf jeder gelösten Aufgabe bleibt auch bei Auswahl sichtbar.

Rechts steht über der Vorschau die Levelnummer mit der Gesamtzahl der Kristalle oder Geschenke. Darunter liegt die grüne Taste „Losspielen“. Bei einem gespeicherten Entwurf heißt sie „Weiterspielen“. Beim Scrollen der Kapitel bleiben Vorschau und Spieltaste an ihrem Platz.

**[Einstellungen](bilder/einstellungen.png).** Das Zahnrad öffnet die Einstellungen. Der Avatar öffnet dieselbe Ansicht und setzt den Fokus auf die Profiltaste. Die Profiltaste öffnet die Liste per Tipp oder Tastatur. Dabei wechselt die Taste von Lavendel zu Creme und ihr Pfeil dreht sich nach oben. Jede Zeile zeigt Avatar und Namen zusammen. Ein grüner Haken bleibt bis zur Bestätigung beim aktiven Profil. Die mit Maus oder Pfeiltasten markierte Zeile leuchtet lavendelfarben auf. Lange Namen erscheinen in der geschlossenen Taste gekürzt und brechen in der Liste um. Bei vielen Profilen scrollt die Liste. Escape schließt zuerst die Liste.

„+ Neu“ öffnet ein Namensfeld mit grüner Taste „Anlegen“. „Löschen“ und „Zurücksetzen“ öffnen jeweils eine Rückfrage mit dem Profilnamen und einer roten Bestätigungstaste. Beim letzten Profil ist „Löschen“ grau und inaktiv. In der Galerie mit acht Pixelbildern markiert ein goldener Rahmen den gewählten Avatar.

Darunter zeigt links jede Welt eine kleine Insel mit Kristall oder Geschenk. Rechts stehen die beiden Roboter-Skins in gleicher Größe und Pose auf identischen Sockeln. Die ausgewählte Karte jeder Gruppe trägt einen goldenen Rahmen, einen Haken und ein cremefarbenes Namensfeld. Darunter liegen „Langsam“, „Mittel“ und „Schnell“ sowie der Tonschalter. Die gewählte Tempostufe ist cremefarben und mit einem Haken markiert. Der Schalter zeigt „An“ mit Knopf rechts oder „Aus“ mit Knopf links.

**Quellcode und Lizenzen.** Die Taste unter den Einstellungen öffnet einen Dialog mit Links zum Quellcode, den [Lizenzen](../README.md#lizenzen) und den Hinweisen zu Drittanbietern.

**Roboter-Skins.** Silber verwendet helles Blaugrau `#E9EDFF` mit kühlen Schatten. Regenbogen trägt auf Helm und Rumpf sechs Farbstreifen in `#FF657E`, `#FF974F`, `#FFDD5B`, `#69E4A0`, `#59BBFF` und `#AB8BFF`. Beide Lackierungen sind in allen drei Welten in Vorschau und Spiel sichtbar. Bei Robo-Santa bedeckt die Mütze die Antenne. Die feste Bildmarke im Logo bleibt gleich.

**Hilfe und Prüfung.** Das Fragezeichen öffnet die Hilfe zur jeweiligen Ansicht. Im Spiel erklärt eine Legende die verfügbaren Symbole. „Blickrichtung zeigen“ markiert das Feld vor dem Roboter oder am Kartenrand die Kante. Die Lupe mit Haken öffnet „Level prüfen“. Erst „Eine Lösung zeigen“ blendet die gefundene Lösung in Reihen mit bis zu vier lavendelfarbenen Kacheln ein. Der eigene Entwurf bleibt erhalten. Beide Dialoge haben ein Schließkreuz oben rechts und lassen sich mit Escape schließen.

**Erfolgstafel.** Auf der braunen Tafel mit gestuftem Goldrand und vier Nieten steht der Roboterkopf zwischen Sternen. „Geschafft!“ erscheint in goldener Pixelschrift. Direkt darunter stehen zwei Zähler mit hellen Pixelziffern auf dunklem Grund. Links folgt auf die Zahl der Kristalle ein goldener Diamant, rechts auf die Zahl der ausgeführten Grundbefehle ein Paar hellblaue Fußspuren. Bei Robo-Santa trägt der Roboterkopf seine Mütze und ein Geschenk ersetzt den Diamanten.

Darunter liegen drei gleich große Symboltasten nebeneinander. Raster und Kreispfeil auf Creme stehen für „Levelauswahl“ und „Noch einmal“, der Rechtspfeil auf Grün für „Weiter“. In Level 40 ist der Rechtspfeil grau und inaktiv. Der Fokus liegt anfangs auf der Überschrift. Tab markiert die Tasten der Reihe nach. Auch unter dem Mauszeiger bleiben nur die Symbole sichtbar. Die Tafel hat kein Schließkreuz. Escape oder ein Tipp daneben schließt sie und lässt den Roboter am Ziel.

![Erfolgstafel in Level 02 mit einem Kristall und vier Schritten.](bilder/erfolg.png)

**Schmale Bildschirme.** Bei 360 × 740 CSS-Pixeln stehen Vorschau und Spieltaste über den Kapiteln. Logo, Fragezeichen, Zahnrad und Avatar bilden eine gemeinsame Zeile. Die Einstellungen zeigen untereinander Profil, Avatar, Spielwelt, Roboter-Skin, Spieltempo und Ton. Die acht Avatare verteilen sich auf zwei Reihen. Die drei Weltkarten bleiben nebeneinander.

Im Hochformat steht die Welt über dem Pult. Auch hier liegen alle Befehlstasten in einer Reihe. Nur die Registerliste scrollt innerhalb des Pults. Bei Platzmangel unter dem Ziel öffnet sich die Funktionswahl darüber. Im kurzen Querformat, etwa bei 568 × 320, steht das Pult links. Bei einer Höhe von höchstens 375 CSS-Pixeln entfällt der Roboterkopf auf der Erfolgstafel.

![Raumstation bei 360 × 740 CSS-Pixeln. In Level 14 ist die Funktionswahl am Platz 02 geöffnet. Der Regenbogenroboter steht rechts oben.](bilder/raumstation.png)

## 6 · Sichtprüfung vor der Freigabe

1. Referenz in Originalgröße vergleichen. Im Pult dürfen sich beim Scrollen nur die Register verschieben. Auch in Graustufen müssen Befehlstasten und belegte Register unterscheidbar sein.
2. Dieselbe Karte in jeder Welt und allen vier Kamerarichtungen ansehen. Start, Blickrichtung, Höhenkante, Sammelobjekt und Ziel müssen erkennbar bleiben. Prüfen, dass Torbogen und Haustür quer zum Weg stehen.
3. Die Hochformataufnahme nachstellen. In der Raumstation mit Skin Regenbogen Level 14 öffnen und einmal E drücken. In Funktion 1 „Sprung“ und „Vor“ setzen. Im Hauptprogramm auf Platz 01 die Funktion aufrufen und auf Platz 02 erneut `{}` öffnen. Die Spitze muss auf das freie Register zeigen. Mit Escape oder einem Tipp daneben abbrechen. Der Zähler bleibt bei 1 / 4.
4. Mit 360 CSS-Pixeln Breite und vergrößertem Text alle Hauptwege erreichen. Prüfen, dass weder Titel noch Schalter überlappen und kein horizontales Seitenscrollen nötig ist.
5. Lesbarkeit ohne Farbe und Ton prüfen. Die Haken, Nummern, Skin-Namen und die Position des Tonschalters müssen den jeweiligen Zustand vermitteln.
6. Im leeren Hauptprogramm von Level 01 dreimal „Vor“ antippen. Der goldene Rand muss von 01 bis 04 wandern. Ein belegtes Feld antippen und prüfen, dass der Rand das Symbol frei lässt.
7. Einen Erfolg in Level 01 und 40 ansehen. Auch im Hochformat müssen die Pixelkonturen scharf und alle drei Tasten sichtbar bleiben. Nur im letzten Level bleibt „Weiter“ inaktiv. Den Zeiger vor dem Öffnen über dem späteren Rechtspfeil parken. Es darf keine Beschriftung erscheinen.
8. Bei 360 CSS-Pixeln Breite bis zum letzten Kapitel scrollen. Level 40 öffnen und zur Auswahl zurückkehren. Die Nummer und ihr goldener Rahmen müssen vollständig sichtbar sein.
9. Die Profilliste mit mehreren Namen öffnen, darunter ein langer Name und zwei gleiche Avatare. Prüfen, ob sich das aktive Profil auch dann erkennen lässt, wenn eine andere Zeile den Fokus hat.
10. Level 37 mit zwei Brücken in der Vorschau ansehen und im Spiel aus allen vier Richtungen prüfen. Mit „Schritt“ ein Hebelfeld betreten. Die geänderte Stellung muss auch ohne Farbe und in der Softwaredarstellung erkennbar sein. Nach „Reset“ müssen die Brücken wieder so stehen wie in der Vorschau.

## Historische Entwürfe

- [Kameravergleich](bilder/blockwelt.png) mit der gewählten isometrischen Ansicht links und einer verworfenen Alternative rechts.
- [Startbildschirm](bilder/start-entwurf.png) mit Modustasten und Gesamtzählern sowie [Einstellungen](bilder/einstellungen-entwurf.png) mit den ursprünglichen vier Gruppen.
- [Pult mit gezogener Kachel](bilder/programm.png) aus der Zeit vor dem goldenen Eingabecursor. Heute setzt man Kacheln per Tipp oder Tastatur.
- [Scrollvergleich](bilder/register-scroll.png) und [Funktionswahl](bilder/funktionswahl.png) mit zwei Funktionen. Das Pult unterstützt bis zu drei Funktionen für entsprechend konfigurierte Level. In der Kampagne gibt es höchstens eine.
