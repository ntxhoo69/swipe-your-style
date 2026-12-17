# Projektkontext „Swipe your style“

Stand: 16.12.2026. Quellen: Trello-Board „Berufsschule“, Anforderungen Version 2, Abgleich mit dem Pflichtenheft, Mockups, Teamentscheidungen aus den Projekt-Chats.

Kennzeichnung:
- **Ohne Markierung:** entschieden oder in den Projektunterlagen dokumentiert
- **[Vorschlag]:** Formulierung von Claude, vom Team noch nicht bestätigt
- **[Offen]:** keine Angabe gefunden, muss das Team festlegen

Das Lastenheft und das aktuelle Pflichtenheft (Word-Anhänge in Trello) konnten für dieses Dokument nicht geöffnet werden. Angaben zum Pflichtenheft stammen aus dem Abgleich vom 12.11.2026 mit Version 0.2.

## 1. Projektauftrag / Lastenheft

- **Produkt:** Mode-App, in der Nutzer Outfits und einzelne Kleidungsstücke per Swipe bewerten, gemerkte Artikel in Favoriten sammeln, persönliche Vorschläge bekommen und zum Shop des Anbieters weitergeleitet werden.
- **Ziel [Vorschlag]:** Nutzer finden schnell und spielerisch Outfits, die zu ihrem Stil passen, und kommen mit einem Klick zum Produkt.
- **Problemstellung [Vorschlag]:** Onlineshops zeigen sehr viele Einzelteile. Passende, komplette Outfits zu finden kostet Zeit, und Suchfilter setzen voraus, dass man schon weiß, was man will.
- **Zielgruppe [Vorschlag]:** Modeinteressierte, die vor allem am Smartphone stöbern und Inspiration suchen. Altersgruppe **[Offen]**.

**Abgrenzung (wird nicht umgesetzt)**
- Kein Admin-Bereich, Produktdaten kommen per Import
- Keine Größenberatung (Pflichtenheft 2.4)
- [Vorschlag] Kein eigener Warenkorb und keine Bezahlung, der Kauf läuft beim Anbieter

## 2. Anforderungen (Version 2)

Alle Muss-Anforderungen bilden das MVP.

### Funktional

| ID | Prio | Anforderung |
|---|---|---|
| F1 | Muss | Registrierung mit Name, E-Mail und Passwort |
| F2 | Muss | Login und Logout |
| F3 | Soll | Passwort zurücksetzen (Link per E-Mail) |
| F4 | Muss | Konto und alle Daten löschen, mit Bestätigung (DSGVO) |
| F5 | Muss | Beim ersten Start Lieblingsstile wählen; Pflichtschritt, nicht überspringbar |
| F6 | Soll | Lieblingsfarben und Größen angeben |
| F7 | Soll | Präferenzen im Profil ändern („Stil bearbeiten“) |
| F8 | Muss | Outfits als Karten nacheinander anzeigen |
| F9 | Muss | Rechts = Like, links = Dislike, zusätzlich per Button |
| F10 | Muss | Jeden Swipe mit Richtung und Zeitpunkt speichern (nur mit Einwilligung, F23) |
| F11 | Soll | Outfit-Detail öffnen, Einzelteile im Teil-Detail ansehen |
| F12 | Kann | Letzten Swipe rückgängig machen |
| F13 | Muss | Vorschläge aus Präferenzen und bisherigen Swipes |
| F14 | Soll | Verworfene Outfits nicht erneut zeigen; aus Favoriten entfernte dürfen wieder erscheinen |
| F15 | Kann | Nach Kategorie, Farbe oder Preis filtern |
| F16 | Muss | Gelikte Outfits landen automatisch in den Favoriten; Einzelteile über ♥ im Teil-Detail |
| F17 | Muss | Favoriten anzeigen (zuletzt gemerkt zuerst) und entfernen |
| F18 | Kann | Gesamtwert der Favoriten anzeigen |
| F19 | Muss | Detailansicht mit Bild, Name, Preis und Anbieter |
| F20 | Muss | Weiterleitung zum Produkt beim Anbieter (im Browser) |
| F21 | Soll | Anbieter und Produkte per Import pflegen |
| F22 | Kann | Nur Produkte mit gültigem Lizenzstatus anzeigen |
| F23 | Muss | Einwilligung zum Speichern der Swipes als Checkbox beim Registrieren, nicht vorausgewählt |
| F24 | Soll | Leerzustand, wenn der Stapel leer ist oder der Filter nichts findet |
| F25 | Kann | Entfernen aus den Favoriten rückgängig machen |
| F26 | Kann | Sammlungen; ein Outfit kann in mehreren sein |
| F27 | Kann | Profil bearbeiten (Name, Bild) |
| F28 | Kann | Statistiken im Profil |
| F29 | Kann | Einstellungen (Benachrichtigungen, Design, Hilfe, Über die App) |
| F30 | Muss | Teil und Outfit verlinken sich in den Favoriten gegenseitig per Bild |

