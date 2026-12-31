How the files in `voice/` were made. Paths inside the scripts point at the workspace they were written in.
- `train.py`: dictionary and spelling rules -> `words.gz`. Needs misaki's `us_gold.json`, the Kokoro release's `lexicon-us-en.txt` (misaki, Apache 2.0) and `cmudict.dict`. `lex.py` changes the alphabet.
- `shrink.py`: KittenTTS nano 0.8 fp32 (sherpa-onnx tts-models release) -> half-size weights and two voices' styles. Then gzip -9n.
- Checks: `cmp.py` (against espeak, by speech recognition; espeak is never shipped), `spd.py` (each speed), `pace.py` (against the samples the user picked), `miss.mjs` (words the books use that have to be guessed), `sym.mjs`, `tn.mjs`.
