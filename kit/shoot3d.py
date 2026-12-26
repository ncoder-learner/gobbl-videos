import sys,json,asyncio,subprocess,os,time
from playwright.async_api import async_playwright
import sys as _s;D=sys.argv.pop(1)
T=json.load(open(D+'/timing.json'));open(D+'/timing.js','w').write('window.TM='+json.dumps(T))
subprocess.run(['node_modules/.bin/esbuild',D+'/main.js','--bundle','--outfile='+D+'/bundle.js','--log-level=error'],check=True)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking'])
    x=await b.new_page(viewport=dict(width=1080,height=1920));x.set_default_timeout(120000)
    x.on('pageerror',lambda e:print('ERR',e));x.on('console',lambda m:print('LOG',m.text) if m.type=='error' else None)
    await x.goto('file://'+os.path.abspath(D+'/page.html'));await x.wait_for_function('!!window.draw')
    if sys.argv[1]=='s':
      for i,t in enumerate(sys.argv[2].split(',')):
        a=time.time();await x.evaluate(f'draw({t})');await x.screenshot(path=f'{D}/s{i:02d}.jpg',type='jpeg',quality=88);print(t,round(time.time()-a,2))
    else:
      k,n=int(sys.argv[2]),int(sys.argv[3]);N=round(T['dur']*30);a0,a1=N*k//n,N*(k+1)//n;o=f'{D}/p{k}.mp4'
      ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','veryfast',o+'.tmp.mp4'],stdin=subprocess.PIPE)
      for i in range(a0,a1):
        await x.evaluate(f'draw({i/30})');ff.stdin.write(await x.screenshot(type='jpeg',quality=92))
      ff.stdin.close();assert ff.wait()==0;os.rename(o+'.tmp.mp4',o);print('done',k,a1-a0)
    await b.close()
asyncio.run(main())
