#!/usr/bin/env python3
"""Build the self-hosted WOFF2 font subsets used by lantiosity.github.io.

Requirements:
    pip install fonttools brotli

Usage:
    python scripts/subset-fonts.py --sources <folder with the downloaded TTF sources>

Source fonts (all SIL Open Font License 1.1, from https://github.com/google/fonts):
    NotoSerifSC.ttf          ofl/notoserifsc/NotoSerifSC[wght].ttf
    NotoSansSC.ttf           ofl/notosanssc/NotoSansSC[wght].ttf
    SpaceGrotesk.ttf         ofl/spacegrotesk/SpaceGrotesk[wght].ttf
    IBMPlexMono-Medium.ttf   ofl/ibmplexmono/IBMPlexMono-Medium.ttf
    InstrumentSerif-Italic.ttf  ofl/instrumentserif/InstrumentSerif-Italic.ttf

Only characters that appear in index.html, 404.html, scripts/og-template.html and
assets/js/main.js are kept. Re-run this script whenever you add new Chinese copy,
then commit the updated fonts.
"""
from __future__ import annotations

import argparse
import html
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = ROOT / "assets" / "fonts"

EXTRA_CHARS = (
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`"
    "abcdefghijklmnopqrstuvwxyz{|}~"
    "，。、；：？！“”‘’（）《》〈〉【】〔〕「」『』…—·～￥×÷°±→←↑↓↗↘↖↙"
    "−–‑∞•●○◆◇■□▲△★☆✓✕"
)


def collect_text() -> str:
    parts = [
        (ROOT / "index.html").read_text(encoding="utf-8"),
        (ROOT / "404.html").read_text(encoding="utf-8"),
        (ROOT / "scripts" / "og-template.html").read_text(encoding="utf-8"),
        (ROOT / "assets" / "js" / "main.js").read_text(encoding="utf-8"),
    ]
    raw = "\n".join(parts)
    # Strip tags, scripts, styles and comments so only real page text is kept.
    raw = re.sub(r"<script\b[^>]*>.*?</script>", " ", raw, flags=re.S | re.I)
    raw = re.sub(r"<style\b[^>]*>.*?</style>", " ", raw, flags=re.S | re.I)
    raw = re.sub(r"<!--.*?-->", " ", raw, flags=re.S)
    raw = re.sub(r"<[^>]+>", " ", raw)
    raw = html.unescape(raw)
    chars = set(raw)
    chars.update(EXTRA_CHARS)
    chars.discard("\n")
    chars.discard("\r")
    chars.discard("\t")
    return "".join(sorted(chars))


def make_subset(src: Path, dest: Path, text: str, wght: float | None = None) -> None:
    font = TTFont(str(src))
    if wght is not None and "fvar" in font:
        instantiateVariableFont(font, {"wght": wght}, inplace=True)
        # The build is pinned to one weight; drop the variable-font tables that
        # may remain after instancing.
        for tag in ("fvar", "gvar", "avar", "HVAR", "MVAR", "VVAR"):
            if tag in font:
                del font[tag]

    options = subset.Options()
    options.flavor = "woff2"
    options.hinting = False
    options.desubroutinize = True
    options.drop_tables += ["DSIG", "EBDT", "EBLC", "EBSC", "SVG ", "PCLT", "LTSH", "VDMX", "hdmx"]
    options.name_IDs = [1, 2, 3, 4, 5, 6, 13, 14]

    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=text)
    subsetter.subset(font)

    dest.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = "woff2"
    font.save(str(dest))
    font.close()
    print(f"{dest.relative_to(ROOT)}  {dest.stat().st_size / 1024:.1f} KB")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--sources", type=Path, required=True, help="folder containing the downloaded source TTF files")
    args = parser.parse_args()
    sources: Path = args.sources

    text = collect_text()
    print(f"Keeping {len(text)} unique characters in each font.\n")

    # Display serif: only the heaviest weight is used on the site.
    make_subset(sources / "NotoSerifSC.ttf", FONT_DIR / "noto-serif-sc-900.woff2", text, wght=900)
    # Body Chinese: one variable font covers 300–800.
    make_subset(sources / "NotoSansSC.ttf", FONT_DIR / "noto-sans-sc.woff2", text)
    # Latin companions.
    make_subset(sources / "SpaceGrotesk.ttf", FONT_DIR / "space-grotesk.woff2", text)
    make_subset(sources / "IBMPlexMono-Medium.ttf", FONT_DIR / "ibm-plex-mono-500.woff2", text)
    make_subset(sources / "InstrumentSerif-Italic.ttf", FONT_DIR / "instrument-serif-italic.woff2", text)


if __name__ == "__main__":
    main()
