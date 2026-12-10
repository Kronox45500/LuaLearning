"""Assemble index.html (single self-contained page) from the files in src/."""
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
CDN = "https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js"


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


page = read("index.src.html")
engine = read("engine.js").replace(
    "if(typeof module!=='undefined')module.exports={Engine,luau,stripTypes};", ""
)
prelude = read("prelude.lua")
assert "</script" not in prelude
for key, value in [
    ("{{PRELUDE}}", prelude),
    ("{{ENGINE}}", engine),
    ("{{LESSONS}}", read("lessons.js")),
    ("{{MORE}}", read("more.js")),
    ("{{PROJETS}}", read("projets.js")),
    ("{{EXPL}}", read("expl.js")),
    ("{{BIBLIO}}", read("bibliotheque.js").replace("if(typeof module!=='undefined')module.exports={BIBLIO,assemblerProjet};", "")),
    ("{{VOC}}", read("voc.js")),
    ("{{MODEL}}", read("modelisation.js")),
    ("{{UI}}", read("ui.js")),
]:
    page = page.replace(key, value)

(ROOT / "index.html").write_text(page, encoding="utf-8")
# Version hors ligne pour les tests locaux (après npm install)
(ROOT / "local.html").write_text(
    page.replace(CDN, "node_modules/fengari-web/dist/fengari-web.js"), encoding="utf-8"
)
print("index.html :", len(page.splitlines()), "lignes")
