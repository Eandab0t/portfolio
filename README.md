# Eandab0t - portfolio

Personal portfolio for **Eandab0t**. It looks like a small Discord server with a Minecraft / Ore UI corner, and it answers like a bot.

- Live site: https://eandab0t.github.io/portfolio/
- Plain HTML, CSS and JavaScript. No frameworks, no build step, no external fonts, no CDNs, no analytics, no API calls.
- All interaction runs in the browser. The cameo counter and ore mode are saved in `localStorage`.

## Edit the content

Everything you normally want to change is in **`assets/js/data.js`**:

| What | Where |
| --- | --- |
| Name, headline, intro, languages | `owner` |
| Main projects (cards, details modal, links) | `projects` |
| Hidden cameo projects and their clues | `cameos` |
| Slash commands and bot chat lines | `commands`, `replies` |
| Channels and server names | `guilds` |
| "Where do you want to go?" menu | `welcomeJumps` |

The first messages of each channel (cards, embeds, Ore panels) are in **`assets/js/channels.js`**.

Useful fields on a project:

- `links`: `[{ "label": "GitHub", "url": "https://github.com/..." }]` - shows link buttons in the details modal.
- `actions`: `[{ "label": "Open Patreon portal", "channel": "patreon" }]` - jumps to another channel.
- `thumb`: `{ "icon": "sword", "bg": ["#f0a43a", "#a85a1f"] }` - pixel thumbnail. Icons live in `assets/js/textures.js` (`ART`).

## The hidden cameos

Seven projects hide around the site. Each one has a `data-cameo="<id>"` spot in the markup or is woken by typing its name in chat:

| Cameo | Spot |
| --- | --- |
| ProxiChat | diamond ore block in Minecraft `#addons` ("Now mining") |
| SignalSort | connection bars in the top bar |
| FusionStudio | owner row in the member list |
| MossandMolt | moss block in Minecraft `#servers` |
| Deskwell tools | `+` sticker tray in the composer |
| YGC Shorts | play button on the PvP card in `#addons` |
| Soundloom | pixel note in the emoji picker |

Players can also open `#cameo-hunt` for clues. To add a cameo: add an entry to `cameos` in `data.js` and put `data-cameo="<id>"` on any button.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8080
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml` and publishes the repo root to GitHub Pages.

## Files

```
index.html
assets/css/app.css      Discord-style shell and components
assets/css/ore.css      Minecraft / Ore UI skin
assets/js/data.js       all editable content
assets/js/channels.js   first messages of every channel (cards, panels, embeds)
assets/js/app.js        helpers, messages, cameos, commands
assets/js/app-ui.js     select menus, modal, shell, routing, events
assets/js/textures.js   pixel icons, avatars, thumbnails, tile textures
assets/js/pixelfont.js  small 5x7 pixel font for headings
```
