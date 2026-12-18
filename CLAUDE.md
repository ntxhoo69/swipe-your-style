# Swipe your style

Schulprojekt (Berufsschule, Fachinformatiker Anwendungsentwicklung). Mode-App: Nutzer swipen Outfits und Kleidungsstücke (rechts = Like/merken, links = Dislike), gemerkte Artikel landen in den Favoriten, ein regelbasierter Algorithmus macht Vorschläge, und über einen Link geht es zum Shop des Anbieters. Kein Warenkorb, keine Bezahlung, kein Admin-Bereich.

**Vollständiger Kontext:** [docs/projektkontext.md](docs/projektkontext.md). Dort stehen Anforderungen F1–F30 und NF1–NF9, Klassendiagramm, User Flow, Algorithmus, Design-Tokens, Team und offene Punkte. Lies die Datei, bevor du Features umsetzt.

## Quellen
- Trello-Board „Berufsschule“: https://trello.com/b/gVKYY9we/berufsschule (Trello-Connector verfügbar, Karten enthalten aktuelle Entscheidungen)
- Wireframes/Mockups: https://claude.ai/artifact/1nhz3AQxZdaRMQgcL6EUPg
- User Flow: https://claude.ai/code/artifact/1e45b2fb-4d7f-4121-a9ba-52ea3d18c60f
- Logo-Entwürfe: https://claude.ai/artifact/CXTwZouzgfURQcT75nWX6T

## Stand
Repo: https://github.com/ntxhoo69/swipe-your-style (Solution `Berufsschule.sln`). Erstes Gerüst steht, Fachlogik fehlt noch.

| Teil | Technik | Stand |
|---|---|---|
| `backend/` | C#, ASP.NET Core Minimal API, .NET 10, OpenAPI | `Program.cs` liefert nur das Frontend als statische Dateien aus, noch keine Endpunkte |
| `frontend/` | HTML, CSS, JavaScript ohne Framework | Discover-Seite mit Kategorien und Kleidungsart-Filter |
| `API.md` | API-Vertrag zwischen Frontend und Backend | nur Überschrift |

Starten: `dotnet run --project backend`, dann http://localhost:5000 (Profil `https`: zusätzlich https://localhost:7013).

Weiterhin **offen**: konkrete SQL-Datenbank und Zugriffsweg (ADO.NET oder Entity Framework Core). Das Pflichtenheft nennt noch JDBC, das gilt mit C# nicht mehr. Triff diese Entscheidungen nicht, ohne nachzufragen. Die App soll responsiv auf Smartphone und Desktop laufen.

## Klassendiagramm (Version 3, MVP)
Quelle: Trello-Karte „Klassendiagramm“, Datei `Klassendiagramm.drawio`. Datenmodell und Backend folgen diesem Diagramm.

```
Empfehlungsalgorithmus
  + berechneVorschlaege(nutzer: Nutzer): List<Artikel>
Nutzer
  - id: int, + name: String, + email: String, - passwortHash: String
  - einwilligungSwipes: bool, - einwilligungAm: DateTime
  + praeferenzen: Praeferenzen, + favoriten: Favoriten
  + registrieren(email, passwort, einwilligung): bool
  + anmelden(email, passwort): bool, + abmelden(): void, + kontoLoeschen(): bool
Praeferenzen
  + lieblingsfarbe: String, + stile: List<Stil>
  + aendern(farbe, stile): void
Favoriten
  + eintraege: List<FavoritenEintrag>
  + hinzufuegen(artikel, herkunftsOutfit?): bool, + entfernen(artikel): bool
  + anzeigen(): List<FavoritenEintrag>   // zuletzt gemerkt zuerst
FavoritenEintrag
  + artikel: Artikel, + gemerktAm: DateTime, + herkunftsOutfit: Outfit [0..1]
Swipe
  + richtung: Richtung, + zeitpunkt: DateTime
Artikel {abstract}
  # id: int, # name: String, # bild: String (URL), # stil: Stil
  + anzeigen(): void
Outfit extends Artikel
  - teile: List<Kleidungsstueck>
  + getTeile(): List<Kleidungsstueck>, + getGesamtpreis(): decimal
Kleidungsstueck extends Artikel
  - link: String, - farbe: String, - preis: decimal, - anbieter: Anbieter
  + weiterleiten(): String, + getOutfits(): List<Outfit>
Anbieter
  + name: String, + url: String, + lizenzstatus: Lizenzstatus

enum Stil          { STREETWEAR, OLD_MONEY, Y2K, TECHWEAR, MINIMAL, ... }
enum Richtung      { RECHTS /* speichern */, LINKS /* ueberspringen */ }
enum Lizenzstatus  { PARTNERSCHAFT, KI_GENERIERT }
```

Beziehungen:
- Nutzer 1 ◆ 1 Praeferenzen · Nutzer 1 ◆ 1 Favoriten · Nutzer 1 ◆ 0..* Swipe (Komposition)
- Swipe 0..* → 1 Artikel („bezieht sich auf“)
- Favoriten 1 ◆ 0..* FavoritenEintrag; FavoritenEintrag 0..* → 1 Artikel („merkt“), 0..* → 0..1 Outfit („gemerkt aus“)
- Outfit 0..* ◇ 1..* Kleidungsstueck (Aggregation, beidseitig navigierbar)
- Anbieter 1 → 0..* Kleidungsstueck („liefert“)
- Empfehlungsalgorithmus nutzt Nutzer, Swipe, Artikel (Abhängigkeit)

