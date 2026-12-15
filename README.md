# Shelf: a PDF library and reader for your iPhone

All the files in this folder go together. Keep them side by side, with no subfolders.

## Put it online (free, from your iPhone, about 10 minutes)

1. **Unzip.** In the Files app, tap `Shelf.zip`. You get a `Shelf` folder.
2. **Make a repository.** Go to github.com and sign in or create a free account. Tap **+ → New repository** and fill in:
   - Name: `shelf`
   - Set it to **Public**
   - Tick **Add a README file**
   - Tap **Create repository**
3. **Upload the files.** In the new repository, tap **Add file → Upload files → choose your files**. Open the `Shelf` folder, select all the files, then tap **Commit changes**.
4. **Turn on hosting.** Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**, then tap **Save**.
   After a minute or two, your app is live at `https://YOUR-USERNAME.github.io/shelf/`.
5. **Add it to your Home Screen.** Open that link in **Safari**, tap **Share → Add to Home Screen**, keep **Open as Web App** on, and tap **Add**.
6. **Import books from the Home Screen icon.** Open Shelf from the icon and tap **Import PDFs**. The Home Screen app keeps its own storage, separate from Safari's, so books added in a Safari tab won't appear in it.

Privacy: only the app's code is public. Your PDFs, highlights and notes stay on your phone and are never uploaded.

## Updating the app later

Upload the new `index.html` to the same repository, replacing the old one. Then edit `sw.js` and change `shelf-v1` to `shelf-v2` (then v3, and so on) so your phone picks up the change. To load the new version, close Shelf fully and reopen it.

## Good to know

- **Works offline** after the first launch.
- **Backups:** iOS can clear storage for web apps you haven't opened in weeks. Use **••• → Storage & Backup → Export Backup** now and then. The backup saves highlights, notes, bookmarks, progress and collections. It doesn't include the PDFs themselves. After you restore it, re-pick each PDF to reconnect it.
- **Reading time:** each reading session is already logged in the background, ready for the gamification features later.

## Fireplace

In a book, tap **Aa → Fireplace** to read in a 3D room: a stone fireplace with a crackling fire, and your book open on a blanket in your lap.

- **Turn pages:** tap the outer edge of a page, or drag the page across.
- **Lean in / sit back:** tap a page to read it up close; tap above the page, swipe down, or pinch in to sit back.
- **Zoom:** up close, pinch to zoom the page in or out (drag to move around when zoomed in). Your zoom and the spot you're zoomed in on stay the same as you turn pages.
- **Close the book:** pinch in while sitting back (or go back past the first page). Tap the cover, or pinch out, to open it again where you were.
- **Into the fire:** with the book closed, pick it up and flick it toward the fireplace. How hard you flick decides where it lands: too soft and it falls short, too hard and it bounces off the stone. It scorches, catches fire around 30%, is charred black by 70%, and crumbles to ash at 100%. Tap the poker stand (against the stone, right of the opening) to pick it up any time, then drag to push the logs, the book or its ashes around. Tap the message at the bottom to put it back, or to grab it while the book is burning. Tap the book to pull it out.
- **Healing:** damage stays on that copy until you choose **Buy a New Copy** (in **Aa** inside the book, or the book's menu in your library).

**Fire Sounds** turns the audio off. Turn Fireplace off to go back to the normal reader (highlights and markup live there).
