# Familienplaner-App für Android

Die App zeigt die Web-Oberfläche des Planers im Vollbild. Die Oberfläche steckt in der App selbst, der Planer startet also auch ohne Internet.

- **Sperre wie bei Kinderprofilen:** keine Home-Taste nach draußen, keine Benachrichtigungsleiste, kein App-Wechsel. Raus geht es nur mit PIN.
- **Autostart:** Nach einem Neustart erscheint sofort der Planer.
- **Alexa:** Der Smart-Home-Knopf im Eltern-Profil öffnet die Alexa-App. Die Home-Taste führt zurück in den Planer.
- **Updates:** Jede Änderung im Repository erzeugt bei GitHub eine neue Version. Das Tablet prüft eine Minute nach dem Start und dann alle 6 Stunden und installiert sie von selbst.
- **Tablet-Einstellungen:** fünfmal schnell auf die Uhr oben links tippen, oder im Eltern-Profil unter Einstellungen. Die PIN ist anfangs `1234`, bitte gleich ändern.

## Einrichten auf dem Tablet

Für die Sperre muss die App einmal per Computer als „Geräte-Besitzer“ eingetragen werden. Das geht nur, solange auf dem Tablet **kein Konto** angemeldet ist.

1. **APK herunterladen:** auf GitHub unter *Releases* die neueste `familienplaner-….apk`.
2. **Konten abmelden:** Einstellungen > Konten und Sicherung > Konten verwalten. Google- und Samsung-Konto entfernen. Sie lassen sich danach wieder hinzufügen.
3. **USB-Debugging einschalten:** Einstellungen > Telefoninfo > Softwareinformationen > siebenmal auf *Buildnummer* tippen. Dann Einstellungen > Entwickleroptionen > *USB-Debugging* an.
4. **Am Computer** die [Android Platform Tools](https://developer.android.com/tools/releases/platform-tools) entpacken, das Tablet per USB anschließen und am Tablet die Nachfrage erlauben. Dann im Ordner der Platform Tools:

   ```
   adb install familienplaner-XX.apk
   adb shell dpm set-device-owner de.familienplaner.app/.AdminReceiver
   ```

   Die zweite Zeile muss mit `Success: Device owner set to package ...` antworten.
5. **Planer öffnen.** Er sperrt sich sofort und ist ab jetzt der Startbildschirm.
6. **Konten wieder anmelden** (über *Planer verlassen* in den Tablet-Einstellungen), USB-Debugging wieder ausschalten und die Alexa-App installieren.

Das Bad-Tablet wird genauso eingerichtet. In den Tablet-Einstellungen dann *Umschalten auf Bad-Tablet* wählen.

Ohne die zweite Zeile in Schritt 4 läuft die App auch, nur ohne Sperre. Updates fragen dann jedes Mal nach.

## Planer wieder loswerden

Tablet-Einstellungen > *Sperre ganz entfernen*. Danach ist es eine normale App, die sich deinstallieren lässt.

## Für die Entwicklung

- Bau: `.github/workflows/android.yml`. Jeder Push auf `main` baut eine signierte APK und legt ein Release `build-<Nummer>` an. Pull Requests bauen eine Test-Version zum Herunterladen unter *Actions*.
- Signierschlüssel: liegt nur als GitHub-Secret (`FP_KEYSTORE_B64`, `FP_KEYSTORE_PASSWORD`), nie im Repository. Geht er verloren, muss die App auf den Tablets einmal neu eingerichtet werden.
- Die Web-Oberfläche erkennt die App an `window.FPNative` (`openAlexa()`, `adminMenu()`, `version()`, `device()`).
