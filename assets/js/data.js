/* ============================================================
   Eandab0t portfolio - ALL editable content lives in this file.
   Change text, projects, cameos and commands here.
   No build step. No external services.
   ============================================================ */
window.PORTFOLIO = {
  site: {
    title: "Eandab0t - Portfolio",
    description:
      "Portfolio of Eandab0t: Discord bots, Minecraft addons, hosting, web apps and small tools.",
  },

  owner: {
    name: "Eandab0t",
    role: "Developer",
    status: "building things",
    headline: "Hey, I'm Eandab0t \u{1F44B}",
    roles: ["Discord bots", "Minecraft addons", "Hosting", "Web apps", "Small tools"],
    intro:
      "I build bots, addons, panels and small tools that mostly stay out of your way. This is an independent interactive portfolio with chat-style navigation \u2014 no login, no backend, no tracking.",
    aboutShort:
      "I build Discord bots, Minecraft addons and infrastructure, hosting panels, web apps and small tools.",
    focus: [
      "Discord bots",
      "Minecraft addons",
      "Hosting & infrastructure",
      "Web apps",
      "Small tools",
    ],
    languages: "JavaScript / TypeScript \u00B7 Python \u00B7 C++",
    now: "EanHost is live at eanhost.dpdns.org. New work shows up in #projects.",
    email: "eandab0t@outlook.com",
    discordText: "dc.gg/eandab0t",
    discordUrl: "https://discord.gg/eandab0t",
    eanhostUrl: "https://eanhost.dpdns.org",
    /* Public profiles, all listed on the owner's own CurseForge and GitHub pages. */
    socials: [
      { label: "GitHub", handle: "Eandab0t", url: "https://github.com/Eandab0t" },
      { label: "CurseForge", handle: "Eandab0t", url: "https://www.curseforge.com/members/eandab0t/projects" },
      { label: "myEmotes", handle: "eandab0t", url: "https://myemotes.io/users/eandab0t" },
      { label: "emoji.gg", handle: "Ean da b0t", url: "https://emoji.gg/user/eandab0t" },
      { label: "YouTube", handle: "@Ean_da_b0t", url: "https://youtube.com/@Ean_da_b0t" },
      { label: "Reddit", handle: "u/Ean_da_b0t", url: "https://reddit.com/user/Ean_da_b0t" },
      { label: "X", handle: "@eandorpt", url: "https://x.com/eandorpt" },
      { label: "Pinterest", handle: "eandab0t", url: "https://pinterest.com/eandab0t" },
      { label: "Tenor", handle: "Ean_da_b0t", url: "https://tenor.com/users/ean_da_b0t" },
      { label: "SoundCloud", handle: "eandab0t", url: "https://soundcloud.com/eandab0t" },
    ],
    avatar: { seed: "eandab0t", palette: ["#2a1f4d", "#6c4fe0", "#b9a6ff", "#171029"] },
  },

  bot: {
    name: "EanBot",
    avatar: { seed: "eanbot", palette: ["#23285e", "#5865f2", "#a6b0ff", "#141735"] },
  },

  guilds: [
    {
      id: "hq",
      name: "Eandab0t HQ",
      theme: "discord",
      icon: "logo",
      home: "welcome",
      channels: [
        { id: "welcome", name: "welcome", group: "INFO", topic: "Start here" },
        { id: "about", name: "about", group: "INFO", topic: "A short intro" },
        { id: "contact", name: "contact", group: "INFO", topic: "Email and Discord" },
        { id: "projects", name: "projects", group: "SHOWCASE", topic: "Main work, filter by category" },
        { id: "hosting", name: "hosting", group: "SHOWCASE", topic: "EanHost and infrastructure" },
        { id: "bot-playground", name: "bot-playground", group: "PLAYGROUND", topic: "Poke the bot" },
        { id: "cameo-hunt", name: "cameo-hunt", group: "PLAYGROUND", topic: "Hidden projects and clues" },
      ],
    },
    {
      id: "blockyard",
      name: "Ean's Blockyard",
      short: "EAN'S BLOCKYARD",
      theme: "ore",
      icon: "creeper",
      home: "addons",
      channels: [
        { id: "addons", name: "addons", group: "BLOCKYARD", topic: "Minecraft addons", icon: "grass" },
        { id: "java-pvp", name: "java-pvp", group: "BLOCKYARD", topic: "Blurry's Java PvP", icon: "sword" },
        { id: "patreon", name: "patreon", group: "BLOCKYARD", topic: "Supporter portal", icon: "heart" },
        { id: "servers", name: "servers", group: "BLOCKYARD", topic: "Servers and infrastructure", icon: "server" },
      ],
    },
  ],

  welcomeJumps: [
    { value: "welcome", label: "Welcome", emoji: "\u{1F44B}", description: "The front page" },
    { value: "about", label: "About", emoji: "\u{1F464}", description: "Who is Eandab0t?" },
    { value: "contact", label: "Contact", emoji: "\u{1F4EC}", description: "Email and Discord" },
    { value: "projects", label: "Projects", emoji: "\u{1F9ED}", description: "Browse the work" },
    { value: "hosting", label: "Hosting", emoji: "\u{1F5C4}\uFE0F", description: "EanHost and infrastructure" },
    { value: "bot-playground", label: "Bot playground", emoji: "\u{1F916}", description: "Poke the bot" },
    { value: "cameo-hunt", label: "Cameo hunt", emoji: "\u2728", description: "Hidden projects and clues" },
    { value: "addons", label: "Minecraft: Addons", emoji: "\u26CF\uFE0F", description: "Blurry's Java PvP and more" },
    { value: "servers", label: "Minecraft: Servers", emoji: "\u{1F9F1}", description: "Servers and infrastructure" },
  ],

  categories: [
    { id: "all", label: "All projects", emoji: "\u{1F5C2}\uFE0F" },
    { id: "discord", label: "Discord bots", emoji: "\u{1F916}" },
    { id: "minecraft", label: "Minecraft", emoji: "\u26CF\uFE0F" },
    { id: "hosting", label: "Hosting", emoji: "\u{1F5C4}\uFE0F" },
    { id: "apps", label: "Apps & web", emoji: "\u{1F5A5}\uFE0F" },
  ],

  /* More public repos shown as small link rows under #projects. */
  moreRepos: [
    { name: "Tessellate", note: "Offline pattern studio for seamless tiles", url: "https://github.com/Eandab0t/Tessellate" },
    { name: "gh-guard", note: "Protects GitHub repos from force-pushes and secret pushes", url: "https://github.com/Eandab0t/gh-guard" },
    { name: "github-project-launch-kit", note: "Pre-launch checks for GitHub repos", url: "https://github.com/Eandab0t/github-project-launch-kit" },
    { name: "PocketForge", note: "Mobile development research: Codex and local tools on a phone", url: "https://github.com/Eandab0t/PocketForge" },
    { name: "vizio-d40f-g9-lab", note: "Hardware and firmware research on a Vizio D40f-G9 TV", url: "https://github.com/Eandab0t/vizio-d40f-g9-lab" },
  ],

  /* Repos the owner forked and contributed to. Shown under #projects. */
  contributedRepos: [
    { name: "Lemonade", note: "Fork of lemonade-sdk/lemonade \u00B7 local LLM server", url: "https://github.com/Eandab0t/lemonade" },
    { name: "PhotoCraft", note: "Fork of storytold/photocraft \u00B7 image editor in Rust", url: "https://github.com/Eandab0t/photocraft" },
  ],

  /* Main projects shown in #projects.
     img: existing project artwork in assets/img (optional; no generated fallback).
     facts: optional [[name, value]] pairs shown in the details modal.
     links: optional [{ label, url }] -> rendered as buttons in the details modal. */
  projects: [
    {
      id: "eanxp",
      name: "EanXP",
      category: "discord",
      categoryLabel: "Discord bot",
      tagline: "Discord XP and level bot with daily streaks, leaderboards and prestige.",
      description:
        "EanXP (E_XP) rewards chat with 15\u201325 XP per message on a 60 second cooldown. Members track text and voice XP, claim a daily reward, climb the leaderboard and unlock tiers from Newcomer to Diamond. The level curve is 125 \u00D7 1.05^level.",
      tags: ["Discord bot", "XP", "Levels", "Leaderboard"],
      accent: "#5865f2",
      thumb: { icon: "star", bg: ["#5865f2", "#2f3a9e"] },
      facts: [
        ["Commands", "/profile \u00B7 /leaderboard \u00B7 /daily"],
        ["XP per message", "15\u201325 \u00B7 60 s cooldown"],
        ["Level curve", "125 \u00D7 1.05^level"],
        ["Tiers", "Newcomer to Diamond \u00B7 prestige unlocks at level 50"],
      ],
      note: "The bot source is private for now. The local demo in #bot-playground runs the same commands.",
      links: [],
      actions: [{ label: "Open bot playground", channel: "bot-playground", style: "secondary" }],
    },
    {
      id: "blurrys-verify-bot",
      name: "Blurry's Verify Bot",
      category: "discord",
      categoryLabel: "Discord bot",
      tagline: "Discord bot that links Minecraft accounts for the Blurry's Java PvP Patreon portal.",
      description:
        "Blurry's Verify Bot handles the Discord side of the Blurry's Java PvP Patreon portal. /bp-link starts a link request for one Minecraft Bedrock account and the bot tracks verification state. /bp-config saves an addon share code, /bp-ping reports latency, and /bp-update opens the owner update panel with update, reload, rollback and restart actions.",
      tags: ["Discord bot", "Minecraft", "Patreon", "Verification"],
      accent: "#e08a2b",
      thumb: { icon: "signal", bg: ["#e08a2b", "#8a4a17"] },
      facts: [
        ["Commands", "/bp-link \u00B7 /bp-ping \u00B7 /bp-config \u00B7 /bp-update"],
        ["Links", "One Minecraft Bedrock account per member"],
        ["Panel", "Owner update, reload, rollback and restart wording"],
      ],
      note: "The bot source is private for now. Try the local demo commands in #bot-playground.",
      links: [],
      actions: [{ label: "Open bot playground", channel: "bot-playground", style: "secondary" }],
    },
    {
      id: "discordembeder",
      name: "DiscordEmbeder",
      category: "discord",
      categoryLabel: "Discord",
      tagline: "Drag-and-drop builder for Discord Components V2 messages.",
      description:
        "DiscordEmbeder is a visual editor for Discord Components V2 messages. Build nested layouts on a drag-and-drop canvas, preview them live, and export builder code for discord.js and discord.py. It runs in the browser with no bot token and no backend. Built with TypeScript, React, Vite and Tailwind, MIT.",
      tags: ["Discord", "Components V2", "Tool", "MIT"],
      accent: "#5865f2",
      thumb: { icon: "chat", bg: ["#5865f2", "#3b43b5"] },
      facts: [
        ["Stack", "TypeScript \u00B7 React \u00B7 Vite"],
        ["Export", "discord.js and discord.py builder code"],
        ["License", "MIT \u00B7 runs in the browser"],
      ],
      note: "Source, CI and build steps are on GitHub.",
      links: [{ label: "DiscordEmbeder on GitHub", url: "https://github.com/Eandab0t/DiscordEmbeder" }],
      actions: [],
    },
    {
      id: "scriptplayground-lab",
      name: "ScriptPlayground-Lab",
      category: "discord",
      categoryLabel: "Discord",
      tagline: "Local playground for Discord bot interfaces and behavior.",
      description:
        "ScriptPlayground is a local development environment for testing Discord bots without connecting to Discord. Write and run discord.py or discord.js code, preview embeds and Components V2, press buttons and submit modals, run slash commands and replay saved scenarios in a Discord-style web or desktop app. Python with discord.py and Electron.",
      tags: ["Discord", "Bot sandbox", "discord.py", "Local"],
      accent: "#5865f2",
      thumb: { icon: "cube", bg: ["#5865f2", "#2f3a9e"] },
      facts: [
        ["Stack", "Python \u00B7 discord.py \u00B7 Electron"],
        ["Modes", "Web and desktop"],
        ["Network", "No Discord connection by default"],
      ],
      note: "Scripts run with your local user permissions. Source and setup are on GitHub.",
      links: [{ label: "ScriptPlayground-Lab on GitHub", url: "https://github.com/Eandab0t/ScriptPlayground-Lab" }],
      actions: [],
    },
    {
      id: "template-mover",
      name: "TemplateMover",
      category: "discord",
      categoryLabel: "Discord",
      tagline: "Copies a Discord server structure from one guild to another.",
      description:
        "TemplateMover copies categories, text and voice channels, roles and permission overwrites to another Discord server. It runs dry-run by default, never deletes anything, and reuses existing roles and channels with the same name. Python with discord.py, MIT.",
      tags: ["Discord", "Utility", "Python", "MIT"],
      accent: "#5865f2",
      thumb: { icon: "grid", bg: ["#5865f2", "#2f3a9e"] },
      facts: [
        ["Copies", "Categories \u00B7 channels \u00B7 roles \u00B7 permissions"],
        ["Default", "Dry-run \u00B7 no deletes"],
        ["License", "MIT \u00B7 Python 3.8+"],
      ],
      note: "Source and usage steps are on GitHub.",
      links: [{ label: "template-mover on GitHub", url: "https://github.com/Eandab0t/template-mover" }],
      actions: [],
    },
    {
      id: "blurrys-java-pvp",
      name: "Blurry's Java PvP",
      category: "minecraft",
      categoryLabel: "Minecraft",
      tagline: "Minecraft PvP addon with a Patreon access portal.",
      description:
        "A PvP addon for Minecraft that ships as a .mcaddon preview build. Patreon members connect their Patreon account, link one Minecraft Bedrock account and download previews of Blurry's Java PvP through the portal.",
      tags: ["Minecraft", "Addon", "Bedrock", "Patreon"],
      accent: "#e08a2b",
      img: "assets/img/blurry.webp",
      thumb: { icon: "sword", bg: ["#f0a43a", "#a85a1f"] },
      facts: [
        ["Latest preview", "Blurry's Java PvP 2.1.0-pre3"],
        ["Package", ".mcaddon"],
        ["Portal", "Patreon account + one linked Bedrock account"],
      ],
      note: "The repo is private for now. Open the patreon channel for release notes and the link flow.",
      links: [],
      actions: [{ label: "Open Patreon portal", channel: "patreon", style: "secondary" }],
    },
    {
      id: "eanhost",
      name: "EanHost",
      category: "hosting",
      categoryLabel: "Hosting",
      tagline: "A live hosting service built on Pelican, plus EanHost-Android.",
      description:
        "EanHost is a real hosting service at eanhost.dpdns.org, with active users signing in to the panel every day. The panels, billing and browser gateway are built around Pelican. The public EanHost-Android repo turns old Android tablets into a supervised compute cluster over adb, with a standard-library web panel, one-command bot deployment and a durable job queue.",
      tags: ["Pelican", "Hosting", "Android", "MIT", "Live"],
      accent: "#3b82f6",
      img: "assets/img/eanhost.webp",
      thumb: { icon: "server", bg: ["#4a86ff", "#1c3f8f"] },
      facts: [
        ["Status", "Live service with active users"],
        ["Sign in at", "eanhost.dpdns.org"],
        ["Built on", "Pelican"],
        ["Public repo", "EanHost-Android \u00B7 MIT"],
        ["Latest release", "v1.0.0-beta.1"],
      ],
      note: "EanHost is live at eanhost.dpdns.org. EanHost-Android is open source; the panel, billing and browser gateway source stays private for now.",
      links: [
        { label: "Open EanHost", url: "https://eanhost.dpdns.org" },
        { label: "EanHost-Android on GitHub", url: "https://github.com/Eandab0t/EanHost-Android" },
      ],
      actions: [{ label: "Visit the Minecraft corner", channel: "servers", style: "secondary" }],
    },
    {
      id: "cubixa-studio",
      name: "Cubixa Studio",
      category: "apps",
      categoryLabel: "Apps & web",
      tagline: "A desktop code and visual-scripting studio, built with Electron.",
      description:
        "Cubixa Studio is a desktop workspace built with Electron. It includes a Monaco editor (the editor from VS Code) with themes, a workspace browser, a visual scripting UI, Discord Rich Presence and a built-in update screen that fetches releases from GitHub.",
      tags: ["Desktop", "Electron", "Monaco", "GPL-3.0"],
      accent: "#14b8a6",
      thumb: { icon: "cube", bg: ["#21c7b7", "#0d5f5a"] },
      facts: [
        ["Stack", "Electron \u00B7 Monaco editor"],
        ["Extras", "Discord Rich Presence \u00B7 update screen"],
        ["License", "GPL-3.0"],
        ["Repo", "Private for now"],
      ],
      note: "Repo is private for now, so there are no public links yet.",
      links: [],
      actions: [],
    },
    {
      id: "webtimize",
      name: "Webtimize",
      category: "apps",
      categoryLabel: "Apps & web",
      tagline: "Local-first build optimizer for static sites.",
      description:
        "WebTimize Compressor is the build step for a static site. Run webtim to minify HTML, CSS and JavaScript, write Brotli and gzip sidecars, convert or inline images, fingerprint assets and emit server config for nginx or Caddy. WebTimize Live adds a Chrome and Firefox extension, and WebTimize Inspector audits a site and its deployment output.",
      tags: ["CLI", "Static sites", "Performance", "MIT"],
      accent: "#8b5cf6",
      img: "assets/img/webtimize.webp",
      thumb: { icon: "globe", bg: ["#8b6cf6", "#3d2a8f"] },
      facts: [
        ["Command", "webtim"],
        ["Suite", "Compressor \u00B7 Live \u00B7 Inspector"],
        ["License", "MIT \u00B7 Python"],
      ],
      note: "Source, docs and install steps are on GitHub.",
      links: [
        { label: "WebTimize Compressor", url: "https://github.com/Eandab0t/WebTimize" },
        { label: "WebTimize Live", url: "https://github.com/Eandab0t/WebTimize-Live" },
        { label: "WebTimize Inspector", url: "https://github.com/Eandab0t/WebTimize-Inspector" },
      ],
      actions: [],
    },
  ],

  /* Hidden cameos. Each one has a spot on the page (data-cameo="<id>")
     and a chat keyword that also wakes it up.
     img: real logo/art copied into assets/img (optional). links: public links only. */
  cameos: [
    {
      id: "proxichat",
      name: "ProxiChat",
      emoji: "\u{1F4AC}",
      tagline: "Proximity voice chat for Minecraft Bedrock, on Discord.",
      description:
        "ProxiChat links your Minecraft Bedrock account to Discord. Link with /connect, join your private voice channel and the relay bot joins too. In the world, voices fade by distance: full volume up to 6.5 blocks, a whisper while sneaking, silence past 36 blocks. Beta 1.0.37 on CurseForge.",
      tags: ["Cameo", "Minecraft", "Voice", "Beta 1.0.37"],
      img: "assets/img/proxichat.webp",
      thumb: { icon: "chat", bg: ["#a870ff", "#4b2a8a"] },
      links: [
        { label: "Addon on CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/proxichat" },
      ],
      clue: "Something shiny is buried in the Minecraft section.",
      keywords: ["proxichat", "proxi chat"],
    },
    {
      id: "signalsort",
      name: "SignalSort",
      emoji: "\u{1F4F6}",
      tagline: "Sorts mixed files by what they really are.",
      description:
        "SignalSort reads the technical details and embedded metadata of audio, video and image files, decides what each file is, then gives it a category-prefixed name like VoiceMemo_20261104_001.m4a. Each pick comes with a confidence (strong match, heuristic or uncertain) and one click undoes a sort. Open source, Apache-2.0.",
      tags: ["Cameo", "Files", "Open source"],
      img: "assets/img/signalsort.webp",
      thumb: { icon: "signal", bg: ["#34d399", "#11633f"] },
      links: [{ label: "SignalSort on GitHub", url: "https://github.com/Eandab0t/SignalSort" }],
      clue: "Check the connection bars at the top of the chat.",
      keywords: ["signalsort", "signal sort"],
    },
    {
      id: "fusionstudio",
      name: "FusionStudio",
      emoji: "\u26A1",
      tagline: "Offline DJ mixing for Linux.",
      description:
        "Fusion Studio is a native Linux timeline editor for DJ mixes and mashups. Arrange songs on a multitrack timeline, sync beats, loop samples and shape transitions, all locally on Debian 13 (amd64). Alpha software, GPL-3.0.",
      tags: ["Cameo", "Audio", "Linux", "Open source"],
      img: "assets/img/fusionstudio.webp",
      thumb: { icon: "bolt", bg: ["#facc15", "#8a5a00"] },
      links: [{ label: "FusionStudio on GitHub", url: "https://github.com/Eandab0t/FusionStudio" }],
      clue: "The owner's status is not what it seems.",
      keywords: ["fusionstudio", "fusion studio"],
    },
    {
      id: "mossandmolt",
      name: "MossandMolt",
      emoji: "\u{1F33F}",
      tagline: "The mobile app for a premium shrimp shop.",
      description:
        "MossandMolt is the mobile app for Moss & Molt, a premium Neocaridina shrimp shop. It includes the shop, Sheldon (the AI shrimp care assistant), an aquarium sim, Para-Medic shrimp health checks and a tank planner.",
      tags: ["Cameo", "Mobile", "Expo"],
      thumb: { icon: "leaf", bg: ["#6fa83f", "#2c4a1a"] },
      links: [{ label: "mossandmolt.com", url: "https://mossandmolt.com" }],
      clue: "Moss grows on old servers.",
      keywords: ["mossandmolt", "moss and molt"],
    },
    {
      id: "deskwell",
      name: "Deskwell tools",
      emoji: "\u{1F9F0}",
      tagline: "Four small offline desk tools.",
      description:
        "tidy-sheet turns an Excel workbook whose headers sit over two or three merged rows into one CSV with a clean header row. csvledger normalises messy bank CSVs into one clean ledger. market-day is an offline cash-up book for market stalls, food trucks and craft fairs. studio-notebook is an offline lesson log for one-to-one teachers that writes a parent-ready progress report and a fee summary. All Pre-1.0.",
      items: ["tidy-sheet", "csvledger", "market-day", "studio-notebook"],
      tags: ["Cameo", "Tools", "Offline"],
      img: "assets/img/tidy-sheet.webp",
      media: [
        { src: "assets/img/tidy-sheet.webp", alt: "tidy-sheet cover" },
        { src: "assets/img/csvledger.webp", alt: "csvledger cover" },
        { src: "assets/img/market-day.webp", alt: "market-day cover" },
        { src: "assets/img/studio-notebook.webp", alt: "studio-notebook cover" },
      ],
      thumb: { icon: "grid", bg: ["#f59e0b", "#7a4206"] },
      clue: "The + button hides more than uploads.",
      keywords: ["deskwell", "tidy-sheet", "csvledger", "market-day", "studio-notebook"],
    },
    {
      id: "ygcshorts",
      name: "YGC Shorts",
      emoji: "\u{1F3AC}",
      tagline: "A short-form video side project.",
      description:
        "A short-form video side project. It is not public yet, so this card keeps its pixel play icon and waits for the first release.",
      tags: ["Cameo", "Video"],
      thumb: { icon: "play", bg: ["#fb7185", "#7f1d3a"] },
      clue: "Press play on the PvP card.",
      keywords: ["ygcshorts", "ygc shorts"],
    },
    {
      id: "soundloom",
      name: "Soundloom",
      emoji: "\u{1F3B5}",
      tagline: "A local music library that fills itself.",
      description:
        "Soundloom watches artists for new releases and downloads them to your computer. Mirror Spotify or Deezer playlists on a schedule, add music from a YouTube, SoundCloud or Deezer link, and keep the library tidy. All local, MIT.",
      tags: ["Cameo", "Music", "Open source"],
      img: "assets/img/soundloom.webp",
      thumb: { icon: "note", bg: ["#38bdf8", "#0c4a6e"] },
      links: [{ label: "Soundloom on GitHub", url: "https://github.com/Eandab0t/Soundloom" }],
      clue: "There is one more note in the emoji picker.",
      keywords: ["soundloom"],
    },
    {
      id: "swordpacks",
      name: "Sword Packs",
      emoji: "\u2694\uFE0F",
      tagline: "Two sword texture packs on CurseForge.",
      description:
        "Rapier Swords replaces every Minecraft sword with a pirate-style rapier, in its own variant per tier. Tidalglass 16x PvP changes only the sword textures: wood, stone, copper, iron, gold, diamond and netherite. Both are live on CurseForge, made by Ean da b0t.",
      tags: ["Cameo", "Minecraft", "Texture pack", "CurseForge"],
      thumb: { icon: "sword", bg: ["#f59e0b", "#7a2e0a"] },
      links: [
        { label: "Rapier Swords on CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/texture-packs/rapier-swords" },
        { label: "Tidalglass 16x PvP on CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/texture-packs/tidalglass-16x-pvp" },
      ],
      clue: "The sword in the Blockyard banner is sharper than it looks.",
      keywords: ["swordpacks", "sword packs", "rapier swords", "tidalglass"],
    },
  ],

  commands: [
    { name: "help", args: "", description: "Show every command" },
    { name: "projects", args: "", description: "List the main projects" },
    { name: "about", args: "", description: "A short intro" },
    { name: "profile", args: "", description: "Your XP level, tier, rank and progress" },
    { name: "leaderboard", args: "[type]", description: "Top members by XP (total, text, voice, prestige)" },
    { name: "daily", args: "", description: "Claim your once-a-day XP reward" },
    { name: "connect", args: "[gamertag]", description: "ProxiChat: link your Minecraft account" },
    { name: "account", args: "", description: "ProxiChat: your linked account and worlds" },
    { name: "token", args: "", description: "ProxiChat: get a world login code" },
    { name: "addon", args: "", description: "ProxiChat: addon info and download" },
    { name: "credits", args: "", description: "ProxiChat: who made it and links" },
    { name: "bp-link", args: "[gamertag]", description: "Blurry's Verify Bot: link your Minecraft account" },
    { name: "bp-ping", args: "", description: "Blurry's Verify Bot: bot latency" },
    { name: "bp-config", args: "[code]", description: "Blurry's Verify Bot: save your addon share code" },
    { name: "bp-update", args: "", description: "Blurry's Verify Bot: owner update panel" },
    { name: "minecraft", args: "", description: "Jump to the Minecraft corner" },
    { name: "cameo", args: "", description: "Get a hint for a hidden cameo" },
    { name: "ping", args: "", description: "Check the local reply time" },
    { name: "roll", args: "[sides]", description: "Roll a dice" },
    { name: "8ball", args: "<question>", description: "Ask the magic 8-ball" },
    { name: "clear", args: "", description: "Clear this channel" },
  ],

  replies: {
    helpIntro: "Here is everything I can do. Type a command in the box below.",
    playgroundIntro: "Talk to me. Type a message below and I'll answer. Start with `/` to see every command. Every message you send earns 15\u201325 XP (60 s cooldown) for `/profile`.",
    chat: [
      "Noted. \u{1F4DD} Try `/help` if you want the grand tour.",
      "I hear you. Want the short version? `/projects` shows the work.",
      "That's a message for the history books. \u{1F4DA}",
      "Beep. \u{1F916} I only know a handful of tricks \u2014 `/help` lists them all.",
      "Good question. I'd answer with `/about`.",
      "If you're looking for secrets: some things hide until you click or type them. \u{1F440}",
    ],
    oreChat: [
      "Noted in the block ledger. \u{1F9F1} Try `/help` for commands.",
      "Hm. The blocks agree. \u26CF\uFE0F",
      "Beep. \u{1F916} `/help` shows everything I can do.",
      "That one goes in the mineshaft archives. \u{1F4DC}",
    ],
    eightball: [
      "It is certain.", "Without a doubt.", "Most likely.", "Outlook good.", "Yes.",
      "Signs point to yes.", "Reply hazy, try again.", "Ask again later.",
      "Better not tell you now.", "Cannot predict now.", "Don't count on it.",
      "Outlook not so good.", "My sources say no.", "Very doubtful.",
    ],
  },
};

