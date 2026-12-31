# Проверка в мобильном Chromium: python3 tests/e2e.py (нужен Playwright)
import functools, http.server, pathlib, threading
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.tap('#streamBtn')
    page.wait_for_timeout(2200)
    page.mouse.move(120, 420); page.mouse.down(); page.mouse.move(150, 400)
    page.screenshot(path='/tmp/live.png')
    page.mouse.up()
    assert page.inner_text('#liveTime') >= '00:01'
    page.tap('#streamBtn')
    page.reload()
    page.tap('#journalBtn')
    assert 'Эфиров: 1' in page.inner_text('#totals')
    page.screenshot(path='/tmp/journal.png')
    page.tap('#resetBtn'); page.tap('#resetBtn')
    assert 'Эфиров: 0' in page.inner_text('#totals')
    page.tap('#closeBtn')
    assert page.is_hidden('#sheet')
    page.tap('#streamBtn'); page.wait_for_timeout(1200); page.reload()
    page.tap('#journalBtn')
    assert 'Эфиров: 1' in page.inner_text('#totals'), 'оборванный эфир потерян'
    assert not errors, errors
    browser.close()
server.shutdown()
print('OK')
