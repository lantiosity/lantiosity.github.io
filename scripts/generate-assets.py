#!/usr/bin/env python3
"""Regenerate raster brand assets for lantiosity.github.io.

Outputs:
    assets/images/icon-512.png, icon-192.png
    assets/images/apple-touch-icon.png
    assets/images/favicon-32.png, favicon-16.png
    favicon.ico
    assets/images/og-cover.png  (1200 × 630)

Requirements:
    pip install playwright pillow
    python -m playwright install chromium

Run from anywhere:
    python scripts/generate-assets.py
"""
from __future__ import annotations

import argparse
import functools
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "assets" / "images"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):  # noqa: A002 - stdlib signature
        pass


def start_server() -> tuple[ThreadingHTTPServer, int]:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, server.server_address[1]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--base-url", help="existing local server for the repository root (optional)")
    args = parser.parse_args()

    server = None
    if args.base_url:
        base = args.base_url.rstrip("/")
    else:
        server, port = start_server()
        base = f"http://127.0.0.1:{port}"

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()

            # 1. Open Graph card
            og_page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
            og_page.goto(f"{base}/scripts/og-template.html", wait_until="networkidle")
            og_page.evaluate("document.fonts.ready")
            og_page.wait_for_timeout(500)
            og_path = IMAGES / "og-cover.png"
            og_page.screenshot(path=str(og_path), type="png")
            og_page.close()

            # 2. App icon (full-bleed indigo square, mark safely inside the maskable zone)
            icon_page = browser.new_page(viewport={"width": 512, "height": 512}, device_scale_factor=1)
            icon_page.set_content(
                "<!doctype html><html><head><style>"
                "html,body{margin:0;width:512px;height:512px;background:#17142f;overflow:hidden}"
                "body{display:grid;place-items:center}"
                "img{display:block;width:86%;height:86%}"
                "</style></head><body>"
                f'<img src="{base}/assets/images/logo-mark.svg" alt="">'
                "</body></html>",
                wait_until="networkidle",
            )
            icon_page.wait_for_timeout(250)
            icon_512 = IMAGES / "_icon-512.png"
            icon_page.screenshot(path=str(icon_512), type="png")
            icon_page.close()
            browser.close()

        base_icon = Image.open(icon_512).convert("RGB")
        base_icon.save(IMAGES / "icon-512.png", optimize=True)
        for size, name in [(192, "icon-192.png"), (180, "apple-touch-icon.png"), (48, "_favicon-48.png"), (32, "favicon-32.png"), (16, "favicon-16.png")]:
            resized = base_icon.resize((size, size), Image.Resampling.LANCZOS)
            resized.save(IMAGES / name, optimize=True)

        ico_sizes = [16, 32, 48]
        ico_images = [base_icon.resize((size, size), Image.Resampling.LANCZOS) for size in ico_sizes]
        ico_images[-1].save(ROOT / "favicon.ico", format="ICO", append_images=ico_images[:-1], sizes=[(s, s) for s in ico_sizes])

        for temp_name in ("_icon-512.png", "_favicon-48.png"):
            (IMAGES / temp_name).unlink(missing_ok=True)

        print("Generated:")
        for name in ["og-cover.png", "icon-512.png", "icon-192.png", "apple-touch-icon.png", "favicon-32.png", "favicon-16.png"]:
            path = IMAGES / name
            print(f"  {path.relative_to(ROOT)}  {path.stat().st_size / 1024:.1f} KB")
        print(f"  favicon.ico  {(ROOT / 'favicon.ico').stat().st_size / 1024:.1f} KB")
    finally:
        if server is not None:
            server.shutdown()


if __name__ == "__main__":
    main()
