import asyncio, json, base64, os, sys
from playwright.async_api import async_playwright
REPO,PORT,SITE='/home/claude/samt','8802','samt'
def files():
    out=[]
    for r,ds,fs in os.walk(REPO):
        if '.git' in r: continue
        for f in fs: out.append(os.path.relpath(os.path.join(r,f),REPO))
    return out
async def gh(route):
    req=route.request; u=req.url.split('?')[0]; m=req.method
    async def ok(j): await route.fulfill(status=200,content_type='application/json',body=json.dumps(j))
    if m=='GET' and '/contents/' in u:
        fp=os.path.join(REPO,u.split('/contents/',1)[1])
        if os.path.isfile(fp): return await ok({'sha':'x','content':base64.b64encode(open(fp,'rb').read()).decode()})
        return await route.fulfill(status=404,content_type='application/json',body='{}')
    if m=='GET' and '/git/ref/heads/main' in u: return await ok({'object':{'sha':'head1'}})
    if m=='GET' and '/git/commits/head1' in u: return await ok({'tree':{'sha':'tree1'}})
    if m=='GET' and '/git/trees/' in u: return await ok({'tree':[{'path':p,'type':'blob'} for p in files()]})
    if m=='GET': return await ok({'name':SITE})
    await route.fulfill(status=404,content_type='application/json',body='{}')
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for tag,(w,h,m) in {'d':(1180,820,False),'p':(402,780,True)}.items():
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=m,has_touch=m,device_scale_factor=2 if m else 1)
            await ctx.add_init_script(f"localStorage.setItem('bd-gh-key','t');localStorage.setItem('bd-site-current','{SITE}')")
            await ctx.route('https://api.github.com/**',gh)
            for hh in ('fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com'):
                await ctx.route(f'https://{hh}/**',lambda r:r.fulfill(status=200,body=''))
            pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
            await pg.goto(f'http://127.0.0.1:{PORT}/office'); await pg.wait_for_selector('.bd-of-map',timeout=40000); await pg.wait_for_timeout(1500)
            await pg.wait_for_timeout(1200); await pg.screenshot(path=f'o3_{SITE}_{tag}_a.png'); await pg.evaluate("document.getElementById('bd-of-main').scrollTop=600"); await pg.wait_for_timeout(200); await pg.screenshot(path=f'o3_{SITE}_{tag}_a2.png'); await pg.evaluate("document.getElementById('bd-of-main').scrollTop=0")
            other='desk' if m else 'phone'
            await pg.click(f'.bd-of-mapbar [data-v={other}]'); await pg.wait_for_timeout(1200); await pg.screenshot(path=f'o3_{SITE}_{tag}_b.png')
            await pg.click('.bd-of-pg >> nth=0'); await pg.wait_for_timeout(1500); print(tag,'opened',await pg.evaluate("document.querySelector('.bd-of-path').textContent"))
            print(tag,'errors',errs[:5]); await ctx.close()
        await b.close()
asyncio.run(run())
