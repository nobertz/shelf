# Bad Books: a library and reader for your iPhone

All the files in this folder go together. Keep them side by side, with no subfolders.

## Put it online (free, from your iPhone, about 10 minutes)

1. **Unzip.** In the Files app, tap `BadBooks.zip`. You get a `BadBooks` folder.
2. **Make a repository.** Go to github.com and sign in or create a free account. Tap **+ → New repository** and fill in:
   - Name: `shelf`
   - Set it to **Public**
   - Tick **Add a README file**
   - Tap **Create repository**
3. **Upload the files.** In the new repository, tap **Add file → Upload files → choose your files**. Open the `BadBooks` folder, select all the files, then tap **Commit changes**.
4. **Turn on hosting.** Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**, then tap **Save**.
   After a minute or two, your app is live at `https://YOUR-USERNAME.github.io/shelf/`.
5. **Add it to your Home Screen.** Open that link in **Safari**, tap **Share → Add to Home Screen**, keep **Open as Web App** on, and tap **Add**.
6. **Import books from the Home Screen icon.** Open Bad Books from the icon and tap **Import Books**. The Home Screen app keeps its own storage, separate from Safari's, so books added in a Safari tab won't appear in it.

Privacy: only the app's code is public. Your books, highlights and notes stay on your phone and are never uploaded.

## Updating the app later

