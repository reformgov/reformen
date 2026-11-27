/**
 * ReformGov – Reformdaten
 * ========================
 * Diese Datei zentral pflegen, um Fortschritt und Status zu aktualisieren.
 * Felder:
 *   id        – Ordnername im Repo (für den GitHub-Link)
 *   label     – Anzeigename
 *   icon      – Material Icon Name
 *   progress  – Fortschritt in Prozent (0–100)
 *   status    – "active" | "open" | "done"
 *   updated   – Letztes Update (ISO-Datum)
 */
const REFORMS = [
  {
    id:       "steuerreform",
    label:    "Steuerreform",
    icon:     "payments",
    progress: 35,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "krankenversicherung",
    label:    "Krankenversicherung",
    icon:     "health_and_safety",
    progress: 100,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "rentenversicherung",
    label:    "Rentenversicherung",
    icon:     "elderly",
    progress: 30,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "bildung",
    label:    "Bildungsreform",
    icon:     "school",
    progress: 10,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "wohnungsmarkt",
    label:    "Wohnungsmarkt",
    icon:     "apartment",
    progress: 25,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "klima-energie",
    label:    "Klima & Energie",
    icon:     "eco",
    progress: 15,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "verwaltung",
    label:    "Verwaltung & Digitalisierung",
    icon:     "account_balance",
    progress: 35,
    status:   "active",
    updated:  "2026-07-02"
  },
  {
    id:       "ki-transformation",
    label:    "KI-Transformation",
    icon:     "smart_toy",
    progress: 15,
    status:   "active",
    updated:  "2026-07-02"
  }
];

/**
 * Karten-Beschreibungen (für die Cards-Sektion)
 */
const REFORM_DESCRIPTIONS = {
  steuerreform:       "Vereinfachung, Gerechtigkeit und internationale Wettbewerbsfähigkeit des deutschen Steuersystems.",
  krankenversicherung:"Nachhaltige Finanzierung und ein gerechtes Gesundheitssystem für alle – ohne Zwei-Klassen-Medizin.",
  rentenversicherung: "Generationengerechte Altersvorsorge angesichts des demografischen Wandels.",
  bildung:            "Chancengerechtigkeit, Digitalisierung und Exzellenz – von der Kita bis zur Hochschule.",
  wohnungsmarkt:      "Bezahlbares Wohnen, sozialer Wohnungsbau und Eigentumsförderung in Ballungsräumen.",
  "klima-energie":    "Klimaschutz und Energiewende mit wirtschaftlicher Vernunft – Transformation statt Stillstand.",
  verwaltung:         "Bürokratieabbau, E-Government und ein moderner öffentlicher Dienst.",
  "ki-transformation": "KI als Chance begreifen – für Wirtschaft, Staat und Gesellschaft. Verantwortungsvolle Transformation statt Stillstand."
};

const REPO_BASE = "https://github.com/reformgov/reformen/tree/main/reformen";

/**
 * Quelle: Koalitionsausschuss-Beschlüsse
 * Der angezeigte Fortschrittsstand basiert auf Regierungsvorschlägen (CDU/CSU & SPD),
 * nicht auf verabschiedeten Gesetzen.
 */
const GOV_SOURCE = {
  label:      "Koalitionsausschuss CDU/CSU \u0026 SPD, 2. Juli 2026",
  shortLabel: "Koaausschuss \u00b7 02.07.2026",
  date:       "2026-07-02",
  url:        "https://www.bundesregierung.de/resource/blob/2196306/2445592/bc8e5e160d879f0bdd593121a96a45d2/2026-07-02-koaausschuss-data.pdf?download=1"
};
