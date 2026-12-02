# WLAN-Störung melden – A_v01

Fertige Fassung der Übungskopie `A`. Die Seite ist reines HTML, CSS und
JavaScript und funktioniert ohne Server und ohne Internetverbindung.

## Dateien

| Datei          | Inhalt                                              |
| -------------- | --------------------------------------------------- |
| `index.html`   | Formular, Hilfe zur Raumangabe, Ergebnis- und Supportbereich |
| `styles.css`   | Komplettes Layout (kein externes Framework nötig)   |
| `app.js`       | Prüfung, Fehlermeldungen, Ticket-Bestätigung, Supportdaten |

## Backlog

| Nr. | Anforderung                  | Umsetzung                                                                 |
| --- | ---------------------------- | ------------------------------------------------------------------------- |
| 1   | Ort erfassen                 | Etage und Raum sind Pflichtfelder; beide Werte stehen in der Bestätigung. |
| 2   | Lokalen Support ausgeben     | Fiktive Kontaktdaten unter dem Formular und in jeder Bestätigung.         |
| 3   | Reine Leerzeichen abweisen   | Beschreibung wird getrimmt; nur Leerzeichen ergeben eine Fehlermeldung.   |
| 4   | Leere Pflichtfelder erkennen | Eigenes `novalidate`-Formular mit Meldung pro Feld und Fokus auf das erste. |
| 5   | Fehlerbeschreibung erfassen  | Getrimmter Text, Zeilenumbrüche bleiben erhalten, max. 500 Zeichen.       |
| 6   | Hilfe zur Raumangabe         | Hilfebox mit Türschild, Reihenfolge Etage → Raum und Ausweichhinweis.     |

## Testfälle

1. **Leeres Formular absenden** → drei Fehlermeldungen, Fokus auf „Etage“.
2. **Nur Leerzeichen als Beschreibung** → Meldung „darf nicht nur aus
   Leerzeichen bestehen“, keine Bestätigung.
3. **Gültige fiktive Daten** → Bestätigung mit Ticketnummer, Ort, Zeitpunkt,
   getrimmter Beschreibung und Supportkontakt; Formular wird geleert.
4. **Fehler korrigieren** → Meldung verschwindet, sobald das Feld gültig ist.
5. **Tastatur** → Tab-Reihenfolge Etage → Raum → Beschreibung → Absenden.

## Hinweis

Die Kontaktdaten (`support@wlan-uebung.example`) sind fiktiv. Es findet keine
Übertragung und keine dauerhafte Speicherung statt.
