# Wild Animal Sounds

A calm, toddler-proof iPad web app: 20 illustrated animals in a grid. Tap one and it
grows to fill the screen, a voice says its name, the picture flips to a real photo,
and you hear the animal's real call. It shrinks back on its own when the sound ends.

## Using it on the iPad

1. Open the app's address in **Safari** on the iPad.
2. Tap **Share → Add to Home Screen**. It now opens full-screen like a real app and
   works offline after the first launch.
3. To keep little fingers inside the app, turn on **Guided Access**
   (Settings → Accessibility → Guided Access), open the app, and triple-click the top
   (or Home) button → Start.

### Grown-ups panel

Press and hold the small lock in the top-right corner for 2 seconds. From there you can:

- turn the spoken name or the photo flip on or off,
- **record your own voice** saying each animal's name (stored only on that iPad),
- read the photo and sound credits.

## Running it locally

Any static web server works:

```bash
python3 -m http.server 8642
```

Then open http://localhost:8642. Offline caching (the service worker) only switches on
over HTTPS, so for the iPad, host the folder on any static HTTPS host (for example
GitHub Pages, Netlify or Cloudflare Pages).

## What's inside

| Path | What |
| --- | --- |
| `index.html`, `css/app.css`, `js/app.js` | The app |
| `js/animals.js` | Animal list, tile colors and the hand-drawn SVG illustrations |
| `media/calls/` | Real animal calls, trimmed to 3–6 s and loudness-matched (AAC) |
| `media/names/` | Spoken names (Kokoro neural voice "Heart", made with `tools/names.py`) |
| `media/photos/` | Real photos shown on the back of each card |
| `media/credits.json` | Author, license and source for every photo and sound |
| `sw.js`, `manifest.webmanifest`, `icons/` | Home Screen install and offline support |

After changing any media, bump `VERSION` in `sw.js` so installed copies update.

### Swapping a sound

`tools/call-cuts.txt` records where each call was cut from its original recording
(source file, length, start time, optional filter). To replace one, download the new
recording and run:

```bash
python3 tools/clip.py original.mp3 media/calls/lion.m4a 4 8.2
```

The script trims the clip, adds short fades and matches loudness to the other calls.

## Credits

Sounds come from the U.S. National Park Service (public domain) and Wikimedia Commons
(CC0, CC BY and CC BY-SA). Photos come from Wikimedia Commons. Full per-file attribution is
in `media/credits.json` and in the app's grown-ups panel.
