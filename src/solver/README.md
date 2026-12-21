# Schnellprüfung des normalen Spielmodus

`verify(level)` läuft synchron für Tests. Im Browser übernimmt `verifyAsync(level, { signal, onProgress })` die gleiche Arbeit in einem eigenen Worker je Auftrag. Ein Abbruch beendet den Worker und liefert den letzten gemeldeten Suchstand. Bei einer Änderung der Karte sollte die Oberfläche die alte Prüfung abbrechen und nur den jüngsten Auftrag mit passendem `fingerprint(level)` anzeigen. Der Fingerabdruck enthält die Regelfassung und alle spielrelevanten Kartendaten einschließlich Höhen, Hebelpositionen, Brückenfeldern und Anfangsstellungen. Level mit Brücken nutzen die Regelfassung 0.13. Ohne Brücken bleibt der Fingerabdruck aus 0.12 erhalten.

## Aussage des Berichts

- `passed` enthält genau ein im Regelkern erfolgreich nachgespieltes Programm. `cost` zählt dessen belegte Register. Über Mindestkosten, Eindeutigkeit, Knobelbudget und die Notwendigkeit einer Funktion trifft die Schnellprüfung keine Aussage.
- `failed` bezeichnet ungültige Daten, ein vom Start aus unerreichbares Pflichtziel oder das Fehlen einer gemeinsamen Route innerhalb der größtmöglichen Schrittzahl. Unerreichbare Bodenfelder, Hebel und Brücken ergeben jeweils nur eine Warnung.
- `unknown` bleibt nach Abbruch, Erreichen der Suchgrenze oder wenn die gefundene Route nicht in die Register passt. Ein anderer Weg könnte durch Wiederholungen besser passen.

Die Vorprüfung untersucht von jedem Feld aus alle vier Bewegungsrichtungen und unterscheidet die Stellungen der bis zu acht Brücken. So kann der Roboter nach einem Umweg zum Hebel auf demselben Feld neue Wege finden. Die anschließende Breitensuche verfolgt zusätzlich Blickrichtung und eingesammelte Kristalle. Ein Präfix je Zustand reicht für die Frage, ob eine Route in höchstens Hauptregisterzahl × maximaler Aufruflänge existiert. Die Suche versucht nur die erste gefundene Route in das Pult zu schreiben. Bei einem optionalen `hint` prüft sie vor der Suche, ob der Vorschlag direkt gewinnt. Die Grenze `maxNodes` gilt für versuchte Grundbefehle und die Suche nach einer Registerbelegung, standardmäßig eine Million. Die Vorprüfung und das Nachspielen zählen separat.

## Erweiterung zur formalen Prüfung

Die Kennung `checker: 'witness-v1'` bezeichnet diese Strategie. Eine spätere Strategie kann als weitere Variante von `Options` gewählt werden. In `verify.ts` lässt sie sich nach der gemeinsamen Daten- und Erreichbarkeitsprüfung aufrufen. Sie kann `findProgram` als Quelle für einen ersten Zeugen verwenden. Auch bei einem gültigen Hinweis müssen weitere geforderte Nachweise fortgeführt werden.

Für Eindeutigkeit muss eine eigene Suche verschiedene Präfixe zum selben Spielzustand berücksichtigen und gültige Programme nach Gesamtkosten untersuchen. Nach S05 können im Programm auch nach dem Erfolg belegte Register stehen. Die neue Variante von `Report` sollte über eine eigene Kennung und getrennte, auch bei Abbruch auswertbare Nachweise verfügen. Die Worker-Schnittstelle kann weiterhin Aufträge und Berichte als reine Daten übertragen.
