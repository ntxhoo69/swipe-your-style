# Known Errors

Bekannte Fehler und Optimierungen aus den Code-Reviews, getrennt nach Abteilung: **Frontend**, **Backend** und **Übergreifend** (betrifft das ganze Team).

**So wird die Liste gepflegt**
- Wer einen Punkt behebt, hakt ihn ab (`- [x]`) und trägt den Commit dazu ein.
- Neue Funde kommen in die Abteilung, deren Code betroffen ist (`frontend/` oder `backend/`), und dort in **Fehler** oder **Optimierung**. Innerhalb davon nach Schwere sortiert, Kritisch zuerst.
- Betrifft ein Fund beide Abteilungen, wird er bei jeder Abteilung mit eigener Nummer eingetragen und mit „siehe KE-xx“ verknüpft. Nur Punkte zu Ablauf und Zusammenarbeit kommen unter „Übergreifend“.
- Jeder Eintrag hat eine Schwere und einen Bereich (Technik, Konzept oder Ablauf).
- Nummern werden fortlaufend vergeben und nie neu verteilt.

**Schwere**

| Stufe | Bedeutung |
|---|---|
| Kritisch | App läuft nicht, Daten gehen verloren, oder eine Sicherheits- bzw. Datenschutz-Muss-Anforderung ist verletzt. Sofort beheben. |
| Hoch | Muss-Anforderung fehlt oder ist falsch, Sicherheitsrisiko, oder blockiert die weitere Arbeit. Vor dem nächsten Merge nach `main` beheben. |
| Mittel | Falsches Verhalten in bestimmten Fällen oder Abweichung vom Konzept, die später Mehrarbeit macht. Im laufenden Sprint beheben. |
| Niedrig | Kein Fehlverhalten, aber schlechter lesbar, wartbar oder zugänglich. Bei Gelegenheit beheben. |

Grundlage für „passt zum Konzept“: [projektkontext.md](projektkontext.md), Klassendiagramm v3 und die Regeln in [CLAUDE.md](../CLAUDE.md).

**Stand:** 18.12.2026 · Review von PR #4 und den direkt auf `main` gepushten Commits `172dcf2` bis `7c9d3fc`

**Übersicht offen**

| Abteilung | Kritisch | Hoch | Mittel | Niedrig |
|---|---|---|---|---|
| Frontend | 0 | 0 | 2 | 7 |
| Backend | 0 | 3 | 2 | 1 |
| Übergreifend | 0 | 1 | 1 | 0 |

---

## Frontend

### Fehler

- [x] **KE-01 Preise mit Cent falsch angezeigt** · Schwere: **Mittel** · Bereich: Technik
  `frontend/js/daten.js`, `preisText()` (aus `1ae599a`). `toLocaleString('de-DE') + ' €'` zeigt „15,5 €“ statt „15,50 €“.
  Lösung: `Intl.NumberFormat` mit Währung EUR, ganze Beträge ohne Cent. Erledigt in `3babb9f`.

- [x] **KE-02 Globale Namen im Outfit-Detail** · Schwere: **Mittel** · Bereich: Technik
  `frontend/js/outfit.js` (aus `1ae599a`). `id` und `outfit` waren globale `const`. Ein gleichnamiger Bezeichner in `daten.js` hätte die Seite mit `SyntaxError` abgebrochen.
  Lösung: Code in eine sofort ausgeführte Funktion gepackt. Erledigt in `3babb9f`.

- [ ] **KE-08 Beispieldaten weichen vom Klassendiagramm ab** · Schwere: **Mittel** · Bereich: Konzept
  `frontend/js/daten.js` (aus `1ae599a`). Daraus wird später der API-Vertrag (`API.md`), deshalb mit dem Backend abstimmen.
  - `marke` statt `anbieter: { name, url }`, dadurch fehlt auch der Anbieter für F19 im Outfit-Detail
  - `link` und `farbe` am Kleidungsstück fehlen (F20, Algorithmus)
  - `id` ist Text statt `int`
  - `stil` ist Anzeigetext statt Enum-Wert (`STREETWEAR`)
  - `bild.hintergrund` gehört nicht ins Fachmodell, entweder berechnen oder bewusst in `API.md` aufnehmen

- [ ] **KE-10 „Zum Shop“ im Outfit-Detail nicht eindeutig** · Schwere: **Mittel** · Bereich: Konzept
  `frontend/outfit.html` (aus `1ae599a`). Link und Anbieter gehören laut Diagramm zum Kleidungsstück. Ein Outfit kann Teile aus mehreren Shops haben.
  Lösung: Button ins Teil-Detail verschieben oder festlegen, auf welches Teil er zeigt. Dazu `data-ziel="Anbieter-Webseite"` durch ein echtes Ziel ersetzen.

- [ ] **KE-09 „Mal was anderes“ beruht auf einem Vorschlag** · Schwere: **Niedrig** · Bereich: Konzept
  `frontend/discover.html`, `daten.js` (aus `1ae599a`). Die Regel „jede fünfte Karte aus einem anderen Stil“ ist in projektkontext.md als [Vorschlag] markiert. Außerdem ist das Flag ein Ergebnis von `berechneVorschlaege()` und keine Eigenschaft des Outfits.
  Lösung: Regel im Team bestätigen. Das Flag später aus der Antwort des Empfehlungs-Endpunkts lesen (z. B. `grund: 'ENTDECKEN'`), mit dem Backend abstimmen.

### Optimierung

- [ ] **KE-13 Erklärende Kommentare im Login gelöscht** · Schwere: **Niedrig** · Bereich: Technik
  `frontend/anmelden.html` (aus `7c9d3fc`). Die Begründungen zu `!res.redirected` und zum leeren `catch` sind weg. Gegenstück im Backend: KE-19.
  Lösung: Kommentare wiederherstellen.

