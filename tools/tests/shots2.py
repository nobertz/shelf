from al import *
import sys
sc=sys.argv[1]
with app(scale=2,init=SKIP) as pg:
    ev=pg.evaluate; W=pg.wait_for_timeout; setup(pg,[SRC+'dracula.epub',SRC+'dr-jekyll-and-mr-hyde.epub'],sc); opn(pg,'dracula.epub',11); W(3000); ev("setChrome(false)"); W(2000)
    if sc=='fire':
        ev("()=>{setChrome(true);document.querySelector('[data-r=mark]').click()}"); W(2500); ev("document.querySelector('.toast')?.remove()"); snap(pg,'g2/marks.png'); ev("Marks.toggle(false)"); W(800); ev("setChrome(false)")
    ev("Fireside.setView(0)"); W(2500); snap(pg,f'g2/{sc}-sit.png'); ev("Fireside._close()"); W(5500); snap(pg,f'g2/{sc}-closed.png')
    ev({'fire':"Fireside._throw(0,-2.1)",'rain':"Fireside._throw(0,-2.0)",'park':"Fireside._throw(.1,-2.4)"}[sc])
    cond={'fire':"Fireside.state().burn>.32",'rain':"Fireside.state().wet>.35",'park':"Fireside.state().fetch==='dog'"}[sc]
    pg.wait_for_function(cond,timeout=60000); W(1500 if sc!='park' else 3500)
    for i in range(3): snap(pg,f'g2/{sc}-t{i}.png',3000); W(1800); print(sc,i,{k:v for k,v in ev("Fireside.state()").items() if k in('burning','burn','soaking','wet','fetch','chew')},flush=True)
