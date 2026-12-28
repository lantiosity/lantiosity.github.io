#!/usr/bin/env python3
"""Regenerate the Open Graph share image for lantiosity.github.io.

Output:
    assets/images/og-cover.png  (1200 × 630)

Requirements:
    pip install playwright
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
            page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
            page.goto(f"{base}/scripts/og-template.html", wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(500)

            og_path = IMAGES / "og-cover.png"
            page.screenshot(path=str(og_path), type="png")
            page.close()
            browser.close()

        print(f"Generated:\n  {og_path.relative_to(ROOT)}  {og_path.stat().st_size / 1024:.1f} KB")
    finally:
        if server is not None:
            server.shutdown()


if __name__ == "__main__":
    main()