Upload the new `index.html` to the same repository, replacing the old one. (iPhones keep the name and icon an app was added with, so a new icon only shows when it's added to the Home Screen again.) Then edit `sw.js` and change `shelf-v1` to `shelf-v2` (then v3, and so on) so your phone picks up the change. To load the new version, close Bad Books fully and reopen it.

## Free books

Service has a **Free Books** catalogue of 102 classics (`library/`), and a new shelf starts with two of them and *How to Look After a Book*, the guide. The books are adapted from [Standard Ebooks](https://standardebooks.org)' editions, which are dedicated to the public domain (CC0). They're out of copyright in the United States; check your own country's rules elsewhere.

## Read-aloud

The headphones in the reader's top bar read the book out loud, light up each sentence and word, and turn the pages, in the normal reader and in the 3D rooms.

Two voices, Bella and Bruno, run on the phone itself (`light.js`, `voice/`): KittenTTS nano 0.8 through onnxruntime, with our own words-to-sounds step (`voice/g2p.js`). They're about 32 MB, downloaded once into their own cache. If the files in `voice/*.gz` ever change, change the cache name `bad-books-voices-1` in `voice/worker.js` and `light.js`, and the sizes in `worker.js`. `tools/voice/` builds them. The phone's own voices are the other choice. Licenses are in `voice/LICENSES.md`.

## Book formats

Tap **Import Books** and pick files in the Files app. Bad Books opens:

- **Books:** PDF, EPUB, Kindle books (MOBI, AZW, AZW3, AZW4, PRC) and FictionBook (FB2).
- **Documents:** Word (DOCX), OpenDocument (ODT), RTF, plain text (TXT, including Project Gutenberg files), Markdown and web pages (HTML).
- **Comics:** CBZ, CBR and CBT, one picture per page.
- **Archives:** a ZIP, RAR or TAR full of books adds every book in it (a pile of pictures is a comic), and GZ files are unpacked. When the same book is there in several formats, the one that reads best is kept.

Everything except PDFs and comics is laid out into real book pages, with chapters in Contents (built from the headings when the file has no table of contents), its own cover or a cloth title page, and everything the PDF reader does: search, highlights, notes, bookmarks, ink, and the 3D rooms. **Aa → Text Size and Font** (Serif or Sans) re-lay out the book in place; your place, highlights, bookmarks and torn-out pages move with the text.

Books bought from Kindle or Apple Books are copy-protected (DRM) and can't be opened; Bad Books says so when you try. DRM-free books from Project Gutenberg, Standard Ebooks and many indie stores work. Old Word files (.doc) aren't supported; save them as .docx.

CBR comics use [node-unrar-js](https://github.com/YuJianrong/node-unrar.js) (MIT, see `vendor-unrar-LICENSE.md`).

## Good to know

- **Works offline** after the first launch.
- **Backups:** iOS can clear storage for web apps you haven't opened in weeks. Use **••• → Storage & Backup** now and then. A **Full Backup** is a zip with everything in it, books included, for a new phone or for adding the app again. A **Quick Backup** has your highlights, notes, progress and goals, but not the books. **Restore Backup** reads either one.
- **Streaks and stats:** Home shows your streak, today's minutes, this week and the book you're in, all on one screen. Tap the streak for a reading calendar, or a tile for reading time, your yearly book goal, records and the chaos record. Five minutes of reading keeps the streak; every 7 days read earns a streak freeze that covers a missed day by itself. Only real reading counts, not time spent throwing the book around.

## Taking a book off the shelf

Tap a book and it floats out of the bookcase and hovers in front of you, with its title and settings beside it: **Want to Read**, **Add to Collection**, **Mark as Finished**, **Title & Cover** and **More** (share, export notes, reset progress, remove). A damaged book can be taken to Cornelius from here too.

- **Read This Book** goes on to **Pick a scene**, where you choose where to read it.
- **Put Back**, or a tap beside the book, sends it back to its place.
- Holding a book picks it up in your hand, to move it or throw it. Letting go puts it back.

## Collections and their order

Press a chip at the top of the Shelf and its books fly to the top shelf in the order you gave them, wherever they were, even on the floor. The other books wait below, a little darker. Press it again to put everything back in place, and press **All** for your whole library the way you laid it out. Throwing books about or knocking them down never changes an order.

- **Set the order** by dragging books on the shelf while the chip is on, or tap **•••** on the chip and pick **Arrange…** for a list. Books you add together go in the order you tapped them.
- **Want to Read** has an order of its own too, like a queue. Reading, Finished and Not Started go by date.
- **Rename or delete** a collection, or add books to it, from the same **•••**.

## Knocking on the bookcase

Tap the wood and the bookcase rocks; hold, then let go, to knock harder. Books teeter and tip off the shelves, and things slide off the top. Keep at it for long enough (45 taps or so, without a long rest) and it works loose, creaks, and finally comes down. **Cornelius's hammer** is much quicker: pick it up from his desk like anything else, carry it over, and while you're holding it ram it back and forth into whatever you want to smash. The faster you go, the harder it hits. You can throw it too.

When the bookcase comes down it stays down, even after you close the app, until you go to **Service**. Cornelius panics, comes running and hammers it back together board by board. Until then you can still read: tap a book on the pile.

## The window

The stained glass at Home breaks where you throw something hard at it: the hammer, a book, the clock. (You can't reach it with the hammer in your hand.) It's snowing outside. Whatever goes out of the window stays out there until everything is mended, though you can still read a book that's out there from Home or Search, and he'll mend the glass, pane by pane, if you ask him at Service. The lamp can be knocked over as well.

## One room

You stand in the middle of the library: the Shelf is in front of you, Home's window is to the left and Cornelius's desk is to the right. Tap a tab to turn that way.

## Picking things up

Books, the globe, the clock, the potted plant, broken boards, the pillows on the window seat and everything on Cornelius's desk can be picked up and thrown: hold and drag. To carry something to another part of the room, hold it against the side of the screen for a second. Put a damaged book on Cornelius's desk and he mends it. At Home, the arrow above the cards slides them out of the way. Chips bring your books back. Pillows, the lamp and everything else stay where they end up until you ask Cornelius to **Tidy Up**, at Service. Throwing things at the bookcase shakes it, but only his hammer brings it down.

## Repairs

The **Service** tab is where Cornelius the librarian sits. Tap a damaged book to hand it over: he's a big, gentle, kind man who has a look at it, ducks behind the counter and mends it. He can even fix a heap of ashes. But everything you wreck gets on his nerves: burn, soak, tear and throw enough, or bring the bookcase down, and he starts to twitch, then goes through every bit of damage with a different horrified face and panics (he faints if it's really bad). Leave things alone for a while, or let him mend something, and he calms down again. Tap to hurry him along, or **Skip**. Repairs are free, and your highlights, notes and progress are never affected.

You can throw things at him too. A gentle one only bonks him; a hard throw, or something heavy, knocks him flat behind his counter, and up he comes again seeing stars. A few good hits and he has lumps, a black eye, cracked glasses and missing teeth (so he lisps). It's slapstick: there's no blood, and pillows only annoy him. Leave him alone for a minute and he patches himself up; everything heals within a day or two. He goes on mending books whatever state he's in. If you swing the hammer at him by hand he ducks.

The tall shelves behind him come down too. Hit one and it rocks and books jump out; a few good hits (about four with the hammer, seven or eight with anything else) and it topples onto him, books and all. You can also just tap on it, or hold and let go to knock harder, like the big bookcase: it takes about 25 taps without a long rest. It breaks up when it lands, and the mess stays where it is: he crawls out from under it, gives you a piece of his mind, and carries on working in the middle of it. Press **Tidy Up** and he gets his hammer and puts the shelves back together. If you leave it, he loses patience after about three minutes and does it himself. A shelf you've only knocked steadies itself if you leave it alone for a while.

He has a temper as well as nerves. Most of the time he just puts up with it, but now and then he wags a finger, goes red and tells you what he thinks of you. It wears off in a few minutes.

Tap **New Book** and choose a file, and Cornelius picks it up from behind the counter and hands it to you. **Read It** opens it straight away. (Import Books is still on the Shelf too.)

## Fireplace

Tap a book and pick **Fireplace** (or, in a book, **Aa → Scene → Fireplace**) to read in a 3D room: a stone fireplace with a crackling fire, and your book open on a blanket in your lap, in a living room with candles, bookshelves and a clock that tells the real time. (**Garden** is the rainy zen garden porch, below.)

- **Turn pages:** tap the outer edge of a page, or drag the page across.
- **Lean in / sit back:** tap a page to read it up close; tap above the page, swipe down, or pinch in to sit back.
- **Zoom:** up close, pinch to zoom the page in or out (drag to move around when zoomed in). Your zoom and the spot you're zoomed in on stay the same as you turn pages.
- **Close the book:** pinch in while sitting back (or go back past the first page). Tap the cover, or pinch out, to open it again where you were.
- **Into the fire:** with the book closed, pick it up and flick it toward the fireplace. How hard you flick decides where it lands: too soft and it falls short, too hard and it bounces off the stone. It scorches, catches fire around 30%, is charred black by 70%, and crumbles to ash at 100%. Tap the poker stand (against the stone, right of the opening) to pick it up any time, then drag to push the logs, the book or its ashes around. Tap the message at the bottom to put it back, or to grab it while the book is burning. Tap the book to pull it out.
- **Tear a page out:** hold a page still for a moment, then pull down hard. It rips out of the binding from the top down and leaves a stub. Let go and it crumples into a paper ball: flick it into the fire. A miss on the hearth stays there (tap it to pick it up, or push it in with the poker); anywhere else it comes back to you.

## Garden

**Aa → Scene → Garden** puts you on the wooden porch of an old house, looking out over a Japanese garden on a dark, rainy afternoon: raked gravel, old pines, a bamboo fence, a lit stone lantern and a koi pond. Tap the water to feed the koi. Everything from the fireplace works here too: reading, zooming, tearing pages out.

- **Into the puddle:** close the book, pick it up and flick it at the big puddle. It soaks up water while it sits there (tap it to pull it out). Misses come back to you.
- **Waterlogged:** a soaked copy swells (up to about twice as thick, on the shelf too), its pages go wavy with brown tide lines where the water stopped, it looks grey and see-through while wet, and pages turn with a wet slap. It dries over about three days but stays rippled and stained until the librarian repairs it.
- **Paper balls** thrown into a puddle go soggy and sink. That page "turned to mush"; you can tape in a photocopy.

## Bay Window

*Put away for the first release: set `MORE_SCENES` in `index.html` to bring it back.*


**Aa → Scene → Bay Window** is a cushioned window seat upstairs on a warm autumn afternoon, with a cat asleep beside you. Stroke her with a finger and she purrs. Outside, the road goes off to the left, and straight ahead the neighbor is raking the leaves from his maple. Slide the window up, shut your book and flick it at his leaves, his pumpkins or him. He shakes his rake at you and brings it back; after three times he fetches the leaf blower. Lift the book slowly and let go and it stays on the sill, where the cat will push it out. Pumpkin and leaves stay in the book until Cornelius mends it.

## Park

**Aa → Scene → Park** is a bench under a big tree, looking out over the lawn. A Scottish terrier lives there, and after a while other dogs (a bulldog, a pug, a chihuahua or a corgi) come by to play with him. Throw your book or a crumpled page and they race for it. Whoever wins chews it, sometimes two of them play tug of war with it, and a whistle (tap anywhere) usually gets it back. Tap a dog to call him over, then stroke him with your finger. While you read, the dogs mostly nap and potter about at the edges; they liven up when you start playing with them.
