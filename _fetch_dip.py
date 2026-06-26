"""Einmaliges Script zum Generieren von dip-cache.json (auch für GitHub Actions)."""
import urllib.request, json, datetime
from urllib.parse import urlencode

API = "https://search.dip.bundestag.de/api/v1/vorgang"
KEY = "R2BZaee.DjdCyihKZMf8AOjtScubP2EVydegzjmBIQ"
WP  = "21"

TOPICS = [
    ("steuerreform",        [("sachgebiet", "\u00d6ffentliche Finanzen, Steuern und Abgaben")]),
    ("krankenversicherung", [("sachgebiet", "Gesundheit")]),
    ("rentenversicherung",  [("sachgebiet", "Soziale Sicherung")]),
    ("bildung",             [("sachgebiet", "Bildung und Erziehung")]),
    ("wohnungsmarkt",       [("sachgebiet", "Raumordnung, Bau- und Wohnungswesen")]),
    ("klima-energie",       [("sachgebiet", "Energie"), ("sachgebiet", "Umwelt")]),
    ("verwaltung",          [("sachgebiet", "\u00d6ffentliche Verwaltung")]),
    ("ki-transformation",   [("deskriptor", "K\u00fcnstliche Intelligenz")]),
]

result = {}
for reform_id, filters in TOPICS:
    total = 0
    for key, val in filters:
        params = urlencode({
            "apikey": KEY,
            "f.wahlperiode": WP,
            "f.vorgangstyp": "Gesetzgebung",
            f"f.{key}": val,
            "rows": "1"
        })
        url = f"{API}?{params}"
        with urllib.request.urlopen(url) as r:
            total += json.load(r)["numFound"]
    result[reform_id] = total
    print(f"{reform_id}: {total}")

cache = {
    "generiert": datetime.date.today().isoformat(),
    "wahlperiode": int(WP),
    "vorgaenge": result
}

import os
out = os.path.join(os.path.dirname(__file__), "dip-cache.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(cache, f, ensure_ascii=False, indent=2)

print(f"\ndip-cache.json geschrieben -> {out}")
