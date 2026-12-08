# Harmonic-Loop-Legal

The Harmonic Loop website, hosted on GitHub Pages at https://bisse123.github.io/Harmonic-Loop-Legal/.

Pages serves `main`. Every export lands on `dev`; merging `dev` into `main` publishes it.

- `index.html` is the home page.
- Every page is written by the game repository's `node Tools/Website/site.js export` (`Tools/Exporters/Site/`, no
  Unity needed) from `LegalDocuments.cs`, `AboutInfo.cs` and the game's definitions, straight into this folder when it
  sits beside the game's repository. Export them rather than editing them here.
- `assets/` holds the shared stylesheet and script, the Barlow font (SIL Open Font License, see
  `assets/fonts/Barlow-OFL.txt`) and the images, taken from the game's store listing and icons. The export
  also rewrites `assets/img/logo.png`, `assets/img/app-icon.png` and the font files from the game's own.
