# Bild-Baukasten für die Titelbilder

Hier werden die Titelbilder der Spiele (Draufsichten) aus festen Bauteilen zusammengesetzt.
Personen, Kästen und Matten haben deshalb in jedem Bild dieselbe Form und dieselben Größenverhältnisse.
Der Ordner gehört nicht zur Webseite. Nur die fertigen Bilder in `src/assets/bilder/` kommen auf die Seite.

![Alle Bauteile und Symbole](uebersicht.svg)

## Aufbau

```
bauteile/        Personen und Geräte, eine SVG-Datei pro Bauteil, Maße in cm
symbole/         Sinnbilder für Rollen und Orte (Toilette, Ameise, Feuer, ...)
szenen/          eine Datei pro Bild: wer steht wo, wer läuft wohin
bauen.mjs        setzt die Szenen zu Bildern zusammen
uebersicht.svg   zeigt alle Bauteile und Symbole (wird automatisch erzeugt)
```

## Bilder erzeugen

Voraussetzung: Node.js ab Version 22 und [Inkscape](https://inkscape.org) (im Suchpfad).

```bash
node bild-baukasten/bauen.mjs klofange   # ein Bild
node bild-baukasten/bauen.mjs            # alle Bilder und die Übersicht (etwa eine Minute)
```

Das fertige Bild landet als `src/assets/bilder/klofange.png`. Ein Bild mit diesem Namen wird überschrieben.
Auf der Seite erscheint es, sobald im Eintrag `bild: ../../assets/bilder/klofange.png` steht.

## Neues Bild

Eine Datei in `szenen/` anlegen, benannt nach dem Titel des Spiels (Kleinbuchstaben, Bindestriche, ä = ae). Am einfachsten eine ähnliche Szene kopieren und anpassen.

Alle Sammlungen (z. B. Tiergänge) haben dasselbe Bild `sammlung`, eine Mappe auf Weiß. Es ist die einzige Szene ohne Matte und steht als fertiges SVG in `zeichnung`.

- `feld: [9, 6]` ist die Größe des Bildausschnitts, immer im Verhältnis 3:2. Die Matte füllt das ganze Bild. Ein Paar oder ein kleiner Kreis: `[6, 4]`, normal: `[9, 6]`, große Aufbauten: `[12, 8]`.
- Eine Matte (in echt 1 x 1 m) ist in diesen Maßen 1,5 x 1,5 groß, weil auch die Personen größer gezeichnet sind als in echt. Fugen liegen also bei 1.5, 3, 4.5 …
- `matten: [0.75, 0.75]` verschiebt das Raster: Von links und von oben liegt dort eine Fuge, z. B. damit eine Startlinie oder Zone genau auf einer Fuge endet.
- `rot: [[x, y, breite, hoehe]]` färbt Matten rot, z. B. für eine Zone. Die Ränder müssen auf Fugen liegen.
- `fugen: 'breit'` zeichnet dicke Mattenritzen.
- Pfeile zeigen immer eine echte Bewegung von Personen, Bällen oder Geräten, nie eine Reihenfolge („der Nächste ist dran“).
- Orte zählen in denselben Maßen von der linken oberen Ecke aus. Winkel: 0 = rechts, 90 = unten, 180 = links, -90 = oben.
- Links und rechts gelten aus Sicht der Person. Schaut sie nach rechts (`blick: 0`), ist ihr linker Arm oben im Bild.
- Was später in der Szene steht, liegt weiter oben. Flache Dinge (Weichboden, Reifen, Karten, Gürtel) und Pfeile liegen immer unter den Personen.

### Personen

| Befehl | Bedeutung |
| --- | --- |
| `person(x, y, { blick, farbe, haltung, trainer })` | Person. `haltung` ist der Name aus der Übersicht ohne `person-`, z. B. `'sitzend'`. `farbe`: `'blau'`, `'schwarz'`. Der Trainer ist immer grau, die Haarfarben wechseln von selbst |
| `person(x, y, { arme: { links: [x, y] }, beine: { rechts: [x, y] } })` | führt einzelne Arme oder Beine bis zu einem Ort |
| `person(x, y, { waagerecht: true, arme: … })` | die Arme sind waagerecht auf Schulterhöhe gestreckt und gehen ohne Strich in die Schulter über. Gilt es nur für einen Arm: `waagerecht: 'links'`. Im Liegen ist das von selbst so (abschalten mit `false`). Geht auch mit `'haende-vor'` und `'hand-vor'` |
| `person(x, y, { springt: true })` | in der Luft: Neben der Person liegt ihr Schatten auf der Matte (auf roter Fläche rötlich). Mit einer Zahl die Höhe in Metern, z. B. `springt: 1.2` |
| `person(x, y, { blass: 0.45 })` | dieselbe Person kurz vorher, z. B. vor dem Umfallen. Danach beiden dasselbe Aussehen geben: `wie(vorher, nachher)` |
| `wie(person, vorbild)` | dieselbe Person noch einmal, z. B. in der zweiten Hälfte eines geteilten Bildes: gleiche Haut- und Haarfarbe |
| `person(x, y, { haut: 'dunkel' })` | legt die Hautfarbe fest: `'hell'`, `'mittel'` oder `'dunkel'`. Ohne Angabe wechselt sie von selbst |
| `person(x, y, { haende: 'flach', arme: … })` | Handflächen statt runder Hände, z. B. wenn zwei sich gegeneinander drücken (Personen, die nach rechts oder links schauen) |
| `schlag([x, y], richtung, { klein })` | drei kurze Striche, wo etwas auf die Matte schlägt, z. B. eine Hand bei der Fallschule oder ein geworfener Stab. `richtung` zeigt vom Körper weg. `klein: true`: nur zwei kurze Striche, wenn viele klatschen |
| `person(x, y, { arme: false })` | ohne hängende Arme, z. B. in einem engen Pulk. Führt man einen Arm irgendwohin, fällt der hängende Arm auf dieser Seite von selbst weg |
| `person(x, y, { rennt: true })` | drei Bewegungsstriche hinter dem Rücken. Für Personen, die schnell rennen, auch zusätzlich zum Pfeil |
| `halten(a, 'links', b, 'bein', 'rechts')` | `a` hält mit der linken Hand das rechte Bein von `b` fest (oder den `'arm'`). `b` braucht eine Haltung, bei der dieses Bein oder dieser Arm noch fehlt, z. B. `'rumpf'` |
| `umklammern(a, 'links', b, 'rechts')` | `a` umklammert den rechten Arm von `b`: Der linke Arm von `a` geht darunter durch, der andere darüber. Alle drei Arme vorher mit `arme` angeben, die von `a` angewinkelt. Beispiel: `die-reise-zum-kodokan` |
| `einhaken(a, 'rechts', b, 'links')` | Zwei Stehende haken sich unter: Der rechte Arm von `a` geht unter dem linken Arm von `b` durch, die Hand schaut vor dessen Brust heraus. Beide Arme vorher angewinkelt mit `arme` und `waagerecht: true` angeben, der Aufruf kommt nach allen Personen. Beispiel: `kaempfen-im-kreis` |
| `kette(personen, { ring, eingehakt })` | Nachbarn fassen sich an den Händen oder haken sich ein, mit `ring: true` im Kreis |
| `punkt(person, vor, rechts)` | Ort am Körper in cm, z. B. die rechte Schulter: `punkt(p, 0, 35)` |
| `rund(x, y, radius, winkel)` | Ort auf einem Kreis, für Aufstellungen im Kreis: `person(...rund(3, 2, 1.5, 90))` |

Ein angewinkeltes Bein bekommt zwei Orte, erst das Knie, dann den Fuß: `beine: { rechts: [[5.2, 3.6], [5.5, 4.1]] }`. Arme gehen genauso, erst der Ellbogen, dann die Hand. Mit `waagerecht: true` fällt auch hier der Strich an der Schulter weg.

Liegen zwei Personen übereinander, am besten `'rumpf'` oder `'rumpf-ruecken'` nehmen und Arme und Beine selbst angeben. Sonst schauen Reste von verdeckten Händen und Füßen hervor. Die untere Person bekommt `verdeckt: true`: Dann hat sie weder Gürtel noch Revers, von denen sonst kleine Stücke zu sehen wären.

### Geräte, Symbole und Wege

| Befehl | Bedeutung |
| --- | --- |
| `teil('weichboden', x, y, { drehung, groesse, farbe })` | Gerät aus `bauteile/` |
| `gurt(von, nach, { bogen, farbe })` | Gürtel als Leine oder Seil |
| `linie(von, nach)` | weiße Linie auf der Matte, z. B. die Startlinie |
| `trennung(x)` | teilt das Bild mit einem schrägen Schnitt in zwei Szenen, z. B. links mit und rechts ohne Musik. `x` ist die Mitte, oben liegt der Schnitt 25 cm weiter rechts, unten 25 cm weiter links (bei 9 x 6). `trennung(x, y)` schneidet zusätzlich quer, dann sind es vier Felder. `trennung(null, y)` schneidet nur quer, für zwei Reihen übereinander. Beispiele: `partnerduelle-am-platz`, `reihenstaffeln` |
| `marke('ameise', { an: person, seite: 180 })` | Symbol auf weißer Scheibe, direkt neben einer Person oder einer Gruppe (`an: [a, b]`). Fester Ort: `{ x, y }`. `grund: 'gelb'` färbt die Scheibe, `fuellung: 1.1` macht nur das Symbol darin größer |
| `symbol('stern', { an: person, seite: 0 })` | Symbol ohne Scheibe |
| `sprechblase(['feuer', 'wasser'], { an: trainer, seite: 'rechts', groesse: 1.2 })` | Sprechblase rechts oder links neben der Person. `groesse` vergrößert nur die Symbole darin. Zahl und Symbol gehören zusammen: `[['zwei', 'hand'], ['vier', 'fuss']]`. `betont: { hand: 'lila', fuss: 'gelb' }` hinterlegt Symbole farbig. `versatz: -0.5` setzt die Blase höher, `0.5` tiefer (in Metern). Kurze Wörter: `['hey']`, `['hi']`, `['hajime']`, hier vergrößert `groesse` auch die Blase. Bei Symbolen vergrößert `blase: 1.4` die ganze Blase samt Inhalt |
| `kontakt('gelb', [x, y], [x, y])` | Flecken unter Körperteilen, die die Matte berühren: Füße `'gelb'`, Hände `'lila'`. In der Sprechblase dieselben Körperteile mit `betont` genauso hinterlegen |
| `pfeil(von, nach, { bogen, beidseitig, huepfen: 3 })` | Laufweg. `von` und `nach` sind Personen, Geräte oder `[x, y]`. `huepfen` ist die Zahl der Sprünge (nach links negativ, z. B. `-3`, damit die Bögen oben sind), `hoehe` die Sprunghöhe in Metern |
| `weg([ort, ort, ort], { eckig: 1 })` | Laufweg über mehrere Orte. `eckig`: gerade Strecken, die Zahl ist der Radius der Ecken in Metern |
| `kreisbahn(x, y, radius, vonWinkel, bisWinkel)` | Laufweg auf einem Kreis. Auch als Bogen neben einem Päckchen für eine Rolle, Beispiel: `zwei-phasen-fangen` |
| `ballweg(von, nach, { bogen, farbe })` | Weg des Balls, gestrichelt. `farbe` (geht bei allen Pfeilen): farbig mit dunklem Rand, z. B. bei mehreren Bällen in der Farbe des Balls. Kreuzen sich zwei farbige Wege, setzt der spätere dort kurz aus |

### Darum kümmert sich das Skript selbst

- Gürtel: höchstens zwei Farben pro Bild, von Bild zu Bild andere. Passt die Mischung nicht, in der Szene neben `feld` selbst festlegen: `guertel: ['gelb', 'gruen']` (möglich sind `gelb`, `orange`, `gruen`, `blau`, `braun`).
- Hautfarben: Die meisten Personen sind hell, etwa jede fünfte hat mittlere oder dunkle Haut, auch mancher Trainer. Passt es zur Rolle nicht (z. B. dunkle Haut gerade im schwarzen Team), mit `haut` selbst festlegen.
- Symbole sitzen genau in der Mitte ihrer Scheibe oder Blase und wirken gleich groß.
- Marken stehen immer im gleichen, kleinen Abstand neben der Person.
- Pfeile enden kurz vor Personen und Geräten und laufen unter ihnen durch.
- Alle Umrisse sind gleich dick, egal wie groß das Feld ist.
- Es warnt, wenn etwas zu nah am Bildrand ist, eine Marke etwas überdeckt oder ein Arm zu lang ist.

## Neues Bauteil oder Symbol

Eine SVG-Datei in `bauteile/` oder `symbole/` anlegen, am besten eine vorhandene kopieren.

- Bauteile: 100 Einheiten = 1 in den Maßen der Szene, der Nullpunkt liegt in der Mitte, Personen schauen nach rechts.
- Größe: Personen sind absichtlich größer gezeichnet als in echt (rund 100 cm breit), damit man sie auf der Karte erkennt. Die Matten wachsen mit, 1 m Matte sind 150 Einheiten (`MATTE` in `bauen.mjs`). Geräte deshalb nach Augenmaß passend zu den Personen zeichnen, nicht nach dem Zollstock.
- Geräte und Personen immer von oben zeichnen, eine Seitenansicht passt nicht zum Rest. Einzige Ausnahme ist das Hütchen: Von oben erkennt man es kaum, deshalb steht es schräg von der Seite da und wird nie gedreht.
- Symbole: Lage und Größe sind egal, das Skript zentriert sie.
- Erlaubt sind `path` (nur mit den Befehlen M, L, C, Z), `circle` und `rect`, ohne `transform` und ohne Gruppen.
- Locker hängende Arme stehender Personen bekommen `data-arm="links"` oder `data-arm="rechts"`, dann lässt das Skript sie bei Bedarf weg.
- Gestreckte Arme bekommen `data-naht="weg"` (vier Ecken: Schulter, Hand, Hand, Schulter). Im Liegen und mit `waagerecht: true` formt das Skript daraus den glatten Übergang zur Schulter.
- Der schwarze Umriss kommt von selbst. Flächen mit `class="farbe"` lassen sich mit `farbe` umfärben.
- Bänder wie der Gürtel bestehen aus zwei gleichen Linien: unten der dunkle Rand mit `class="rand"`, darüber die Farbe.
- Liegt ein neues Gerät flach auf der Matte, seinen Namen in `bauen.mjs` bei `FLACH` ergänzen.

## Regeln für die Bilder

- So wenig Personen und Details wie möglich, aber die Spielidee muss auch klein auf der Karte erkennbar sein.
- Inhalt gleichmäßig über das Bild verteilen: nicht an einer Stelle drängen, während woanders ein großes Stück leer bleibt. Lieber Personen und Pfeile verschieben oder das Feld verkleinern, als zum Füllen etwas dazuzuzeichnen. Das ganze Bild darf genutzt werden, auch oben links.
- Personen sind Oval und Kreis. Bei stehenden Personen hängen die Arme eng am Körper. Ausgestreckte Arme und Beine nur zeigen, wenn sie für das Spiel wichtig sind.
- Im Stehen und Knien ist zwischen Arm und Körper normalerweise ein Strich. Ohne Strich sind Arme, die waagerecht auf Schulterhöhe gestreckt sind (`waagerecht: true`, dazu `arme-seitlich` und `arme-beine-weit`), und die Arme aller Liegenden, damit man die Form des Judogis sieht. Liegt ein Arm am Körper, trennt sie nur eine Linie von der Hand bis zur Achsel. Greift im Stehen eine Hand tiefer oder höher, bleibt der Strich.
- Sind in einem geteilten Bild (z. B. zwei Staffeln) auf beiden Seiten dieselben Personen, müssen Haut, Haare und Teamfarbe gleich sein: immer `wie` verwenden. Änderungen an einer Hälfte auch in der anderen machen.
- Weiß ist normal. Blau sind Fänger, eine andere Rolle oder das zweite Team. Rot ist eine Zone. Grau ist der Trainer.
- Kein Text im Bild, außer ganz kurzen Rufen in Sprechblasen, die man in jeder Sprache versteht, wie „Hey“, „Hi“ und „Hajime!“. Deutsche Wörter durch Symbole ersetzen, weil die Seite vielleicht einmal in andere Sprachen übersetzt wird. Neue Wörter als Symbol anlegen (Großbuchstabe von -40 bis 40 hoch) und in `bauen.mjs` bei `WOERTER` eintragen. Symbole nur, wenn das Spiel sonst nicht zu erkennen ist.
- Das Bild muss zu Ablauf, Aufbau und Hinweisen im Eintrag passen (z. B. beim Karottenziehen nicht an den Füßen ziehen). Ändert sich das Spiel, auch die Szene prüfen.
- Bauteile und Symbole, die in keinem Bild mehr vorkommen, löschen.
