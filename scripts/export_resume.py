"""Run after npm run build to refresh public/resume.pdf with Python Playwright, Chrome and pypdf."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]


class Preview(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/resume":
            self.path = "/index.html"
        super().do_GET()


with ThreadingHTTPServer(("127.0.0.1", 0), partial(Preview, directory=root / "dist")) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        page = browser.new_page(reduced_motion="reduce")
        page.goto(f"http://127.0.0.1:{server.server_port}/resume", wait_until="domcontentloaded")
        page.locator(".cv").wait_for()
        page.emulate_media(media="print")
        page.evaluate("document.fonts.ready")
        page.evaluate("document.querySelector('.cv img').decode()")
        data = page.pdf(print_background=True, prefer_css_page_size=True, tagged=True)
        browser.close()
    server.shutdown()

pdf = PdfReader(BytesIO(data))
if len(pdf.pages) != 1 or "Muhammad Ahmed" not in pdf.pages[0].extract_text():
    raise ValueError("Check print layout before replacing the single-page resume.")
(root / "public" / "resume.pdf").write_bytes(data)