/* Dedicated application servers. Channel IDs are globally unique for existing hash routes. */
(function (d) {
  var hq = d.guilds[0];
  var packs = [
    { id: "eanxp", name: "EanXP", initials: "XP", commands: ["profile", "leaderboard", "daily"], pages: [
      ["eanxp-welcome", "welcome", "INFORMATION", "Experience, levels and daily rewards", ["profile", "leaderboard", "daily"]],
      ["eanxp-general", "general", "EXPERIENCE", "Chat to earn 15–25 XP, once per 60 seconds.", []],
      ["eanxp-profile", "profile", "EXPERIENCE", "View your level and progress.", ["profile"]],
      ["eanxp-leaderboard", "leaderboard", "EXPERIENCE", "Rankings by total, text, voice or prestige.", ["leaderboard"]],
      ["eanxp-daily", "daily-rewards", "EXPERIENCE", "Claim your daily reward.", ["daily"]]
    ] },
    { id: "verify", name: "Blurry's Verify Bot", initials: "BV", commands: ["bp-link", "bp-ping", "bp-config", "bp-update"], pages: [
      ["verify-welcome", "welcome", "INFORMATION", "Supporter verification and account linking.", ["bp-ping"]],
      ["verify-link", "account-linking", "VERIFICATION", "Link a fictional Minecraft profile.", ["bp-link"]],
      ["verify-config", "configuration", "VERIFICATION", "Configure an example addon share code.", ["bp-config"]],
      ["verify-updates", "updates", "ADMINISTRATION", "Owner-only panel preview; no real deployment occurs.", ["bp-update"]]
    ] },
    { id: "proxi", name: "ProxiChat", initials: "PC", img: "assets/img/proxichat.webp", commands: ["connect", "account", "token", "addon", "credits"], pages: [
      ["proxi-welcome", "welcome", "INFORMATION", "Minecraft Bedrock proximity voice chat.", ["credits"]],
      ["proxi-connect", "connect", "GETTING STARTED", "Connect your Minecraft account.", ["connect"]],
      ["proxi-account", "account", "GETTING STARTED", "Manage your linked account.", ["account"]],
      ["proxi-token", "world-token", "GETTING STARTED", "Authenticate an example world.", ["token"]],
      ["proxi-addon", "addon", "VOICE", "Explore the addon, voice room and distance simulator.", ["addon"]]
    ] }
  ];
  packs.forEach(function (p) {
    d.guilds.splice(d.guilds.length - 1, 0, {
      id: p.id, name: p.name, initials: p.initials, img: p.img, botName: p.name,
      theme: "discord", home: p.pages[0][0], commands: ["help"].concat(p.commands),
      channels: p.pages.map(function (a) { return { id: a[0], name: a[1], group: a[2], topic: a[3], commands: a[4], demo: true }; }).concat([{ id: p.id + "-commands", name: "commands", group: "INFORMATION", topic: "Commands for this application.", commands: p.commands, demo: true }])
    });
  });
  d.guilds.find(function (g) { return g.id === "proxi"; }).channels.push({id:"proxi-voice", name:"Proximity voice", group:"VOICE CHANNELS", topic:"Local voice-room preview; no microphone connection.", demo:true, voice:true});
  var botCommands = packs.reduce(function (all, p) { return all.concat(p.commands); }, []);
  hq.commands = d.commands.filter(function (c) { return !botCommands.includes(c.name); }).map(function (c) { return c.name; });
  d.guilds.find(function (g) { return g.id === "blockyard"; }).commands = hq.commands;
  d.commandsFor = function (guild) {
    return d.commands.filter(function (c) { return guild.commands.includes(c.name); });
  };
  var extraProjects = [
    { id: "fusion-studio", name: "Fusion Studio", tagline: "Modular music creation and audio processing.", description: "An independent music production ecosystem focused on creative workflows and performance.", img: "assets/img/fusionstudio.webp", repo: "FusionStudio", tags: ["Audio", "Desktop software"] },
    { id: "ean-hub", name: "EAN-Hub", tagline: "Distributed device orchestration.", description: "Device enrollment, telemetry, jobs and application management across heterogeneous hardware.", repo: "EAN-Hub", tags: ["Go", "Kotlin", "Infrastructure"] },
    { id: "pocketforge", name: "PocketForge", tagline: "Mobile development research.", description: "Reproducible runtime compatibility and performance experiments on mobile devices.", repo: "PocketForge", tags: ["iOS", "WASI", "Research"] },
    { id: "proxichat", name: "ProxiChat", tagline: "Minecraft Bedrock proximity voice chat.", description: "Discord relay infrastructure, account linking and world authentication.", img: "assets/img/proxichat.webp", tags: ["Discord", "Minecraft", "Audio"], actions: [{ label: "Open ProxiChat server", channel: "proxi-welcome" }] }
  ];
  extraProjects.forEach(function (p) {
    d.projects.unshift(Object.assign({ category: p.id === "proxichat" ? "discord" : p.id === "ean-hub" ? "hosting" : "apps", categoryLabel: "Featured project", accent: "#5865f2", links: p.repo ? [{label: "GitHub", url: "https://github.com/Eandab0t/" + p.repo}] : [] }, p));
  });
  var featured = ["fusion-studio", "ean-hub", "eanhost", "pocketforge", "proxichat"];
  hq.channels = hq.channels.filter(function (c) { return c.id !== "hosting"; });
  var at = hq.channels.findIndex(function (c) { return c.id === "projects"; });
  hq.channels.splice.apply(hq.channels, [at, 0].concat(featured.map(function (id) {
    var p = d.projects.find(function (x) { return x.id === id; });
    return {id: id === "eanhost" ? "hosting" : id, name: id, group: "FEATURED PROJECTS", topic: p.tagline, project: id};
  })));
  var old = d.projects.find(function (p) { return p.id === "blurrys-java-pvp"; });
  old.categoryLabel = "Minecraft contribution · Not addon owner";
  old.tagline = "Contributed bot, website, database backend and the “Nah, I’d Win” shield.";
  old.description = "Blurry owns the addon. Eandab0t developed the verification bot, website, database backend and the “Nah, I’d Win” shield.";
  old.note = "Contributor showcase; the addon is not owned by Eandab0t.";
  d.projects.find(function (p) { return p.id === "eanxp"; }).actions = [{label:"Open EanXP server",channel:"eanxp-welcome"}];
  d.projects.find(function (p) { return p.id === "blurrys-verify-bot"; }).actions = [{label:"Open Verify Bot server",channel:"verify-welcome"}];
  d.replies.playgroundIntro = "I help you navigate the portfolio. Each application has a dedicated server on the left.";
  d.replies.helpIntro = "Commands available in this server.";
})(window.PORTFOLIO);

