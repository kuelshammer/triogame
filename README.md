<img src="assets/favicon.svg" width="64" height="64" alt="">

# Trio-Rechnen

Kopfrechenspiel im Browser: **https://kuelshammer.github.io/triogame/**

Finde im 7 × 7-Feld drei Zahlen nebeneinander (oder in einer anderen Figur),
die mit **a × b ± c** die Zielzahl ergeben. Beispiel: 32 = 5 × 7 − 3.

## Klassenmodus

1. Namen der Gruppen oder Personen eintragen (bis zu 12).
2. Alle suchen gleichzeitig. Wer eine Lösung sieht, ruft „Trio!“.
3. Am Bildschirm den Namen (oder Taste 1–9) und die drei Karten antippen, Reihenfolge egal.
4. Das Spiel prüft die Rechnung, vergibt den Punkt und zeigt alle Lösungen.

Zu jeder Karte wird das Feld neu gemischt. So lohnt es sich nicht, eine Kombination
zu merken und auf die passende Zahl zu warten.

### Einstellungen

Die Seite startet immer mit dem normalen Spiel: Reihe, 10 Karten, Zielzahlen 1 bis 50,
zufällig. Das kleine Zahnrad oben rechts im Menü öffnet Figur, Kartenzahl, Zielzahlen und
Schwierigkeit. Beim Neuladen gilt wieder das normale Spiel; Namen und ein laufendes Spiel bleiben.

### Figur

Die drei Karten liegen in einer Figur, gedreht und gespiegelt ist erlaubt:

- **Reihe:** waagrecht, senkrecht oder diagonal (Originalregel)
- **Ecke:** drei Felder im rechten Winkel
- **Springer:** zwei Felder geradeaus, das dritte schräg weiter; Anfang und Ende liegen einen Springerzug auseinander
- **Selbst zeichnen:** drei beliebige Felder in einem 5 × 5-Raster, auch mit Lücken

### Zielzahlen und Schwierigkeit

Zielzahlen: 1 bis 20, 1 bis 50 oder alle möglichen (−8 bis 90, auf Wunsch nur natürliche Zahlen).

Für jede Zielzahl zählt das Spiel zwei Werte:

- **möglich:** Wie viele Rechnungen x · y ± z mit x, y, z von 1 bis 9 ergeben die Zahl?
- **vorhanden:** Wie oft ergibt die gewählte Figur sie auf dem gemischten Feld?

Die lösbaren Zahlen werden nach *vorhanden / möglich* sortiert und gedrittelt:
Hoher Anteil heißt leicht, niedriger Anteil schwer. Zahlen mit weniger als
3 Lösungen auf dem Feld gelten nie als leicht. „Zufällig“ wählt aus allen lösbaren Zahlen.

Falscher Name angetippt? Danach den richtigen antippen, der Punkt wandert mit.
Ein laufendes Spiel übersteht das Neuladen der Seite. Weitere Spielarten folgen.

Namen und Punkte bleiben im Browser des Geräts. Oberfläche auf Deutsch und Englisch.
Kein Tracking, keine externen Dateien.

## Entwicklung

Statische Seite ohne Build-Schritt.

    python3 -m http.server   # lokal starten
    npm test                 # Spielregeln testen

## Herkunft

Inoffizielle Umsetzung nach der Spielidee „Trio“ von Heinz Wittenberg
(Ravensburger, 1974). Keine Verbindung zum Verlag.

## Gestaltung

Farben und Bilder stammen aus dem Omarchy-Theme
[Aquarelle](https://github.com/itscallssh/omarchy-aquarelle-theme) von Saman Shirdel (MIT-Lizenz,
Text im Ordner `aquarelle`). Die Bilder sind verkleinert.
