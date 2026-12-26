"""usage: render.py scene.js workdir out.mp4 | render.py scene.js workdir --stills t1,t2,.."""
import sys,json,os,subprocess,asyncio
from playwright.async_api import async_playwright
KIT=os.path.dirname(os.path.abspath(__file__));js,wd,out=sys.argv[1:4]
T=json.load(open(wd+'/timing.json'));FPS=30
html=open(KIT+'/base.html').read().replace('/*T*/','const T='+json.dumps(T)+';').replace('/*SCENE*/',open(js).read())
page_file=KIT+'/_'+os.path.basename(js)+'.html';open(page_file,'w').write(html)
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        async def pg():
            x=await b.new_page(viewport=dict(width=1080,height=1920));x.on('pageerror',lambda e:print('ERR',e))
            await x.goto('file://'+page_file);await x.evaluate('document.fonts.ready');await x.wait_for_timeout(300);return x
        if out=='--stills':
            x=await pg()
            for i,t in enumerate(sys.argv[4].split(',')):
                await x.evaluate(f'draw({t})');await x.screenshot(path=f'{wd}/still{i:02d}.jpg',type='jpeg',quality=88)
        else:
            n=round(T['dur']*FPS);tmp=out[:-4]+'.tmp.mp4'
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-i',wd+'/mix.wav','-map','0:v','-map','1:a','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(T['dur']),tmp],stdin=subprocess.PIPE)
            P=[await pg() for _ in range(2)]
            async def fr(x,i):
                await x.evaluate(f'draw({i/FPS})');return await x.screenshot(type='jpeg',quality=92)
            for i in range(0,n,2):
                for f in await asyncio.gather(*[fr(P[j],i+j) for j in range(2) if i+j<n]):ff.stdin.write(f)
            ff.stdin.close();rc=ff.wait()
            if rc==0:os.rename(tmp,out);print('ok',n)
        await b.close()
asyncio.run(run())
