# Familienplaner

Ein Familienplaner für ein Wand-Tablet (Galaxy Tab A 10.1, SM-T510) und ein kleines Bad-Tablet. Kinderfreundlich, fast alles über Bilder bedienbar.

- **Wand-Tablet:** `https://cookingsum13.github.io/familienplaner/`
- **Bad-Tablet:** `https://cookingsum13.github.io/familienplaner/#bad`

Auf den Tablets läuft der Planer als eigene Android-App mit Sperre (siehe [android/README.md](android/README.md)). Jede Änderung hier erzeugt eine neue App-Version, die sich die Tablets von selbst holen. Im Browser lässt sich die Oberfläche weiterhin unter den Adressen oben testen.

## Stand

Aktuell ist das der Prototyp mit Beispieldaten. Alles wird nur im Browser des jeweiligen Geräts gespeichert (`localStorage`). Beispiel-PIN für die Eltern-Profile: `1234`.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | Einstieg |
| `css/app.css` | Gestaltung, Farben Sand, Salbei und Nacht |
| `js/app.js` | die ganze App: Profile, Kalender, Einkauf, Essen, Stundenplan, Routinen, Sterne, Bad-Ansicht |
| `img/icons/` | Bilder (Fluent 3D), ein Bild pro Stichwort |
| `android/` | die Android-App: Vollbild, Sperre, Autostart, Alexa, Updates |

## Geplant

1. **Google Kalender** über das Familienkonto: Kalender Familie, Papa, Mama, Große, Kleine, Wünsche und Essensplan.
   - Wünsche der Kinder landen im roten Kalender „Wünsche“.
   - Ja heißt: Termin in den Kalender des Kindes verschieben. Nein heißt: löschen.
2. **Gemeinsame Daten** (Routinen, Sterne, Belohnungen, Stundenplan, Frit-Plan, Fotos) in Google Firebase.
3. **Bring!** als Einkaufsliste. Das Tablet nutzt ein eigenes Bring!-Konto des Familien-Gmails.
4. Ein kleiner Hilfsdienst bei Cloudflare für den Google-Zugang und Bring!.
5. Bilderrahmen mit Fotos aus dem Fritzbox-Ordner, Wetter über Open-Meteo.

Zugangsdaten und Passwörter kommen nie in dieses Repository.

## Bilder

Die Bilder stammen aus [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT-Lizenz), verkleinert auf 144 px.
