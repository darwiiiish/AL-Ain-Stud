"""Regenerates Reports/cams_loc/assets/views_data.js: a picture of every camera's view and the site plan.

Run after changing the default camera plan (source/plan.js) and rebuilding (npm run bundle):
    pip install playwright   (uses the installed Edge; otherwise also run: playwright install chromium)
    python tools/export_views.py
"""
import functools, http.server, json, pathlib, socketserver, threading
from playwright.sync_api import sync_playwright

SITE = pathlib.Path(__file__).resolve().parent.parent / 'Reports' / 'cams_loc'
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(SITE)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    args = ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
    try: b = p.chromium.launch(channel='msedge', headless=True, args=args)       # the installed Edge
    except Exception: b = p.chromium.launch(headless=True, args=args)            # or: playwright install chromium
    pg = b.new_page(viewport={'width': 1600, 'height': 900})
    pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/3d.html?hq')
    pg.wait_for_selector('#loader.done', state='attached', timeout=300000)
    pg.evaluate("localStorage.clear()")  # always the default plan
    pg.reload(); pg.wait_for_selector('#loader.done', state='attached', timeout=300000)
    pg.set_default_timeout(900000)
    pg.evaluate('__app.setAreaCount(__app.maxArea, true)')   # every ranked area camera + every box
    data = pg.evaluate('__app.exportViews()')
    b.close()
srv.shutdown()
out = SITE / 'assets' / 'views_data.js'
out.write_text('// Prepared pictures: site plan + the view of every ranked area camera and box camera, keyed by camera pose (tools/export_views.py)\nwindow.HCS_VIEWS = ' + json.dumps(data, separators=(',', ':')) + ';\n', encoding='utf8')
print(f'{len(data["views"])} views, {out.stat().st_size / 1e6:.1f} MB -> {out}')
