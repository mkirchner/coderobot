# Das Maus-Roboter-Spiel der WDR-App DieMaus

[Roboter auf Kurs](../README.md) · [Quellenprotokoll](quellen.md) · [Spielspezifikation](spielspec.md)

**Recherchestand vom 21. Dezember 2026.** Die folgenden Befunde betreffen das WDR-Minispiel. Die [Entscheidungen für Roboter auf Kurs](#entscheidungen-für-roboter-auf-kurs) stehen am Ende. Das eigenständige Browserspiel hat eigene Level, Grafiken und Regeln.

## Was ist das für ein Spiel?

In der [iOS-Beschreibung der WDR-App DieMaus](quellen.md#offizielle-angebote) zur „Sendung mit der Maus“ heißt das Minispiel **Maus-Roboter-Spiel**. Das Kind programmiert eine „Robo-Maus“, die einen Hindernisparcours bewältigt. Der WDR beschreibt die erkundbare MausWelt und die Schaltfläche oben rechts für das Hauptmenü. Der genaue Menüpfad zum Roboter bleibt offen (W1–W3).

Die weiteren Angaben zur Spielpraxis stammen aus Rezensionen für [Android](quellen.md#erfahrungen-mit-android) und [iOS](quellen.md#erfahrungen-mit-ios). Sie beschreiben einzelne Erfahrungen. Für die Recherche lag keine vollständige Anleitung vor. Das Spiel wurde dabei auf keinem Gerät selbst getestet.

Der Auftraggeber beschrieb eine dreidimensionale Blockwelt. Aus den geprüften Bildern der App-Stores lässt sich die Kameraperspektive des Minispiels nicht bestimmen.

## Was lässt sich über die Mechanik sagen?

| Frage | Befund | Quelle |
|---|---|---|
| Was steuert man? | Eine programmierbare Figur in einem Hindernisparcours. | WDR, W2 |
| Welche Befehle gibt es? | Eine Familie beschreibt Links- und Rechtsdrehungen und das räumliche Vorstellen. Winkel, Schrittweite und Symbole bleiben offen. | Android, G1 |
| Was begrenzt die Lösung? | Genannt werden zehn Eingabefelder und der Anspruch, kurze Lösungen zu finden. Ob alle Level und alle Programmteile dieselbe Grenze haben, ist unklar. | Android, G1, Stand 2020 |
| Gibt es Unterprogramme? | Die Rezension spricht explizit von Funktionen. Zahl, Länge, Verschachtelung und Aufrufregeln fehlen. | Android, G1 |
| Wie beginnt das Spiel? | Einführungslevel werden auf beiden Plattformen erwähnt. Ein früher Bericht unterscheidet Einführung, Welt 1 und ein Bonuslevel. | iOS, A2 und Android, G1 |
| Was wird gesammelt? | Zwei Personen erwähnen Münzen. Ob sie Pflicht sind oder etwas freischalten, bleibt offen. | iOS, A2 und A4 |
| Wie geht es nach Welt 1 weiter? | Zwei Familien suchten im Dezember 2019 nach weiteren Inhalten. Eine hatte nach eigener Aussage alle Münzen gesammelt und das Bonuslevel geschafft. Die Zahl der Level bleibt offen. | iOS, A1–A2 |
| Kann man neu beginnen? | Eine Rezension wünscht sich, den Levelfortschritt wie im Röhrenspiel zurücksetzen zu können. Daraus folgt keine Aussage über den Neustart eines einzelnen Versuchs. | iOS, A3 |
| Was berichten Familien? | Ein vierjähriges Kind kam mit Drehungen zurecht, hatte aber Schwierigkeiten mit Funktionen und kurzen Lösungen. Eine zweite Familie berichtet, dass ihr sechsjähriges Kind besonders gern das Roboterspiel spielt. | Android, G1–G2 |

Die früheste gefundene Rezension zum Roboterspiel stammt vom **17. Dezember 2019** (A1, App-Version 2.4.1 für iOS). Wann der WDR das Spiel eingeführt hat, bleibt offen. Im Juli 2024 erwähnt A5 Roboter. Im Juni 2026 nennt A6 wieder ausdrücklich eine programmierbare Robomaus (App-Version 3.4.3 für iOS). Ob die Regeln über diese Zeit gleich blieben, geht aus den Berichten nicht hervor.

## Häufige Verwechslungen

- **Röhrenspiel (W2–W4).** Die Angaben **96** bei Google Play und **über 100** bei Apple sowie die nummerierten Lösungshilfen beim WDR beziehen sich auf das Röhrenspiel. Auch das Höhlenbild mit Leitungen gibt keinen Aufschluss über das Roboterspiel.
- **Android (W3, G1–G2).** In der abgerufenen Spieleliste bei Google Play fehlte der Roboter. Zwei Familien berichten dort, dass ihre Kinder das Roboterspiel gespielt haben.
- **Programmieren mit der Maus (W5).** Die Altersangabe ab acht Jahren gilt für das separate Webangebot, in dem Kinder Bildergeschichten und Spiele programmieren.
- **ElefantenApp (W6).** Die vier Level der Wenn-Dann-Maschine gehören zu dieser App. Bedingungen, Ereignisse und Schleifen im Roboterspiel sind damit nicht belegt.

## Offene Fragen zum WDR-Spiel

Bei einer späteren Spielbeobachtung helfen Angaben zu Plattform, App-Version, Datum und Level. Fünf Fragen bleiben offen.

1. Welche Symbole sind am Anfang und nach der Einführung verfügbar? Dreht die Figur auf der Stelle?
2. Wann endet ein Versuch bei einem Hindernis, auf dem Zielfeld und bei übrig gebliebenen Befehlen?
3. Was verändert sich, wenn eine Münze liegen bleibt? Gibt es einen Unterschied zwischen bestanden und vollständig gelöst?
4. Wie zählt die Oberfläche Befehle im Hauptprogramm und in Funktionen? Gibt es getrennte Grenzen oder eine Belohnung für Kürze?
5. Welche Welten, Bonusaufgaben und Wiederholungsoptionen sind aktuell sichtbar? Wie erklärt das Spiel den ersten Fehler?

## Entscheidungen für Roboter auf Kurs

Eine Familie wünschte sich einfache Aufgaben mit mehr als zehn Eingabefeldern und ohne Funktionen (G1). In der eigenen [Kampagne](../src/menus/levels.ts) kommen die ersten 13 Level ohne Funktionen aus. In Level 07 bis 13 gibt es dafür zwölf Hauptregister. In Level 14 steht erstmals eine Funktion zur Verfügung. Alle 40 Level in zehn Kapiteln sind frei wählbar und wiederholbar.

**Zwei Lösungen für dieselbe Treppe.** In Level 16 passt die Folge „Links, Sprung, Rechts, Vor“ dreimal ins Hauptprogramm. Wer die vier Befehle in die Funktion `{1}` legt und sie dreimal aufruft, belegt sieben statt zwölf Register. Der Roboter führt in [beiden Fällen](../src/core/program.test.ts) zwölf Grundbefehle aus. Die Kacheln für die Funktion setzt man selbst.

**Eigene Spielregeln.** Der [Kameravergleich](bilder/blockwelt.png) zeigt zwei Entwürfe für Roboter auf Kurs. Das Spiel verwendet die [drehbare orthografische Ansicht](../src/world/stage.ts). Mit „Sprung“ geht es eine Stufe hinauf, mit „Vor“ auch auf tiefere Felder. Wer alle Kristalle gesammelt hat und das Portal erreicht, gewinnt sofort. Ab Level 33 schalten Hebel Zugbrücken. Die [Spielspezifikation](spielspec.md) beschreibt diese Regeln.

**Zurückgestellte Ideen.** Ein früher Vorschlag sah je Karte einen Übungsmodus und eine Knobelaufgabe mit knappem Gesamtbudget vor. Die Kampagne bietet einen Spielmodus mit eigenen Registergrenzen je Level. Die [Schnellprüfung](../src/solver/README.md) sucht eine nachspielbare Lösung. Ein zusätzlicher Knobelmodus und Nachweise für Mindestkosten und Eindeutigkeit stehen im [Implementierungsplan](implementierungsplan.md) als spätere Vorhaben.