Noch nicht im Diagramm (Soll/Kann): F3, F6 (Größen), F12, F15, F21, F26, F27.

## Use Cases (Spezifikation v1.0 vom 13.11.2026)
Volltext mit Haupt- und Alternativabläufen: [docs/Use-Case-Spezifikation_Swipe-Your-Style.pdf](docs/Use-Case-Spezifikation_Swipe-Your-Style.pdf)

Akteure: Nutzer, Admin (Spezialisierung von Nutzer), Anbieter-Webseite (externes System).

| UC | Name | Beziehung | Kern |
|---|---|---|---|
| UC01 | Registrieren | | Name, E-Mail, Passwort; Validierung, E-Mail eindeutig, Hash; danach weiter zu UC04 |
| UC02 | Anmelden | | Fehlermeldung verrät nicht, ob E-Mail oder Passwort falsch war |
| UC03 | Passwort zurücksetzen | extend UC02 | Zeitlich begrenzter Link per Mail, danach ungültig; unbekannte Adresse → dieselbe neutrale Meldung |
| UC04 | Präferenzen festlegen | | Lieblingsfarbe und Stil; nach Registrierung oder im Profil |
| UC05 | Swipen | include UC06 | Swipe mit Richtung und Zeitpunkt speichern; rechts → UC07; Stapel leer → Hinweis |
| UC06 | Empfehlungen berechnen | include von UC05 | `berechneVorschlaege(nutzer)`; ohne Präferenzen und Swipes → Standardreihenfolge |
| UC07 | Zu Favoriten hinzufügen | extend UC05 | Keine Duplikate |
| UC08 | Favoriten anzeigen | | Bild, Name, Anbieter; leer → Hinweis |
| UC09 | Zum Anbieter weiterleiten | extend UC08 | Link in neuem Tab; ungültig → Fehlerhinweis |
| UC10 | Aus Favoriten entfernen | extend UC08 | |
| UC11 | Kleidungsstücke verwalten | Admin | Durch Import ersetzt, siehe unten |
| UC12 | Anbieter und Lizenzen verwalten | Admin | Durch Import ersetzt, siehe unten |

**Die Spezifikation ist älter als Anforderungen v2 und Klassendiagramm v3. Bei Widersprüchen gelten diese:**
- „Merkliste“ heißt jetzt „Favoriten“.
- Kein Admin-Bereich: UC11 und UC12 entfallen, Produkte und Anbieter kommen per Import (F21).
- Geswipt werden Outfits und Kleidungsstücke (Oberklasse `Artikel`), nicht nur Kleidungsstücke.
- UC04: Die Stilauswahl ist Pflicht und nicht überspringbar (F5). Der Alternativablauf 2a gilt nicht mehr.
- UC01: Zusätzlich die Einwilligungs-Checkbox für Swipes, nicht vorausgewählt (F23). UC05 speichert Swipes nur mit Einwilligung (F10).
- Fehlt in der Spezifikation: Konto löschen (F4), Outfit- und Teil-Detail (F11, F19), Abmelden (F2).
- Erledigt: Nutzer hat im Klassendiagramm v3 eine E-Mail-Adresse.
- [Offen] Gültigkeitsdauer des Passwort-Links (UC03), Rolle Nutzer/Admin entfällt, falls kein Admin kommt.

## Regeln
- Mit [Vorschlag] markierte Punkte sind nicht vom Team bestätigt, mit [Offen] markierte nicht entschieden. Nicht als Fakt behandeln.
- Das MVP besteht aus allen Muss-Anforderungen. Soll- und Kann-Anforderungen erst danach angehen.
- Fachbegriffe: „Favoriten“ (nicht „Merkliste“), „Artikel“ ist der Oberbegriff für Outfit und Kleidungsstück, der Projektname ist „Swipe your style“.
- Bezeichner sind deutsch wie im Klassendiagramm (`Nutzer`, `kontoLoeschen()`). Für Code: deutsche Fachbegriffe ohne Umlaute [Vorschlag].
- Datenschutz ist Muss: Passwörter nur gehasht, Swipes nur mit Einwilligung speichern (Checkbox nicht vorausgewählt), Konto vollständig löschbar, SQL nur parametrisiert.
- Design-Tokens: Primär `#E8452C`, Text `#111111`, Kartenfläche `#F5F5F4`, Rahmen `#E4E4E7`; Schriften Manrope (Überschriften) und Inter (Text); Radius 15 px.
- Git [Vorschlag]: `main` bleibt lauffähig, Branches wie `feature/F9-swipen`, Merge per Pull Request. Build-Ausgaben (`bin/`, `obj/`) nie committen, siehe `.gitignore`.
- Bekannte Fehler und Konzept-Abweichungen stehen in [docs/known-errors.md](docs/known-errors.md). Neue Review-Funde dort eintragen, zuerst nach Abteilung (Frontend, Backend, Übergreifend für Ablauf), darin nach Fehler und Optimierung, nach Schwere sortiert und immer mit Schwere (Kritisch, Hoch, Mittel, Niedrig). Behobene Punkte abhaken (`- [x]`) mit Commit.
- Antworte auf Deutsch.
