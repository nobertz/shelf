// The Service tab: Cornelius's lines, his nerves, and the order things happen in when you bring him a book or ask him for one.
// How he looks and moves is in src3d/src/librarian.js (through Lib3D.desk...). Uses index.html's globals.
const Repair=(()=>{
  const NAME='Cornelius';
  /* ---------- what's wrong with it ---------- */
  const tornN=b=>Object.keys(b.damage?.torn||{}).length+Object.keys(b.damage?.tvTorn||{}).length;   // (pages torn out in Text View count too)
  function kinds(b){
    const d=b.damage||{},o=[];
    if(isAshes(b))return[['ash',1]];if(isEaten(b))return[['eaten',1]];
    if(d.burn>.01)o.push(['burn',.25+.75*d.burn]);
    if(d.crinkle>.01||d.wet>.01)o.push(['soak',.2+.6*Math.max(d.crinkle||0,d.wet||0)]);
    if((d.bites||[]).length||d.chew>.01)o.push(['chew',Math.min(.95,.25+(d.bites||[]).length*.03+(d.chew||0)*.6)]);
    if(d.flat>.01)o.push(['flat',.25+.7*d.flat]);
    if(d.goo>.01)o.push(['goo',.25+.65*d.goo]);
    if(tornN(b))o.push(['torn',Math.min(.9,.15+tornN(b)*.05)]);
    if(!o.length&&(d.leafs||[]).length)o.push(['leaf',.15]);
    if(!o.length&&d.slob>.01)o.push(['slob',.2]);
    return o.sort((a,b)=>b[1]-a[1]);
  }
  const severity=b=>Math.min(1,kinds(b).reduce((s,[,v],i)=>s+v*(i?.35:1),0));
  const pct=v=>Math.max(1,Math.round(v*100));
  function label(b){
    const d=b.damage||{},k=kinds(b).map(x=>x[0]),n=tornN(b);
    const L={ash:'Burned to ash',eaten:'Eaten by the dog',burn:`${pct(d.burn||0)}% burned`,soak:'Water damage',chew:'Chewed',flat:(d.flat||0)>=.999?'Flat as a pancake':`${pct(d.flat||0)}% flattened`,torn:`${n} page${n===1?'':'s'} torn out`,slob:'Slobbery',goo:(d.goo||0)>=.999?'More pumpkin than book':(d.goo||0)>.5?'Moldy pumpkin':'Full of pumpkin',leaf:'Full of leaves'};
    return L[k[0]]+(k.length>1?` +${k.length-1} more`:'');
  }
  /* ---------- what he says ---------- */
  // FIND: what he discovers as he goes through a book: [how he holds it, the face he pulls, what he says]. The holds and faces are in librarian.js.
  const FIND={
    burn:[['held','grimace','Is it… is it meant to be this CRUNCHY?'],['open','scream','The pages! They’re TOAST! Actual TOAST!'],['side','swoon','I can still smell the smoke. I need to sit down. I don’t have a chair.'],['desk','hide','Is it still on fire? Just tell me if it’s still on fire.'],['sniff','puffed','(He is refusing to breathe it in.)'],['back','wobble','It’s black. It’s black back here TOO.'],['held','nails','Who burns a book? Who? Is it you? It’s you, isn’t it.']],
    soak:[['shake','wail','It’s DRIPPING! Books aren’t supposed to DRIP!'],['side','wobble','It’s gone all… puffy. Why is it PUFFY?'],['sniff','puffed','(It smells like pond.)'],['open','nails','I turned a page and it SQUELCHED at me.'],['held','peek','I can’t look. I’m looking. Oh, I wish I hadn’t looked.'],['back','grimace','That’s fine. That’s only a tide line. On a BOOK.']],
    chew:[['side','nails','Those are TEETH marks. Something BIT it.'],['desk','hide','The thing that bit it. Is it here? Is it in the ROOM?'],['back','scream','It goes all the way THROUGH!'],['sniff','puffed','(It is still warm. And damp.)'],['held','wobble','There’s a corner missing. Corners are my FAVOURITE part!'],['open','peek','Somebody ate page twelve. Somebody ATE it.']],
    flat:[['side','scream','It’s FLAT! Books are not supposed to be FLAT!'],['held','nails','Those are TIRE tracks. Why are there TIRE tracks?'],['back','wobble','It went over the back as well. It went over ALL of it.'],['desk','swoon','I thought you’d handed me a place mat.'],['open','wail','The words are all SQUASHED together!'],['side','peek','Where did the middle go? It used to have a MIDDLE!'],['sniff','puffed','(It smells like a parking lot.)']],
    goo:[['open','scream','There are SEEDS in it! There are SEEDS in chapter three!'],['held','nails','It’s dripping. Why is it dripping ORANGE?'],['side','wobble','Something in here is GROWING. Something is growing in the BOOK.'],['sniff','puffed','(It smells like a pie that gave up.)'],['shake','wail','It just keeps coming OUT! How much pumpkin IS there?!'],['back','grimace','That was a face. There was a FACE in there.'],['desk','hide','It moved. Tell me it didn’t move.']],
    leaf:[['shake','wobble','Leaves! It’s full of LEAVES! Is it a book or a HEDGE?'],['open','nails','I turned the page and it CRUNCHED.'],['side','peek','There could be a spider. There’s always a spider.'],['held','grimace','Somebody raked these. Somebody raked these and then THIS.']],
    torn:[['open','scream','Where are the PAGES?!'],['shake','wail','{n}! Just… GONE!'],['side','wobble','What if one of them was the GOOD bit?'],['open','swoon','There’s only the edges left. The little ragged edges…'],['held','nails','It’s lighter. Why is it lighter? Why is it LIGHTER?']],
    slob:[['sniff','puffed','(He has touched it. He regrets it.)'],['held','grimace','It’s… moist.'],['side','wobble','It’s stuck to my hand. Why is it stuck to my HAND?']],
    ash:[['desk','grimace','That’s… that’s not a book. That’s a SPRINKLE.'],['desk','wail','It had a COVER! It had a little RIBBON!'],['desk','nails','Nobody sneeze. Nobody SNEEZE.'],['desk','swoon','I think I breathed some in. I think I breathed in chapter one.'],['desk','peek','Is that a bit of spine? Oh no. Oh, that IS a bit of spine.'],['desk','hide','What did it ever do to YOU?']],
    eaten:[['desk','scream','It’s in PIECES! It’s in tiny little PIECES!'],['desk','wail','He ate the ENDING! Now only the dog knows how it ends!'],['desk','nails','How big is this dog? Roughly? Does he know where I work?'],['desk','swoon','There’s spit on it. There’s spit on ALL of it.'],['desk','wobble','Maybe if I just… push the bits together…']],
  };
  // CARE: the same, on a day when he's calm enough to just get on with it
  const CARE={
    burn:[['held','hmm','A bit singed round the edges. I’ve seen worse toast.'],['open','study','You can still make out the print. That’s the important part.'],['sniff','wince','Smells like a bonfire. Rather a nice one, actually.'],['side','study','It’s kept its shape. Brave thing.'],['back','hmm','Some charring at the back. A little new leather will sort that.']],
    soak:[['side','hmm','It’s had quite a lot to drink, hasn’t it?'],['open','study','The pages have gone wavy. They’ll press flat again.'],['shake','wince','Oh! There’s still some in there.'],['sniff','hmm','Pond. Definitely pond.'],['back','study','Only a tide line. Those lift right out.']],
    chew:[['side','hmm','Those are teeth. Good teeth, too. Healthy dog.'],['held','study','There’s a corner missing. I keep spare corners.'],['sniff','wince','He’s had this in his mouth for a while.'],['back','hmm','It goes a fair way in. I’ve patched deeper.'],['open','study','You can still read round the holes.']],
    flat:[['side','hmm','Well. It’ll fit on a thinner shelf.'],['held','study','Tire tracks. All-season, by the look of them.'],['open','study','Still readable. Just rather close together.'],['back','hmm','A bit of road on it. That brushes out.'],['side','wince','Oh, that’s very flat. I’ll get the bicycle pump.']],
    goo:[['open','study','A few seeds in the gutter. I’ll save those. I’ve got a window box.'],['held','hmm','Pumpkin. Well, it’s the season for it.'],['side','study','It’s mostly round the edges. A damp cloth and some patience.'],['sniff','wince','That’s not fresh pumpkin, is it?'],['shake','wince','Oh! It’s still a bit runny.']],
    leaf:[['shake','hmm','Look at that. It’s come out in autumn colors.'],['open','study','Somebody’s pressed a maple leaf in here. Rather nicely, too.'],['side','study','Just leaves. I’ll keep the red one.'],['held','hmm','My grandmother used to do this on purpose.']],
    torn:[['open','study','{n} missing. They turn up. They always turn up.'],['side','hmm','It’s a little thin. We’ll fill it out again.'],['shake','wince','Nothing else loose. That’s good.'],['held','hmm','Clean tears, mostly. Those sew up nicely.']],
    slob:[['held','hmm','Just a bit damp. A cloth will do it.'],['sniff','wince','Ah. That’s dog.'],['side','study','It’s only slobber. No harm done.']],
    ash:[['desk','wince','Oh, you poor thing.'],['desk','hmm','Well. It’s all here. It’s just… very small now.'],['desk','study','I’ll want the little brush. And the tweezers.'],['desk','hmm','I know this one by heart, luckily.']],
    eaten:[['desk','wince','Oh dear. He’s been very thorough.'],['desk','hmm','I think this bit’s the spine. And this is… also the spine.'],['desk','study','Most of it’s here. The dog has the rest.']],
  };
  const FACE={study:'tut',hmm:'hmm',wince:'wince'};   // (over a heap he points at things, as there's nothing to hold)
  // three of everything: when he's calm, when he's getting twitchy, and when you've driven him to it. A plain list does for all three
  const LINES={
    clean:[['Hello there. All quiet today. What can I do for you?','Good to see you. Every book’s in one piece.','Welcome in. Looking for something new to read?','Ah, hello! I was just dusting the Ds.','Nothing to mend today. Lovely, isn’t it?'],
      ['Hello! Everything’s all right? You’d say, if it wasn’t all right?','Oh, it’s you. Hello. I’m fine. How are the books?','Nothing broken? Good. Good. Let’s keep it that way.'],
      ['Nothing’s broken? Nothing at all? …What aren’t you telling me?','No damage. Good. Great. I’m only sweating because it’s warm.','Oh! It’s you. You didn’t bring one. Oh, thank goodness.']],
    hello:[['Hello. Has somebody had a bit of an accident?','Come in, come in. Which one shall we look at?','Not to worry. That’s what the glue is for.','Hello there. Pass me anything that needs some care.'],
      ['Ah. Hello. Which one is it this time?','Let’s have a look, then. Calmly. We’re both very calm.','Right. A few bumps and scrapes. That’s allowed. That’s fine.'],
      ['Oh no. You’ve got that look. Which one is it?','Hi! Hello. Please say you only came to chat.','Is it bad? It’s bad. Don’t tell me. No, tell me.','Just… put it down gently. Everything’s fine. I’m fine.']],
    poke:[['Yes? I’m listening.','Mm? Sorry, I was miles away. Chapter nine.','That’s my head. It’s the one I think with.','Hello! Did you need something?'],
      ['Oh! You made me jump.','Yes? What is it? Nothing? …Good.','Please don’t. I’m a bit on edge.'],
      ['AH! Don’t DO that!','Please don’t tap me. I bruise.','Was that a noise? Did you hear a noise?','I nearly dropped my glasses!']],
    first:[['Let’s have a look at you, then.','Gently does it. There we go.','Right. Where does it hurt?'],
      ['Okay. A little look. Just a little one.','It’s probably only a scuff.','Let’s see. I’m sure it’s not as bad as it looks.'],
      ['Okay. Okay okay okay. Let’s have a little look…','It’s probably just a scuff. It’s a scuff. Please be a scuff.','Deep breaths. How bad can it be…']],
    pile:[['Ah. This one’s had a very hard day.','Oh dear. Let’s see what we’ve got.'],['Oh. That’s… all of it, is it? Right.','Is this… Right. All right. We can work with this.'],['Oh, you’ve spilled something. Where’s the… book…','And the book is… under this?']],
    next:[['Let me just turn it over.','Mm-hm. And round here?','And the other side…'],['And what’s this…','Hold on. There’s a bit more.'],['And what’s this…','Oh no, there’s more.','Wait. Turn it round.','Don’t look inside. I’m looking inside.','What’s that bit?']],
    top:{low:['It’s RUINED! …It’s a bit ruined.','I can’t cope with this!','THERE’S A MARK ON IT!'],mid:['WHAT DID YOU DO?!','OH NO OH NO OH NO!','MY HEART! MY POOR HEART!'],high:['AAAAAAAAAH!','NOOOOOOOOO!','WHYYYYYYYY?!'],ash:['IT’S DUST!','IT’S ALL GONE!'],eaten:['HE ATE A WHOLE BOOK!','NOT THE DOG!']},
    strain:['I’m fine. This is fine. Look how fine I am.','I’m not going to shout. Librarians don’t shout.','Nobody panic. I’m not panicking. Are you panicking?','It’s only a book. It’s ONLY a BOOK. …I didn’t mean that.'],
    wake:['…I’m fine. I’m up. Is it still there? …It’s still there.','…I had a lovely dream. All the books had covers.','…Sorry. I do that.'],
    again:[['Back again, this one? Well, it’s nice to see it.','Ah, an old friend. We’ll soon have you right.'],['This one again? It must like it here.','We’ve met before, this one and I.'],['And it’s the SAME ONE! We only just got it better!','I know this book. We’ve MET. I told it that it was safe now!']],
    many:[['That’s {k} times now. I keep its spare parts in a drawer.'],['That’s {k} times. Not that I’m counting. It’s {k}.'],['That’s {k} times. {k}! It shakes when it hears you coming. So do I.']],
    calm:[['Leave it with me. I won’t be a minute.','That’ll mend. They nearly all do.','I’ve got just the thing for this.','Nothing here that glue and patience can’t fix.'],
      ['In through the nose… out through the nose. Right. Give it here.','Okay. I can fix this. I’m good at this.'],
      ['In through the nose… out through the… okay. Okay. I can fix this.','Happy thoughts. Dust jackets. Bookmarks. Okay. Give it here.','I’m calm. I’m calm. Where’s my glue? WHERE’S MY GLUE? I’m calm.']],
    work:[['(careful brushing)','(glue, and a bit of humming)','(a page being smoothed flat)','(humming)','(something is being glued)'],
      ['(something is being glued)','(a very long piece of tape)','(sneezing)','(hammering, quite politely)','(whispering “it’s okay, it’s okay”)'],
      ['(nervous hammering)','(something is being glued)','(was that a saw?)','(whispering “it’s okay, it’s okay”)','(a very long piece of tape)','(sneezing)','(hammering, then “ow”)']],
    done:[['There we are. Good as new.','All better. You’d never know.','There. Doesn’t that feel nicer?'],['There. Done. See? Nobody had to shout.','All fixed. I only shook a little.'],
      ['There! It’s okay. It’s okay! We’re all okay. Aren’t we?','All better! Please, please be nice to it.','I fixed it! My hands are still shaking, but I fixed it!','Good as new. I need a lie-down.']],
    bonk:[['Ow. That’s all right. Accidents happen.','Oof. Good arm. Not at me, though, please.'],['OW! I think that one was on purpose.','My glasses! …They’re fine. I’m fine.','That’s my HEAD, you know.'],
      ['OW! That was my HEAD!','You threw that. At ME. A LIBRARIAN.','My glasses! Are my glasses okay?!','I felt that in my cardigan!']],
    bell:[['Yes? How can I help?','You rang? I do like it when people ring it.','Good bell, that. Lovely tone.'],['Coming! What’s happened? Nothing? Oh, good.','Yes! Hello. Is it an emergency?'],['Coming! I mean… I’m already here.','Yes! Hello! What broke?','You rang. Oh no. Why did you ring?']],
    fine:[['Nothing wrong with this one. You’ve looked after it beautifully.','Not a mark on it. Just popping in to say hello?','Perfect condition. It’s a pleasure to hold one like this.'],['It’s fine! It’s actually fine. What a relief.','Not a scratch. Oh, well done. Well done, you.'],
      ['This one’s… fine? There’s nothing wrong with it. Is this a trick?','Not a scratch! Can I just hold it for a while?','It’s perfect. Take it away before something happens to it.']],
    bye:[['Enjoy it. And come back any time.','Take care of each other.','Off you go. Happy reading.'],['Careful with it. Please. For me.','Off you go. Gently. Gently!'],['You’ll be careful? Promise? …You didn’t promise.','Okay! Bye! See you never! I mean soon! I mean never.','No fire. No water. No dog. Say it with me.']],
    more:[['Now then, who’s next?'],['There’s another one, isn’t there? Right.'],['There’s… there’s another one?']],
    rest:[['That’s everyone mended. I’ll put the kettle on.'],['That’s the last of them. I might sit down.'],['That’s all of them. I’m going to go and hug a dictionary.']],
    // the hammer
    ham:[['That’s my hammer. What do you need it for? …No, don’t tell me.','Mind your fingers with that.'],['Is that my hammer? Why have you got my hammer?','Put that down gently. Gently!'],['NOT THE HAMMER! Anything but the HAMMER!','Why would you need THAT? WHY?']],
    dodge:[['Good heavens! That was my PARTING!','Whoa! I’m a librarian, not a nail!'],['NOT ME! I’m not a NAIL!','I felt the breeze on that one!'],['AAAH! WHAT DID I EVER DO?!','I’M STAYING DOWN HERE!']],
    slam:[['That’s a very old counter, you know.','Goodness. Was there a nail?'],['Please don’t. You’ll dent it.','Everything JUMPED! I jumped!'],['STOP HITTING THINGS!','My COUNTER!']],
    ohno:[['Hello! What can I… is that… is that my BOOKCASE?!','Oh. Oh no. Oh, no no no. The BOOKCASE!'],['I KNEW it! I knew that was the BOOKCASE!','That noise. That was the BOOKCASE, wasn’t it?!'],['NOT THE BOOKCASE! NOT MY BEAUTIFUL BOOKCASE!','IT’S ALL OVER THE FLOOR! ALL OF IT!']],
    draught:[['There’s quite a draught. I’ll see to that window.','Ah. It’s snowing indoors. Leave it to me.'],['The window? The big one? It’s FREEZING out there!','I thought I could feel a draught. Right. Right!'],['THE WINDOW?! That’s four hundred years OLD!','There’s SNOW! INDOORS! On the FURNITURE!']],
    tidied:[['There. Everything back in its place.','All tidy. No trouble at all.'],['Back where they belong. Let’s leave them there.','There. I’d only just dusted those.'],['Everything has a PLACE! That was its PLACE!','There! Now nobody MOVE anything!']],
    untidy:[['Oh, has something fallen over? I’ll pop round.','Things lying about? Leave it to me.'],['What do you mean, on the FLOOR?','Right. I’ll see to it. Again.'],['I had it all just SO! Just SO!','On the FLOOR? ALL of it?!']],
    neat:['There. Everything back in its place.','Straightened and dusted. Lovely.','That’s better. A tidy room is a tidy mind.'],
    minetoo:['And I’ll be having my hammer back, thank you.'],
    run:['Coming through! Mind out! COMING THROUGH!','Nobody touch ANYTHING! I’m coming!','Hold on, books! HOLD ON!'],
    stands:['There. Solid as a rock. Nobody breathe on it.','Phew. Good as new. Please don’t lean on it.','All standing! I’m going back to sit down.'],
    snug:['There. Snug again. Mind it, please.','Every piece back where it was. Phew.','No more snow indoors. There.'],
    // when you ask him for a new book
    else:[['Anything else I can find for you?','Was there another one you wanted?'],['Will that be all?','Anything else? No? Good. I mean, all right.'],['No more today. Please. I need to sit with this.']],
    ask:[['Of course. Which one would you like?','A new one? Lovely. You tell me which.','Take your time. Which one is it?'],['A new one? Yes. You’ll be nice to it, won’t you?','Which one? A sturdy one, maybe?'],['ANOTHER one? After what happened to the LAST one?','Are you sure? Are you SURE you’re sure?']],
    look:[['I’ve got that one right here.','That one? It’s just by my foot.','Ah, a good choice. One moment.'],['That one? Yes. It’s here somewhere safe.','I’ve been keeping that one out of the way.'],['I was HIDING that one.','It was safe down here. It was SAFE.']],
    hunt:['(looking along the bottom shelf)','(moving a biscuit tin)','(reading the spines out loud)'],
    found:[['Here we are. {t}.','There you are: {t}.','{t}. It’s been waiting for you.'],['Here. {t}. It’s brand new. It’s never been hurt.','{t}. Both hands, please.'],['{t}. It’s only LITTLE. Please.','Here. {t}. Look how CLEAN it is. Remember that.']],
    and:['And this one. {t}.','And here’s {t}.'],
    back:['{t}. I kept it safe for you.'],
    have:['You already have that one. It’s on your shelf.'],haveAll:['You already have all of those. They’re on your shelf.'],
    blank:['{f} is empty. There’s not a word in it.'],full:['There’s no room left on your phone for {f}.'],
    locked:['{f} is copy-protected, so I can’t open it. Only the shop has the key.'],broken:['I can’t get {f} open. Something’s wrong with the file.'],
    pass:['{f} wants a password, and nobody’s told me what it is.'],backup:['{f} is one of your backups. Bring that back from Storage & Backup, on the Shelf.'],
    offline:['That one’s in the back, and I can’t get to it without the internet.','The line’s dead. Come back for that one when you’re connected.'],
    wrong:['I can’t shelve that kind. PDF, EPUB, Kindle, Word, text and comics are all fine.'],
    yours:[['There you go. Happy reading.','All yours. It’s on your shelf whenever you want it.'],['All yours. Mind how you go with it.'],['Take it. Be GENTLE. I’ll be listening.']],
  };
  // when you throw things at him
  Object.assign(LINES,{
    soft:[['Was that a pillow? That was rather nice, actually.','Oh! Soft. Thank you?','(He puts up with it.)'],['A pillow. All right. We’re doing pillows now.','That tickled. Please don’t do it again.'],['STOP THAT! …Was that a pillow?','I’m not in the MOOD for pillows!']],
    knock:[['Ow. That’s all right. Accidents happen.','Oof. Good arm. Not at me, though, please.','I was only standing here.'],['OW! I think that one was on purpose.','My glasses! …They’re fine. I’m fine.','That’s my HEAD, you know.'],['OW! That was my HEAD!','You threw that. At ME. A LIBRARIAN.','WHY is it always ME?']],
    oof:[['Oof! Right in the biscuits.','Hff. Give me a moment.'],['OOF! I’d only just had lunch!','Hff… hff… why?'],['OOF! NOT THE CARDIGAN!','I can’t… breathe… and it’s YOUR fault!']],
    hurt:[['Ooh. That’s going to leave a lump.','Oh dear. I can see two of you. Both of you should stop.'],['There’s a LUMP! I can feel a LUMP!','Which one of you threw that? You’ve all got the same face.'],['I’m WOUNDED! I’m a WOUNDED LIBRARIAN!','I can hear BIRDS! Why can I hear BIRDS?!']],
    specs:[['Oh, my glasses. Everything’s gone very… zigzag.','That’s a crack. I’ll just look round it.'],['My GLASSES! You’ve gone all jagged!','I need those! To READ! It’s my JOB!'],['MY GLASSES! I can’t see what you’re going to throw NEXT!','I’m BLIND! …No. No, it’s just the lens. MY LENS!']],
    tooth:[['Was that a tooth? I believe that was a tooth.','Oh. I was still using that one.'],['My TOOTH! That was one of the GOOD ones!','I only came to work with so many of those!'],['MY TOOTH! Nobody MOVE! It’s on the COUNTER!','You knocked out a TOOTH! How am I supposed to SHUSH people?!']],
    up:[['I’m all right. I’m up. Did I miss anything?','Goodness. It’s very dusty down there.','I found a pencil. So that’s something.'],['I’m up. I’m up. Which way is up?','I had a little lie-down. I didn’t choose to.','Please don’t do that again. I can see the biscuit tin from down there.'],['I SAW THE LIGHT! It was the LAMP!','Is this the library in the SKY? It’s very DUSTY!','I’m telling the OTHER librarians about you!']],
    // the shelves behind him
    tapped:[['Come in? …Oh. It’s only you.','That’s a shelf. It doesn’t open.','Is that you knocking, or the woodworm?','Hello? Who’s there? …The shelf?'],['Please don’t tap on that. It taps back.','Why are you knocking on it? What’s it DONE?'],['Who’s KNOCKING? Is somebody BEHIND there?','Stop tapping! It’s listening to you!']],
    shook:[['Mind the shelves, please. They’re older than I am.','Careful. Those aren’t screwed to anything.','That one’s always been a bit wobbly.'],['Not the SHELVES! They WOBBLE!','That’s where I keep the HEAVY ones!'],['They’re going to COME DOWN! They’re going to come down on ME!','STOP! They’re not ATTACHED to anything!']],
    creak:['What’s that creaking?','Is that… behind me?','Oh no. Oh no no no.','Why has it gone dark?'],
    // he asks for it, more or less: his own shelves
    rebuild:[['Right. Sleeves up. This won’t take a minute.','Let’s get these back on their feet.'],['Yes. Right. Before anything ELSE falls on me.','I’ll do it. You stand over there. Further.'],['STAND BACK! Nobody TOUCH anything! I’ve got a HAMMER!','Deep breath. It’s only wood. It’s only ALL OF MY SHELVES.']],
    enough:['Fine. I’ll do it MYSELF.','I can’t work like this. Give me a minute.','Nobody else is going to do it, are they? No. Thought not.'],
    building:['(hammering)','(hammering, and some grumbling)','(nails, held between his remaining teeth)','(muttering about people who throw things)'],
    rebuilt:[['There. Better than before. Please don’t test it.','All back up, and in order. Lovely.'],['There. I’ve used twice as many nails.','They’re up. Nobody lean on them. Nobody even look at them.'],['THERE! And they’re STAYING up! …Please stay up.','Done! If they come down again I’m moving to the COAST!']],
    byself:['I put my shelves back up. By myself. Since you’re wondering.','You’ll notice the shelves are back up. You’re welcome.','I’ve seen to the shelves. Don’t get up.'],
    ruins:[['Mind your step. The shelves had a bit of a fall.','Hello. Excuse the mess. I’ll see to it when you say so.'],['Don’t look at it. If we don’t look at it, it’s fine.','Hello. Yes. I know. The shelves. I know.'],['Everything’s FINE! That’s how shelves LOOK!','They’re still down. I keep hoping they aren’t.']],
    pillows:['The PILLOWS? What did the PILLOWS ever do?!','Pillows go on the SEAT. That’s the whole idea of PILLOWS.'],
    light:[['Hm? Did something just bounce off me?','Was that meant for me?'],['What was that? Something hit me.','I felt that. Only a bit, but I felt it.'],['AH! What was that?! Is it on me?!','Something TOUCHED me!']],
    spilt:[['Whoops. I’ll get that in a moment.','Careful. That’s been there for years.'],['Oh! My things!','That’s fine. It’s fine. It wasn’t breakable. Was it?'],['Everything’s FALLING!','NOT MY THINGS!']],
    nag:[['Ow. I’m a bit busy just now.','Mind my elbow, please.'],['Please! I’m holding a SHELF!'],['NOT NOW! It’ll all come DOWN again!']],
    under:['(Something under the books says “ow”.)','(muffled groaning)','(He’s under there somewhere.)'],
    dugout:[['Oh dear. My shelves. I’ll need a minute before I can face that.','Four hundred books. I counted them as they landed.','I’ve always said I love being surrounded by books.'],['It fell ON me! The WHOLE LOT! Alphabetically!','I’m fine. I’m flat, but I’m fine. My shelves aren’t.'],['I’ve been SQUASHED! By LITERATURE!','That was the ENCYCLOPEDIAS! ALL of them! A to Z!']],
    floor:['(A hand waves from behind the counter.)','(groaning)','(He’s having a little lie-down.)'],
    patched:[['There. A few plasters and I’m good as new. Hello again.','I’ve patched myself up. I’m quite handy with glue.'],['I’ve used up all the plasters. ALL of them. So no more, please.','I taped my own glasses. I’ve had practice.'],['Look at me! I’m mostly TAPE!','I had to glue MYSELF! I’m not a BOOK!']],
    sore:[['Don’t mind the lumps. What can I do for you?','It only hurts when I smile. So I’m smiling less.'],['Hands where I can see them. Hello.','You’ve not got anything behind your back, have you?'],['Oh no. It’s YOU. Hands EMPTY? Show me!','I’m wearing a BANDAGE because of you! …Hello.']],
  });
  // ...and when he's had enough of it (user, Dec 28: he should be frustrated more often, not only nervous). Three lists again:
  // put out, properly cross, and furious
  const CROSS={
    knock:[['Do you MIND?','Oh, for heaven’s sake.','I felt that. I also SAW that.','That was uncalled for.'],['Right. Who raised you?','That’s ENOUGH of that!','I am trying to WORK here!','Would you do that to a DENTIST?'],['STOP! THROWING! THINGS! AT ME!','I have a DEGREE! In LIBRARIES!','That is IT! I’m writing your NAME down!','ONE more. Go on. ONE more. See what happens.']],
    oof:[['Oof. Must you?','That’s where I keep my lunch.'],['Not the STOMACH! What is WRONG with you?','Hff… I’m going to… remember that…'],['Hff… you… are… BANNED!','Right in the CARDIGAN! My MOTHER knitted this!']],
    light:[['Hey. I felt that.','Very funny.','Stop that, please.'],['Oh, we’re flicking things at me now, are we?','I can do this all day. I’d rather not.'],['STOP IT! Even the LITTLE ones!','I SAW that!']],
    hurt:[['Well, that’s a lump. Thank you SO much.','Ow! Proud of yourself?'],['That’s going to swell, and I’m going to BLAME you!','I’m seeing double, and I’m cross with BOTH of you!'],['OUT! Both of you! All THREE of you!','I’ve been hit by better READERS than you!']],
    specs:[['These were new. Well. Newish.','Lovely. Now I’ve got two of everything except patience.'],['Do you know what these COST?','I need those to GLARE at you!'],['MY GLASSES! That’s coming out of your LIBRARY CARD!','You’re lucky I can’t SEE you!']],
    tooth:[['That was a perfectly good tooth.','I hope you’re going to pick that up.'],['My TOOTH! I was SAVING that one for toast!','That’s a FINE! That’s a very BIG fine!'],['You knocked out a TOOTH! I’ll SHUSH you into next WEEK!','I am running out of TEETH and PATIENCE!']],
    up:[['I’m up. No thanks to you.','That’s quite enough of that.','Was that necessary?'],['Right. I’m up. And I’m NOT happy.','I lay there and I thought about you. None of it was nice.','You think this is FUNNY, don’t you?'],['I’m UP! And I’m FURIOUS!','Do you know how HARD it is to shush somebody from the FLOOR?!','That’s the LAST TIME! …It’s never the last time, is it?']],
    dugout:[['My shelves. My lovely shelves. Look at them.','I’m not touching that. You ask me nicely and I’ll tidy it up.','Well, I hope you’re pleased with yourself.'],['They were in ORDER! They were ALPHABETICAL!','Look at this MESS! LOOK at it!','I built those MYSELF! It took a WEEK!'],['MY SHELVES! You FLATTENED my SHELVES! And ME!','I’m not cleaning that up! I’m NOT! …I’ll have to, won’t I?','FOUR HUNDRED BOOKS! ON! MY! HEAD!']],
    tapped:[['Yes, very good. It’s a shelf.','Do you knock on everything?'],['Will you STOP that tapping?','Tap, tap, tap. ALL day long.'],['STOP! TAPPING! ON! MY! SHELVES!','ONE more tap. I DARE you.']],
    shook:[['Hands off the shelves, please.','Do you mind? Those are holding things up.'],['Leave the SHELVES out of this!','If that comes down, YOU’RE picking it up!'],['Don’t you DARE! Don’t you DARE!','Touch that shelf AGAIN and see what happens!']],
    spilt:[['I’d only just put that there.','That was where I keep that.'],['Oh, just knock EVERYTHING over, why don’t you?','I had that EXACTLY how I like it!'],['Is NOTHING safe on this counter?!','STOP knocking my THINGS over!']],
    ruins:[['Come to admire your handiwork?','Notice anything? Anything at ALL?'],['Still like that, yes. Nobody’s tidied it. I wonder why.','Look at it. Go on. Have a good LOOK.'],['LOOK at my SHELVES! Look what you DID!','I’m working in a RUIN! Because of YOU!']],
    nag:[['Not now. I’m holding a shelf.','Can’t you see I’m busy?'],['I’m FIXING it! Let me FIX it!','I’ve got a HAMMER, you know!'],['NOT! WHILE! I’M! WORKING!','I have NAILS in my MOUTH!']],
    dodge:[['Excuse ME! That was my head!','Put that down before you hurt someone. Me.'],['Swing that at me ONE more time!','That’s MY hammer! I’m the one who swings it!'],['TRY that again! I DARE you! …Please don’t.','GIVE me that HAMMER!']],
    slam:[['Must you?','That counter never did anything to you.'],['That’s an ANTIQUE!','Do I come to YOUR house and hit things?'],['STOP HITTING MY COUNTER!','WHAT did that counter EVER do to you?!']],
    ham:[['That’s mine, thank you. Put it back.','I need that. For work. Unlike you.'],['Oh no you don’t. Hand it over.','That is a TOOL, not a TOY!'],['NO! You are NOT allowed the hammer!','PUT IT DOWN! NOW!']],
    bell:[['Yes. I heard it. I’m standing right here.','What is it NOW?'],['I’m RIGHT HERE!','One ring is plenty!'],['STOP RINGING IT!','I swear I will MELT that bell!']],
    poke:[['What?','Yes? WHAT?','I’m not a doorbell.'],['Do NOT prod me.','Is there something you NEED?'],['Take your FINGER away!','WHAT?! What do you WANT?!']],
    hello:[['Oh. It’s you.','Come to apologise, have you?','What now?'],['You’ve got a nerve, coming back here.','If you’ve got anything in your hands, put it DOWN.'],['YOU! You’ve got some NERVE!','No. NO. We’re CLOSED. …What do you want?']],
    ohno:[['The bookcase. Of course. Of COURSE it’s the bookcase.','You knocked it over. You actually knocked it over.'],['My BOOKCASE! Can I not leave you alone for FIVE MINUTES?!','WHO knocked that over? As if I need to ASK!'],['THE BOOKCASE?! AGAIN?! Are you DOING this to me on PURPOSE?!','Oh, that is IT! That is absolutely IT!']],
    draught:[['You broke the window. Naturally.','It’s snowing in here. I wonder whose fault that is.'],['The WINDOW! Who throws things at a WINDOW?!','There’s SNOW indoors, and I’m the one who has to sweep it!'],['FOUR HUNDRED YEARS that window lasted! Then YOU turned up!','THE WINDOW?! Is NOTHING sacred?!']],
    untidy:[['Fine. I’ll pick it up. Again.','You have hands too, you know.'],['I had it all just SO! Just SO!','Be a librarian, they said. It’s QUIET, they said.'],['I am a LIBRARIAN! Not your MOTHER!','EVERYTHING’S on the FLOOR! WHY is everything on the FLOOR?!']],
    tidied:[['There. Try to keep it that way.','All back. You’re welcome.'],['There. Now LEAVE it.','That’s a PLACE. Things go IN it.'],['There! Now nobody MOVE anything! EVER!','If I find ONE thing out of place…']],
  };
  // what he brings up when he's rattled, by whatever upset him most: twitchy, then at the end of his tether
  const WHY={
    topple:['I heard something very large fall over. I’ve decided not to ask.','Was that the BOOKCASE? That sounded like the BOOKCASE!'],
    fire:['You smell a little of smoke. Is there something you’d like to tell me?','You lit a FIRE? Near BOOKS? With a BOOK?!'],
    soak:['I thought I heard dripping. Did you hear dripping?','Books can’t SWIM! Why do you keep making them SWIM?!'],
    eaten:['I’ve just had a word with that dog. He burped.','He ATE one! A whole one! And you LET him!'],
    bites:['That dog’s been at them again, hasn’t he?','TEETH marks! There are TEETH marks!'],
    torn:['I thought I heard a page tear. Tell me I didn’t.','I heard it RIP! I felt it in my TEETH!'],
    run:['I heard tires. I’m hoping that was nothing to do with us.','In the ROAD?! You left a BOOK in the ROAD?!'],
    crash:['There’s a fire hydrant on the news. Were you near a fire hydrant?','You caused a CAR CRASH?! With a BOOK?!'],
    bike:['A cyclist came in. He asked where you live. I said I didn’t know.','You put a book in somebody’s SPOKES?! On PURPOSE?!'],
    person:['A gentleman was in earlier, holding his hat. Was that you?','You’re throwing them at PEOPLE now?!'],
    wind:['A taxi driver telephoned. He used some words I had to look up.','They’ve got WINDSHIELDS for a REASON! Not for BOOKS!'],
    pile:['The gentleman with the rake was in. He’d like an apology. And his leaves.','He’d only just RAKED those! He was so PROUD of them!'],
    pumpkin:['I found a pumpkin seed on my desk. I don’t own a pumpkin.','You threw a book at a PUMPKIN?! What did the PUMPKIN ever do?!'],
    neighbor:['Somebody’s neighbor has a book-shaped bruise. I didn’t ask whose.','You’re throwing them at the NEIGHBORS?! We have to LIVE here!'],
    revenge:['You’ve got a leaf in your hair. Just there. No, left a bit.','He’s got a LEAF BLOWER now?! What did you DO to that man?!'],
    cat:['I hear the cat’s been helping you with your reading.','The CAT did it?! You’re blaming the CAT?!'],
    throw:['One went past me just now. They’re not really meant to fly.','They’re not BIRDS! Stop THROWING them!'],
    knock:['Somebody’s been knocking on the bookcase. It doesn’t like it.','Please stop HITTING it! It’s OLD!'],
    glass:['Mind the window, won’t you? It’s older than both of us.','The WINDOW! You nearly had the WINDOW!'],
    panes:['There’s a draught. Can you feel a draught?','There’s SNOW in my LIBRARY! SNOW!'],
    ham:['You’ve been busy with that hammer, haven’t you?','Give me back that HAMMER! Give it BACK!'],
    rack:['I keep looking behind me. It’s a new habit.','They came DOWN on me! My own SHELVES!'],
    bonk:['My ear’s still ringing. It’s fine. I’ve got another one.','You’re not going to throw another one, are you? ARE YOU?'],
  };

  /* ---------- his voice (v78): which recorded tone (voice.js) goes with each line ---------- */
  // Built from the lists above, so a line keeps its tone wherever it's said. Lines in brackets are narration and stay silent.
  const NAR=t=>/^\s*\(/.test(t||'');
  const TONE=(()=>{
    const m=new Map(),pat=[],LV=['calm','nervous','panicked'],CV=['annoyed','cross','furious'];
    const put=(s,t)=>{if(typeof s!=='string'||NAR(s))return;if(/\{[nktf]\}/.test(s))pat.push([new RegExp('^'+s.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{[nktf]\}/g,'[\\s\\S]+')+'$'),t]);else if(!m.has(s))m.set(s,t);};
    const HIT=['bonk','knock','oof','hurt','specs','tooth','dodge'],SHOW=['found','and','back','yours'],ONE={run:'panicked',creak:'nervous',enough:'annoyed',pillows:'cross',strain:'nervous',wake:'dazed'},FACE={scream:'screaming',wail:'wailing',swoon:'dazed'};
    for(const[k,v]of Object.entries(CROSS))v.forEach((l,i)=>l.forEach(x=>put(x,CV[i])));
    for(const[k,v]of Object.entries(LINES)){
      if(k==='top'){for(const l of Object.values(v))l.forEach(x=>put(x,'screaming'));continue;}
      const tone=i=>SHOW.includes(k)?'presenting':HIT.includes(k)?'ouch':k==='up'?(i<2?'dazed':'panicked'):LV[i];
      if(Array.isArray(v[0]))v.forEach((l,i)=>l.forEach(x=>put(x,tone(i))));else v.forEach(x=>put(x,SHOW.includes(k)?'presenting':ONE[k]||'calm'));
    }
    for(const v of Object.values(FIND))v.forEach(([,f,x])=>put(x,FACE[f]||'panicked'));
    for(const v of Object.values(CARE))v.forEach(([,,x])=>put(x,'calm'));
    for(const v of Object.values(WHY))v.forEach((x,i)=>put(x,LV[i+1]));
    return t=>m.get(t)||(pat.find(([r])=>r.test(t))||[])[1]||null;
  })();
  const toneOf=t=>TONE(t)||['calm','nervous','panicked'][level()];

  /* ---------- his nerves: 0 is calm, 1 is as bad as it gets ---------- */
  // Every way of wrecking things winds him up a little, half of it wears off every 40 minutes, and mending something helps
  const UPSET={topple:.35,eaten:.3,fire:.22,soak:.15,run:.05,crash:.08,bike:.06,person:.03,pile:.03,pumpkin:.04,neighbor:.03,revenge:.04,cat:.02,wind:.03,car:.012,bonk:.05,rack:.12,torn:.03,bites:.025,glass:.015,panes:.035,kod:.04,ham:.06,throw:.012,knock:.004},HALF=24e5;
  const nerves=()=>{const q=SET.nerves;return q&&q.v>0?Math.min(1,q.v*Math.pow(.5,Math.max(0,Date.now()-q.at)/HALF)):0;};
  const level=(n=nerves())=>n<.28?0:n<.62?1:2;
  function rattle(k,n=1){
    const d=k==='fixed'?-.12:(UPSET[k]||0)*Math.min(n,8);if(!d)return;const q=SET.nerves||{},t=Date.now(),v=Math.max(0,Math.min(1,nerves()+d)),o={...q,v,at:t};
    if(d>0&&d>=(q.w||0)*Math.pow(.5,(t-(q.wt||0))/6e5))Object.assign(o,{why:k,w:d,wt:t});
    SET.nerves=o;saveSettings();if(SET.tab==='repair'&&!now&&!pokeT)D('deskMood','rest',v);
  }
  // His temper: how cross he is, 0 to 1. He only loses it now and then (user, Dec 28, after v72
  // had him furious nearly all the time), and gets over it quickly: half of it is gone in four minutes
  const cross=()=>{const q=SET.cross;return q&&q.v>0?Math.min(1,q.v*Math.pow(.5,Math.max(0,Date.now()-q.at)/24e4)):0;};
  const heat=(c=cross())=>c<.45?0:c<.8?1:2;
  function vex(d){SET.cross={v:Math.min(1,Math.max(0,cross()+d*.35)),at:Date.now()};saveSettings();D('deskTemper',cross());}
  // does he take it crossly this time? About one time in eight, up to one in three if you keep at it, and hardly ever twice running
  let crossT=-1e6;const cranky=()=>Math.random()<Math.min(.36,.1+cross()*.4)*(performance.now()-crossT<2e4?.35:1);
  const xpick=k=>pick('x-'+k+heat(),CROSS[k][heat()]);
  const GLARE=['glare','scold','fume'];
  // `first` is the face he pulls as it happens; what he thinks about it comes a moment later
  function snap(key,first,ms=2300,wait=430){
    crossT=performance.now();    clearTimeout(pokeT);if(first)D('deskMood',first);const f=GLARE[heat()],go=()=>{if(SET.tab!=='repair'||now)return;D('deskTemper',cross());D('deskMood',f==='fume'&&Math.random()<.25?'seethe':f);};if(first)setTimeout(()=>{if(pokeT)go();},wait);else go();setSay(xpick(key));later(ms);
  }
  const ease=()=>{D('deskTemper',cross());D('deskMood','rest',nerves());};

  /* ---------- lumps and bruises (user, Dec 28): what a blow does to him, kept in SET.hurt ---------- */
  // {m: marks [{id,k,x,y,s,r,at,p}], teeth: [when each went], tp: how many are patched, g: [left, right] lens (1 cracked, 2 gone), gat, gp, n: good hits, last}
  // He patches himself up once you've left him alone for a bit, and everything heals by itself: marks in hours, glasses in a day, teeth in a day and a half
  const LIFE={lump:216e5,scrape:252e5,bruise:36e6,eye:432e5},SPECS=864e5,TOOTH=1296e5,ALONE=45e3;let groggy=0,grogT=0,sayUp='',sayMad=false,saidSoft=false;
  function heal0(){
    const h=SET.hurt;if(!h)return null;const t=Date.now();h.m=h.m.filter(q=>t-q.at<LIFE[q.k]&&q.at<=t+6e4);h.teeth=h.teeth.filter(a=>t-a<TOOTH);h.tp=Math.min(h.tp||0,h.teeth.length);if(h.g[0]+h.g[1]&&t-h.gat>SPECS){h.g=[0,0];h.gp=false;}
    if(t-h.last>36e5)h.n=Math.min(h.n,1);if(!h.m.length&&!h.teeth.length&&!(h.g[0]+h.g[1]))return SET.hurt=null;return h;
  }
  const gaps=()=>{const h=SET.hurt;return h?h.teeth.length-(h.tp?1:0):0;};
  function showHurt(){
    if(!L3.ok)return;const h=heal0(),t=Date.now();if(!h){D('deskHurt',null);return;}const lumps=h.m.filter(q=>q.k==='lump');
    D('deskHurt',{marks:h.m.map(q=>({id:q.id,k:q.k,x:q.x,y:q.y,s:q.s,r:q.r,p:!!q.p,v:Math.max(.05,Math.round((1-(t-q.at)/LIFE[q.k])*20)/20)})),band:!!h.band&&h.m.length>1,lost:h.teeth.length,fake:!!h.tp,lens:h.g,bent:Math.min(1,(h.g[0]+h.g[1])*.4),tape:!!h.gp});
  }
  // left alone for a minute, he sees to himself: plasters, tape round his glasses, and a false tooth that nearly fits
  function patchUp(){
    const h=heal0();if(!h||Date.now()-h.last<ALONE)return false;const raw=h.m.some(q=>!q.p)||h.teeth.length&&!h.tp||h.g[0]+h.g[1]&&!h.gp;if(!raw)return false;
    for(const q of h.m)q.p=true;if(h.teeth.length)h.tp=1;if(h.g[0]+h.g[1])h.gp=true;if(h.m.length>=4)h.band=true;saveSettings();return true;
  }
  // Where a lump comes up: where it hit him if it hit his head, or else anywhere on top, and never a matching pair, or he
  // looks as if he's growing horns (user, Dec 28). [from the middle, up]: forehead, temples, and up through his hair
  const BUMPS=[[.004,.14],[.032,.128],[.052,.146],[.076,.128],[.104,.092],[.118,.056],[.018,.176],[.05,.176],[.086,.158]];
  function bump(h,s,at){
    const old=h.m.filter(q=>q.k==='lump'),L=[];for(const[x,y]of BUMPS)for(const k of[-1,1]){const X=x*k+(Math.random()-.5)*.012,Y=y+(Math.random()-.5)*.012;let w=Math.random();if(at)w+=.9*Math.max(0,1-Math.hypot(X-at.x,Y-Math.max(.05,at.y))/.12);else if(k===s)w+=.2;
      for(const q of old){const d=Math.hypot(q.x-X,q.y-Y);if(d<.055)w-=1.6;if(Math.abs(q.x+X)<.034&&Math.abs(q.y-Y)<.034)w-=2.5;}L.push([w,X,Y]);}
    L.sort((a,b)=>b[0]-a[0]);return[L[0][1],L[0][2]];
  }
  function mark(h,k,x,y,s=1){
    const t=Date.now(),near=h.m.find(q=>q.k===k&&Math.hypot(q.x-x,q.y-y)<.045);if(near){near.s=Math.min(1.45,near.s+.18);near.at=t;near.p=false;return;}
    h.m.push({id:uid(),k,x:+x.toFixed(3),y:+y.toFixed(3),s:+s.toFixed(2),r:+(Math.random()*1.2-.6).toFixed(2),at:t});while(h.m.length>8)h.m.shift();
  }
  // Something you threw has hit him. i: {kind, f (how hard), head, x, y (from the middle of his head)}. Says how he takes it:
  // 'soft', 'knock' (a bonk), 'stagger' (he sees stars) or 'fall' (over he goes), and what came off
  function struck(i){
    const t=performance.now(),busy=!!(now||fixing)||!!i.lying;bonkT=t;if(i.kind==='pillow'||i.f<.2){if(busy||i.kind!=='pillow'&&pokeT&&!saidSoft)return{how:'soft'};vex(.04);if(i.kind==='pillow'){react('soft',['miffed','miffed','miffed']);saidSoft=true;}else if(cranky())snap('light','wince',1700,250);else react('light',['wince','startled','startled']);return{how:'soft'};}   // (only a pillow gets called a pillow)
    groggy=groggy*Math.pow(.5,(t-grogT)/6000)+i.f;grogT=t;const lv0=level(),good=i.f>.38,fall=!busy&&(i.f>=.82||groggy>=1.65),out={how:fall?'fall':i.f>.62||groggy>1.15?'stagger':'knock'};
    Stats.wreck('bonk');sfx('eek',lv0?.7:.35);if(fall){groggy=0;Stats.wreck('kod');}
    if(good||fall){
      const h=heal0()||(SET.hurt={m:[],teeth:[],tp:0,g:[0,0],gat:0,n:0,last:0}),s=Math.abs(i.x)<.012?(Math.random()<.5?-1:1):Math.sign(i.x),r=()=>Math.random();h.n++;h.last=Date.now();h.band=false;
      const lens=()=>{const k=h.g[s>0?1:0]<=h.g[s>0?0:1]?(s>0?1:0):(s>0?0:1);if(h.g[k]>=2||h.g[k]&&h.g[0]+h.g[1]<2&&r()<.6)return;h.g=h.g.slice();h.g[k]++;h.gat=h.last;h.gp=false;out.specs=true;},tooth=()=>{if(h.teeth.length>=5)return;h.teeth.push(h.last);out.tooth=(out.tooth||0)+1;},lump=(big=0)=>{const[x,y]=bump(h,s,i.head?i:null);mark(h,'lump',x,y,.72+r()*.25+Math.min(.45,i.f*.3)*(1-r()*.5)+big);},face=()=>r()<.5?mark(h,'scrape',s*(.098+r()*.02),-.03-r()*.035,.8+r()*.4):mark(h,'bruise',s*(.1+r()*.02),-.045-r()*.035,.9+r()*.3);
      // (Dec 28: he takes a few more before it shows. The first ordinary knock is only a bonk, and it all piles up a hit or so later than it did)
      const tough=h.n===1&&i.f<.62&&!fall&&!i.crush;
      if(i.head&&!tough){
        if(i.y>.07)lump();else if(i.y>-.055){if(i.f>.6&&!h.m.some(q=>q.k==='eye'&&Math.sign(q.x)===s))mark(h,'eye',s*.057,.03);else face();if(i.f>.6||h.n>2)lens();}else if(i.f>.6&&(h.n>2||i.f>.95))tooth();else face();
        // (a few good ones and it all starts to show, wherever they land)
        if(h.n>=3&&!(h.g[0]+h.g[1]))lens();if(h.n>=5&&!h.teeth.length)tooth();if(h.n>=3&&!h.m.some(q=>q.k==='lump'))lump();if(h.n>7&&r()<.3)tooth();
      }
      // (a whole shelf of books)
      if(i.crush){for(let q=1+(r()<.75)+(r()<.3);q--;)lump(.12);if(!h.m.some(q=>q.k==='eye'&&Math.sign(q.x)===s))mark(h,'eye',s*.057,.03);h.g=h.g.map(k=>Math.min(2,k+1));h.gat=h.last;h.gp=false;out.specs=true;tooth();face();}
      if(fall&&!i.crush){lump();if(i.head||r()<.4)lens();if(h.n>2&&!h.teeth.length||r()<.35)tooth();if(r()<.6)face();}
      if(out.tooth)Stats.wreck('teeth',out.tooth);saveSettings();showHurt();
    }
    vex(.12+Math.min(.5,i.f*.16)+(fall?.1:0)+(i.crush?.25:0)+(out.tooth||out.specs?.07:0));if(busy)return out;const mad=cranky();
    if(fall){clearTimeout(pokeT);pokeT=0;setSay(i.head?pick('knock',LINES.knock,2):pick('oof',LINES.oof,2));sayMad=mad||i.crush&&Math.random()<.3;sayUp=i.crush?'dugout':out.tooth&&r1()?'tooth':out.specs&&r1()?'specs':'up';setTimeout(()=>{if(SET.tab==='repair'&&Lib3D.deskDown()&&!now)setSay(pick(i.crush?'under':'floor'));},i.crush?1300:900);return out;}
    const st=out.how==='stagger';if(mad){snap(out.tooth?'tooth':out.specs?'specs':st&&i.head?'hurt':i.head?'knock':'oof',i.head?(st?'dizzy':'ouch'):'winded',st?3100:2500,st?900:430);return out;}
    react(out.tooth?'tooth':out.specs?'specs':st&&i.head?'hurt':i.head?'knock':'oof',i.head?(st?['dizzy','dizzy','dizzy']:['wince','ouch','ouch']):['winded','winded','winded'],st?2300:1500);return out;
  }
  const r1=()=>Math.random()<.6;
  // he can't say his S's with a gap in his teeth (but he can read a book's title out properly)
  const lisp=t=>!gaps()||t[0]==='('?t:t.split(/(“[^”]*”)/).map(p=>p[0]==='“'?p:p.replace(/ss/g,'th').replace(/SS/g,'TH').replace(/s(?!h)/g,'th').replace(/S(?!H|h)(?=[A-Z’!?.,…]|$)/g,'TH').replace(/S(?!H|h)/g,'Th').replace(/c(?=[eiy])/g,'th').replace(/tth/g,'tth')).join('');
  const setSay=(t,k)=>{saidSoft=false;say=lisp(t);talk(t,null,k);const p=$('#rpSay');if(p)p.textContent=say;};
  const used={};
  // a random line, but not one you've just heard
  function pick(k,a=LINES[k],lv=level()){if(Array.isArray(a[0])&&a===LINES[k]){a=a[lv];k+=lv;}const u=used[k]=used[k]||[];let c=a.map((_,i)=>i).filter(i=>!u.includes(i));if(!c.length){u.length=0;c=a.map((_,i)=>i);}const i=c[Math.random()*c.length|0];u.push(i);while(u.length>a.length-1)u.shift();return a[i];}
  // what he'll find in this book, a different face each time, and how badly he takes it. The worse the damage, the less calm he stays
  function script(b,n0=nerves()){
    const ks=kinds(b),s=severity(b),k=ks[0]?ks[0][0]:'slob',n=tornN(b),lv=level(Math.min(1,n0+s*.3)),heap=k==='ash'||k==='eaten',fill=t=>t.replace('{n}',n===1?'A page':`${n} pages`).replace(/\{k\}/g,(b.fixes||0)+1);
    const want=lv<2?(s<.3?1:2):s<.35?2:s<.7?3:4,faces=new Set(),finds=[];
    for(let i=0;i<40&&finds.length<want;i++){
      const kind=(ks[i%Math.max(1,ks.length)]||['slob'])[0],soft=lv===0||lv===1&&!finds.length,f=pick((soft?'care-':'find-')+kind,(soft?CARE:FIND)[kind]);if(faces.has(f[1])&&i<30||finds.some(x=>x[2]===f[2]))continue;faces.add(f[1]);finds.push([f[0],soft&&heap?FACE[f[1]]:f[1],fill(f[2]),soft]);
    }
    const g=heap?k:s<.35?'low':s<.7?'mid':'high',m=b.fixes||0;
    return{s,lv,heap,finds,top:lv===2?pick('top-'+g,LINES.top[g]):lv===1?pick('strain'):'',faint:lv===2&&s>=.85,again:m>=2?fill(LINES.many[lv][0]):m?pick('again',LINES.again,lv):''};
  }

  /* ---------- the page ---------- */
  let shown=0,run=0,now=null,away=true,fast=false,tapped=null,say='',saidFor='',pokeT=0,bonkT=-1e5;
  let face='';   // the face he's pulling now: his voice follows it (v79)
  const D=(f,...a)=>{if(f==='deskMood')face=a[0];if(L3.ok&&Lib3D[f])return Lib3D[f](...a);};
  const sfx=(n,...a)=>{if(!SET.sceneSound||!window.Hearth)return;try{const f=Hearth.snd[n];f&&f.apply(Hearth.snd,a);}catch(e){}};
  // he says a line out loud: one recorded clip in its tone, or the old beep if the clips aren't ready (v78)
  // The user's panicked recordings are big and dramatic, so they only go with his big faces; the rest of the time a rattled line sounds nervous (user, v79)
  const BIG=new Set(['shock','nails','hide','wobble','scream','wail','swoon','faint']);
  // The user matched these faces to a tone themselves (v82, from the face-and-voice page). They decide the clip whenever the line
  // is an ordinary calm, nervous or panicked one; temper, ouch, dazed, screaming, wailing and presenting lines keep their own tone.
  const FACETONE={hi:'greeting',thumbs:'greeting',nod:'neutral',breathe:'neutral',study:'hmm',hmm:'damage',wince:'damage',greet:'damage',startled:'surprised',grimace:'jittery',peek:'jittery',strain:'jittery',thumb:'jittery',shock:'screaming',poked:'nervous'};
  const toneNow=t=>{const k=toneOf(t);if(FACETONE[face]&&/^(calm|nervous|panicked)$/.test(k))return FACETONE[face];return k==='panicked'&&!BIG.has(face)?'nervous':k;};
  const talk=(t,ms,k)=>{if(!t||NAR(t)||!SET.sceneSound||!window.Hearth)return;let ok=false;try{ok=!!window.Voice&&Voice.play(k||toneNow(t),ms==null?t.length*34:ms);}catch(e){}if(!ok)sfx('mumble',1);};
  const shush=()=>{try{window.Voice&&Voice.stop();}catch(e){}};
  const broken=()=>BOOKS.filter(isDamaged).sort((a,b)=>severity(b)-severity(a));
  function render(v){
    if(now&&$('#rpDlg'))return;          // he's busy: leave the scene alone
    const better=away&&L3.ok&&patchUp();showHurt();
    if(SET.wreck&&L3.ok&&away&&!fixing){away=false;setTimeout(()=>rescue('room'),0);}
    const pn=SET.panes&&L3.ok?(SET.panes.p||[]).length||1:0;
    const un0=L3.ok?Lib3D.untidy():{n:0,racks:0},rk=un0.racks,un=pn?0:un0.n;shown=un+rk*1e3;
    const l=broken(),key=l.length||pn?'hello':'clean',lv=level(),came=away;away=!L3.ok;
    if(came&&window.Hearth&&SET.sceneSound)Hearth.unlock();
    let said0=say,raw='';const ls=t=>(raw=t,lisp(t));
    if(came&&bySelf&&un0.racks===0){bySelf=false;say=ls(pick('byself'));saidFor=key;}else if(came&&!better&&cross()>.2&&cranky()){say=ls(xpick('hello'));saidFor=key;}
    else if(came&&rk){say=ls(cranky()?xpick('ruins'):pick('ruins'));saidFor=key;}
    else if(came||saidFor!==key||!say){const q=SET.nerves,w=lv&&q&&WHY[q.why]&&Date.now()-q.wt<18e5&&Math.random()<.6;say=ls(better?pick('patched'):SET.hurt&&came&&Math.random()<.45?pick('sore'):w?WHY[q.why][lv-1]:pick(key));saidFor=key;}
    if(window.Voice&&window.Hearth&&Hearth.snd&&Hearth.snd.ctx&&SET.sceneSound)Voice.warm();if(came&&raw&&say!==said0&&!now)setTimeout(()=>talk(raw),350);
    v.innerHTML=`<div class="hdr"><h1 class="big">Service</h1></div>${L3.ok?'':'<div style="height:12vh"></div>'}<div class="rpan" id="rpPan"><div class="rnm">${NAME}</div><p class="rsay" id="rpSay">${esc(say)}</p><div class="rlist"><button class="rnew" data-rp="new">${I.plus}<b>New Book</b></button><button class="rnew free" data-rp="free">${I.lib}<b>Free Books</b></button>${pn?`<button class="rbk" data-rp="window"><span class="rc rwin">${I.window}</span><span class="rm"><b>The Window</b><i>${pn===1?'A broken pane':pn+' broken panes'}</i></span></button>`:''}${un||rk?`<button class="rbk" data-rp="mess"><span class="rc rwin">${I.broom}</span><span class="rm"><b>Tidy Up</b><i>${rk?(rk>1?'Both his shelves are in pieces':'His shelf is in pieces'):(un===1?'One thing':un+' things')+' out of place'}</i></span></button>`:''}${l.length?l.map(b=>`<button class="rbk" data-fix="${b.id}"><span class="rc${isAshes(b)||isEaten(b)?' lost':''}">${isAshes(b)||isEaten(b)?(b.cover?`<img src="${b.cover}" alt="">`:`<div class="ph">${esc(b.title)}</div>`):coverImg(b)}</span><span class="rm"><b>${esc(b.title)}</b><i>${label(b)}</i></span></button>`).join(''):pn||un||rk?'':'<p class="rnone">New Book is for your own files. Free Books has a hundred classics. Hurt books come here to be mended.</p>'}</div></div>`;
    if(L3.ok&&!now){if(came&&!lv){D('deskMood','hi');later(2300);}else if(!pokeT)ease();}
  }
  // back to standing about, in a moment
  function later(ms){clearTimeout(pokeT);pokeT=setTimeout(()=>{pokeT=0;if(now)return;if(SET.tab==='repair'&&L3.ok&&mess()!==shown)window.render();if(saidSoft)setSay(pick(broken().length?'hello':'clean'));ease();},ms);}
  const mess=()=>{const u=Lib3D.untidy();return(SET.panes?0:u.n)+u.racks*1e3;};
  // how much of the screen he has to himself
  const insets=()=>{const h=$('#view .hdr'),p=$('#rpPan')||$('#rpDlg');return[h?h.getBoundingClientRect().bottom-14:70,p?innerHeight-p.getBoundingClientRect().top+4:240];};
  function click(t){
    if(t.closest('[data-rp=new]')&&!now&&L3.ok&&Lib3D.deskDown()){setSay(Lib3D.deskMending()?(cranky()?xpick('nag'):pick('nag')):pick('floor'));return true;}
    const f=t.closest('[data-fix]');if(f){visit(book(f.dataset.fix));return true;}
    if(t.closest('[data-rp=new]')){fetchNew();return true;}
    if(t.closest('[data-rp=free]')){if(!now){if(window.Hearth&&SET.sceneSound)Hearth.unlock();react('ask',['nod','greet','startled']);Library.open();}return true;}
    if(t.closest('[data-rp=mess]')){const u=Lib3D.untidy();if(u.racks){if(Lib3D.deskDown()){if(!Lib3D.deskMending()){setSay(pick('floor'));asked=true;}}else rebuild();}else if(u.home)rescue('nook');else{Lib3D.tidyUp();if(cross()>.25&&cranky())snap('tidied');else react('tidied',['nod','greet','greet']);}return true;}
    if(t.closest('[data-rp=window]')){rescue('nook');return true;}
    if(t.closest('[data-rp=skip]')){fast=true;tapped&&tapped();return true;}
    if(t.closest('#rpDlg')){tapped&&tapped();return true;}
    return false;
  }
  // taps on the 3D scene
  function scene(ev){
    if(window.Hearth&&SET.sceneSound)Hearth.unlock();   // (taps on him and his things wake the sound, so his voice can play)
    if(ev==='hit'){sfx('thud',.7);return;}
    // something was thrown at him, or somebody rang his bell
    if(ev==='bell'){vex(.05);if(!now&&cross()>.15&&cranky()){snap('bell');return;}}
    if(ev==='bonk'||ev==='bell'){if(ev==='bonk'){sfx('eek',level()?.7:.35);bonkT=performance.now();rattle('bonk');}if(now)return;react(ev,ev==='bonk'?['wince','poked','poked']:['hi','greet','greet'],1500,ev==='bell'?'calm':undefined);return;}  /* (the bell always gets a calm clip: user, v83) */
    if(ev==='dodge'||ev==='slam'){rattle('ham');vex(.1);if(ev==='dodge')sfx('eek',.7);if(now)return;if(cranky()){ev==='dodge'?snap('dodge','hide',2600,750):snap('slam','startled',2100,300);return;}react(ev,ev==='dodge'?['hide','hide','hide']:['startled','poked','poked']);return;}
    if(now){tapped&&tapped();return;}
    // knocking on his shelves with a finger: he only says something about it now and then, until it starts to wobble
    if(ev==='tapped'||ev==='wobbly'){rattle('knock',1);vex(.015);const t=performance.now(),k=ev==='wobbly'?'shook':'tapped';if(now||pokeT||t-tapT<(k==='shook'?2600:4200))return;tapT=t;if(cranky())snap(k,'startled',2000,250);else react(k,k==='shook'?['startled','poked','poked']:['nod','startled','poked'],1500);return;}
    if(ev==='shook'){rattle('knock',5);vex(.07);if(!now&&!pokeT)if(cranky())snap('shook','startled',2100,300);else react('shook',['startled','poked','poked']);return;}
    if(ev==='creak'){sfx('gasp',.8);clearTimeout(pokeT);pokeT=0;if(!now&&SET.tab==='repair')setSay(pick('creak'));return;}
    if(ev==='crash'){Stats.wreck('topple',1,'rack');vex(.12);sayUp='dugout';return;}
    if(ev==='spilt'){const t=performance.now();if(now||fixing||pokeT||SET.tab!=='repair'||Lib3D.deskDown()||t-spiltT<9000)return;spiltT=t;vex(.05);if(cranky())snap('spilt','startled',2100,250);else react('spilt',['startled','startled','poked']);return;}
    if(ev==='nag'){const t=performance.now();vex(.06);if(t-spiltT<900)return;spiltT=t;setSay(cranky()?xpick('nag'):pick('nag'));return;}
    if(ev==='up'){if(SET.tab==='repair'&&!now){const k=sayUp||'up';sayUp='';if(sayMad)snap(k,'dizzy',k==='dugout'?4200:3300,850);else react(k,['dizzy','dizzy','dizzy'],2600);sayMad=false;if(mess()!==shown)window.render();}if(asked){asked=false;setTimeout(()=>{if(SET.tab==='repair'&&!now)rebuild();},1500);}return;}
    if(ev==='poke'&&cross()>.12&&cranky()){snap('poke');return;}
    if(ev==='poke')react('poke',['nod','startled','poked']);
  }
  // `faces`: what he does about it when he's calm, twitchy, and past caring
  function react(key,faces,ms=1500,k){const lv=level();D('deskMood',faces[lv]);setSay(pick(key),k);later(ms);}
  // a book was put down on his counter. If it's hurt he gets to work on it; false means ask again in a moment
  function give(b){
    if(!b||SET.tab!=='repair')return true;if(now||Lib3D.deskDown())return false;if(!isDamaged(b)){if(performance.now()-bonkT>6000)react('fine',['study','peer','peer']);return true;}   // (not when you've just hit him with it)
    visit(b,true);return true;
  }
  // somebody has picked up his hammer
  function tookHammer(){rattle('ham');vex(.04);if(SET.tab==='repair'&&!now)if(cross()>.12&&cranky())snap('ham');else react('ham',['startled','poked','poked']);}
  /* ---------- his own shelves ---------- */
  // They lie there in pieces until you press Tidy Up, or until he's had enough of it: about three minutes (user, Dec 28)
  const PATIENCE=18e4;let bySelf=false,asked=false,tapT=-1e5,spiltT=-1e5;
  function racks(d){SET.racks=d;saveSettings();if(SET.tab==='repair'&&!now&&!pokeT&&!Lib3D.deskDown()&&mess()!==shown)window.render();}
  async function rebuild(self){
    if(!L3.ok||now||fixing||Lib3D.deskMending())return;clearTimeout(pokeT);pokeT=0;if(window.Hearth&&SET.sceneSound&&!self)Hearth.unlock();const mad=self||cross()>.2&&cranky();setSay(pick(mad?'enough':'rebuild'));
    const p=Lib3D.mendRacks();window.render();const mut=setInterval(()=>{if(!now&&Lib3D.deskMending())setSay(pick('building'));},2400),seen=await p;clearInterval(mut);if(!Lib3D.untidy().racks)SET.racks=null;saveSettings();if(!seen)return;rattle('fixed');vex(-.12);sfx('chime');if(SET.tab!=='repair'||now)return;if(cross()>.3&&cranky())snap('tidied');else react('rebuilt',['nod','greet','greet'],2200);window.render();
  }
  function patience(){
    const q=SET.racks;if(!q||!L3.ok||document.hidden||Date.now()-q.at<PATIENCE||fixing||now)return;
    if(SET.tab==='repair'){if(!pokeT&&performance.now()-bonkT>9000&&Lib3D.deskReady())rebuild(true);return;}
    SET.racks=null;bySelf=true;Lib3D.racksWhole();saveSettings();
  }
  setInterval(patience,3000);
  // (when the app opens: if it's been long enough, he did it while you were out)
  function racksThen(){const q=SET.racks;if(q&&Date.now()-q.at>PATIENCE){SET.racks=null;bySelf=true;saveSettings();}return SET.racks;}
  function leave(){away=true;shush();asked=false;if(L3.ok&&Lib3D.deskMending()){SET.racks=null;Lib3D.racksWhole();saveSettings();}clearTimeout(pokeT);pokeT=0;if(!now)return;run++;now=null;tapped=null;D('deskTalk',false);D('deskWork',false);D('deskBook',null);ease();const d=$('#rpDlg');if(d)d.remove();}

  /* ---------- a visit ---------- */
  const gone=new Error('left the desk');
  const wait=(ms,me)=>new Promise((ok,no)=>{const t0=performance.now();(function f(){if(me!==run)return no(gone);if(fast||performance.now()-t0>=ms)return ok();setTimeout(f,40);})();});
  // type a line out while he talks. A tap finishes the line, and the next tap (or a few seconds) moves on
  function speak(text,me,o={}){
    const raw=text;text=lisp(text);return new Promise((ok,no)=>{
      const p=$('#rpTxt'),nx=$('#rpNext');if(!p){return me!==run?no(gone):ok();}
      p.className='rtx'+(o.cls?' '+o.cls:'');nx.style.opacity=0;let i=0,done=false,tm,due=performance.now();
      const fin=()=>{clearTimeout(tm);tapped=null;D('deskTalk',false);me!==run?no(gone):ok();};
      const end=()=>{if(done)return;done=true;p.textContent=text;D('deskTalk',false);if(o.auto!=null){tm=setTimeout(fin,fast?0:o.auto);}else{nx.style.opacity=1;tm=setTimeout(fin,fast?0:850+text.length*26);}};
      tapped=()=>{clearTimeout(tm);if(!done){end();if(fast)fin();}else fin();};
      if(fast){p.textContent=text;return fin();}
      if(!o.quiet)D('deskTalk',true);
      if(!NAR(raw))talk(raw,text.length*32,o.tone);
      (function f(){if(me!==run)return no(gone);if(done)return;i=Math.min(text.length,i+(o.all?999:1));p.textContent=text.slice(0,i);const c=text[i-1];if(i>=text.length)return end();
        // (by the clock, so a busy phone doesn't make him talk slowly)
        due+=/[.!?…]/.test(c)&&text[i]===' '?230:c===','?110:27;const left=due-performance.now();left>4?setTimeout(f,left):left<-400?(due=performance.now(),setTimeout(f,0)):f();})();
    });
  }
  const hush=()=>{shush();const p=$('#rpTxt'),n=$('#rpNext');if(p)p.textContent='';if(n)n.style.opacity=0;};
  async function heal(b){b.damage=null;b.coverDmg='';b.fixes=(b.fixes||0)+1;await saveBook(b);Stats.wreck('fixed');if(R.edge&&R.edge.id===b.id)R.edge=null;}
  // his panel while he's busy with something. Tap it to move him along
  function panel(){const pan=$('#rpPan');if(pan)pan.remove();$('#view').append(el(`<div class="rpan rdlg" id="rpDlg" role="log"><div class="rnm">${NAME}</div><button class="rskip" data-rp="skip">Skip</button><p class="rtx" id="rpTxt"></p><span class="rnx" id="rpNext" style="opacity:0">▾</span></div>`));l3Insets();}
  const ready=async me=>{if(L3.ok){for(let i=0;i<320&&!Lib3D.deskReady();i++)await new Promise(r=>setTimeout(r,50));}if(me!==run)throw gone;};
  const nar=t=>t[0]==='(',narrate=t=>{const p=$('#rpTxt'),n=$('#rpNext');if(p){p.className='rtx nar';p.textContent=t;}if(n)n.style.opacity=0;};
  const NOISE=[[/saw/,'saw'],[/glue|tape/,'squish'],[/humming/,'hum'],[/brush|smooth/,'brush'],[/sneez/,'sneeze']];
  function noise(w){if(/whisper/.test(w)){[0,160,300,520,640].forEach(d=>setTimeout(()=>sfx('mumble',.8),d));return;}const q=NOISE.find(([r])=>r.test(w));sfx(q?q[1]:'hammer');}
  async function visit(b,here){
    if(!b||now||fixing||!isDamaged(b))return;if(window.Hearth&&SET.sceneSound)Hearth.unlock();
    const me=++run;now=b;fast=false;const c=script(b),lv=c.lv,cool=lv===0;clearTimeout(pokeT);pokeT=0;panel();
    let fixed=false;
    try{
      await ready(me);
      // he sees it coming, and it lands on his counter
      D('deskMood',cool?'nod':'brace');D('deskTake',b.id);D('deskBook',l3Books([b])[0],here?'desk':'drop');await wait(here?500:950,me);
      const voice=[.98,1.08,1.18][lv],line=(t,o)=>speak(t,me,nar(t)?{quiet:true,cls:'nar',...o}:{pitch:voice,...o}),say3=(k,o)=>line(pick(k,LINES[k],lv),o);
      const look0=lv<2?(c.heap?'tut':'study'):c.heap?'poke':'peer';
      D('deskMove','held');D('deskMood',look0);await wait(300,me);await say3(c.heap?'pile':'first',{auto:350});
      // he goes through it bit by bit. What he does about what he finds depends on how his day has been
      for(let i=0;i<c.finds.length;i++){
        const [how,face,t,soft]=c.finds[i],look=how==='desk'&&!c.heap?'held':how;
        if(i){D('deskMood',look0);D('deskMove',look);if(i===1||i===3)await say3('next',{auto:250});else await wait(650,me);}else{D('deskMove',look);await wait(450,me);}
        if(how!==look)D('deskMove',how);hush();D('deskMood',face);if(!soft)sfx(face==='scream'?'gasp':face==='wail'?'whimper':'eek',.6);await wait(face==='puffed'?500:380,me);
        await line(t,soft?{}:{pitch:face==='swoon'?.95:1.3,cls:nar(t)?'nar':/scream|wail/.test(face)?'mad':''});
      }
      if(c.again){D('deskMood',cool?'nod':'wobble');if(!cool)sfx('eek',.5);await line(c.again,{pitch:cool?1:1.25});}
      if(lv===1){hush();D('deskMood','strain');D('deskMove','desk');sfx('whimper');await wait(420,me);await line(c.top,{pitch:1.3});}
      if(lv===2){
        // and then it all gets too much
        hush();D('deskMood','shock',Math.max(.35,c.s));D('deskMove','desk');sfx('gasp',Math.max(.45,c.s));await wait(300+c.s*200,me);await speak(c.top,me,{all:true,quiet:true,auto:900+c.s*900,cls:c.s>.6?'loud':'big'});
        if(c.faint&&!fast){hush();D('deskMood','faint');await wait(560,me);sfx('thud',1);await line('(thud)',{all:true,auto:1300});D('deskMood','hide');await wait(350,me);await line(pick('wake'),{pitch:.95});}
      }
      hush();D('deskMood',cool?'nod':'breathe');if(!cool){sfx('breath');await wait(500,me);}await say3('calm',{pitch:1});
      D('deskMood',cool?'pass':'give');D('deskMove','held');await wait(520,me);
      // down he goes
      hush();D('deskDuck');D('deskMove','down');await wait(480,me);D('deskWork',true,cool);
      await heal(b);fixed=true;const info=l3Books([b])[0];
      for(const w of Array.from({length:c.s<.6?2:3},()=>pick('work',LINES.work,lv))){if(fast)break;narrate(w);noise(w);await wait(1350,me);}
      fast=false;hush();D('deskBook',info,'down');await wait(180,me);
      D('deskWork',false);D('deskMove','show');D('deskMood',cool?'pleased':'proud');await wait(420,me);D('deskSparkle');sfx('chime');
      await say3('done',{auto:900});
      D('deskMood',cool?'thumbs':'thumb');D('deskMove','gone');await say3('bye',{auto:1300});
      finish(`“${b.title}” is back on your shelf, good as new`);
    }catch(e){
      if(e!==gone){console.error('repair',e);if(!fixed)await heal(b);leave();window.render();}
      else if(me+1<run||!now){/* he was left in the middle of it: the book stays as it was unless it had been mended */}
    }
  }
  function finish(msg,o,after){now=null;tapped=null;$('#rpDlg')?.remove();D('deskBook',null);const n=broken().length;say=lisp(pick(after||(n?'more':'rest')));saidFor=n?'hello':'clean';window.render();if(msg)toast(msg,o);}

  /* ---------- a new book ---------- */
  // You ask, choose a file, and he reaches under the counter for it. (The file picker only opens straight from a tap, so it comes first.)
  const cut=t=>t.length>46?t.slice(0,44).trim()+'…':t;
  function fetchNew(){
    if(now||fixing)return;if(window.Hearth&&SET.sceneSound)Hearth.unlock();const f=pickFile('#filepick');react('ask',['nod','greet','startled']);f.then(l=>{if(l.length)bringUp(l);});
  }
  async function bringUp(files){
    if(SET.tab!=='repair'||now||R.open){importFiles(files);return;}
    const me=++run;now={id:null};fast=false;clearTimeout(pokeT);pokeT=0;const lv=level(),voice=[.98,1.08,1.18][lv];let at='',got=null;panel();
    const job=importFiles(files,{quiet:true,step:(i,n)=>{at=n>1?`(looking for ${i} of ${n})`:'';}}).then(r=>got=r,e=>{console.error(e);return got={added:[],back:[],dup:[],bad:[{name:'that',drm:false}]};});
    const said=()=>{const n=got.added.length+got.back.length;return n===1?`“${cut(book([...got.added,...got.back][0])?.title||'Your book')}” is on your shelf`:n?`${n} books added to your shelf`:'';};
    try{
      await ready(me);const line=(t,o)=>speak(t,me,{pitch:voice,...o}),name=b=>`“${cut(b.title)}”${b.author&&b.author!=='Unknown Author'&&b.author.length<32?` by ${b.author}`:''}`.replace(/\.”?$/,m=>m.replace('.',''));
      D('deskMood',lv?'greet':'nod');await line(pick('look'),{auto:1100});
      // down he reaches, and it's in his hand when he straightens up (with a big file he has to look a bit longer)
      hush();D('deskMood','reach');await wait(620,me);
      for(let i=0;!got;i++){narrate(at||pick('hunt'));for(let k=0;k<8&&!got;k++){await new Promise(r=>setTimeout(r,140));if(me!==run)throw gone;}}
      fast=false;hush();const list=[...got.added.map(id=>[id,'found']),...got.back.map(id=>[id,'back'])].filter(q=>book(q[0]));
      // up he comes with it, or with the first three of them
      for(let i=0;i<Math.min(3,list.length);i++){
        const [id,k]=list[i],b=book(id);if(i){D('deskMove','gone');await wait(330,me);}D('deskBook',l3Books([b])[0],'down');await wait(i?160:60,me);D('deskMove','show');D('deskMood',lv<2?'pleased':'proud');await wait(260,me);
        await line(pick(i&&k==='found'?'and':k).replace('{t}',name(b)),{auto:i?1100:1700});
      }
      if(!list.length){D('deskMood',lv?'startled':'hmm');await wait(350,me);}
      if(list.length>3)await line(`And ${list.length-3} more, all on your shelf.`,{auto:900});
      if(got.none)await line(pick('wrong'));
      else if(got.dup.length&&!got.added.length&&!got.back.length&&!got.bad.length)await line(pick(got.dup.length>1?'haveAll':'have'));
      for(const q of got.bad.slice(0,2)){D('deskMood',lv?'startled':'hmm');await line(pick(q.drm?'locked':q.empty?'blank':q.pass?'pass':q.backup?'backup':q.offline?'offline':q.full?'full':'broken').replace('{f}',q.name==='that'?'that one':`“${cut(q.name)}”`));}
      if(list.length){D('deskMood',lv<2?'thumbs':'thumb');D('deskMove','gone');await line(pick('yours'),{auto:900});}
      const one=list.length===1&&list[0][0];finish(said(),one?{action:{label:'Read It',on:()=>pickScene(one)}}:{},'else');
    }catch(e){
      if(e!==gone){console.error('new book',e);leave();window.render();}
      await job;const m=said()||(got.none?'Choose books: PDF, EPUB, Kindle (MOBI/AZW3), Word, text or comics':got.bad.length?importErr({...got.bad[0],name:got.bad[0].full?'QuotaExceededError':''},got.bad[0].name):got.dup.length?'Already in your library':'');if(m)toast(m);   // (you didn't wait for him, but it's still on your shelf)
    }
  }
  /* ---------- to the rescue ---------- */
  // The bookcase is down, or the window's broken: he panics, runs over and puts it right (dash.js), and you go with him.
  let fixing='',after=null,tidyOnly=false;
  const crn=(t,k)=>{if(t){talk(t,null,k);t=lisp(t);}else shush();let e=$('#crn');if(!t){if(e){e.classList.add('out');setTimeout(()=>e.remove(),220);}return;}if(!e||e.classList.contains('out')){e&&e.remove();e=el(`<div id="crn" role="status"><div class="rnm">${NAME}</div><p></p></div>`);document.body.append(e);}const p=$('p',e);p.className=t[0]==='('?'nar':'';p.textContent=t;};
  let rushTone='nervous';
  async function rescue(area){
    if(fixing||now||!L3.ok||(area==='room'?!SET.wreck:!SET.panes&&!Lib3D.untidy().n))return;if(window.Hearth&&SET.sceneSound)Hearth.unlock();
    const me=++run,home=area==='nook',glass=home&&!!SET.panes,soft=Lib3D.untidy().soft;if(!home)vex(.2);else if(glass)vex(.1);const mad=cranky()&&(!home||glass||cross()>.2);tidyOnly=home&&!glass;now={id:null};fixing=area;fast=false;if(toastEl)toastEl.remove();clearTimeout(pokeT);pokeT=0;const lv=level();panel();
    try{
      await ready(me);D('deskMood',mad?GLARE[Math.max(home?0:1,heat())]:home&&(!lv||!glass)?'startled':'shock',home?.35:.62);D('deskMove','gone');sfx(home&&!lv?'eek':'gasp',.7);if(!home)rattle('topple',.25);await wait(180,me);
      const kk=home?glass?'draught':'untidy':'ohno',t0=kk==='untidy'&&soft&&Math.random()<.4?pick('pillows'):mad?xpick(kk):pick(kk);const r0=toneNow(t0);rushTone=r0==='screaming'?'panicked':r0;await speak(t0,me,{pitch:mad?.95:1.25,cls:home?'':'mad',auto:1500,tone:r0});if(L3.ok&&Lib3D.hammerBack()){D('deskMood','startled');await speak(pick('minetoo'),me,{pitch:1.1,auto:1300,tone:rushTone});}  /* (his follow-up lines keep the mood of his first reaction: v79) */
      hush();D('deskDuck');await wait(140,me);
    }catch(e){if(now&&me===run)leave();fixing='';if(e!==gone)console.error(e);return;}
    // (from here on it's nothing to do with the page: going to another part of the room just finishes the job)
    now=null;tapped=null;$('#rpDlg')?.remove();const tab=home?'home':'library';if(!home&&SET.view==='list'){SET.view='shelf';}
    goTab(tab);if(home)setLow(true);document.body.classList.add('rescue');const p=Lib3D.dash(area);crn(pick('run'),rushTone==='calm'?'nervous':rushTone);
    const seen=await p;
    fixing='';document.body.classList.remove('rescue');if(!tidyOnly){rattle('fixed');Stats.wreck('fixed');}
    if(seen)setTimeout(()=>{if(!fixing)crn('');},2600);else crn('');
    if(home)SET.panes=null;else SET.wreck=null;saveSettings();window.render();
    const b=after;after=null;if(b&&seen&&!R.open)setTimeout(()=>{if(SET.tab===tab)bring(book(b));},900);
  }
  function dashed(k){if(k==='done'&&fixing){crn(pick(tidyOnly?'neat':fixing==='nook'?'snug':'stands'));sfx('chime');}}
  // from anywhere else in the app: shut the book, go to his desk and hand it over
  async function bring(b){
    if(!b)return;if(R.open)await closeReader();closeOverlays();closePicker();putBack(true);
    if(SET.wreck&&L3.ok)after=b.id;   // (the bookcase first)
    goTab('repair');setTimeout(()=>{if(SET.tab==='repair'&&!R.open&&!fixing)visit(book(b.id));},350);
  }
  return{tone:toneOf,cross,vex,heat,racks,racksThen,rebuild,patience,mad:k=>CROSS[k],struck,patchUp,showHurt,lisp,render,click,scene,leave,visit,give,bring,insets,label,kinds,severity,script,rescue,dashed,tookHammer,fixing:()=>fixing,rattle,nerves,level,bringUp,lines:k=>LINES[k],busy:()=>!!now};
})();