### Nicht-funktional

| ID | Prio | Anforderung |
|---|---|---|
| NF1 | Muss | Passwörter nur als Hash speichern |
| NF2 | Muss | Datenschutz: Einwilligung, Datenschutzerklärung, Datenlöschung |
| NF3 | Muss | Swipen ist ohne Anleitung verständlich |
| NF4 | Soll | Nächste Karte lädt ohne spürbare Verzögerung (unter 1 s) |
| NF5 | Soll | Funktioniert auf Smartphone und Desktop |
| NF6 | Soll | Code im Git-Repo versioniert und dokumentiert |
| NF7 | Kann | Barrierefreiheit: Kontraste, Bedienung auch per Tastatur oder Buttons |
| NF8 | Muss | Produktbilder und Anbieterdaten dürfen genutzt werden |
| NF9 | Soll | Hinweis ohne Internetverbindung, Swipen pausiert |

Das Pflichtenheft nennt zusätzlich HTTPS, tägliche Backups, Schutz vor SQL-Injection, Anmeldung und Favoriten unter 2 s sowie Empfehlungen unter 3 s.

### Prioritäten, die das Team prüfen sollte

- **F11 (Soll):** F16 und F30 sind Muss und brauchen das Teil-Detail. F11 müsste also auch Muss sein.
- **F21 (Soll):** Ohne Import gibt es keine Produkte in der App. Mindestens ein einmaliger Startdaten-Import ist faktisch Muss.
- **F14 (Soll), F22 (Kann) und NF5 (Soll):** Im Pflichtenheft 0.2 sind alle drei Muss, NF5 dort einschließlich Tablet.

## 3. Klassendiagramm (Version 3, aus Trello)

MVP-Umfang (alle Muss-Anforderungen). Diagrammdatei: `Klassendiagramm.drawio` (Anhang der Trello-Karte).

**Klassen**
- **Empfehlungsalgorithmus:** `+ berechneVorschlaege(nutzer: Nutzer) : List<Artikel>`
- **Nutzer:** `- id: int`, `+ name: String`, `+ email: String`, `- passwortHash: String`, `- einwilligungSwipes: bool`, `- einwilligungAm: DateTime`, `+ praeferenzen: Praeferenzen`, `+ favoriten: Favoriten`; `+ registrieren(email, passwort, einwilligung): bool`, `+ anmelden(email, passwort): bool`, `+ abmelden(): void`, `+ kontoLoeschen(): bool`
- **Präferenzen:** `+ lieblingsfarbe: String`, `+ stile: List<Stil>`; `+ aendern(farbe, stile): void`
- **Favoriten:** `+ eintraege: List<FavoritenEintrag>`; `+ hinzufuegen(artikel, herkunftsOutfit?): bool`, `+ entfernen(artikel): bool`, `+ anzeigen(): List<FavoritenEintrag>` (zuletzt gemerkt zuerst)
- **FavoritenEintrag:** `+ artikel: Artikel`, `+ gemerktAm: DateTime`, `+ herkunftsOutfit: Outfit [0..1]`
- **Swipe:** `+ richtung: Richtung`, `+ zeitpunkt: DateTime`
- **Artikel {abstract}:** `# id: int`, `# name: String`, `# bild: String (URL)`, `# stil: Stil`; `+ anzeigen(): void`
- **Outfit** (erbt von Artikel): `- teile: List<Kleidungsstueck>`; `+ getTeile()`, `+ getGesamtpreis(): decimal`
- **Kleidungsstück** (erbt von Artikel): `- link: String`, `- farbe: String`, `- preis: decimal`, `- anbieter: Anbieter`; `+ weiterleiten(): String`, `+ getOutfits(): List<Outfit>`
- **Anbieter:** `+ name: String`, `+ url: String`, `+ lizenzstatus: Lizenzstatus`
- **Enums:** `Stil` (STREETWEAR, OLD_MONEY, Y2K, TECHWEAR, MINIMAL, …), `Richtung` (RECHTS = speichern, LINKS = überspringen), `Lizenzstatus` (PARTNERSCHAFT, KI_GENERIERT)

