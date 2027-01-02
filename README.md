# Eandab0t - portfolio

Personal portfolio for **Eandab0t**. It is mainly a small Discord server, with a Minecraft / Ore UI corner that switches the UI to Minecraft when you open a Minecraft channel. It answers like a bot.

- Live site: https://eandab0t.github.io/portfolio/
- Plain HTML, CSS and JavaScript. No frameworks, no build step, no external fonts, no CDNs, no analytics, no API calls.
- All interaction runs in the browser. The cameo counter and local bot state are saved in `localStorage`.

## Edit the content

Everything you normally want to change is in **`assets/js/data.js`**:

| What | Where |
| --- | --- |
| Name, headline, intro, languages | `owner` |
| Contact email and Discord link | `owner.email`, `owner.discordText`, `owner.discordUrl` (shown in `#contact`) |
| Public profiles shown in `#contact` | `owner.socials` |
| EanHost live link | `owner.eanhostUrl` |
| Main projects (cards, details modal, links) | `projects` |
| Extra public repos shown under `#projects` | `moreRepos` |
| Forked or contributed repos shown under `#projects` | `contributedRepos` |
| Project filter categories (Discord first) | `categories` |
| Hidden cameo projects and their clues | `cameos` |
| Slash commands and bot chat lines | `commands`, `replies` |
| Channels and server names | `guilds` |
| "Where do you want to go?" menu | `welcomeJumps` |

Useful fields on a project:

- `links`: `[{ "label": "GitHub", "url": "https://github.com/..." }]` - shows link buttons in the details modal.
- `actions`: `[{ "label": "Open Patreon portal", "channel": "patreon" }]` - jumps to another channel.
- `img`: path to a real logo or cover in `assets/img/` (for example `"assets/img/blurry.webp"`). Used on cards, details, Ore panels and cameo cards ; projects without art remain text-only.
- `facts`: `[["Latest preview", "2.1.0-pre3"]]` - extra rows in the details modal.

Cameos also accept `img`, `links` and `media` (a list of `{ "src", "alt" }` cover images, used by Deskwell tools).

## Bot packs

`assets/js/bots.js` mirrors the owner's real bots in the browser. No live bot, API or network call is used; state is kept in `localStorage` under `eandab0t.xp`, `eandab0t.bvb` and `eandab0t.pxc`.

| Pack | Commands |
| --- | --- |
| EanXP (`E_XP`) | `/profile`, `/leaderboard [type]`, `/daily` - text XP 15-25 per message with a 60 s cooldown, level curve `125 * 1.05^level`, tiers, streak daily reward |
| Blurry's Verify Bot | `/bp-link`, `/bp-ping`, `/bp-config`, `/bp-update` - link modal, confirm and unlink flow, Pong embed, share code modal, update panel with update/reload/rollback/restart wording |
| ProxiChat | `/connect`, `/account`, `/token`, `/addon`, `/credits` - link flow, account panel, world token, distance demo, voice room preview |

`#patreon` also has local buttons for the Blurry's Java PvP 2.1.0-pre3 release notes and the portal link flow.

## The hidden cameos

Eight projects hide around the site. Each one has a `data-cameo="<id>"` spot in the markup or is woken by typing its name in chat:

| Cameo | Spot |
| --- | --- |
| ProxiChat | diamond ore block in Minecraft `#addons` ("Now mining") |
| SignalSort | connection bars in the top bar |
| FusionStudio | owner row in the member list |
| MossandMolt | moss block in Minecraft `#servers` |
| Deskwell tools | `+` sticker tray in the composer |
| YGC Shorts | play button on the PvP card in `#addons` |
| Soundloom | pixel note in the emoji picker |
| Sword Packs | sword in the Blockyard hero banner (Rapier Swords and Tidalglass 16x PvP on CurseForge) |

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
assets/css/extras.css   real image thumbs, contact cards, bot panels, voice demo
assets/css/pass3.css    Discord user panel, search, message tools, Minecraft hero, hotbar HUD, socials, EanHost panel
assets/css/pass4.css    Minecraft UI fonts (Minecraft Ten, Minecraft Five, Mojangles) for the Minecraft corner
assets/img/             real logos, covers and screenshots copied from the owner's repos
assets/fonts/           local Minecraft Ten, Minecraft Five and Mojangles fonts (SIL OFL) + license
assets/js/data.js       all editable content
assets/js/bots.js       local EanXP, Blurry's Verify Bot and ProxiChat command packs
assets/js/channels.js   first messages of every channel (cards, panels, embeds)
assets/js/app.js        helpers, messages, cameos, commands
assets/js/app-ui.js     select menus, modal, shell, routing, events
assets/js/textures.js   pixel icons, avatars, thumbnails, tile textures
assets/js/pixelfont.js  small 5x7 pixel font for headings
```

## Interface and asset audit

Applied selected [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines): native hash links, keyboard navigation and modal focus containment, visible focus, 16px mobile inputs, touch targets, finite decoration motion, reserved image space, deferred scripts and lazy nonessential artwork. Browser CI is pinned to Ubuntu 24.04; visual results are required before release. No new runtime dependencies.

Use existing project-owner artwork in assets/img (including the four Deskwell covers). Public visibility alone is not permission to redistribute third-party artwork. The local font directory includes an OFL notice; verify original font provenance before release. Do not import Discord gg sans, game textures, or brand marks without appropriate permission. See [Discord branding](https://discord.com/branding) and [Minecraft usage guidelines](https://www.minecraft.net/en-us/usage-guidelines). Existing visual inspiration is not proof of trademark compliance; a distinctive Ean-owned visual identity is recommended before publication. This is an unofficial portfolio, not affiliated with Discord, Mojang or Microsoft.

## Recruiter overview

The default HQ welcome route is a concise professional profile with featured project links, skills and experience, contact, and a separate interactive area. Existing hash routes remain compatible. Case studies distinguish documented work, public evidence, local demos, private source and release limitations. No new runtime dependencies or external assets.

## Compact landing page

The root index.html is a standalone, responsive, no-application-JavaScript overview. Enter interactive.html for the full chat/Blockyard experience. Previously shared root hash links redirect to the corresponding interactive route. The landing page uses only local project art and system fonts; mobile and desktop viewport checks are included in browser CI.
