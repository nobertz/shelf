import http.server,threading,functools,contextlib,json
from playwright.sync_api import sync_playwright
ROOT='/home/claude/shelf'; SRC=ROOT+'/library/'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
FAKE="""(()=>{let t=performance.now();const raf=window.requestAnimationFrame.bind(window);const pn=performance.now.bind(performance);let off=0;window.__rate=33;
performance.now=()=>pn()+off;let last=0;window.requestAnimationFrame=cb=>{return setTimeout(()=>{const n=pn()+off;if(n-last<window.__rate&&last)off+=window.__rate-(n-last);else if(last&&n-last>window.__rate)off-=(n-last-window.__rate);last=pn()+off;cb(last);},0)};window.cancelAnimationFrame=id=>clearTimeout(id);})();"""
@contextlib.contextmanager
def app(w=390,h=844,fake=True,root=ROOT,init='',dpr=1):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root)); threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--use-gl=angle','--use-angle=swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        cx=b.new_context(viewport={'width':w,'height':h},service_workers='block',device_scale_factor=dpr,has_touch=False); pg=cx.new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e)+'|'+str(e.stack)[:500])); pg.on('console',lambda m:m.type in('error','warning') and pg.errs.append('C:'+m.text[:600]))
        if fake: pg.add_init_script(FAKE)
        if init: pg.add_init_script(init)
        pg.set_default_timeout(90000); pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); pg.wait_for_function('typeof importFiles==="function"&&typeof BOOKS!=="undefined"&&window.Fireside&&!Library.laying()'); pg.wait_for_timeout(1500)
        yield pg; b.close()
def setup(pg,files,scene=''):
    ev=pg.evaluate; ev("()=>{SET.voiceAsked=1;SET.voice='phone';SET.starter=1;SET.view='list';SET.tipHit=1;L3.ok&&(Lib3D.debug().renderer.__r=Lib3D.debug().renderer.render,Lib3D.debug().renderer.render=()=>{})}")
    ev("()=>{const i=document.createElement('input');i.type='file';i.multiple=true;i.id='tt';document.body.append(i);}"); pg.set_input_files('#tt',files)
    ev("async()=>{await importFiles([...document.querySelector('#tt').files],{quiet:true})}"); ev("s=>{SET.scene=s}",scene)
def opn(pg,name,p):
    pg.evaluate("([n,p])=>{openBook(BOOKS.find(b=>b.fileName===n).id,p)}",[name,p]); pg.wait_for_function("R.open&&R.doc&&R.cur>=0&&document.querySelector('#rload').hidden",timeout=90000); pg.wait_for_timeout(1500)
