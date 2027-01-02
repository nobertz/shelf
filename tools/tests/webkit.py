import subprocess,time,json,urllib.request,base64,http.server,threading,functools,os
ROOT='/home/claude/shelf'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),functools.partial(H,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
x=subprocess.Popen(['Xvfb',':77','-screen','0','500x1000x24'],stderr=subprocess.DEVNULL); time.sleep(1)
env=dict(os.environ,DISPLAY=':77',LIBGL_ALWAYS_SOFTWARE='1',WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',no_proxy='127.0.0.1',WEBKIT_DISABLE_COMPOSITING_MODE='0'); env.pop('HTTPS_PROXY',None); env.pop('HTTP_PROXY',None)
d=subprocess.Popen(['dbus-run-session','--','WebKitWebDriver','--port=9515'],env=env,stderr=subprocess.DEVNULL); time.sleep(2)
def rq(m,p,b=None,t=180):
    r=urllib.request.Request('http://127.0.0.1:9515'+p,method=m,data=json.dumps(b).encode() if b is not None else None,headers={'Content-Type':'application/json'})
    try: return json.loads(urllib.request.build_opener(urllib.request.ProxyHandler({})).open(r,timeout=t).read())['value']
    except urllib.error.HTTPError as e: return {'ERR':e.read().decode()[:600]}
s=rq('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}}); print(str(s)[:200]); S='/session/'+s['sessionId']
rq('POST',S+'/timeouts',{'script':170000,'pageLoad':120000}); rq('POST',S+'/window/rect',{'width':410,'height':900})
ev=lambda js:rq('POST',S+'/execute/async',{'script':'const done=arguments[arguments.length-1];(async()=>{'+js+'})().then(done,e=>done("ERR "+e+" "+e.stack));','args':[]})
def shot(f): open(f,'wb').write(base64.b64decode(rq('GET',S+'/screenshot')))
try:
    print(rq('POST',S+'/url',{'url':'http://127.0.0.1:8765/index.html'})); time.sleep(8)
    print(ev("window.__e=[];const c=console.error;console.error=(...a)=>{__e.push(a.join(' ').slice(0,500));c(...a)};const w=console.warn;console.warn=(...a)=>{__e.push('W '+a.join(' ').slice(0,300))};addEventListener('error',e=>__e.push(e.message));return [navigator.userAgent,!!window.Fireside,innerWidth,innerHeight]"))
    print(ev("SET.view='list';SET.starter=1;SET.tipHit=1;try{Lib3D.debug().renderer.render=()=>{}}catch(e){};const r=await fetch('library/dr-jekyll-and-mr-hyde.epub');const f=new File([await r.blob()],'dj.epub');const q=await importFiles([f],{quiet:true});SET.scene='';await openBook(BOOKS.find(b=>/Jekyll/.test(b.title)).id,5);return [R.open,R.num]")); time.sleep(5)
    ev("LockIn.start()"); 
    for i in range(40):
        time.sleep(2); r=ev("return [LockIn.on&&LockIn._().run,Fireside.state()?.transit,Fireside.state()?.env]")
        if i in(1,3): shot(f'wk{i}.png')
        if r and r[0]: break
    print('in after',i*2,r); time.sleep(4); shot('wk_in.png'); ev("setChrome(false);LockIn._skip(9e4);Fireside.setView(0)"); time.sleep(8); shot('wk_seat.png'); ev("SET.lockLine=true;Fireside.setView(1);LockIn.click('lkline');LockIn.click('lkline')"); time.sleep(8); shot('wk_line.png')
    print(ev("Hearth.unlock();await new Promise(r=>setTimeout(r,500));return [Hearth.snd.ctx&&Hearth.snd.ctx.state,Hearth.snd.fire&&Hearth.snd.fire.kind,Fireside.state().line,Fireside.state().ring]"))
    ev("LockIn.leave()"); time.sleep(15); print(ev("return [LockIn.on,Fireside.active(),SET.scene,__e]")); shot('wk_out.png')
finally:
    subprocess.run(['pkill','-f','WebKitWebDriver --port=9515']); d.kill(); x.kill(); os._exit(0)
