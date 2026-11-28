"""PIXEL CHECK — the safety net for engine and editor changes (28 Nov).

  python3 tests/pixelcheck.py shoot <site folder> <out folder>     screenshots of every page, desktop + phone
  python3 tests/pixelcheck.py diff <folder a> <folder b>           what changed between two runs

Shoot the live state (git archive HEAD site | tar -x) and the new state, then diff.
Drawings baked by the runtime settle at different moments, so a blurred background can
differ between two runs of the SAME site: shoot the same state twice to see that noise.
"""
import asyncio, glob, http.server, os, sys, threading

def serve(root, port):
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *a, **k):
            super().__init__(*a, directory=root, **k)
        def log_message(s, *a):
            pass
        def send_head(s):
            p = s.path.split('?')[0]
            fp = os.path.join(root, p.lstrip('/'))
            if p != '/' and not os.path.exists(fp) and os.path.exists(fp + '.html'):
                s.path = p + '.html'
            elif p != '/' and not os.path.exists(fp):
                s.path = '/404.html'
            return super().send_head()
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv

async def shoot(root, out, port=8791, wait=4500):
    from playwright.async_api import async_playwright
    os.makedirs(out, exist_ok=True)
    serve(root, port)
    pages = sorted(os.path.basename(f)[:-5] for f in glob.glob(root + '/*.html') if not f.endswith('admin.html'))
    async with async_playwright() as p:
        kw = {'args': ['--no-sandbox']}
        if os.path.exists('/usr/bin/google-chrome'):
            kw['executable_path'] = '/usr/bin/google-chrome'
        b = await p.chromium.launch(**kw)
        for vp, (w, h, m) in {'desktop': (1440, 900, False), 'phone': (390, 844, True)}.items():
            ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=m, has_touch=m)
            for name in pages:
                pg = await ctx.new_page()
                await pg.goto('http://127.0.0.1:%d/%s' % (port, '' if name == 'index' else name), wait_until='load')
                await pg.wait_for_timeout(wait)
                await pg.screenshot(path='%s/%s_%s.png' % (out, vp, name))
                await pg.close()
            await ctx.close()
        await b.close()
    print('shot', len(pages), 'pages x 2 into', out)

def diff(a, b):
    import numpy as np
    from PIL import Image, ImageChops
    bad = 0
    for f in sorted(os.listdir(a)):
        if not f.endswith('.png'):
            continue
        if not os.path.exists(os.path.join(b, f)):
            print('MISSING', f)
            bad += 1
            continue
        x = np.asarray(ImageChops.difference(Image.open(os.path.join(a, f)).convert('RGB'), Image.open(os.path.join(b, f)).convert('RGB'))).sum(2) > 40
        if x.any():
            ys = np.where(x.any(1))[0]
            print('CHANGED %-46s %7d px, rows %d to %d' % (f, int(x.sum()), int(ys.min()), int(ys.max())))
            bad += 1
    print('identical' if not bad else '%d file(s) differ' % bad)

if __name__ == '__main__':
    if len(sys.argv) > 3 and sys.argv[1] == 'shoot':
        asyncio.run(shoot(sys.argv[2], sys.argv[3]))
    elif len(sys.argv) > 3 and sys.argv[1] == 'diff':
        diff(sys.argv[2], sys.argv[3])
    else:
        print(__doc__)
