import os
from playwright.sync_api import sync_playwright
from pypdf import PdfReader,PdfWriter
F='node_modules/@fontsource/'
css=f'''
@font-face{{font-family:Fell;src:url({F}im-fell-english/files/im-fell-english-latin-400-normal.woff2)}}@font-face{{font-family:Fell;font-style:italic;src:url({F}im-fell-english/files/im-fell-english-latin-400-italic.woff2)}}
@font-face{{font-family:FellSC;src:url({F}im-fell-english-sc/files/im-fell-english-sc-latin-400-normal.woff2)}}
@font-face{{font-family:Gara;src:url({F}eb-garamond/files/eb-garamond-latin-400-normal.woff2)}}@font-face{{font-family:Gara;font-style:italic;src:url({F}eb-garamond/files/eb-garamond-latin-400-italic.woff2)}}@font-face{{font-family:Gara;font-weight:600;src:url({F}eb-garamond/files/eb-garamond-latin-600-normal.woff2)}}
@font-face{{font-family:Hand;src:url({F}gochi-hand/files/gochi-hand-latin-400-normal.woff2)}}@font-face{{font-family:Mark;src:url({F}permanent-marker/files/permanent-marker-latin-400-normal.woff2)}}
@page{{size:360pt 576pt;margin:0}}*{{box-sizing:border-box}}body{{margin:0;color:#2b1c10;-webkit-print-color-adjust:exact}}
.p{{position:relative;width:360pt;height:576pt;overflow:hidden;break-after:page;background:#f8f1e0;padding:36pt 32pt 30pt;font:13.4pt/1.36 Gara}}
.p:last-child{{break-after:auto}}
h2{{font:400 25pt/1.06 Fell;margin:0 0 9pt;letter-spacing:-.2pt}}p{{margin:0 0 7pt}}b{{font-weight:600}}
.img{{display:block;margin:9pt auto;border:1pt solid #3c2614;border-radius:3pt}}.row{{display:flex;gap:14pt;align-items:flex-start}}.row>div{{flex:1}}
.no{{position:absolute;bottom:13pt;left:0;right:0;text-align:center;font:italic 10pt Fell;color:#8a6f50}}
.red{{color:#c8201c;font:15.5pt/1.08 Hand;margin:0}}.abs{{position:absolute}}
dl{{margin:0}}dt{{font:400 15.5pt/1.1 Fell;margin-top:8pt}}dd{{margin:1pt 0 0}}ol,ul{{margin:0 0 7pt;padding-left:16pt}}li{{margin-bottom:3.5pt}}
svg.ink{{position:absolute;overflow:visible;fill:none;stroke:#c8201c;stroke-width:2pt;stroke-linecap:round;stroke-linejoin:round}}
s{{text-decoration:none;position:relative;white-space:nowrap}}s svg{{position:absolute;left:-3%;top:18%;width:106%;height:70%;overflow:visible;fill:none;stroke:#c8201c;stroke-width:2.2pt;stroke-linecap:round}}
'''
def strike(t): return f'<s>{t}<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M1 12 C20 7 40 15 60 9 S90 12 99 7" vector-effect="non-scaling-stroke"/><path d="M4 16 C30 11 60 17 97 12" vector-effect="non-scaling-stroke"/></svg></s>'
def red(t,x,y,w,rot=0,size=15.5,al='left'): return f'<p class="red abs" style="left:{x}pt;top:{y}pt;width:{w}pt;transform:rotate({rot}deg);font-size:{size}pt;text-align:{al}">{t}</p>'
def arrow(x,y,d,w=60,h=40): return f'<svg class="ink" style="left:{x}pt;top:{y}pt" width="{w}pt" height="{h}pt" viewBox="0 0 {w} {h}"><path d="{d}"/></svg>'
def img(n,w,st=''): return f'<img class="img" src="img/{n}.jpg" style="width:{w}pt;{st}">'
P=[]
MORE_ROOMS=False   # the City and the Bay Window (MORE_SCENES in index.html)
def page(title,body): P.append((title,body))
page('Cover',f'''<div class="abs" style="inset:0;background:#17402f"></div><div class="abs" style="inset:0 auto 0 0;width:17pt;background:linear-gradient(90deg,#0c241a,#1c4c38 70%,#0f2f22)"></div><div class="abs" style="left:32pt;right:18pt;top:20pt;bottom:20pt;border:1.6pt solid #d9ab52"></div><div class="abs" style="left:37pt;right:23pt;top:25pt;bottom:25pt;border:.6pt solid #d9ab52"></div>
<div class="abs" style="left:62pt;right:48pt;top:70pt;height:330pt;background:#f5ecd6;border:1pt solid #b98a36"></div>
<div class="abs" style="left:62pt;right:48pt;top:84pt;text-align:center;font:400 38pt/1.02 Fell;color:#2b1c10">How to<div style="height:41pt"></div>{strike('Look After')}<br>a Book</div>
<p class="abs" style="font:400 50pt/1 Mark;color:#c8201c;left:62pt;right:48pt;text-align:center;top:119pt;transform:rotate(-5deg);margin:0">RUIN</p>
<img src="img/devil.png" class="abs" style="height:134pt;left:124pt;top:254pt">
<div class="abs" style="left:32pt;right:18pt;top:432pt;text-align:center;font:400 23pt/1.1 FellSC;color:#e7be6a">Cornelius</div><div class="abs" style="left:32pt;right:18pt;top:463pt;text-align:center;font:italic 15pt/1.2 Fell;color:#d9c79c">Librarian, Service Desk</div>''')
page('Before you begin',f'''<h2>Before you begin</h2><p>Welcome. This little book explains how everything in the library works. I wrote it myself, and I’d be grateful if you kept it nice.</p>
<p>The books in here behave like real ones. They tear, they burn and they get wet. Nothing you do can hurt your own files, though, and anything that does get damaged can come to my desk. I’ll mend it for nothing.</p>
<p>Take your time. Read a page, try it, and come back.</p>{img('corn',188,'margin-top:13pt')}
{red('He never said which book to practice on.<br>I say THIS one. Wreck it. He’ll fix it.',26,498,308,-2,16,'center')}''')
page('Where everything is',f'''<h2>Where everything is</h2><p>There’s one big room, and four buttons along the bottom.</p><dl>
<dt>Home</dt><dd>The book you’re reading, your streak, and your goals. The small arrow slides the cards away so you can see the room.</dd>
<dt>Shelf</dt><dd>All your books. Drag one to move it. Tap <b>All Books</b> at the top to see your collections.</dd>
<dt>Service</dt><dd>My desk. New books and repairs.</dd><dt>Search</dt><dd>Finds any book by its title or author.</dd></dl>{img('home',150,'margin:12pt 0 0 14pt')}
{red('Those cushions?<br>Throwable.',208,420,120,-7,18)}''')
page('Getting books',f'''<h2>Getting books</h2><p><b>Free Books</b>, at my desk, has a hundred classics. Pick one, press Check Out, and it’s yours to keep.</p>{img('free',206)}
<p><b>New Book</b>, or the <b>+</b> on the Shelf, fetches your own files: PDF, EPUB, Kindle, Word, text and comics. A zip full of books works too.</p><p>Books with copy protection, like most from the Kindle shop, can’t be opened here.</p>
{red('Start with<br>something<br>spooky',9,150,66,-9,15)}''')
page('Taking a book down',f'''<h2>Taking a book down</h2><div class="row"><div style="flex:1.05"><p>Tap a book and it floats off the shelf.</p><ul><li>The <b>star</b> puts it on your Want to Read list.</li><li><b>Add to Collection</b> sorts it.</li><li>The <b>three dots</b> have everything else: its cover, its title, sharing, starting again.</li></ul><p>Press <b>Start Reading</b> and choose where to sit: the plain page, by the fire, in the garden or in the park.</p><p>Tap beside the book to put it back.</p></div><div style="flex:.95">{img('book',142,'margin:2pt 0 0')}</div></div>
{red('Poke it. It spins.<br>Keep poking.',198,348,140,-5,18)}{arrow(240,302,'M22 44 C10 32 10 18 22 4 M12 12 L22 3 L30 13',44,46)}
{red('Or skip the reading and just THROW it.<br>Flick it up off the shelf.',26,482,308,-2,17,'center')}''')
page('Turning pages',f'''<h2>Reading</h2><p>Tap the middle of the page to bring the buttons back, and again to hide them.</p>{img('top',292,'margin:8pt 0 10pt')}
<ol><li><b>Back</b>, and <b>Contents</b>, which also lists your bookmarks and notes.</li><li><b>Lock In</b>, the little planet. It has its own page.</li><li><b>Pen</b>: draw, highlight and stick notes on.</li><li><b>Headphones</b>: the book is read out to you.</li><li><b>AA</b>: text size, colors and the room you’re in.</li><li><b>Search</b> inside the book.</li><li><b>Bookmark</b>: folds the corner down. Tap the fold to undo it.</li></ol>
<p>On the plain page you scroll. If you’d rather turn pages, switch off <b>Vertical Scrolling</b> in AA.</p><p>In a room, tap the edge of the page or drag it over. The strip of tiny pages at the bottom jumps anywhere.</p>
{red('Folding corners down. And he calls ME a monster.',20,512,320,-2,14.6,'center')}''')
page('Making it comfortable',f'''<h2>Making it comfortable</h2><div class="row"><div style="flex:1"><p>Tap <b>AA</b> while you read.</p><p>Big text, lots of space and short lines are much easier on a tired head. Change them as often as you like. You won’t lose your place.</p><p>For a PDF there are two more:</p><p><b>Text View</b> sets the words out again, so you can make them bigger.</p><p><b>Trim Margins</b> cuts off the empty edges.</p></div><div style="flex:1.12">{img('aa',156,'margin:2pt 0 0')}</div></div>
<p style="margin-top:12pt">Can’t settle? Try ten minutes, the biggest text you can stand, and the fire on.</p>{red('or 10 minutes<br>and the dog',224,460,110,-6,18)}''')
page('Being read to',f'''<h2>Being read to</h2><p>Tap the <b>headphones</b>. The book is read out loud, the sentence lights up as it goes, and the pages turn by themselves.</p>{img('aloud',222)}
<p>Following along while you listen is the best trick I know for a wandering mind.</p>{img('player',214)}<p>Tap the page to bring the player up. You can change the speed and the voice, skip a sentence or, in a room, turn the background down with the little <b>speaker</b>. If you turn the page yourself, the voice comes with you.</p>
{red('No sound? Is your phone on silent?',60,527,240,-1.5,16.5,'center')}''')
page('Lock In',f'''<h2>Lock In</h2><p>For when your head won’t settle. Press <b>Lock In</b> on Home, or the little planet at the top of the page. The room goes away. It’s only you, the book and the stars.</p>{img('lockin',164)}
<p>The ring fills as your five minutes pass. Tap the page to see the time left, and tap the time to change it, the sound, or the <b>Focus Line</b>, which lights three lines and dims the rest.</p><p>When it’s done you can stay as long as you like.</p>
{red('Can’t sit still? FLICK it into space.<br>You’ll see.',26,500,308,-2,18,'center')}''')
page('Writing in books',f'''<h2>Writing in books</h2><div class="row"><div style="flex:1.05"><p>I don’t approve. But if you must, tap the <b>pen</b>.</p><p><b>Draw</b> gives you a pen, a marker and an eraser.</p><p><b>Highlight</b>: drag across the words.</p><p><b>Note</b>: tap the page to stick a small note at the edge. Tap the note to read it.</p><p>On the plain page you can also hold a finger on the words to highlight them, and notes are in the same tray as the pens.</p></div><div style="flex:.95">{img('marks',140,'margin:2pt 0 0')}</div></div>
<p style="margin-top:8pt">Everything is kept, and listed under Contents.</p>{red('Draw a moustache on somebody.',30,462,300,-3,19,'center')}
{arrow(140,496,'M4 14 C14 2 26 2 38 12 C50 2 62 2 74 14 C62 24 48 22 38 14 C28 22 14 24 4 14',80,28)}''')
page('Places to read',f'''<h2>{"Five" if MORE_ROOMS else "Three"} places to read</h2><p>Choose one when you start a book, or in AA.</p><div class="row" style="gap:5pt">{"".join(img(n,55 if MORE_ROOMS else 92,'margin:4pt 0') for n in (['fire','rain','park']+(['city','yard'] if MORE_ROOMS else [])))}</div>
<ul style="margin-top:6pt"><li><b>Lean in</b>: tap the page, or pinch to zoom. Slide the page about with a finger.</li><li><b>Sit back</b>: swipe down quickly, or tap above the page.</li><li><b>Shut the book</b>: pinch it closed while you’re sitting back.</li><li><b>Open it</b>: tap it.</li></ul>
<p>They’re there to keep you company. They’ll wait quietly until you want something to do.</p>{red('Shut the book FIRST. Then the fun starts.<br>Next page. Quick.',26,468,308,-2,17.5,'center')}{arrow(258,506,'M2 20 C20 26 36 22 52 8 M40 6 L53 7 L50 20',60,30)}''')
page('Tearing',f'''<h2>{strike('Please don’t tear')} the pages</h2><p>Paper is delicate. A page that is held down firmly for a moment and then pulled will come away, so do be careful.</p>
{red('HOW TO TEAR A PAGE',34,150,300,-2,25,'center')}
<ol class="red" style="position:absolute;left:46pt;top:196pt;width:276pt;font-size:19pt;line-height:1.22;padding-left:22pt"><li style="margin-bottom:10pt">Be in one of the rooms.</li><li style="margin-bottom:10pt">Hold your finger still on the page.</li><li style="margin-bottom:10pt">Pull DOWN. Rrrrrip.</li><li style="margin-bottom:10pt">Scribble in circles to scrunch it into a ball.</li><li>Flick it up. Aim at something.</li></ol>
{arrow(96,424,'M10 60 L30 20 L60 6 L100 10 L132 4 L160 26 L152 58 L166 82 L120 96 L84 88 L44 98 L18 84 Z M30 20 L62 42 L100 10 M62 42 L44 98 M62 42 L152 58 M84 88 L108 60 L160 26',170,100)}
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">Oh, for heaven’s sake.</p>''')
page('Fire',f'''<h2>Fire safety</h2><p>Books and fireplaces don’t mix. Keep yours on your lap.</p>{img('burn',214)}
{red('Shut the book. Flick it UP, into the fire.',26,340,308,-2,18.5,'center')}
<div class="red" style="position:absolute;left:44pt;top:382pt;width:276pt;font-size:17.5pt;line-height:1.16"><p style="margin:0 0 7pt">Tap the book to pull it out. Singed looks good on it.</p><p style="margin:0 0 7pt">Leave it and it goes to ASH.</p><p style="margin:0">Take the poker from its stand and give everything a shove.</p></div>
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">I can mend ash. I’d rather not.</p>''')
page('Water',f'''<h2>Keep dry</h2><p>It’s always raining in the garden. Stay on the porch and your book will be fine.</p>{img('pond',214)}
{red('Shut it. Flick it at the pond.',26,362,308,-2,20,'center')}
<div class="red" style="position:absolute;left:44pt;top:400pt;width:276pt;font-size:17.5pt;line-height:1.16"><p style="margin:0 0 7pt">Tap it to fish it out. The pages go fat and wrinkly and stay that way.</p><p style="margin:0">Tap the water to feed the fish. (That one’s just nice.)</p></div>
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">A soaked book takes three days to dry.</p>''')
page('The dog',f'''<h2>The dog</h2><p>There’s a Scottie in the park. He’s friendly. Tap him and he’ll come over to be stroked.</p>{img('dog',212)}
{red('He also EATS BOOKS.',26,334,308,-2,25,'center')}
<div class="red" style="position:absolute;left:44pt;top:378pt;width:276pt;font-size:17.5pt;line-height:1.16"><p style="margin:0 0 7pt">Shut the book and throw it. He’ll fetch it, then chew it.</p><p style="margin:0 0 7pt">Tap to whistle. Sometimes he pretends he didn’t hear.</p><p style="margin:0">Wait long enough and there’s no book left.</p></div>
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">We’ve spoken about this.</p>''')
if MORE_ROOMS: page('The street',f'''<h2>Road safety</h2><p>There’s a nice view from the front steps in the evening. Mind the traffic. Hold on to your book.</p>{img('crash',184)}
{red('Shut it. Throw it at the STREET.',26,322,308,-2,20,'center')}
<div class="red" style="position:absolute;left:40pt;top:356pt;width:284pt;font-size:17pt;line-height:1.14"><p style="margin:0 0 6pt">Bikes: get it in the spokes. Cars: windshield. People: hats come off.</p><p style="margin:0 0 6pt">Leave it in the road and it gets run over till it’s FLAT and BLACK. Tap it to get it back.</p><p style="margin:0">If somebody walks off with it, shout.</p></div>
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">I can mend flat. I’ve got a bicycle pump.</p>''')
if MORE_ROOMS: page('The window seat',f'''<h2>The window seat</h2><p>It’s always autumn in the bay window. Slide the window up for some air. The cat likes to be stroked.</p>{img('rake',178)}
{red('Open it. Shut the book. THROW.',26,314,308,-2,20,'center')}
<div class="red" style="position:absolute;left:40pt;top:347pt;width:284pt;font-size:16.5pt;line-height:1.13"><p style="margin:0 0 6pt">He’s spent all day on those leaves. Aim for the middle. The pumpkins on his steps are good too.</p><p style="margin:0 0 6pt">Annoy him three times and see what he fetches.</p><p style="margin:0">Lift the book slowly and let go: it stays on the sill. Now watch the cat.</p></div>
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">I keep finding seeds in the bindings.</p>''')
page('The library itself',f'''<h2>The library itself</h2><p>The bookcase is very old. Please don’t lean on it.</p>
<div class="red" style="margin-top:4pt;font-size:17.5pt;line-height:1.16"><p style="margin:0 0 9pt"><u>Knock on the wood.</u> Hold it for a bigger knock. About 45 taps and the whole bookcase comes down.</p><p style="margin:0 0 9pt"><u>Take his hammer</u> off the desk. Keep hold of it and ram it into things.</p><p style="margin:0 0 9pt"><u>Carry things next door:</u> hold them at the side of the screen for a second.</p><p style="margin:0 0 9pt"><u>That big window at Home?</u> It’s glass.</p><p style="margin:0"><u>Hoops:</u> Shelf, three dots, Play Hoops. Flick a book at the basket.</p></div>{img('hoops',134,'margin:12pt auto 0')}
<p class="abs" style="left:32pt;bottom:26pt;font-style:italic">So it was you.</p>''')
page('Mending',f'''<h2>When something breaks</h2><p>Come to <b>Service</b>. Hurt books wait at my desk. Tap one and I’ll put it right, however bad it is. Yes, even ash.</p><p>If things are lying about, press <b>Tidy Up</b>. If the bookcase is down, I’ll have noticed.</p>
<h2 style="font-size:20pt;margin-top:15pt">Keeping at it</h2><p>Five minutes of reading a day keeps your <b>streak</b>. Every seven days you earn a freeze, which covers a day you miss.</p><p><b>Goals</b> and <b>Records</b> are at the bottom of Home. Set a small goal. Ten minutes counts.</p>
<h2 style="font-size:20pt;margin-top:15pt">Keeping it safe</h2><p>Your books live only on this phone. Now and then, go to the Shelf, press the three dots, then <b>Storage & Backup</b>, and save a <b>Full Backup</b> somewhere else.</p>
{red('He’s right about that one. Do the backup.',26,510,308,-2,16,'center')}''')
page('The end',f'''<div style="text-align:center;margin-top:62pt"><h2 style="font-size:31pt">That’s everything</h2><p style="font-size:15pt;margin-top:12pt">Happy reading. Be kind to them.</p><p style="font:italic 21pt Fell;margin-top:16pt">Cornelius</p></div>
<p class="abs" style="font:400 27pt/1.12 Mark;color:#c8201c;left:34pt;right:34pt;top:290pt;text-align:center;transform:rotate(-4deg);margin:0">OK. Now throw this one in the fire.</p><img src="img/devil.png" class="abs" style="height:124pt;left:122pt;top:392pt">''')
h=f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>How to Look After a Book</title><style>{css}</style></head><body>'+''.join(f'<section class="p">{b}{"" if i in(0,len(P)-1) else f"<div class=no>{i}</div>"}</section>' for i,(t,b) in enumerate(P))+'</body></html>'
open('guide.html','w').write(h)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':480,'height':768}); g.goto('file://'+os.path.abspath('guide.html')); g.evaluate('document.fonts.ready'); g.wait_for_timeout(500)
    over=g.evaluate("[...document.querySelectorAll('.p')].map((p,i)=>[i,p.scrollHeight-p.clientHeight]).filter(x=>x[1]>2)"); print('overflow',over)
    g.pdf(path='raw.pdf',prefer_css_page_size=True,print_background=True,tagged=False); b.close()
r=PdfReader('raw.pdf'); w=PdfWriter()
for q in r.pages: w.add_page(q)
for i,(t,_) in enumerate(P): w.add_outline_item(t,i)
w.add_metadata({'/Title':'How to Look After a Book','/Author':'Cornelius'}); w.compress_identical_objects(); w.write('guide.pdf'); print(len(r.pages),len(P),os.path.getsize('guide.pdf')//1024,'KB')
import pypdfium2 as pdfium
from PIL import Image
d=pdfium.PdfDocument('guide.pdf'); im=[d[i].render(scale=1.15).to_pil().convert('RGB') for i in range(len(d))]; W=6; w0,h0=im[0].size
s=Image.new('RGB',(W*(w0+8),((len(im)+W-1)//W)*(h0+8)),'#333')
for i,m in enumerate(im): s.paste(m,((i%W)*(w0+8),(i//W)*(h0+8)))
s.save('sheet.png'); import json
c=d[0].render(scale=2).to_pil().convert('RGB'); c.resize((200,320),Image.LANCZOS).save('cover.jpg',quality=82)
