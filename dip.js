/**
 * ReformGov – dip.js
 * ====================
 * Lädt vorberechnete parlamentarische Aktivität aus dip-cache.json.
 * Die Datei wird täglich per GitHub Actions aus der DIP-API des
 * Deutschen Bundestages aktualisiert (server-seitig, kein CORS-Problem).
 *
 * DIP-API:  https://dip.bundestag.de/über-dip/hilfe/api
 * Workflow: .github/workflows/dip-update.yml
 */

const DIP_SACHGEBIET_URL = {
  steuerreform:        "f.sachgebiet=%C3%96ffentliche+Finanzen%2C+Steuern+und+Abgaben",
  krankenversicherung: "f.sachgebiet=Gesundheit",
  rentenversicherung:  "f.sachgebiet=Soziale+Sicherung",
  bildung:             "f.sachgebiet=Bildung+und+Erziehung",
  wohnungsmarkt:       "f.sachgebiet=Raumordnung%2C+Bau-+und+Wohnungswesen",
  "klima-energie":     "f.sachgebiet=Energie&f.sachgebiet=Umwelt",
  verwaltung:          "f.sachgebiet=%C3%96ffentliche+Verwaltung",
  "ki-transformation": "f.deskriptor=K%C3%BCnstliche+Intelligenz",
};

function buildDipUrl(reformId) {
  const filter = DIP_SACHGEBIET_URL[reformId] ?? "";
  return [
    "https://dip.bundestag.de/suche",
    "?f.wahlperiode=21",
    "&f.typ=Vorgang",
    "&rows=25",
    "&sort=basisdatum_ab",
    filter ? "&" + filter : "",
  ].join("");
}

/**
 * Lädt dip-cache.json (täglich per GitHub Actions aktualisiert) und
 * aktualisiert die DIP-Badges in den Cards.
 */
async function loadDipData() {
  const res = await fetch("dip-cache.json", { cache: "no-cache" });
  if (!res.ok) throw new Error("dip-cache.json nicht gefunden");

  const cache     = await res.json();
  const vorgaenge = cache.vorgaenge ?? {};
  const generiert = cache.generiert ?? null;

  REFORMS.forEach(r => {
    if (vorgaenge[r.id] != null) {
      r._dipCount     = vorgaenge[r.id];
      r._dipGeneriert = generiert;
    }
  });

  updateDipBadges();
}

/**
 * Aktualisiert die DIP-Badges in den Cards ohne kompletten Re-Render.
 * Klick auf den Badge öffnet DIP und verhindert Navigation zur GitHub-Card.
 */
function updateDipBadges() {
  document.querySelectorAll(".card[data-reform-id]").forEach(card => {
    const id     = card.dataset.reformId;
    const reform = REFORMS.find(r => r.id === id);
    if (!reform || reform._dipCount == null) return;

    const badge = card.querySelector(".dip-badge");
    if (!badge) return;

    const count = reform._dipCount;
    if (count === 0) return; // kein Badge wenn keine Vorgänge

    const noun = count === 1 ? "laufendes Gesetz" : "laufende Gesetze";

    badge.innerHTML = `
      <span class="material-icons dip-badge-icon">account_balance</span>
      <span class="dip-badge-text">${count} ${noun} im Bundestag</span>
      <span class="dip-badge-arrow">&rarr; DIP</span>
    `;
    badge.title = reform._dipGeneriert
      ? `Parlamentarische Aktivität laut DIP (Stand: ${reform._dipGeneriert})`
      : "Aktuelle Gesetzgebungsvorgänge im Deutschen Bundestag (Quelle: DIP)";
    badge.style.display = "flex";

    if (!badge._dipHandlerSet) {
      badge._dipHandlerSet = true;
      badge.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        window.open(buildDipUrl(id), "_blank", "noopener,noreferrer");
      });
    }
  });
}
