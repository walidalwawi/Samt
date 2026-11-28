# HEADLESS PUBLISH (28 Nov): runs the back office's own publish() in a headless browser against a local checkout
# (GitHub is stubbed), optionally after a JS change to the model, and writes the published files to an output folder.
# usage: python3 tests/publish_headless.py <repo> <out folder> <port serving repo/site> <site id> [change.js]
import asyncio, json, base64, os, sys
from playwright.async_api import async_playwright
REPO,OUT,PORT,SITE=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4]; MUT=open(sys.argv[5]).read() if len(sys.argv)>5 else ''
cap={}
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
        if os.path.isfile(fp): return await ok({'sha':'sha-x','content':base64.b64encode(open(fp,'rb').read()).decode()})
        return await route.fulfill(status=404,content_type='application/json',body='{"message":"Not Found"}')
    if m=='GET' and '/git/ref/heads/main' in u: return await ok({'object':{'sha':'head1'}})
    if m=='GET' and '/git/commits/head1' in u: return await ok({'tree':{'sha':'tree1'}})
    if m=='GET' and '/git/trees/' in u: return await ok({'tree':[{'path':p,'type':'blob'} for p in files()]})
    if m=='GET' and '/repos/' in u and u.count('/')<=5: return await ok({'name':SITE})
    if m=='POST' and u.endswith('/git/blobs'): return await ok({'sha':'blob1'})
    if m=='POST' and u.endswith('/git/trees'): cap['tree']=json.loads(req.post_data); return await ok({'sha':'tree2'})
    if m=='POST' and u.endswith('/git/commits'): cap['commit']=json.loads(req.post_data); return await ok({'sha':'c2'})
    if m=='PATCH': return await ok({})
    print('UNHANDLED',m,u); await route.fulfill(status=404,content_type='application/json',body='{}')
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':1440,'height':900})
        await ctx.add_init_script(f"localStorage.setItem('bd-gh-key','t');localStorage.setItem('bd-site-current','{SITE}')")
        await ctx.route('https://api.github.com/**',gh)
        for h in ('fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com','drive.google.com'):
            await ctx.route(f'https://{h}/**',lambda r:r.fulfill(status=200,body=''))
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('console',lambda m:errs.append('console: '+m.text[:200]) if m.type=='error' else None)
        await pg.goto(f'http://127.0.0.1:{PORT}/admin.html'); await pg.wait_for_timeout(3500)
        print('project loaded:',await pg.evaluate("typeof S!=='undefined'&&!!S.project&&Object.keys(S.project.pages).length"))
        if MUT:
            print('mutation ->',await pg.evaluate(MUT)); await pg.wait_for_timeout(500)
        await pg.evaluate("publish()"); await pg.wait_for_timeout(6000)
        t=cap.get('tree',{}).get('tree',[]); print('files in publish:',len(t),'| commit msg:',cap.get('commit',{}).get('message'))
        os.makedirs(OUT,exist_ok=True)
        for x in t:
            if x.get('content') is not None:
                fp=os.path.join(OUT,x['path']); os.makedirs(os.path.dirname(fp),exist_ok=True); open(fp,'w',encoding='utf-8').write(x['content'])
            else: print('  non-content entry',x.get('path'),x.get('sha'))
        print('errors',errs[:6]); await b.close()
asyncio.run(run())
