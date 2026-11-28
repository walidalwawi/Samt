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
            await pg.goto(f'http://127.0.0.1:{PORT}/office'); await pg.wait_for_selector('.bd-of-h1',timeout=40000); await pg.wait_for_timeout(1500)
            n=[0]
            async def shot(name):
                n[0]+=1; await pg.screenshot(path=f'of_{SITE}_{tag}_{n[0]}{name}.png')
            await shot('pages'); print(tag,'rows',await pg.evaluate("[...document.querySelectorAll('.bd-of-row .bd-of-rowname')].map(x=>x.textContent).join(' | ')"),'| status',await pg.evaluate("document.getElementById('bd-of-status').textContent"))
            await pg.click('[data-do=posts]'); await pg.wait_for_timeout(600); await shot('posts')
            await pg.click('.bd-of-rowwrap [data-do=page]'); await pg.wait_for_timeout(1200); await shot('post')
            E="document.getElementById('bd-of-engine').contentWindow"
            await pg.fill('[data-set="page.title"]','Renamed by test'); await pg.wait_for_timeout(900)
            await pg.click('[data-do=add-el][data-v=text]'); await pg.wait_for_timeout(700)
            t=pg.locator('.bd-of-text').last; await t.click(); await pg.keyboard.type(' Typed in the simple office.'); await pg.wait_for_timeout(1200)
            print(tag,'title in engine',await pg.evaluate(f"{E}.S.project.pages[{E}.S.pageId].title"),'| last text',await pg.evaluate(f"(function(){{var p={E}.S.project.pages[{E}.S.pageId];var t=p.els.filter(e=>e.type==='text');return t[t.length-1].props.html+' //types '+p.els.map(e=>e.type).join(',')}})()"),'| draft',await pg.evaluate(f"{E}.hasDraft()"),'| status',await pg.evaluate("document.getElementById('bd-of-status').textContent"),'| publish enabled',await pg.evaluate("!document.getElementById('bd-of-pub').disabled"))
            if m: await pg.click('.bd-of-seebtn'); await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(2500); await shot('edited')
            print(tag,'preview has page',await pg.evaluate("(function(){var d=document.getElementById('bd-of-prev').contentDocument;return !!d&&!!d.getElementById('bd-ly')&&/Typed in the simple office/.test(d.body.textContent)})()"))
            if m: await pg.click('.bd-of-back'); await pg.wait_for_timeout(300)
            await pg.click('[data-do=undo]'); await pg.wait_for_timeout(500)
            await pg.click('.bd-of-crumb'); await pg.wait_for_timeout(300); await pg.click('.bd-of-crumb'); await pg.wait_for_timeout(400)
            await pg.click('[data-do=sheet]'); await pg.wait_for_timeout(600)
            await pg.evaluate("(function(){var r=document.querySelector('[data-paper]');r.value=100;r.dispatchEvent(new Event('input',{bubbles:true}))})()"); await pg.wait_for_timeout(1600)
            print(tag,'sheet solid',await pg.evaluate(f"(function(){{var k={E}.sheetList()[0];return [k.name,k.alpha,k.blur]}})()")); await shot('sheet')
            print(tag,'errors',errs[:5]); await ctx.close()
        await b.close()
asyncio.run(run())
