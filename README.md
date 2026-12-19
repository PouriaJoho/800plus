# 800+

An offline-first **Progressive Web App** for studying high-frequency English vocabulary, built for Iranian
master's and PhD health-sciences entrance exams. The UI is right-to-left Persian.

- **Word families**: each card groups related forms (e.g. *enhance / enhanced / enhancement*) with a Persian
  meaning, an English example sentence and its translation.
- **Page-flip navigation**: moving between families plays a book-style page turn (RTL, spine on the right).
- **"Last studied" bookmark**: mark any family, then jump back to it from the header on the next visit.
- **Quick-jump slider** under the counter to move across hundreds of families instantly.
- **Search** by English term, family or Persian meaning, with highlighting.
- **Installable & offline**: manifest, service worker, maskable icons, safe-area aware layout for notched phones.
- **Light / dark theme**, swipe and keyboard navigation, `prefers-reduced-motion` support.
- **No build step, no framework, no runtime dependencies.** Plain HTML, CSS and JavaScript.

<img width="1917" height="866" alt="sample first page" src="https://github.com/user-attachments/assets/579bf236-5909-4d63-9506-cde16e551e3d" />


## Project structure

```
.
├── index.html               App shell
├── manifest.webmanifest     PWA manifest (name, icons, display mode)
├── sw.js                    Service worker (offline cache, stale-while-revalidate)
├── css/style.css            Styles, themes, page-flip keyframes
├── js/
│   ├── app.js               UI logic: rendering, navigation, flip, bookmark, search, PWA
│   └── data.js              VOCAB_DATA: array of word families
├── assets/
│   ├── icons/               Logo (SVG + generated PNGs)
│   ├── fonts/               Self-hosted Vazirmatn (SIL OFL)
│   └── infographic.png      Optional: shown in the About sheet when present
└── tools/build-icons.mjs    Renders PNG icons from the SVG logo
```

## Run locally

Service workers need `http://localhost` or HTTPS, so do not open the file directly:

```bash
npx serve .          # or: python3 -m http.server 8080
```

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. **Settings → Pages → Deploy from a branch → `main` / root**.
3. Open the published URL on your phone and use *Add to Home Screen* (iOS) or *Install app* (Android/Chrome).

All paths are relative, so it works from a sub-path such as `https://user.github.io/800plus/`.

## Customising

| What | Where |
|------|-------|
| Vocabulary | `js/data.js`. Shape: `{ family, color (1-8), members[], words: [{ term, meaning, example, translation }] }` |
| UI texts | `STRINGS` at the top of `js/app.js` and the markup in `index.html` |
| Infographic | Put your image at `assets/infographic.png` (it is cached for offline use) |
| Fullscreen vs. standalone | `display_override` in `manifest.webmanifest` (remove `"fullscreen"` to keep the status bar) |
| Logo | Edit `assets/icons/icon*.svg`, then run `npm i && npm run icons` |
| Shipping an update | Bump `CACHE_VERSION` in `sw.js` |

## How the page flip works

`goTo()` takes a snapshot clone of the current card, renders the target family into the real card, then
rotates the clone around its right edge (`transform-origin: right`, `rotateY`) inside a `perspective` stage.
Going backwards plays the reverse: the previous page turns back over the spine. Input is locked while a flip is
running, and users with `prefers-reduced-motion` get an instant switch.

## License

Source code: MIT (see `LICENSE`). The vocabulary content in `js/data.js` and the 800+ name and logo belong to the
Medical Informatics Academy. Vazirmatn font: SIL Open Font License.

Made by the [Medical Informatics Academy](https://t.me/BioMedical_Informatics_Academy).
