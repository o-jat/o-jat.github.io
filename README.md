# O-JAT project page

[Live webpage](https://o-jat.github.io/) · [Code](https://github.com/o-jat/O-JAT) · [Paper]() (coming soon)

A self-contained static project page. No installation or build step is needed.

```bash
cd ojat_web
python -m http.server 8080
```

Open `http://localhost:8080`. The page also works by opening `index.html` directly. Deploy this directory to any static host.

The abstract, tables, and figures come from the project manuscript and LaTeX sources. The four video assets are the original clips shown in the paper, remuxed for browser playback without changing their frames. Videos autoplay muted when visible and loop; native controls remain available.

Mei Yuan is marked as Project Lead; Min Xu is marked as Corresponding Author. Lei Wang is assigned affiliation 3 (Griffith University), treating the supplied superscript 4 as a numbering typo; confirm this before public release.

## GitHub Pages

Publish this repository as `o-jat/o-jat.github.io`. In Settings → Pages, select **Deploy from a branch**, branch **main**, and folder **/ (root)**. The site is served at https://o-jat.github.io/. The `.nojekyll` file keeps deployment static without a Jekyll build.

The public paper link is intentionally empty until a URL is available. Update the `data-paper-link` anchor in `index.html`, remove `aria-disabled` and `paper-pending`, and update both READMEs when the paper is published.
