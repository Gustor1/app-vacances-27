#!/usr/bin/env python3
"""Stills at chosen times for review: python3 scripts/snap.py 0.5 4.2 9.7  -> out/still_<t>.png (1440x1080)"""
import io, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image
os.makedirs('out', exist_ok=True)
with sync_playwright() as p:
    kw = {'executable_path': '/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {}
    b = p.chromium.launch(args=['--force-color-profile=srgb', '--font-render-hinting=none'], **kw)
    pg = b.new_page(viewport={'width': 1200, 'height': 900}, device_scale_factor=2)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(__import__('pathlib').Path('index.html').resolve().as_uri()); pg.evaluate('document.fonts.ready')
    for t in sys.argv[1:]:
        pg.evaluate(f'draw({float(t)})')
        Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1600, 1200), Image.LANCZOS).save(f'out/still_{t}.png')
    print('page errors:', errs[:3]); b.close()