**Beziehungen**
- Empfehlungsalgorithmus → Nutzer, Swipe, Artikel: Abhängigkeit (use)
- Nutzer 1 ◆ 1 Präferenzen, Nutzer 1 ◆ 1 Favoriten, Nutzer 1 ◆ 0..* Swipe: Komposition
- Swipe 0..* → 1 Artikel („bezieht sich auf“)
- Favoriten 1 ◆ 0..* FavoritenEintrag: Komposition
- FavoritenEintrag 0..* → 1 Artikel („merkt“); FavoritenEintrag 0..* → 0..1 Outfit („gemerkt aus“)
- Outfit, Kleidungsstück → Artikel: Vererbung
- Outfit 0..* ◇ 1..* Kleidungsstück: Aggregation („besteht aus“), beidseitig navigierbar
- Anbieter 1 → 0..* Kleidungsstück („liefert“)

**Bewusst noch nicht im Diagramm:** F3, F6 (Größen), F12, F15, F21, F26, F27

## 4. User Flow (aus Trello)

Whiteboard: https://claude.ai/code/artifact/1e45b2fb-4d7f-4121-a9ba-52ea3d18c60f

- **Einstieg & Konto:** Startseite, Registrieren → Präferenzen festlegen, Anmelden, Passwort vergessen, Impressum/Datenschutz
- **Discover:** Swipe-Schleife (✕/♥ → nächste Karte, bis der Stapel leer ist), Rückgängig, Filter-Overlay, Leerzustand, Keine Verbindung
- **Favoriten:** Raster (zuletzt gemerkt zuerst), Sammlungen, Entfernen mit „Rückgängig“
- **Outfit-Detail → Teil-Detail → Anbieter-Webseite** (extern)
- **Profil:** Profil bearbeiten, Stil bearbeiten, Einstellungs-Seiten, Abmelden

Entscheidungen: Die Stapelgröße richtet sich nach dem Produkt-Suchvolumen je Filter. Kein Treffer beim Filter ergibt denselben Leerzustand wie ein leerer Stapel. Der Stapel bleibt beim Tab-Wechsel erhalten.

## 5. Tech-Stack

| Bereich | Stand |
|---|---|
| Plattform | [Offen] Mockups sind für Smartphones angelegt (390 × 844), NF5 verlangt auch Desktop. Das spricht für eine responsive Web-App. |
| Frontend | [Offen] |
| Backend | [Offen] Das Pflichtenheft nennt JDBC, das legt Java nahe. |
| Datenbank | Relationale SQL-Datenbank (Pflichtenheft); Produkt [Offen] |
| Auth | E-Mail und Passwort, Passwort nur als Hash; Session oder Token [Offen] |
| Hosting | [Offen] |
| CI/CD | [Offen] Trello-Karte ist noch leer |

## 6. Produktdaten

- Herkunft: Import, kein Admin-Bereich. Lizenzstatus pro Anbieter: PARTNERSCHAFT oder KI_GENERIERT.
- In Prüfung (Luca, Y; Karte in „Review“):
  - Beispieldaten: https://github.com/madiha2323/Api
  - Katalog mit laut Karte 2700 Produkten: https://github.com/arturayupov/womens-fashion-catalog-open-data
- [Offen] Welche Quelle wird es? Erlaubt die Lizenz auch die Nutzung der Bilder (NF8)?
- [Offen] Woher kommen fertige Outfits, also die Zuordnung von Teilen zu einem Outfit?

## 7. Empfehlungsalgorithmus

Festgelegt:
- Grundlage sind Präferenzen (Pflicht) und bisherige Swipes
- Neue Nutzer sehen Outfits ihrer gewählten Stile, gelikte Stile kommen danach häufiger
- Verworfene Outfits erscheinen nicht wieder

[Vorschlag] Regelbasiert mit Punkten, kein ML:

`Punkte(Artikel) = 3 · S + 1 · F + 2 · L − 2 · D`

- **S:** 1, wenn der Stil des Artikels zu den gewählten Lieblingsstilen gehört, sonst 0
- **F:** 1, wenn die Farbe zur Lieblingsfarbe passt, sonst 0
- **L:** Anteil der Likes an allen Swipes des Nutzers in diesem Stil (0 bis 1)
- **D:** Anteil der Dislikes an allen Swipes des Nutzers in diesem Stil (0 bis 1)
- **3, 1, 2, 2:** Gewichte, frei gewählte Startwerte zum Testen

