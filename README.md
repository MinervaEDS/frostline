# FrostLine website

Static site for https://frostline.minervaeds.com, hosted on GitHub Pages. No build step.

- `index.html`: all page text
- `css/style.css`: colors and layout
- `js/main.js`: menu, tables and team list
- `images/`, `fonts/`: pictures, logo and fonts
- `video/frostline.mp4`: the pitch video (the video section is hidden while this is missing)
- `CNAME`: the custom domain
- `404.html`: shown for wrong addresses

## Publish

1. Upload everything in this folder to the top level of a public repository (`index.html` must not be inside another folder).
2. In the repository: Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save.
3. On the same page, set Custom domain to `frostline.minervaeds.com`.
4. Where the DNS for minervaeds.com is managed, add a CNAME record: name `frostline`, value `YOUR-GITHUB-USERNAME.github.io`.
5. When the DNS check passes, turn on Enforce HTTPS.
