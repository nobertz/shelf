import h2sw,sys; sys.modules['h2']=h2sw
from al import *
with app(init="localStorage.x=1;") as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; pg.wait_for_function("navigator.serviceWorker.controller",timeout=60000); setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub']); ev("async()=>{SET.voiceAsked=1;SET.voice='light:0';SET.scene='';await saveSettings();(await caches.open('shelf-v103')).put('/x',new Response('old'))}")
    opn(pg,'dr-jekyll-and-mr-hyde.epub',1); pg.click('[data-r=aloud]'); pg.wait_for_function("Aloud._().word>=0",timeout=60000)
    print(ev("async()=>{const o={};for(const k of await caches.keys())o[k]=(await (await caches.open(k)).keys()).filter(r=>/voice\\/[^m]*$/.test(r.url)&&!/assets/.test(r.url)).map(r=>r.url.split('/').pop());return o}"))
    pg.context.set_offline(True); pg.goto(pg.url.split('#')[0]); pg.wait_for_function('typeof BOOKS!=="undefined"&&BOOKS.length>0',timeout=60000); W(2500); opn(pg,'dr-jekyll-and-mr-hyde.epub',3); pg.click('[data-r=aloud]'); pg.wait_for_function("Aloud._().word>=0",timeout=60000); chk('offline, after opening the app afresh, Bella still reads',ev("Aloud._().who")==0 and ev("Light.got"),ev("[Aloud._().who,Light.got]"))
    print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:5])
