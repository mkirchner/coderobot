# Roboter auf Kurs · Stilreferenz

Die Aufnahmen von Startbildschirm, Einstellungen, den Spielansichten und der [Erfolgstafel](bilder/erfolg.png) stammen aus dem Browser. Für die Bedienung gilt die [Spielspezifikation](spielspec.md#04--was-die-spielenden-sehen). Die übrigen Abbildungen sind Entwürfe. Der [frühere Entwurf der Einstellungen](bilder/einstellungen-entwurf.png) zeigt die ursprünglichen vier Gruppen. Der [frühere Entwurf mit gezogener Kachel](bilder/programm.png) dient nur noch als Maßvorlage.

![Spielansicht mit goldenem Rand am aktuellen Register.](bilder/spiel-cursor.png)

## 1 · Bildsprache

Die Welt erinnert an die farbenfrohen koreanischen Online-Rollenspiele der frühen 2000er. Der kleine Roboter trägt einen korallroten Schal, hat einen übergroßen Kopf und zwei helle Augen hinter einem dunklen Visier. Klare Silhouetten, gestufte Kanten und Licht von links oben machen Spielobjekte auch in der verkleinerten Levelvorschau erkennbar. Ein paar Blüten, Antennen und Lichtpunkte an den Rändern reichen aus. Freie Laufwege bleiben ruhig.

- **Tiefe.** Echte Höhenstufen, orthografische Kamera, 45° zum Raster und rund 35,264° Neigung. Pro Stufe steigt die Oberfläche um etwa 0,52 Feldbreiten. Der Sockel ist unten rund 0,6 Feldbreiten dick. Die Kamera rastet horizontal in vier Ansichten ein. Symbole und Schrift bleiben aufrecht.
- **Portal.** Der Bogen überspannt den Weg im rechten Winkel. Die Pfosten stehen links und rechts der Laufrichtung. Ihre Positionen auf dem Raster bleiben bei Drehung der Kamera und Aktivierung des Portals gleich. Bei mehreren Zugängen gilt W02.
- **Hintergrund.** Dunkler Verlauf von `#100F27` über `#3B3D79` zu `#141126`. Im Wald kommen vier zunehmend dunkle Baumreihen hinzu. Ein dezentes unbewegtes Raster und abgedunkelte Ecken erinnern an einen Röhrenmonitor. Die Referenz zeichnet den Hintergrund auf 720 × 444 Bildpunkten und verdoppelt ihn mit harter Pixelkante. Keine Scanlinien auf Figur, Spielfeldern, Schrift oder Tasten.
- **Kanten.** Für Texturen und Symbole ganzzahlige Vergrößerung mit Nächster-Nachbar-Filterung. Kleine Ecken in zwei bis drei Pixelstufen abschneiden. Oben sitzt eine helle Lichtkante, unten ein dunkler Absatz. Tasten wirken greifbar. Eingelegte Kacheln sind flach und sitzen innerhalb der Registerfassung.
- **Welten.** Gelände, Dekoration und Kulisse dürfen wechseln. Steuerung, Pultfarben, Zielpfeil, Größenverhältnisse und Kamerawinkel bleiben erhalten. Die gemeinsame Objektpalette und die Rollen für Zauberwald, Raumstation und Robo-Santa stehen in W01 bis W08 der [Spielspezifikation](spielspec.md).

**Robo-Santa.** Am weißen Saum der roten Mütze steckt ein kleiner Stechpalmenzweig. Die Spitze über dem Visier zeigt die Blickrichtung. Am Rücken sitzt ein zugebundener Sack. Über der Holztür hängt auf beiden Seiten ein grüner Mistelzweig mit weißen Beeren und roter Schleife. Helle Scheiben und ein Pfeil zeigen, wann die Tür aktiv ist.

Auf den Hecken liegt der Schnee in unterschiedlich hohen, seitlich versetzten Wehen. Die hellen Kanten werfen eisblaue Schatten. Hier und da schauen grüne Blätter und rote Beeren hervor. Der hellblaue Weg bleibt frei.

![Robo-Santa in Level 33. Eine Reihe verschneiter Stechpalmen säumt den Weg zur Zugbrücke und zur Haustür.](bilder/robo-santa.png)

**Zugbrücken und Hebel.** Hölzerne Planken liegen quer zur Laufrichtung. Beim Hochklappen öffnet sich unter der Brücke eine Lücke. Ein roter Griff auf einem Metallsockel kennzeichnet jedes Hebelfeld. Der Griff kippt beim Betreten zur anderen Seite. Jede Brücke hat dieselben Planken mit einer gelb-schwarzen Kante, jeder Hebel denselben Griff. Keine Nummern, Farbpaare oder Verbindungslinien verraten, was zusammengehört.

![Level 33 im Zauberwald. Vor dem Roboter steht ein roter Hebel. Die hochgezogene Brücke sperrt den Weg zum Kristall.](bilder/bridge.png)

## 2 · Aufbau der Standardansicht

Die Maße beziehen sich auf den früheren Entwurf mit 1440 × 888 Pixeln. Ursprung ist oben links. Die Maße beschreiben das Verhältnis der Teile zueinander. Die Touchziele aus U05 haben beim Umbruch Vorrang.

| Bereich | Referenzmaß in Pixeln | Verhalten |
|---|---|---|
| Obere Leiste | x 20, y 29, 494 × 124 | Fest. Sechs Tasten à 66 × 79 mit 10 Abstand. Ohne Funktionen fünf breitere Tasten. |
| Registerliste | y 169 bis 774, 606 hoch | Allein dieser Teil des Pults scrollt. Schmaler Scrollbalken rechts bei Überlauf. |
| Hauptprogramm | x 28, y 202, 478 × 326 | Standard 3 × 4 Plätze. Jedes Register 98 × 80, Abstand 12 horizontal und 14 vertikal. Zähler oben rechts. |
| Erste Funktion | x 28, y 582, 478 × 144 | Vier Plätze. Nummer links und Zähler rechts unterbrechen den oberen Rahmen. Weitere Funktionen folgen im selben Raster. |
| Steuerleiste | x 20, y 786, 494 × 102 | Bündig unten. Vier gleich große Tasten à 107 × 76. Reihenfolge Start, Schritt, Stop, Reset. |
| Spielfeld | rechts vom Pult | Die Karte ist zwischen Kopfleiste und Kompass zentriert. Die Figur bleibt beim Drehen erkennbar. |
| Kopf und Kompass | Tafeln ab y 32, Höhe 64. Kompasszentrum bei x 1360, y 807 | Leveltafel links. Rechts folgen in derselben Zeile Sammelstand, Lupe mit Haken, Fragezeichen, Zahnrad und Avatar. Kompass rechts unten. |

Im Pult übernehmen Rahmen die Gruppierung. Registernummern, Funktionsnummern und Zähler bleiben auch neben den Bearbeitungstasten lesbar. Die Befehlsfolge oben ist Vor, Sprung, Links, Rechts, Wende, `{}`. Der Pfeilschaft ist bei der Referenz drei Symbolpixel breit. Die gefüllte Spitze berührt den Schaft. Der U-Pfeil ist unten offen und zeigt rechts nach unten. Reset bildet einen fast geschlossenen Kreis. Symbole entstehen auf einem kleinen Raster und werden in der Regel dreifach gezeichnet. Ziffern in Klammern bleiben auch bei kleinerer Darstellung lesbar.

Ältere Detailentwürfe · [Scrollvergleich mit zwei Funktionen](bilder/register-scroll.png) · [Funktionswahl vor und nach dem Bestätigen](bilder/funktionswahl.png)

## 3 · Farben und Schrift

| Verwendung | Grundfarbe | Zeichen oder Kante |
|---|---|---|
| Feste Leisten, Dialoge und Hinweise im Spielfeld | Braun `#5F4756` | Gold `#DFA96E`, Licht `#FFE6AD`, vier Nieten |
| Registerkasten | Nachtviolett `#252441` | Rahmen `#827BB2`, bei Funktionen `#B699FB` |
| Freier Platz | `#1A1B37` | Nummer `#9C9AC4` |
| Quelle, Reset und Funktionswahl | Creme `#FFEDCB` | Symbol `#302843`, Schatten `#C59268`, Licht `#FFFBE1` |
| Eingelegte Kachel | Lavendel `#BDA9EF` | Symbol `#2F254D`, Licht `#DCD0FF` |
| Start, Schritt, Stop | Grün `#6FE2A1`, Blau `#8DD0FC`, Rot `#FF817F` | Dunkelviolett `#302843` |
| Menütaste und Tafel | Pflaume `#43375F` | Haupttext `#FFF4D8`, Lichtkante `#746695` |
| Cursor und Auswahl | Gold `#FFD45A` | Dunkle Fuge zum Inhalt. Aktuelle Auswahl zusätzlich mit Haken oder heller Fläche. |
| Erläuterung im Menü | Kasten `#252441` | Hellviolett `#CDC6ED` |

**Schrift.** Alle Bedien- und Lesetexte einschließlich der Register, Zähler und Tooltips verwenden die lokal mitgelieferte Pixelschrift Jersey 10. Das Titellogo, „Geschafft!“, die Ziffern der Erfolgstafel und die Befehlssymbole behalten ihre handgesetzten Pixel. Die kleineren Buchstaben der Jersey 10 brauchen größere CSS-Schriftgrade. Bei 1440 × 888 messen die Schriftgrade für Tooltips und Belegungszähler 24 und 26 px, für Hilfetexte und Register 28 und 30 px, für Kapitel 33 px, für Levelnummern 42 px und für den Seitentitel 56 px. Auf dem Telefon bleiben Hilfetexte bei 24 px. Längere Texte brechen um. Textkontrast mindestens 4,5 zu 1.

## 4 · Zustände

| Zustand | Sichtbare Rückmeldung |
|---|---|
| Befehlstasten | Drei dunkle Punkte am unteren Rand der cremefarbenen Tasten. Die Symbole bleiben beim Antippen an ihrem Platz. |
| Cursor | Ein goldener Rand umfasst das Register für die nächste Eingabe. Nummer oder bestehender Befehl bleiben lesbar. Nach dem letzten Platz im Kasten trägt der Zähler die goldene Markierung. |
| Funktionswahl | Brauner Kasten mit gestuftem Goldrand und vier Nieten wie an der Steuerleiste. Eine kleine Spitze zeigt auf das Ziel. Der Kasten zeigt nur die ein bis drei nummerierten, cremefarbenen Tasten. Jede misst in der Referenz 107 × 76 Pixel. Die Breite des Kastens passt sich der Anzahl der Tasten und dem Bildschirm an. Ein Tipp außerhalb oder Escape bricht ab. |
| Bestätigt | Lavendelfarbene Kachel mit festem Symbol oder zugewiesener Nummer. Der Cursor rückt weiter. Beim Ersetzen bleibt der Zähler gleich. |
| Tastaturfokus | Der Fokus bleibt unabhängig vom Cursor sichtbar. Pfeiltasten bewegen nur den Fokus. Eingabe oder Leertaste bestätigt die Wahl. |
| Lauf | Ein mintgrüner Pfeil kennzeichnet den aktiven Befehl. In einer Funktion bleibt auch die Aufrufstelle markiert. Schritt und Stop lassen die Markierung stehen. |
| Fehler | Betroffene Karte und Feldkante zusammen markieren, Ursache in Worten ergänzen. |
| Menüauswahl | Aktuelle Wahl auf Creme mit Haken oder goldener Kontur. Gelöstes Level durch grünes Häkchen oben rechts kennzeichnen. Schalter zeigen „An“ oder „Aus“ und ändern die Position des Knopfs. |

## 5 · Übertragung auf die Menüs

**[Startbildschirm](bilder/start.png).** Das Logo mit Roboterkopf bildet den Einstieg. Rechts oben stehen Fragezeichen, Zahnrad und Avatar in dieser Reihenfolge. Der Avatar zeigt das Bild des aktiven Profils und trägt dessen Namen für Screenreader. Links beginnt die scrollbare Liste direkt mit dem ersten Kapitel. Jedes der zehn Kapitel hat eine Überschrift und vier Nummerntasten. Ein goldener Pfeil am unteren Rand zeigt, dass sich die Liste weiter nach unten scrollen lässt. Der grüne Haken sitzt oben rechts auf jeder gelösten Aufgabe und bleibt auch auf der gewählten Taste sichtbar. Rechts erscheint die gewählte Karte in derselben Projektion wie im Spiel. Die Tafel darüber zeigt nur die Nummer und die Zahl der Kristalle oder Geschenke. Der grüne Hauptknopf liegt unter der Vorschau. Beim Scrollen der Kapitel bleiben Vorschau und Spieltaste an ihrem Platz. Die braune Leiste mit Modustasten und Zählern stammt aus dem [früheren Entwurf](bilder/start-entwurf.png).

**[Einstellungen](bilder/einstellungen.png).** Die Profiltaste zeigt links den Pixelavatar, daneben den Namen und rechts einen gestuften Pfeil. Beim Öffnen dreht sich der Pfeil nach oben. Jede Zeile der Liste zeigt Bild und Namen zusammen. Ein grüner Haken kennzeichnet das aktive Profil. Die Zeile unter dem Zeiger oder im Tastaturfokus leuchtet lavendelfarben auf. Lange Namen brechen in der Liste um. Bei vielen Profilen scrollt die Liste. In der Galerie mit acht Pixelbildern markiert ein goldener Rahmen den gewählten Avatar.

Darunter zeigt links jede Welt eine kleine Insel mit Kristall oder Geschenk. Rechts stehen die Roboter-Skins auf identischen Sockeln. Gleicher Kamerawinkel, gleiche Größe und gleiche Pose machen die Lackierungen vergleichbar. Die ausgewählte Karte jeder Gruppe trägt einen goldenen Rahmen, einen Haken und ein cremefarbenes Namensfeld. Neue Welten und Skins ergänzen ihre jeweilige Galerie. Bei Überlauf scrollt jede Galerie für sich. Darunter liegen die drei Tasten „Langsam“, „Mittel“ und „Schnell“ sowie der Tonschalter. Die gewählte Tempostufe ist cremefarben und mit einem Haken markiert.

**Erfolgstafel.** Auf der braunen Tafel mit gestuftem Goldrand und vier Nieten steht der Roboterkopf aus dem Logo zwischen Sternen. „Geschafft!“ erscheint in goldener Pixelschrift. Direkt darunter stehen zwei Zähler mit hellen Pixelziffern auf dunklem Grund. Links folgt auf die Zahl ein goldener Diamant, rechts ein Paar hellblaue Fußspuren. Bei Robo-Santa trägt der Roboterkopf seine Mütze und ein Geschenk ersetzt den Diamanten. Darunter liegen drei gleich große Symboltasten nebeneinander. Raster und Kreispfeil stehen auf Creme, der Rechtspfeil auf Grün. Beim letzten Level ist der Rechtspfeil grau und inaktiv. Die Tafel öffnet sich mit Fokus auf der Überschrift. Keine Aktion ist vorausgewählt. Tab markiert die Tasten der Reihe nach. Auch unter dem Mauszeiger bleiben nur die Symbole sichtbar. Die Tafel hat kein Schließkreuz.

![Erfolgstafel mit Roboterkopf und goldener Pixelschrift.](bilder/erfolg.png)

**Roboter-Skins.** Silber verwendet helles Blaugrau `#E9EDFF` mit kühlen Schatten. Regenbogen trägt auf Helm und Rumpf sechs Farbstreifen in `#FF657E`, `#FF974F`, `#FFDD5B`, `#69E4A0`, `#59BBFF` und `#AB8BFF`. Visier, leuchtende Augen und korallroter Schal bleiben sichtbar. Bei Robo-Santa bedeckt die Mütze die Antenne. Die Lackierung gilt für Levelvorschau, Spiel und Werkstatt. Die feste Bildmarke im Logo bleibt gleich.

**Schmale Bildschirme ab 360 CSS-Pixeln.** Im Hochformat steht die verkleinerte Vorschau mit Spieltaste über den Kapiteln. Logo, Fragezeichen, Zahnrad und Avatar bilden auch im Hochformat eine gemeinsame Zeile innerhalb des sicheren Bildschirmbereichs. Vier Nummern pro Zeile bleiben möglich. In den Einstellungen folgen aufeinander Profil, Avatar, Spielwelt, Roboter-Skin, Spieltempo und Ton. Die Karten dürfen untereinander stehen. Zurück und Hilfe bleiben erreichbar. Im Spiel steht die Welt über dem Pult. Nur die Registerliste scrollt innerhalb des Pults. Quellen dürfen auf zwei Reihen umbrechen. Jedes Ziel bleibt mindestens 44 × 44 CSS-Pixel groß. Bei Platzmangel unter dem Ziel öffnet sich die Funktionswahl darüber.

## 6 · Sichtprüfung vor der Freigabe

1. Referenz in Originalgröße vergleichen. Im Pult dürfen sich beim Scrollen nur die Register verschieben. Auch in Graustufen müssen Befehlstasten und belegte Register unterscheidbar sein.
2. Dieselbe Karte in jeder Welt und allen vier Kamerarichtungen ansehen. Start, Blickrichtung, Höhenkante, Sammelobjekt und Ziel müssen erkennbar bleiben. Prüfen, dass Torbogen und Haustür quer zum Weg stehen.
3. Per Tastatur und Touch jeweils eine Funktion wählen und einmal außerhalb abbrechen. Die Auswahl darf kein Register verdecken, auf das ihre Spitze zeigt.
4. Mit 360 CSS-Pixeln Breite und vergrößertem Text alle Hauptwege erreichen. Prüfen, dass weder Titel noch Schalter überlappen und kein horizontales Seitenscrollen nötig ist.
5. Lesbarkeit ohne Farbe und Ton prüfen. Die Haken, Nummern, Skin-Namen und die Position des Tonschalters müssen den jeweiligen Zustand vermitteln.
6. Dreimal „Vor“ antippen. Der goldene Rand muss von 01 bis 04 wandern. Ein belegtes Feld antippen und prüfen, dass der Rand das Symbol frei lässt.
7. Einen Erfolg im ersten und im letzten Level ansehen. Auch im Hochformat müssen die Pixelkonturen scharf und alle Tasten erreichbar bleiben. Den Zeiger vor dem Öffnen über dem späteren Rechtspfeil parken. Es darf keine Beschriftung erscheinen.
8. Bei 360 CSS-Pixeln Breite bis zum letzten Kapitel scrollen. Level 40 öffnen und zur Auswahl zurückkehren. Die Nummer und ihr goldener Rahmen müssen vollständig sichtbar sein.
9. Die Profilliste mit mehreren Namen öffnen, darunter ein langer Name und zwei gleiche Avatare. Prüfen, ob sich das aktive Profil auch dann erkennen lässt, wenn eine andere Zeile den Fokus hat.
10. Eine Karte mit mehreren Brücken in der Vorschau ansehen und im Spiel aus allen vier Richtungen prüfen. Mit „Schritt“ ein Hebelfeld betreten. Die geänderte Stellung muss auch ohne Farbe und in der Softwaredarstellung erkennbar sein. Nach „Reset“ müssen die Brücken wieder so stehen wie in der Vorschau.
