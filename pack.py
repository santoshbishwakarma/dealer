"""Build a self-contained copy and an editable distribution, with no dependencies."""

from base64 import b64encode
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import argparse
import json
import re

ROOT = Path(__file__).resolve().parent
APP = ROOT / "dist"


def data_uri(path):
    mime = {".webp": "image/webp", ".ttf": "font/ttf", ".svg": "image/svg+xml"}[
        path.suffix
    ]
    return "data:" + mime + ";base64," + b64encode(path.read_bytes()).decode("ascii")


def bundle():
    html = (APP / "index.html").read_text(encoding="utf-8")
    html = html.replace('href="mark.svg"', 'href="' + data_uri(APP / "mark.svg") + '"')
    font_license = (APP / "assets/OFL.txt").read_text(encoding="utf-8")
    html = html.replace("<head>", "<head>\n<!--\n" + font_license + "\n-->")
    for css in ["style.css", "play.css", "training.css"]:
        source = (APP / css).read_text(encoding="utf-8")
        for f in (APP / "assets").glob("*.ttf"):
            source = source.replace("assets/" + f.name, data_uri(f))
        html = html.replace(
            '<link rel="stylesheet" href="' + css + '">',
            "<style>\n" + source + "\n</style>",
        )
    images = {p.stem: data_uri(p) for p in sorted((APP / "assets").glob("*.webp"))}
    for script in ["engine.js", "art.js", "app.js", "school.js", "deal.js", "play.js"]:
        source = (APP / script).read_text(encoding="utf-8")
        if script == "art.js":
            source = "const images=" + json.dumps(images) + ";\n" + source
        source = source.replace("assets/${name}.webp", "${images[name]}")
        source = source.replace(
            'src="mark.svg"', 'src="' + data_uri(APP / "mark.svg") + '"'
        )
        source = source.replace('src="assets/cup.webp"', 'src="${images.cup}"')
        html = html.replace(
            '<script src="' + script + '"></script>',
            "<script>\n" + source + "\n</script>",
        )
    assert not re.search(
        '(?:src|href)="(?:assets/|mark.svg)|<script src|url\\(assets/', html
    )
    return html


def build(out):
    out.mkdir(exist_ok=True, parents=True)
    standalone = out / "DealerCraft.html"
    standalone.write_text(bundle(), encoding="utf-8")
    with ZipFile(
        out / "DealerCraft-2.0.zip", "w", compression=ZIP_DEFLATED, compresslevel=9
    ) as package:
        package.write(standalone, "DealerCraft/DealerCraft.html")
        for name in [
            "ORIGINAL.md",
            "pack.py",
            "test.js",
            "session-test.js",
            "update-test.js",
            "art/props.py",
        ]:
            package.write(ROOT / name, "DealerCraft/" + name)
        for filename in sorted(APP.rglob("*")):
            if filename.is_file():
                package.write(
                    filename, "DealerCraft/" + filename.relative_to(ROOT).as_posix()
                )


if __name__ == "__main__":
    args = argparse.ArgumentParser()
    args.add_argument("output", type=Path, default=ROOT, nargs="?")
    build(args.parse_args().output)
