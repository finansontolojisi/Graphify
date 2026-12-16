import sys, asyncio, http.server, threading, functools, os
from playwright.async_api import async_playwright
os.chdir('/home/claude/t4')
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='/home/claude/t4',**k)
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q)
PORT=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    st=sys.argv[1]; ts=[float(x) for x in sys.argv[2:]]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto(f'http://127.0.0.1:{PORT}/page.html?s={st}'); await pg.wait_for_function('window.READY3')
        os.makedirs('shots',exist_ok=True)
        for t in ts:
            await pg.evaluate(f'render({t})'); await pg.screenshot(path=f'shots/{st}_{t:05.2f}.jpg',type='jpeg',quality=80)
        await b.close()
asyncio.run(main())