Ohne Swipes in einem Stil sind L und D gleich 0. Etwa jede fünfte Karte kommt zufällig aus einem anderen Stil, damit Nutzer Neues entdecken. Ohne Einwilligung (F23) zählen nur S und F.

[Offen] F14 ohne Einwilligung: Wenn keine Swipes gespeichert werden, kann die App verworfene Outfits nicht dauerhaft ausblenden. Möglich wäre, sie nur während der Sitzung zu merken.

## 8. Design

Wireframes und Mockups: https://claude.ai/artifact/1nhz3AQxZdaRMQgcL6EUPg

| Rolle | Wert |
|---|---|
| Primär | `#E8452C` („Style“ im Logo, Merken, aktiver Menüpunkt) |
| Text und Hauptbuttons | `#111111` |
| Hintergrund | `#FFFFFF` |
| Sekundärtext | `#5B5B63` |
| Rahmen | `#E4E4E7` |
| Kartenfläche | `#F5F5F4` |
| Warnung | `#B91C1C` (nur Systemfarbe, z. B. Konto löschen) |
| Sand [Vorschlag] | `#EFEAE5` (Avatar, leere Zustände) |

- **Schrift:** Manrope für Überschriften, Inter für Text
- **Komponenten:** Radius 15 px, Rahmen 1,5 px, Buttons 52 px hoch, runde Swipe-Buttons 72 px
- **Navigation:** Discover, Favoriten, Profil (unten)
- **Screens:** Startseite, Registrieren, Anmelden, Präferenzen, Discover, Outfit-Detail, Teil-Detail, Favoriten, Profil, Konto löschen
- **Logo [Offen]:** Entwurf B (Swipe-S) ist vorläufig eingebaut, vier Entwürfe liegen vor: https://claude.ai/artifact/CXTwZouzgfURQcT75nWX6T

## 9. Rahmen

| Person | Rolle |
|---|---|
| Dominik Borovicka | Frontend und Design |
| Luca | Datenbank und Technik |
| Y | Laut Kartenzuordnung mit Luca bei Klassendiagramm und Datenbankschema; Name und Rolle [Offen] |
| Angelina Groz | Laut Kartenzuordnung bei Wireframes/Mockups und CI/CD; Rolle [Offen] |

- Tools: Trello (https://trello.com/b/gVKYY9we/berufsschule), draw.io
- Laut Pflichtenheft zu liefern: Benutzerhandbuch, Installationshinweise, Testprotokoll
- [Offen] Zeitraum und Abgabetermin (keine Trello-Karte hat ein Fälligkeitsdatum)
- [Offen] Was die Berufsschule bewertet und in welcher Form abgegeben wird

## 10. Konventionen

- Projektname: „Swipe your style“, nicht „Swipe your outfit“. In Logo und Mockups steht „SwipeYourStyle“; ob das so bleibt, ist [Offen].
- Begriffe: „Favoriten“ statt „Merkliste“; „Artikel“ ist der Oberbegriff für Outfit und Kleidungsstück
- Bezeichner im Klassendiagramm sind deutsch (`Nutzer`, `kontoLoeschen()`)
- [Vorschlag] Im Code ebenfalls deutsche Fachbegriffe ohne Umlaute, damit Code und Diagramm zusammenpassen
- [Vorschlag] Git: `main` bleibt lauffähig, pro Aufgabe ein Branch wie `feature/F9-swipen`, Merge per Pull Request mit einem Review
- [Offen] Repository: Adresse und Plattform

## 11. Aktueller Stand

Das Projekt ist in der Konzeption. Anwendungscode ist in den Unterlagen nicht dokumentiert, es gibt nur klickbare Prototypen.

| Status in Trello | Karten |
|---|---|
| Review | Wireframes/Mockups, User Stories/Anforderungen, Sitemap, User Flow, Risikoliste, Prüfung der API-Daten |
| In Bearbeitung | Klassendiagramm, Use-Case-Diagramm, Lastenheft, Pflichtenheft |
| Offen | Datenbankschema, CI/CD |
| Abgeschlossen | – |

**Nächste Schritte [Vorschlag]**
1. Abgabetermin und Bewertungskriterien klären, dann Meilensteine in Trello eintragen
2. Tech-Stack im Team festlegen
3. Karten in „Review“ gemeinsam abnehmen
4. Pflichtenheft an Anforderungen Version 2 anpassen
5. Klassendiagramm abschließen und daraus das Datenbankschema ableiten
6. Repository anlegen und mit Registrieren, Präferenzen und Discover beginnen
