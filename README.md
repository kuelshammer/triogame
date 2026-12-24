<img src="assets/favicon.svg" width="64" height="64" alt="">

# Trio-Rechnen

Kopfrechenspiel im Browser: **https://kuelshammer.github.io/triogame/**

Finde im 7 × 7-Feld drei Zahlen nebeneinander (waagrecht, senkrecht oder diagonal),
die mit **a × b ± c** die Zielzahl ergeben. Beispiel: 32 = 5 × 7 − 3.

## Klassenmodus

1. Namen der Gruppen oder Personen eintragen (bis zu 12).
2. Alle suchen gleichzeitig. Wer eine Lösung sieht, ruft „Trio!“.
3. Am Bildschirm den Namen (oder Taste 1–9) und die drei Karten antippen, Reihenfolge egal.
4. Das Spiel prüft die Rechnung, vergibt den Punkt und zeigt alle Lösungen.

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
