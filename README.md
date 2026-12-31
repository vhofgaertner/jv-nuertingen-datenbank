# Judoverein Nürtingen Datenbank

Spiele, Techniken und Übungen für das Vereinstraining, als Website mit Suche und Filtern.
Gebaut mit Astro und React, gehostet auf GitHub Pages, bearbeitbar über Pages CMS.

## Dateistruktur des Repositories

```
.pages.yml                       Felder und Auswahllisten: die EINZIGE Stelle zum Anpassen
.github/workflows/deploy.yml     baut und veröffentlicht die Seite bei jedem Push
src/                             die Seite selbst
  content/                       die Einträge: eine .md-Datei pro Eintrag
    spiele/  techniken/  uebungen/
  assets/bilder/                 alle Bilder
  pages/                         index = Übersicht, [...eintrag] = Detailseite
  layouts/Seite.astro            Grundgerüst jeder Seite (Kopfzeile, Fußzeile mit Link zu Pages CMS)
  components/Katalog.tsx         Suche und Filter (läuft im Browser, react-Komponente)
  lib/hinzugefuegt.ts            Datum für „Neueste zuerst“, aus der Git-Historie
  lib/daten.ts                   lädt Einträge, Filter, Vorschaubilder, Videos; Adresse von Pages CMS
  styles/global.css              Gestaltung (Vereinsfarben Schwarz/Rot, Abstände, Karten)
  content.config.ts              liest .pages.yml und prüft die Einträge
bild-baukasten/                  Bauteile und Skript für die gezeichneten Titelbilder (siehe LIESMICH.md dort)
```

Jede Auswahlliste (`type: select`) in `.pages.yml` wird automatisch zu einem Filter.
Alle übrigen Felder erscheinen im Steckbrief der Detailseite. Wer eine neue Option oder ein neues Feld braucht, ändert nur `.pages.yml`.
Wird eine Option umbenannt oder gelöscht, muss sie auch in den bestehenden Einträgen geändert werden, sonst bricht der Build ab.

## Einträge bearbeiten oder hinzufügen

**Im Browser (Pages CMS):** Über den Link „Einträge bearbeiten (Pages CMS)“ unten auf jeder Seite der Datenbank (oder auf [app.pagescms.org](https://app.pagescms.org)) mit GitHub anmelden. Dort gibt es Formulare für alle drei Kategorien und eine Bildverwaltung. Bilder dürfen höchstens 1 MB groß sein.
Jede Änderung wird als Commit gespeichert, und die Seite ist etwa eine Minute später aktualisiert.

**Von Hand:** Eine `.md`-Datei anlegen (z. B. `src/content/techniken/o-soto-gari.md`).
Am einfachsten kopierst du einen Beispiel-Eintrag. Bilder legst du in `src/assets/bilder/`.
Das Titelbild trägst du als `bild: ../../assets/bilder/o-soto-gari.jpg` ein. Weitere Bilder
fügst du im Text als `![Beschreibung](../../assets/bilder/griff.jpg)` ein. Verweise auf andere
Einträge schreibst du als Dateiname ohne `.md`, Links im Text als `[Purzelbaum](/uebungen/purzelbaum/)`.

Bei einem Wert, der nicht in `.pages.yml` steht, oder einem Verweis ins Leere bricht der Build
mit einer Fehlermeldung ab. Die alte Seite bleibt dann online.

`entwurf: true` blendet einen Eintrag auf der veröffentlichten Seite aus.

## Lokal ansehen

Voraussetzung: Node.js ab Version 22.

Repository lokal clonen, dann im Terminal in den neuen Ordner navigieren und folgende Befehle ausführen:

```bash
npm install    # einmalig: Bausteine herunterladen
npm run dev    # Seite unter http://localhost:4321, aktualisiert sich bei jeder Änderung
```

## Veröffentlichen (einmalig, ist bereits geschehen)

1. Im Repository auf github.com unter **Settings → Pages → Source** die Option **GitHub Actions** wählen.
2. Unter **Actions → Seite veröffentlichen → Run workflow** den ersten Durchlauf starten.
3. Damit man über Pages CMS Einträge hinzufügen kann, muss in den allgemeinen Github-Einstellungen unter "Integrations" im Punkt "Applications" Die Berechtigung für Pages CMS für das entsprechende Repository erteilt werden.

Die Datenbank ist unter `https://vhofgaertner.github.io/jv-nuertingen-datenbank/` erreichbar.

## Hinweise

- YouTube-Videos werden erst nach einem Klick geladen (über youtube-nocookie.com).
- Repository und Seite sind öffentlich. Fotos von Mitgliedern, vor allem von Kindern, nur mit Einverständnis verwenden.
- Große Handyfotos vor dem Hochladen verkleinern (etwa 1600 px reichen), damit das Repository klein bleibt. Pages CMS lehnt Bilder über 1 MB ab. Die Website erzeugt ohnehin eigene, optimierte Versionen.
