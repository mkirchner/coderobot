# Roboter auf Kurs · Stilreferenz

**Die Standard-Spieloberfläche ist festgelegt.** Maßgeblich sind die drei Abbildungen zu [Spielansicht, Scrollen und Funktionswahl](spielspec.md#04--was-die-spielenden-sehen). Startbildschirm und Einstellungen übertragen diese Gestaltung auf zwei neue Ansichten. Die Einstellungen zeigen die vier vereinbarten Gruppen. Alle Bilder sind statische Entwürfe.

![Standard-Spieloberfläche mit dem Roboter im Zauberwald und der Aufrufkachel auf dem Weg zum dritten Register.](bilder/programm.png)

## 1 · Bildsprache

Die Welt erinnert an die farbenfrohen koreanischen Online-Rollenspiele der frühen 2000er. Der kleine Roboter trägt einen korallroten Schal, hat einen übergroßen Kopf und zwei helle Augen hinter einem dunklen Visier. Klare Silhouetten, gestufte Kanten und Licht von links oben machen Spielobjekte auch in der verkleinerten Levelvorschau erkennbar. Ein paar Blüten, Antennen und Lichtpunkte an den Rändern reichen aus. Freie Laufwege bleiben ruhig.

- **Tiefe.** Echte Höhenstufen, orthografische Kamera, 45° zum Raster und rund 35,264° Neigung. Pro Stufe steigt die Oberfläche um etwa 0,52 Feldbreiten. Der Sockel ist unten rund 0,6 Feldbreiten dick. Die Kamera rastet horizontal in vier Ansichten ein. Symbole und Schrift bleiben aufrecht.
- **Hintergrund.** Dunkler Verlauf von `#100F27` über `#3B3D79` zu `#141126`. Im Wald kommen vier zunehmend dunkle Baumreihen hinzu. Ein dezentes unbewegtes Raster und abgedunkelte Ecken erinnern an einen Röhrenmonitor. Die Referenz zeichnet den Hintergrund auf 720 × 444 Bildpunkten und verdoppelt ihn mit harter Pixelkante. Keine Scanlinien auf Figur, Spielfeldern, Schrift oder Tasten.
- **Kanten.** Für Texturen und Symbole ganzzahlige Vergrößerung mit Nächster-Nachbar-Filterung. Kleine Ecken in zwei bis drei Pixelstufen abschneiden. Oben sitzt eine helle Lichtkante, unten ein dunkler Absatz. Tasten wirken greifbar. Eingelegte Kacheln sind flach und sitzen innerhalb der Registerfassung.
- **Welten.** Gelände, Dekoration und Kulisse dürfen wechseln. Steuerung, Pultfarben, Kristallraute, Portalpfeil, Größenverhältnisse und Kamerawinkel bleiben erhalten. Die gemeinsame Objektpalette und die Rollen für Zauberwald und Raumstation stehen in W01 bis W08 der [Spielspezifikation](spielspec.md).

## 2 · Aufbau der Standardansicht

Die Maße beziehen sich auf das Referenzbild mit 1440 × 888 Pixeln. Ursprung ist oben links. Die Maße beschreiben das Verhältnis der Teile zueinander. Die Touchziele aus U05 haben beim Umbruch Vorrang.

| Bereich | Referenzmaß in Pixeln | Verhalten |
|---|---|---|
| Obere Leiste | x 20, y 29, 494 × 124 | Fest. Sechs Tasten à 66 × 79 mit 10 Abstand. Ohne Funktionen fünf breitere Tasten. |
| Registerliste | y 169 bis 774, 606 hoch | Allein dieser Teil des Pults scrollt. Schmaler Scrollbalken rechts bei Überlauf. |
| Hauptprogramm | x 28, y 202, 478 × 326 | Standard 3 × 4 Plätze. Jedes Register 98 × 80, Abstand 12 horizontal und 14 vertikal. Zähler oben rechts. |
| Erste Funktion | x 28, y 582, 478 × 144 | Vier Plätze. Nummer links und Zähler rechts unterbrechen den oberen Rahmen. Weitere Funktionen folgen im selben Raster. |
| Steuerleiste | x 20, y 786, 494 × 102 | Bündig unten. Vier gleich große Tasten à 107 × 76. Reihenfolge Start, Schritt, Stop, Reset. |
| Spielfeld | rechts vom Pult | Die Karte ist zwischen Kopfleiste und Kompass zentriert. Die Figur bleibt beim Drehen erkennbar. |
| Kopf und Kompass | Tafeln ab y 32, Höhe 64. Kompasszentrum bei x 1360, y 807 | Leveltafel links, Sammelstand und Hilfe rechts. Kompass rechts unten. |

Im Pult übernehmen Rahmen die Gruppierung. Die einzigen dauerhaften Texte darin sind Registernummern, Funktionsnummern und Zähler. Die Befehlsfolge oben ist Vor, Sprung, Links, Rechts, Wende, `{}`. Der Pfeilschaft ist bei der Referenz drei Symbolpixel breit. Die gefüllte Spitze berührt den Schaft. Der U-Pfeil ist unten offen und zeigt rechts nach unten. Reset bildet einen fast geschlossenen Kreis. Symbole entstehen auf einem kleinen Raster und werden in der Regel dreifach gezeichnet. Ziffern in Klammern bleiben auch bei kleinerer Darstellung lesbar.

[Scrollvergleich mit zwei Funktionen](bilder/register-scroll.png) · [Funktionswahl vor und nach dem Bestätigen](bilder/funktionswahl.png)

## 3 · Farben und Schrift

| Verwendung | Grundfarbe | Zeichen oder Kante |
|---|---|---|
| Feste Leisten | Braun `#5F4756` | Gold `#DFA96E`, Licht `#FFE6AD`, vier Eckstifte |
| Registerkasten | Nachtviolett `#252441` | Rahmen `#827BB2`, bei Funktionen `#B699FB` |
| Freier Platz | `#1A1B37` | Nummer `#9C9AC4` |
| Quelle und Reset | Creme `#FFEDCB` | Symbol `#302843`, Schatten `#C59268`, Licht `#FFFBE1` |
| Eingelegte Kachel | Lavendel `#BDA9EF` | Symbol `#2F254D`, Licht `#DCD0FF` |
| Start, Schritt, Stop | Grün `#6FE2A1`, Blau `#8DD0FC`, Rot `#FF817F` | Dunkelviolett `#302843` |
| Menütaste und Tafel | Pflaume `#43375F` | Haupttext `#FFF4D8`, Lichtkante `#746695` |
| Fokus und Auswahl | Gold `#FFD45A` | Dunkle Fuge zum Inhalt. Aktuelle Auswahl zusätzlich mit Haken oder heller Fläche. |
| Erläuterung im Menü | Kasten `#252441` | Hellviolett `#CDC6ED` |

**Schrift.** Das Titellogo hat handgesetzte Pixelbuchstaben mit heller Oberkante und versetztem Schatten. Für alle Bedien- und Lesetexte dient DejaVu Sans Bold als Referenz. Eine lokal verfügbare, gut lesbare serifenlose Schrift mit ähnlicher Breite ist zulässig. Keine Rastereffekte auf Lesetext. In der Referenz sind Hilfstexte und Zähler 17–19 px, Tasten 20–23 px, Leveltitel und Gruppenüberschriften 26–28 px und der Seitentitel 38 px groß. Beim Umbruch längere Texte zulassen und Flächen vergrößern. Textkontrast mindestens 4,5 zu 1.

## 4 · Zustände

| Zustand | Sichtbare Rückmeldung |
|---|---|
| Greifbar | Drei dunkle Griffpunkte am unteren Rand der cremefarbenen Quelle. Steuertasten haben keine Griffpunkte. |
| Ziehen | Kopie am Zeiger, Original bleibt liegen. Ein gültiges Ziel erhält eine helle gestrichelte Markierung. Bei einem gesperrten Ziel erscheint das Sperrsymbol mit Begründung. |
| Funktionswahl | Dunkelviolettes Popup mit goldener Kontur und kleiner Spitze zum Ziel. Ein bis drei nummerierte Optionen, jeweils 98 × 80 in der Referenz. Breite an Anzahl und Bildschirm anpassen. Nur die Optionen sind sichtbar. Ein Tipp außerhalb oder Escape bricht ab. |
| Bestätigt | Lavendelfarbene Kachel mit festem Symbol oder zugewiesener Nummer. Der Zähler wechselt erst jetzt. |
| Tastaturfokus | Deutlicher goldener Außenrahmen mit dunklem Abstand. Beim Navigieren wandert nur der Fokus, bis die Auswahl bestätigt wird. |
| Lauf | Aktiver Befehl hell umrandet. In einer Funktion bleibt auch die Aufrufstelle markiert. Schritt und Stop lassen die Markierung stehen. |
| Fehler | Betroffene Karte und Feldkante zusammen markieren, Ursache in Worten ergänzen. |
| Menüauswahl | Aktuelle Wahl auf Creme mit Haken oder goldener Kontur. Gelöstes Level durch grünes Häkchen oben rechts kennzeichnen. Schalter zeigen „An“ oder „Aus“ und ändern die Position des Knopfs. |

## 5 · Übertragung auf die Menüs

**[Startbildschirm](bilder/start.png).** Das Logo mit Roboterkopf bildet den Einstieg. Links steht in der braunen Leiste der Fortschritt für alle 16 Level. Darunter liegen vier Kapitelzeilen mit je vier Nummern. Rechts erscheint die gewählte Karte in derselben Projektion wie im Spiel. Der grüne Hauptknopf liegt unter der Vorschau. Die Modustasten und die drei Wege zu Sammlung, Generator und Werkstatt im älteren Bildentwurf entfallen in Fassung 0.12.

**[Einstellungen](bilder/einstellungen.png).** Links oben zeigt jede Welt eine kleine Insel mit Kristall. Rechts oben stehen die Roboter-Skins auf identischen Sockeln. Gleicher Kamerawinkel, gleiche Größe und gleiche Pose machen die Lackierungen vergleichbar. Die ausgewählte Karte jeder Gruppe trägt einen goldenen Rahmen, einen Haken und ein cremefarbenes Namensfeld. Neue Welten und Skins ergänzen ihre jeweilige Galerie. Bei Überlauf scrollt jede Galerie für sich. Darunter liegen die drei Tasten „Langsam“, „Mittel“ und „Schnell“ sowie der Tonschalter. Die gewählte Tempostufe ist cremefarben und mit einem Haken markiert.

**Roboter-Skins.** Silber verwendet helles Blaugrau `#E9EDFF` mit kühlen Schatten. Regenbogen trägt auf Helm und Rumpf sechs Farbstreifen in `#FF657E`, `#FF974F`, `#FFDD5B`, `#69E4A0`, `#59BBFF` und `#AB8BFF`. Visier, leuchtende Augen, korallroter Schal und Antennenspitze bleiben frei. Die Lackierung gilt für Levelvorschau, Spiel und Werkstatt. Die feste Bildmarke im Logo bleibt gleich.

**Schmale Bildschirme ab 360 CSS-Pixeln.** Die Startseite setzt die verkleinerte Vorschau mit Spieltaste über die Kapitel. Das Logo darf in eine eigene Zeile wechseln. Vier Nummern pro Zeile bleiben möglich. In den Einstellungen folgen aufeinander Spielwelt, Roboter-Skin, Spieltempo und Ton. Die Karten dürfen untereinander stehen. Zurück und Hilfe bleiben erreichbar. Im Spiel steht die Welt über dem Pult. Nur die Registerliste scrollt innerhalb des Pults. Quellen dürfen auf zwei Reihen umbrechen. Jedes Ziel bleibt mindestens 44 × 44 CSS-Pixel groß. Bei Platzmangel rückt die Funktionswahl über das Ziel oder daneben.

## 6 · Sichtprüfung vor der Freigabe

1. Referenz in Originalgröße vergleichen. Nur die Register dürfen sich beim Scrollen verschieben. Auch in Graustufen müssen Quellkacheln und abgelegte Befehle unterscheidbar sein.
2. Dieselbe Karte in jeder Welt und allen vier Kamerarichtungen ansehen. Start, Blickrichtung, Höhenkante, Kristall und Portal müssen erkennbar bleiben.
3. Per Tastatur und Touch jeweils eine Funktion wählen und einmal außerhalb abbrechen. Die Auswahl darf kein Register verdecken, auf das ihre Spitze zeigt.
4. Mit 360 CSS-Pixeln Breite und vergrößertem Text alle Hauptwege erreichen. Prüfen, dass weder Titel noch Schalter überlappen und kein horizontales Seitenscrollen nötig ist.
5. Lesbarkeit ohne Farbe und Ton prüfen. Die Haken, Nummern, Skin-Namen und die Position des Tonschalters müssen den jeweiligen Zustand vermitteln.
