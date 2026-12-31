import http.server,threading,functools,contextlib,os
from playwright.sync_api import sync_playwright
ROOT='/home/claude/shelf'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
# a stand-in for the iPhone's voice: words reported on time, an empty list at first, and speak() right after cancel() is swallowed
VOICE="""(()=>{let q=[],cur=null,cancelAt=-1e9,t=null;const L=[['Samantha','en-US',1],['Daniel','en-GB'],['Bubbles','en-US'],['Thomas','fr-FR']].map(([name,lang,d])=>({name,lang,voiceURI:'v.'+name,default:!!d,localService:true}));let ready=false;const S=new EventTarget();
class U{constructor(t){this.text=t;this.rate=1;this.volume=1;this.lang='';this.voice=null;}}
window.__said=[];window.__opt={speed:1,boundary:true};
const run=()=>{if(cur||!q.length)return;const u=cur=q.shift();if(u.volume>.5)window.__said.push({t:u.text,r:u.rate,v:u.voice&&u.voice.name});setTimeout(()=>{if(cur!==u)return;u.onstart&&u.onstart({});const w=[...u.text.matchAll(/\\S+/g)];let i=0;const st=()=>{if(cur!==u)return;if(i>=w.length){cur=null;u.onend&&u.onend({});run();return;}if(__opt.boundary)u.onboundary&&u.onboundary({name:'word',charIndex:w[i].index});i+=__opt.hop||1;t=setTimeout(st,(60+6*55)/u.rate/__opt.speed);};st();},30);};
Object.assign(S,{getVoices:()=>{if(!ready){setTimeout(()=>{ready=true;S.dispatchEvent(new Event('voiceschanged'));},120);return[];}return L;},speak:u=>{if(performance.now()-cancelAt<60){window.__dropped=(window.__dropped||0)+1;return;}q.push(u);run();},cancel(){cancelAt=performance.now();const u=cur;cur=null;q=[];if(u&&u.onerror)setTimeout(()=>u.onerror({error:'interrupted'}),0);},pause(){},resume(){}});
Object.defineProperty(S,'speaking',{get:()=>!!cur});Object.defineProperty(S,'pending',{get:()=>q.length>0});
Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true});window.SpeechSynthesisUtterance=U;})();"""
# leaves out the drawing itself unless a picture is wanted, so the rooms run at full speed
SKIP="""window.__skip=true;for(const C of [window.WebGL2RenderingContext,window.WebGLRenderingContext])if(C)for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])if(C.prototype[k]){const f=C.prototype[k];C.prototype[k]=function(...a){if(!window.__skip)return f.apply(this,a);};}"""
def snap(pg,path,ms=2600):
    pg.evaluate("window.__skip=false"); pg.wait_for_timeout(ms); pg.screenshot(path=path); pg.evaluate("window.__skip=true")
@contextlib.contextmanager
def app(w=390,h=844,scale=1,init='',norender=False,tz=None):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--use-gl=angle','--use-angle=swiftshader','--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'])
        cx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=scale,has_touch=True,service_workers='block'); pg=cx.new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e))); pg.on('console',lambda m:pg.errs.append('C '+m.text) if m.type=='error' else None)
        pg.set_default_timeout(90000); pg.add_init_script(VOICE+init); pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); pg.wait_for_function('typeof BOOKS!=="undefined"&&typeof Library!=="undefined"')
        yield pg
        b.close(); srv.shutdown()
