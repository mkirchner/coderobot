# Das Maus-Roboter-Spiel der WDR-App DieMaus

[Übersicht](../README.md) · [Quellen und Fundstellen](quellen.md) · [Eigener Entwurf](spielspec.md)

## Was ist das für ein Spiel?

In der offiziellen iOS-Beschreibung nennt der WDR das Minispiel **Maus-Roboter-Spiel**. Das Kind programmiert eine „Robo-Maus“, die einen Hindernisparcours bewältigt. Es ist Bestandteil der App **DieMaus** zur ARD-Sendung „Die Sendung mit der Maus“. Die App bietet eine erkundbare Welt und ein Hauptmenü über die Schaltfläche oben rechts. Den genauen Menüpfad zum Roboter beschreibt der WDR dort nicht. [W1–W3](quellen.md#offizielle-angebote)

Die nützlichsten Details zur Spielpraxis kommen aus datierten Rezensionen. Sie dokumentieren Erfahrungen mit einzelnen Versionen. Eine vollständige Anleitung und ein aktueller, selbst durchgespielter Stand liegen hier nicht vor.

**Beobachtung aus dem Review.** Der Auftraggeber beschreibt eine dreidimensionale Blockwelt. Ob die App dafür eine isometrische oder eine perspektivische Kamera verwendet, bleibt offen. Der [Kameravergleich](bilder/blockwelt.png) zeigt eigene Entwürfe. Die Höhenregeln und die drehbare Ansicht sind Vorschläge für unser Spiel.

## Was lässt sich über die Mechanik sagen?

| Frage | Befund | Belegstärke |
|---|---|---|
| Was steuert man? | Eine programmierbare Figur in einem Hindernisparcours. | WDR, W2 |
| Welche Befehle gibt es? | Eine Familie beschreibt Links- und Rechtsdrehungen und das räumliche Vorstellen. Winkel, Schrittweite und Symbole bleiben offen. | Android, G1 |
| Was begrenzt die Lösung? | Genannt werden zehn Eingabefelder und der Anspruch, kurze Lösungen zu finden. Ob alle Level und alle Programmteile dieselbe Grenze haben, ist unklar. | Android, G1, Stand 2020 |
| Gibt es Unterprogramme? | Die Rezension spricht explizit von Funktionen. Zahl, Länge, Verschachtelung und Aufrufregeln fehlen. | Android, G1 |
| Wie beginnt das Spiel? | Einführungslevel werden auf beiden Plattformen erwähnt. Ein früher Bericht unterscheidet Einführung, Welt 1 und ein Bonuslevel. | iOS, A1–A2 und Android, G1 |
| Was wird gesammelt? | Zwei Personen erwähnen Münzen. Ob sie Pflicht sind oder etwas freischalten, bleibt offen. | iOS, A2 und A4 |
| Wie geht es nach Welt 1 weiter? | Zwei Familien fragten im Dezember 2019 nach weiteren Inhalten. Eine hatte nach eigener Aussage alle Münzen und den Bonus geschafft. | iOS, A1–A2. Keine belastbare aktuelle Levelzahl |
| Kann man neu beginnen? | Eine Rezension wünscht sich, den Levelfortschritt wie im Röhrenspiel zurücksetzen zu können. Daraus folgt keine Aussage über den Neustart eines einzelnen Versuchs. | iOS, A3 |
| Für wen funktioniert es? | Eine Familie berichtet von gut verständlichen Drehungen und einem schwierigen Wechsel zu Funktionen bei einem vierjährigen Kind. Eine weitere berichtet von einem sechsjährigen Fan. | Android, G1–G2. Einzelbeobachtungen |

Die Kürzel verweisen auf das [Quellenprotokoll mit Datum, Version und Rezension-ID](quellen.md). Die erste gefundene ausdrückliche Erwähnung stammt vom **17. Dezember 2019** für iOS 2.4.1. Das ist eine obere Grenze für den Zeitpunkt der Einführung. Noch für iOS 3.4.3 wird im Juni 2026 der programmierbare Roboter erwähnt. Die späteren Erwähnungen belegen keine unveränderten Regeln.

## Häufige Verwechslungen

- Die Angaben **96** bei Google Play und **über 100** bei Apple beziehen sich beide auf das **Röhrenspiel**. Auch die nummerierten Lösungshilfen beim WDR gehören dazu. Für das Roboterspiel ergibt sich daraus keine Levelzahl.
- Die Android-Kurzliste der Spiele lässt den Roboter aus. Android-Rezensionen belegen dennoch, dass Familien ihn in der App gespielt haben. Die Werbebilder zeigen andere Spiele. Das Höhlenbild mit Leitungen ist kein Beleg für den Aufbau des Roboterspiels.
- [Programmieren mit der Maus](https://programmieren.wdrmaus.de/welcome) ist das separate Webangebot für selbst programmierte Bildergeschichten und Spiele. Die dort beworbene Altersgruppe ab acht Jahren lässt sich nicht auf dieses Minispiel übertragen.
- Die vier Stufen der Wenn-Dann-Maschine gehören zur [ElefantenApp](https://apps.apple.com/de/app/derelefant/id1023688500). Bedingungen, Ereignisse und Schleifen im Roboterspiel sind damit nicht belegt.

## Was wir für ein eigenes Spiel lernen können

Der Wunsch nach mehr Aufgaben taucht schon 2019 auf. Die Android-Rezension G1 präzisiert, welche Aufgaben fehlen. Das Kind kommt mit der Orientierung zurecht, braucht aber mehr Platz und Zeit, bevor es wiederkehrende Abläufe in Funktionen zusammenfasst.

Für unsere Levelserie schlage ich deshalb einen **Übungsmodus mit Platz zum Ausprobieren** und eine **optionale Knobelaufgabe mit engem Budget** auf derselben Karte vor. Ein anschaulicher Übergang wäre, erst eine Treppe mit Einzelbefehlen zu lösen, dann die Wiederholung zu markieren und sie zuletzt als Funktion zu verwenden. Jede Stufe sollte einzeln wiederholbar sein. Eine eindeutige Lösung ist vor allem für die Knobelaufgaben interessant. Beim Experimentieren sind verschiedene Lösungen willkommen.

## Offene Beobachtungsfragen

Falls später eine eigene Spielbeobachtung vorliegt, pro Beobachtung Plattform, App-Version, Datum und Levelbezeichnung notieren. Am meisten würden folgende Angaben helfen.

1. Welche Symbole sind am Anfang und nach der Einführung verfügbar? Dreht die Figur auf der Stelle?
2. Wann endet ein Versuch bei einem Hindernis, auf dem Zielfeld und bei übrig gebliebenen Befehlen?
3. Was verändert sich, wenn eine Münze liegen bleibt? Gibt es einen Unterschied zwischen bestanden und vollständig gelöst?
4. Wie zählt die Oberfläche Befehle im Hauptprogramm und in Funktionen? Gibt es getrennte Grenzen oder eine Belohnung für Kürze?
5. Welche Welten, Bonusaufgaben und Wiederholungsoptionen sind aktuell sichtbar? Wie erklärt das Spiel den ersten Fehler?

Diese Fragen grenzen die Recherche ein. Die nachfolgenden [Regeln des eigenen Prüfmodells](spielspec.md) sind unabhängig davon festgelegt.
