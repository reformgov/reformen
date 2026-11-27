## ReformGov Civic Layer

Ein Open-Source-Web-Tool für niedrigschwellige Bürgerbeteiligung an faktenbasierten Reformvorschlägen.

\> **Status:** Konzeptphase. Es gibt noch keinen lauffähigen Code. Das Projekt wird für den [Prototype Fund](https://www.prototypefund.de/) (Förderlinie Innovation, Jahrgang 03) beantragt. Nach Bewilligung bzw. Absage Status anpassen.

## Worum geht es?

[ReformGov](https://reformgov.github.io/reformen) ist eine offene Plattform, auf der Bürger:innen und Fachleute gemeinsam Reformvorschläge zu Steuern, Rente, Gesundheit, Bildung und weiteren Themen erarbeiten. Die Zusammenarbeit läuft bisher über GitHub. Wer kein Konto hat und Issues nicht kennt, kann nicht mitdiskutieren.

Der **Civic Layer** öffnet diese Arbeit für alle Menschen.

## Geplante Funktionen

### 1\. Beteiligung ohne GitHub

*   Reformvorschläge lesen und kommentieren, ohne Konto
*   Pro- und Contra-Argumente strukturiert einbringen
*   Quellen vorschlagen
*   Moderation vor Veröffentlichung, Rückfluss ins Repository als Issues
*   Spam-Schutz ohne Tracking (ALTCHA, Rate-Limiting)

### 2\. Interaktive Reform-Karte

*   Welche Reform betrifft welche Bevölkerungsgruppe?
*   Internationale Vergleiche
*   Zeitstrahl der bisherigen Debatte in Deutschland
*   SVG-basiert (D3.js), barrierefrei

### 3\. Export und Nachnutzung

*   Reformvorschläge als druckbares PDF
*   Maschinenlesbare JSON-API
*   Embed-Widget (Web Component) für andere Seiten

## Geplante Technik

| Bereich | Ansatz |
| --- | --- |
| Frontend | SvelteKit (statisch), D3.js |
| Kommentar-Dienst | Schlanker Node.js-Dienst, ohne Speicherung personenbezogener Daten |
| Anbindung | GitHub-API, hinter einer Schnittstelle gekapselt |
| Daten | Markdown und JSON aus dem ReformGov-Repository |
| PDF | GitHub Actions mit Pandoc und WeasyPrint |
| Hosting | GitHub Pages (später ggf. Codeberg / Forgejo) |

Git ist ein offener Standard. Die Anbindung ist so geplant, dass ein späterer Umzug zu Codeberg oder Forgejo ohne Umbau möglich ist.

## Roadmap

| Zeitraum | Ziel |
| --- | --- |
| Monat 1 | Datenmodell, Repo, Design-System, Kommentar-Schnittstelle (Proof of Concept) |
| Monat 2 | Moderationsablauf, Spam-Schutz, Lesen und Kommentieren im Frontend |
| Monat 3 | Interaktive Reform-Karte, erstes Themenfeld |
| Monat 4 | Karte für drei Themenfelder, internationale Vergleiche, Zeitstrahl |
| Monat 5 | PDF-Export, JSON-API, Embed-Widget |
| Monat 6 | Pilot mit mindestens zwei Einrichtungen, Auswertung, Dokumentation, Release |
| Monat 7–10 | Nutzertests, Community-Aufbau, Betriebs- und Trägerschaftskonzept |

## Abgrenzung

Es gibt bereits Beteiligungssoftware wie Decidim, CONSUL Democracy, adhocracy+ und Pol.is. Diese Systeme sind eigenständige Plattformen mit eigenem Betrieb und eigener Datenhaltung. Der Civic Layer setzt auf einem offenen, versionierten Textbestand in Git auf und lässt sich von jeder Initiative selbst betreiben.

## Mitmachen

Das Projekt steht am Anfang. Rückmeldungen und Ideen sind willkommen:

*   Fragen und Vorschläge als [Issue](../../issues) anlegen
*   Inhalte der Reformvorschläge: [ReformGov](https://reformgov.github.io/reformen)

## Team

*   Carolin Apitzsch: Konzept, Gestaltung, Entwicklung, UI/UX, Visualisierung
*   Björn Burkhard: Konzept, Gestaltung, Entwicklung, Web-Architektur
*   Lars Christopher Vogth: Inhalt, Community, Moderationskonzept

Kontakt: bjoern@burkhard.online

## Lizenz

*   Code: [MIT](LICENSE)
*   Inhalte und Texte: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)

⚠️ Eine Datei `LICENSE` mit dem MIT-Lizenztext und dem Jahr 2026 sowie den Namen der Urheber:innen anlegen.