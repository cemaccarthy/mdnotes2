# Space Company Inc.

**Start from humble beginnings on Earth and build a company that spans the galaxy.** This is [Space Company](https://github.com/sparticle999/SpaceCompany) by sparticle999, the science-fiction idle game (mining, research, rockets, wonders, Dyson spheres, interstellar travel and rebirth), with the look, sounds, start menu and GitHub saving of Synapse Inc.

<img src="icons/icon-192.png" width="96" alt="Space Company Inc. rocket icon">

The game itself is unchanged: every resource, machine, technology, wonder, star system and number is the same as in Space Company v0.5.1.2.

## Play

Host it with GitHub Pages: **Settings → Pages → Build and deployment → Deploy from a branch**, then open this folder's address (for example `https://<you>.github.io/<repo>/space-company-inc/`).
On iPhone or iPad, tap **Share → Add to Home Screen** for a full-screen app with the rocket icon.

Every time you open the app, or come back to it after leaving even for a second, the **start menu** appears. The game is paused while you're away: **there is no offline progress**, and time only passes while the game is open on screen.

## Saving to GitHub

As in Synapse Inc., the game's data lives in a GitHub repository you link. Export and import have been removed: the repository *is* the save.

1. Create a **private** repository for your saves, e.g. `space-company-saves`. Use a separate repository from the game, so saves don't trigger a Pages rebuild.
2. Create a **fine-grained personal access token** limited to that repository with **Contents: Read and write**.
3. In the start menu, choose **Link GitHub repository** and enter `owner/repo` and the token.

The save is one JSON file (`space-company-inc/save.json` by default) committed every 1, 2, 5 or 15 minutes (you choose, under **More… → GitHub**) and whenever you leave the app. The game's own autosave (**More… → Saving**) keeps a working copy on the device, so a lost connection never loses progress. When you return, the newer of the two copies wins, so you can play on several devices. The token is stored only on your device.

## What changed from Space Company

- **Look:** Synapse Inc.'s console design: a sidebar of sections with icons, instrument-panel cards with corner marks, status LEDs, monospace readouts, a faint grid background and the same **44 themes** (22 dark, 20 light, 2 CRT terminal themes with scanlines). The game's icons are drawn in theme colours. On phones the sidebar becomes a bottom bar and each section's list becomes a strip that scrolls sideways.
- **Sound:** Synapse Inc.'s sound effects, modelled on real objects: a micropipette for gathering by hand, a glass vial in a rack for buying machines, a reagent bottle for storage, a lab timer bell for research, a rubber stamp and brass bell for wonders and new tabs, a centrifuge spinning up for launches and exploration, a marimba run for achievements, a singing bowl for Dark Matter. Sound plays alongside other audio (Settings under **More… → Sound**).
- **Start menu** every time the app opens or is returned to; no offline gains.
- **GitHub saving**; export/import removed.
- **Rocket icon** and the name Space Company Inc.
- Notifications are Synapse-style toasts. Analytics and the Kongregate script are gone.

## Files

```
index.html             the game's pages (Space Company), with the Synapse top bar
css/themes.css         44 colour themes (shared with Synapse Inc. and mdnotes)
css/app.css            Synapse Inc. interface + the skin for Space Company's markup
js/audio.js            Synapse Inc.'s real-object sound synthesis
js/github.js           GitHub save and on-device working copy
js/themes.js           theme list
js/shell.js            start menu, settings pages, sounds for actions, pause on leave
icons/                 rocket app icon (SVG + PNGs)
*.js, data/, ui/       Space Company's game code
```

No build step: plain HTML, CSS and JavaScript (jQuery, Bootstrap and Handlebars, as in Space Company).

## Credits

Space Company is © 2017 sparticle999, released under the MIT licence (see [LICENCE.txt](LICENCE.txt)). Its in-game credits, help and links are kept in **Help / FAQ** and **More…**.
