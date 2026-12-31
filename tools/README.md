# Tools (not part of the app)

- `library/`: makes the free books. `picks.txt` is the list (shelf | Standard Ebooks repo | title | author | one-line hook). Clone each repo into `src/` with `one.sh`, then run `build.py` (it uses `fixed.py` to turn their styling into the simple kind the app reads) and copy `out/library/` into `library/`. Keep to authors who died in 1955 or earlier.
- `guide/`: makes `library/guide.pdf`. Edit the words in `guide.py`; it needs the `@fontsource` packages im-fell-english, im-fell-english-sc, eb-garamond, gochi-hand and permanent-marker.
- `tests/`: browser checks. `h2.py` starts the app with a stand-in for the iPhone's voice and can skip the 3D drawing (`SKIP`, `snap`) so the rooms run at full speed.