/* Repository evidence refresh, 2026-12-31. Public links are checked against the
   owner's visible repository inventory; private work is described at a high level. */
(function (d) {
  var get = function (id) { return d.projects.find(function (p) { return p.id === id; }); };
  var update = function (id, fields) { Object.assign(get(id), fields); };
  Object.assign(d.owner, {
    role: "Independent developer",
    roles: ["Software engineering", "Infrastructure", "Developer tools", "Technical research"],
    aboutShort: "I build local-first software, Discord applications, hosting tools and device-management systems, and investigate mobile and embedded computing.",
    focus: ["Software engineering", "Linux & infrastructure", "Networking & automation", "Audio software", "Technical research"],
    languages: "Python · JavaScript / TypeScript · C / C++ (WASI research) · Go (architecture research)",
    now: "Current work includes Fusion Studio, EanHost-Android, ProxiChat and mobile development research."
  });
  update("fusion-studio", {
    tagline: "Offline Linux timeline editor for DJ mixes and mashups.",
    description: "A native Linux editor for multitrack audio arrangements, beat synchronization, loops, transitions and local export. The repository documents Debian 13 amd64 support and an Alpha 12 candidate; it is not a stable production release.",
    tags: ["Python", "Linux", "Audio", "GPL-3.0-only", "Alpha"],
    facts: [["Platform","Debian 13 · amd64"],["Stage","Alpha 12 candidate"],["Evidence","Public source and status documentation"]],
    links: [{label:"Public source",url:"https://github.com/Eandab0t/FusionStudio"},{label:"Alpha status",url:"https://github.com/Eandab0t/FusionStudio/blob/main/docs/STATUS.md"}],
    note: "Physical-device latency, battery endurance and some optional integrations remain unverified."
  });
  update("pocketforge", {
    name: "Mobile Development Research",
    tagline: "Evidence-led iOS terminal and runtime compatibility research.",
    description: "Formerly PocketForge. Reproducible experiments on an iPhone using a-Shell, Python, NumPy, Node.js, C/C++ WASI and local Git. Three baseline runs and two workload pilots are documented; automated Node worker-thread checks remain inconclusive.",
    tags: ["Python", "iOS", "WASI", "Benchmarking"],
    facts: [["Evidence","3 baseline runs · 2 workload pilots"],["Pilot checks","18/18 stages per pilot"],["Limit","One device; no general language-speed ranking"]],
    links: [{label:"Public research repository",url:"https://github.com/Eandab0t/iOS-Terminal-Research"},{label:"Compatibility matrix",url:"https://github.com/Eandab0t/iOS-Terminal-Research/blob/main/research/COMPATIBILITY.md"}],
    note:"Controlled performance, memory, energy, thermal and cross-device studies remain open."
  });
  update("ean-hub", {
    tagline: "Architecture research for heterogeneous device orchestration.",
    description: "A proposed unified control plane for a mixed Linux and Android fleet. Phase 0 documents controller/agent architecture, device enrollment, telemetry, scheduling and trust boundaries. The reviewed default branch is architecture documentation, not evidence of a deployed implementation.",
    tags: ["Systems design", "Go (planned)", "Infrastructure", "Phase 0"],
    facts: [["Stage","Architecture foundation"],["Source","Private"],["Related implementation","EanHost-Android"]],
    links: [{label:"Related public Android fleet tooling",url:"https://github.com/Eandab0t/EanHost-Android"}],
    note:"Private development project; production rollout is not verified."
  });
  update("eanhost", {
    tagline:"Hosting infrastructure and Android fleet management.",
    description:"EanHost-Android provides a Linux-hosted control panel for Android/Termux workers over ADB, durable task execution, bot supervision and an optional persistent TCP fast path with ADB fallback. The hosting service is a separate project built around Pelican.",
    tags:["Python","Linux","ADB","Android","MIT"],
    facts:[["Public project","EanHost-Android"],["Documented release","v1.0.0-beta.1"],["Control plane","Python standard library"],["Hosting availability","Not independently checked"]],
    note:"The hosting URL is retained as a project link; availability and current user counts have not been independently verified."
  });
  update("proxichat", {
    description:"A Minecraft Bedrock addon calculates distance-dependent volume. A Discord audio relay receives gain information, mixes nearby players' audio and returns it through private voice channels. Source is private; the portfolio offers a local demonstration.",
    tags:["JavaScript","Discord","Real-time audio","Networking"],
    facts:[["Architecture","Bedrock addon + Discord relay"],["Source","Private"],["Demo","Local account and voice interaction preview"]],
    links:[{label:"Public addon listing",url:"https://www.curseforge.com/minecraft-bedrock/addons/proxichat"}],
    note:"Current guild count and live availability have not been independently verified."
  });
  update("eanxp", {note:"Private source; use the dedicated EanXP demo server. The repository documents Python, SQLite and buffered XP writes."});
  update("blurrys-verify-bot", {
    description:"Discord verification and whitelist tooling for Minecraft Bedrock accounts, with account confirmation, SQLite-backed state, configurable roles and staff workflows. Part of the Blurry's Java PvP access ecosystem.",
    tags:["Python","Discord","SQLite","Verification"],
    note:"Private source; the dedicated Verify Bot server demonstrates selected workflows locally."
  });
  update("blurrys-java-pvp", {
    facts:[["Role","Contributor, not addon owner"],["Contributions","Verification bot, portal, database backend, shield"],["Portal stack","React · TypeScript · Vercel · Firebase"]],
    note:"The addon belongs to Blurry; portal and verification code are private. Preview release details are illustrative snapshots."
  });
  update("cubixa-studio", {facts:[["Status","Historical project; repository not found in current inventory"]],note:"Historical project description retained; current repository and development status could not be verified."});
  update("webtimize", {
    description:"Three independent tools: Compressor prepares static assets (minification, compression sidecars and fingerprinting); Live is a Chrome/Firefox extension for supported-page cleanup; Inspector audits performance, accessibility, SEO and security from a local browser.",
    facts:[["Suite","Compressor · Live · Inspector"],["Distribution","GitHub release artifacts; registry/store publication not assumed"],["Scope","Local-first developer tooling"]]
  });
  d.moreRepos = d.moreRepos.filter(function (p) { return p.name !== "PocketForge"; });
  d.moreRepos.push(
    {name:"Soundloom",note:"Local music-library management and metadata tools",url:"https://github.com/Eandab0t/Soundloom"},
    {name:"SignalSort",note:"Evidence-based file classification, batch rename preview and undo",url:"https://github.com/Eandab0t/SignalSort"}
  );
  var hub = d.guilds.find(function(g){return g.id==="hq";});
  var research = hub.channels.find(function(c){return c.id==="pocketforge";});
  if(research) {research.name="mobile-research";research.topic=get("pocketforge").tagline;}
  hub.channels.forEach(function(c){if(c.project) {var p=get(c.project);if(p)c.topic=p.tagline;}});
  // Keep the original channel IDs so previously shared links still work.
  d.owner.headline = "Building software and connected systems.";
  d.owner.intro = "I'm Eandab0t, an independent developer focused on practical software, Linux infrastructure, automation and technical research. I learn by building, testing and documenting real projects.";
  d.owner.professional = {
    skills: [
      ["Software engineering","Python, JavaScript and TypeScript; desktop and web tools, Git and automated tests."],
      ["Infrastructure & networking","Linux, Android/ADB, durable jobs, process supervision and real-time relay systems."],
      ["Research & optimization","Reproducible runtime experiments, performance measurement, C/C++ WASI and web optimization."],
      ["Data & integration","SQLite, account linking, backend integrations and access-control workflows."]
    ],
    selected: ["fusion-studio","eanhost","proxichat","pocketforge"],
    cases: {
      "fusion-studio": {stage:"Public · alpha candidate",problem:"Create DJ mixes and mashups locally on Linux.",approach:"Multitrack arrangement, beat synchronization, loop editing and local export.",evidence:"Public source, Alpha 12 status and documented test limitations."},
      "eanhost": {stage:"Public · Android beta",problem:"Reuse old Android hardware for supervised workloads.",approach:"Linux control plane, ADB workers, durable jobs, process supervision and an optional TCP fast path with fallback.",evidence:"Public Android repository documents the v1.0.0-beta.1 release."},
      "proxichat": {stage:"Private · local demo",problem:"Make Discord voice audible according to in-game Minecraft distance.",approach:"Bedrock gain calculation and a Discord relay that mixes audio for nearby players.",evidence:"Public addon listing and an interactive local simulation; production usage not verified."},
      "pocketforge": {stage:"Public · research",problem:"Determine what software-development workloads a phone can actually run.",approach:"Pinned workloads, repeated trials, matching checksums and explicit failure reporting.",evidence:"Three baseline runs, two 18-stage pilots and a public compatibility matrix."},
      "ean-hub": {stage:"Private · Phase 0",problem:"Unify heterogeneous Linux and Android device management.",approach:"Documented controller/agent design, enrollment, scheduling, telemetry and trust boundaries.",evidence:"Architecture documentation reviewed; deployed implementation not established."},
      "webtimize": {stage:"Public · tool suite",problem:"Improve static website delivery and make site audits actionable.",approach:"Independent compressor, browser extension and local inspection tool.",evidence:"Three public repositories with documentation and release distribution instructions."},
      "blurrys-java-pvp": {stage:"Contributor · private code",problem:"Support account verification and access to a creator's addon previews.",approach:"Verification bot, website, database backend and one shield contribution.",evidence:"Contributor attribution; the addon belongs to Blurry."}
    }
  };
  hub.channels.forEach(function(c){
    if(c.id==="welcome"){c.name="start-here";c.topic="Professional overview and selected work";c.group="PORTFOLIO";}
    if(c.id==="about"){c.name="about-me";c.group="PORTFOLIO";}
    if(c.id==="contact"){c.group="PORTFOLIO";}
    if(c.id==="projects"){c.group="MORE WORK";c.name="all-projects";}
    if(c.group==="PLAYGROUND"){c.group="EXPLORE";}
  });
  hub.channels.splice(2,0,{id:"skills",name:"skills-and-experience",group:"PORTFOLIO",topic:"Technical skills with project evidence"});
  var firstShowcase=hub.channels.findIndex(function(c){return c.id==="projects";});
  hub.channels.splice(firstShowcase,0,
    {id:"webtimize",name:"webtimize",group:"FEATURED PROJECTS",topic:get("webtimize").tagline,project:"webtimize"},
    {id:"contributions",name:"contributions",group:"MORE WORK",topic:"Contributor work and attribution",project:"blurrys-java-pvp"});
  d.welcomeJumps.splice(2,0,{value:"skills",label:"Skills & experience",emoji:"\u{1F6E0}",description:"Technical strengths and evidence"});
  var fusion = d.cameos.find(function(c){return c.id==="fusionstudio";});
  fusion.description=get("fusion-studio").description;
  var proxi=d.cameos.find(function(c){return c.id==="proxichat";});
  proxi.description=get("proxichat").description;
  proxi.tags=["Cameo","Minecraft","Voice","Local demo"];
})(window.PORTFOLIO);
