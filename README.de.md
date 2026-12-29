<p align="center"><img src="docs/images/logo.svg" width="88" alt=""></p>
<h1 align="center">Salvarta</h1>
<p align="center"><b>Dein Notfallschlüssel auf Papier.</b><br>Druckt Wiederherstellungsschlüssel, Backup-Codes und dein Masterpasswort auf kleine Karten. Offline, in einer Datei.</p>
<p align="center">
  <a href="https://github.com/jteschner/salvarta/releases/latest/download/salvarta.html"><b>salvarta.html herunterladen</b></a> · <a href="README.md">English</a>
</p>

![Startbildschirm mit einer kurzen Tour durch die fünf Schritte](docs/images/de-1-choose.png)

## Wozu

Geht dein Computer kaputt oder vergisst du ein Passwort, kommst du oft nur mit dem Wiederherstellungsschlüssel an deine Daten. Liegt er nur auf diesem Computer, ist er genau dann weg. Salvarta macht daraus eine übersichtliche Papierkarte mit geprüften Blöcken und einer kurzen Anleitung für den Notfall. Du klebst sie in ein kleines Heft und schließt sie weg.

Das ist ein **zusätzliches** Backup, keine Passwortliste. Alltägliche Passwörter gehören in einen Passwortmanager.

## Loslegen

1. [**salvarta.html** herunterladen](https://github.com/jteschner/salvarta/releases/latest/download/salvarta.html).
2. Die Datei doppelt anklicken. Sie öffnet sich im Browser. Du musst nichts installieren und brauchst kein Konto.
3. Wenn du magst, schalte vorher das WLAN aus. Alles funktioniert weiter.

Am besten geht es an einem Computer mit Drucker. Die App spricht Deutsch und Englisch.

## So benutzt du es

**1. Auswählen**, was du sichern willst: einen Windows-PC oder USB-Stick (BitLocker), einen Mac (FileVault), Backup-Codes, ein Passwort oder etwas anderes. Wenn du unsicher bist, hilft Salvarta beim Erkennen.

**2. Einfügen.** Bei BitLocker kannst du den ganzen Text der Schlüsseldatei einfügen. Salvarta zählt die Zeichen und markiert Blöcke mit Tippfehlern.

![Einfügen: Alle acht Blöcke sind vollständig, daneben die fertige Karte](docs/images/de-2-paste.png)

**3. Drucken.** Wähle, wie du die Karte aufbewahren möchtest:

| Auswahl | Größe | Gut zu wissen |
|---|---|---|
| Im Notizheft | 80 × 120 mm | Passt in ein Heft mit 9 × 13 cm, auf Wunsch mit Deckblatt |
| Als feste Karte | 85,6 × 54 mm | Scheckkartenformat. Nimm dickeres Papier, das dein Drucker verträgt |
| Andere Größe | A7, A6 oder eigene Maße | Von 45 × 45 bis 190 × 248 mm |

![Drucken: Art der Aufbewahrung, Checkliste und genaue Druckvorschau mit Deckblatt](docs/images/de-3-print.png)

Drucke mit **100 %**. Die Kontrolllinie auf dem Blatt muss genau 100 mm lang sein.

**4. Ausschneiden:** Schneide an der gestrichelten Linie entlang und vergleiche die Karte Zeichen für Zeichen mit dem Original.

**5. Aufbewahren:** Schließ sie weg, nie beim Gerät. Danach schließt du das Browserfenster.

## Ist das sicher?

Du musst es nicht einfach glauben:

- **Nichts verlässt dein Gerät.** Die Schutzregel in der Datei (Content Security Policy) lässt den Browser jede Verbindung und jedes fremde Skript blockieren.
- **Nichts wird gespeichert.** Keine Cookies, kein Speicher, kein Verlauf deiner Eingaben.
- **Kein fremder Code** in der App, nur eine lesbare Datei.
- **Öffentlich getestet.** Bei jeder Änderung laufen [automatische Tests](.github/workflows/test.yml) in Chromium, Firefox und WebKit (dem Kern von Safari), auch für Netzwerkzugriffe, Druckgröße und Barrierefreiheit.
- **Geprüft und dokumentiert.** Die [Sicherheitsprüfung](docs/security-review.md) nennt Funde und Grenzen (auf Englisch).

Salvarta schützt nicht vor einem bereits infizierten Computer, vor Browser-Erweiterungen, die Seiten mitlesen, oder vor Druckern, die Dokumente speichern. Nimm deinen eigenen Drucker.

## Lizenz

[MIT](LICENSE). Hinweise zu Fehlern sind willkommen, aber bitte nie mit echten Schlüsseln oder Fotos davon.
