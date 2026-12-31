# offline, a failed download, a closed-down app, the rooms, 320 px
from al import *
import http.server
def word(pg,t=60000): pg.wait_for_function("Aloud._().word>=0",timeout=t)
with app(w=320,h=568,init="localStorage.x=1;") as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub']); ev("()=>{delete SET.voiceAsked;delete SET.voice}"); opn(pg,'dr-jekyll-and-mr-hyde.epub',1)
    pg.route('**/voice/words.gz',lambda r:r.abort()); pg.click('[data-r=aloud]'); W(400); pg.screenshot(path='n1.png'); pg.click('.dlg .bb button.b'); pg.wait_for_function("__said.length>0",timeout=60000); chk('a failed download falls back to the phone',ev("Aloud._().who")==-1); print(ev("document.querySelector('.toast')?.textContent")); W(300); pg.screenshot(path='n2.png')
    pg.unroute('**/voice/words.gz'); ev("setChrome(true)"); pg.click('[data-al=x]'); W(300); pg.click('[data-r=aloud]'); word(pg); chk('next time it carries on where the download stopped',ev("Aloud._().who")==0 and ev("Light.got")); chk('and clears the crash count',ev("Light.tries()")==0)
    ev("setChrome(true)"); W(300); pg.screenshot(path='n3.png'); pg.context.set_offline(True); ev("()=>{Light._().w.terminate()}"); 
    ev("setChrome(true)"); pg.click('[data-al=x]'); W(200); pg.context.set_offline(False)
    ev("localStorage.setItem('lightTry','2')"); ev("__said.length=0"); pg.click('[data-r=aloud]'); W(1500); chk('two crashes in a row: the phone voice, and says so',ev("Aloud._().who")==-1 and ev("__said.length")>0,ev("document.querySelector('.toast')?.textContent")); ev("setChrome(true)"); pg.click('[data-al=x]')
    print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:5])
for scene in('fire','park'):
    with app(init="localStorage.x=1;"+SKIP) as pg:
        ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dr-jekyll-and-mr-hyde.epub'],scene); ev("()=>{SET.voiceAsked=1;SET.voice='light:1';SET.voiceRate=1.5}"); opn(pg,'dr-jekyll-and-mr-hyde.epub',1); W(4000); print(scene,ev("in3d()")); pg.click('[data-r=aloud]'); word(pg,120000); W(1500)
        chk(scene+': the word is lit on the paper',ev("document.querySelectorAll('#aloudmk .w').length")==1); snap(pg,f'r-{scene}.png'); p0=ev("Aloud._().page"); pg.wait_for_function(f"Aloud._().page>{p0}",timeout=150000); W(2500); chk(scene+': turns the page',ev("Aloud._().word")>=0 or ev("Aloud._().waiting")); print([e for e in pg.errs if '404' not in e and 'ERR_' not in e][:5])
print('bad',bad)