- [ ] **KE-14 Skript direkt in `anmelden.html`** · Schwere: **Niedrig** · Bereich: Technik
  `frontend/anmelden.html` (aus `9fb4032`). Alle anderen Seiten laden `js/*.js`, Bezeichner sind englisch (`error`, `password`).
  Lösung: nach `js/anmelden.js` verschieben, deutsche Bezeichner.

- [ ] **KE-15 Pfeil am Outfit-Link wird vorgelesen** · Schwere: **Niedrig** · Bereich: Technik
  `frontend/css/discover.css`, `.karte__link::after`. Screenreader lesen „›“ mit.
  Lösung: `<span aria-hidden="true">›</span>` im HTML statt `::after`.

- [ ] **KE-16 Kein Ersatzwert für `dvh`** · Schwere: **Niedrig** · Bereich: Technik
  `frontend/css/outfit.css`, `.outfit__buehne`. Ältere Browser kennen `dvh` nicht.
  Lösung: davor `height: clamp(260px, 50vh, 480px);` als Ersatz.

- [ ] **KE-17 Füllung des aktiven Nav-Symbols** · Schwere: **Niedrig** · Bereich: Technik
  `frontend/css/app.css`, `.navigation__link--aktiv svg`. `fill` wirkt auf alle Pfade. Beim Haus passt das, bei offenen Pfaden in den Symbolen für Favoriten und Profil eventuell nicht.
  Lösung: prüfen, sobald diese Seiten aktiv werden.

- [ ] **KE-18 Swipe-Hinweis entfernt** · Schwere: **Niedrig** · Bereich: Konzept
  `frontend/discover.html` (aus `1ae599a`). „Nach links wischen = verwerfen …“ fehlt, neue Nutzer bekommen keine Erklärung.
  Lösung: mit Mockup V2 abgleichen. Falls gewollt, nur beim ersten Besuch anzeigen.

---

## Backend

### Fehler

- [ ] **KE-04 Testnutzer wird immer angelegt** · Schwere: **Hoch** · Bereich: Technik
  `backend/Program.cs` (aus `172dcf2`). `SeedTestUsersAsync()` legt `kunde@shop.de` mit festem, öffentlich bekanntem Passwort an, auch außerhalb der Entwicklung.
  Lösung: nur bei `app.Environment.IsDevelopment()` aufrufen.

- [ ] **KE-06 Datenbank-Entscheidung nicht abgesprochen** · Schwere: **Hoch** · Bereich: Konzept
  `backend/` (aus `172dcf2`, `46b1072`). PostgreSQL 17 und ADO.NET über Npgsql sind umgesetzt, laut CLAUDE.md ist die Entscheidung aber offen. Blockiert alle weiteren Backend-Arbeiten.
  Lösung: im Team bestätigen oder ändern, danach CLAUDE.md und projektkontext.md anpassen.

- [ ] **KE-07 Nutzer-Modell weicht vom Klassendiagramm ab** · Schwere: **Hoch** · Bereich: Konzept
  `backend/Models.cs`, `Data.cs`, `Database.cs` (aus `46b1072`).
  - Es fehlen `einwilligungSwipes` und `einwilligungAm` (F23, Muss, Datenschutz)
  - Englische Namen (`User`, `users`, `password_hash`) statt `Nutzer`, `passwortHash`
  - Cookie heißt `shop_session`, die App hat keinen Shop

  Lösung: an Klassendiagramm v3 angleichen, Cookie z. B. `sys_sitzung` nennen.

- [ ] **KE-03 Zeitstempel ohne Zeitzone** · Schwere: **Mittel** · Bereich: Technik
  `backend/Database.cs` (aus `9fb4032`). `created_at` wurde von `timestamptz` auf `timestamp` geändert.
  Lösung: zurück auf `timestamptz`. Das gilt auch für spätere Spalten wie `einwilligung_am` und `Swipe.zeitpunkt`.

- [ ] **KE-05 Datenbank-Passwort im Repo** · Schwere: **Mittel** · Bereich: Technik
  `backend/appsettings.json` und `docker-compose.yml` (aus `172dcf2`, `46b1072`). `Password=postgres` ist eingecheckt. Heute nur lokal genutzt, deshalb nicht Hoch.
  Lösung: Connection-String in `appsettings.Development.json` oder `dotnet user-secrets`, für Docker eine `.env`-Datei, die in `.gitignore` steht.

### Optimierung

- [ ] **KE-19 Erklärender SQL-Kommentar gelöscht** · Schwere: **Niedrig** · Bereich: Technik
  `backend/Database.cs` (aus `9fb4032`). Der Kommentar zum eindeutigen E-Mail-Index ohne Rücksicht auf Groß- und Kleinschreibung ist weg. Gegenstück im Frontend: KE-13.
  Lösung: Kommentar wiederherstellen.

---

## Übergreifend

### Fehler

- [ ] **KE-11 Direkt auf `main` gepusht** · Schwere: **Hoch** · Bereich: Ablauf
  `172dcf2` bis `7c9d3fc`. Diese Commits kamen ohne Pull Request und ohne Review auf `main`. Ob `main` noch baut, ist ungeprüft.
  Lösung: Branch-Schutz für `main` auf GitHub einschalten (Settings → Branches → „Require a pull request before merging“).

- [ ] **KE-12 Unpassende Commit-Nachrichten** · Schwere: **Mittel** · Bereich: Ablauf
  `172dcf2`, `46b1072`. Die Lehrkraft sieht die Historie.
  Lösung: ab jetzt Nachrichten wie `feat(backend): Login-Endpunkt`. Die alten Nachrichten lassen sich nur per Force-Push auf `main` ändern, das nur nach Absprache im Team.
