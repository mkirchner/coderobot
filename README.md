# Roboter auf Kurs

Ein geplantes Browser-Rätselspiel mit programmierbarem Roboter in einer isometrischen, drehbaren 3D-Blockwelt, wechselbaren Pixelwelten und einer Werkstatt für eigene und automatisch erzeugte Aufgaben.

**[Spielspezifikation 0.11 zum gemeinsamen Review](doc/spielspec.md)**

Der [Implementierungsplan](doc/implementierungsplan.md) beschreibt den Weg vom gemeinsamen Review über das erste spielbare Level „Treppenlicht“ bis zur Offline-Version. Er ordnet alle 59 Abnahmefälle den Etappen zu.

Der Entwurf beginnt mit neun Entscheidungen und endet mit konkreten Abnahmebeispielen. R7 bis R9 und die Standard-Spieloberfläche sind festgelegt. Die Levelauswahl ist der Startbildschirm. Der Roboter trägt in jeder Welt den gewählten Skin. Links stehen standardmäßig zwölf Hauptregister und vier Register für Funktion `{1}`. Pro Level sind Programmlänge, Anzahl der Funktionen und ihre jeweilige Länge einstellbar. Der Roboter springt eine Stufe hinauf, fällt ohne Schaden und kann mit einem U-Pfeil in einem Schritt um 180° wenden. Dieses Repository enthält derzeit nur Dokumentation.

| Dokument | Inhalt |
|---|---|
| [Spiel-Spec](doc/spielspec.md) | Spielablauf, Bedienung, Level, Skins, Editor, Generator, formale Prüfung, Architektur und Abnahme |
| [Stilreferenz](doc/stil.md) | Standard-Spieloberfläche, Maße, Farben, Zustände und Layout auf kleinen Bildschirmen |
| [Startbildschirm](doc/bilder/start.png) | Levelauswahl mit Vorschau und Fortschritt pro Modus |
| [Einstellungen](doc/bilder/einstellungen.png) | Spielwelt, Roboter-Skin, Spieltempo und Ton |
| [Spielansicht](doc/bilder/programm.png) | Die gemeinsame `{}`-Kachel wird von oben ins dritte Register gezogen |
| [Funktionswahl](doc/bilder/funktionswahl.png) | Auswahl beim Ablegen und Register 03 nach Bestätigung von `{2}` |
| [Zwei Funktionen](doc/bilder/register-scroll.png) | Braune Leisten und lavendelfarbene Register vor und nach dem Scrollen |
| [Kameravergleich](doc/bilder/blockwelt.png) | Die linke, isometrische Ansicht ist ausgewählt |
| [Recherche zum Maus-Roboter-Spiel](doc/recherche.md) | Gesicherte Informationen, Erfahrungen aus Rezensionen und offene Fragen |
| [Quellenprotokoll](doc/quellen.md) | WDR, App-Stores, Fundstellen, Versionen und Grenzen der Recherche |

Für Kommentare eignen sich die Kennungen im Text, zum Beispiel R5 für die Bedeutung von Eindeutigkeit oder S05 für das Verhalten am Portal.
