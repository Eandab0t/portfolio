/* ============================================================
   Channel content builders: the first messages of every channel.
   Loaded before app.js; uses the helpers that app.js passes in.
   ============================================================ */
(function () {
  "use strict";

  window.createChannels = function (H) {
    var DATA = H.DATA, PF = H.PF, esc = H.esc, md = H.md, cv2 = H.cv2, sec = H.sec, cv2div = H.cv2div;
    var actions = H.actions, btn = H.btn, oreBtn = H.oreBtn, tagRow = H.tagRow, cmdListHtml = H.cmdListHtml;
    var orePanel = H.orePanel, IMG = H.IMG, ico = H.ico, projectThumb = H.projectThumb, project = H.project;
    var mkMsg = H.mkMsg, state = H.state;

  /* ---------- channel content ---------- */
  var CHANNELS = {};

  CHANNELS.welcome = function () {
    var hero = cv2("#5865f2",
      sec(
        '<div class="cv2-h1">' + esc(DATA.owner.headline) + "</div>" +
        '<div class="cv2-lead">' + DATA.owner.roles.map(esc).join(" \u00B7 ") + "</div>" +
        '<div class="msg-text">' + md(DATA.owner.intro) + "</div>",
        '<img class="cv2-thumb" src="' + IMG.owner + '" alt="">'
      ) + cv2div() +
      sec('<div class="msg-text">' + md("**Try it:** click a button, pick from a menu, or type `/help` in the box below.") + "</div>") +
      actions([
        btn("\u{1F9ED} Explore projects", 'data-goto="projects"', "primary"),
        btn("\u{1F916} Meet the bot", 'data-goto="bot-playground"', "secondary"),
        btn("\u2728 Cameo hunt", 'data-goto="cameo-hunt"', "secondary"),
      ]) +
      '<div class="reactions" role="group" aria-label="Reactions">' +
      [["\u{1F525}", 3], ["\u{1F9F1}", 2], ["\u{1F48E}", 1], ["\u{1F916}", 2]].map(function (r) {
        return '<button type="button" class="react" data-action="react" data-emoji="' + r[0] + '" aria-pressed="false"><span class="react-e">' + r[0] + '</span><span class="react-c">' + r[1] + "</span></button>";
      }).join("") + "</div>"
    );
    var jump = cv2("#eb459e",
      sec('<div class="msg-text">' + md("**Where do you want to go?**\nPick a spot and I'll take you there.") + "</div>") +
      '<div data-select="welcome-jump"></div>'
    );
    return [mkMsg("bot", hero), mkMsg("bot", jump)];
  };

  CHANNELS.about = function () {
    var embed = '<div class="dembed" style="--accent:#3ba55c">' +
      '<div class="dembed-author"><img src="' + IMG.owner + '" alt="">' + esc(DATA.owner.name) + "</div>" +
      '<div class="dembed-title">About me</div>' +
      '<div class="dembed-desc">' + esc(DATA.owner.aboutShort) + "</div>" +
      '<div class="dembed-fields">' +
      '<div class="dfield"><div class="dfield-name">What I work on</div><div class="dfield-val">' + DATA.owner.focus.map(esc).join(" \u00B7 ") + "</div></div>" +
      '<div class="dfield"><div class="dfield-name">Languages</div><div class="dfield-val">' + esc(DATA.owner.languages) + "</div></div>" +
      '<div class="dfield"><div class="dfield-name">Right now</div><div class="dfield-val">' + esc(DATA.owner.now) + "</div></div>" +
      "</div>" +
      '<div class="dembed-footer"><img class="avatar avatar-20" src="' + IMG.owner + '" alt="">' + esc(DATA.owner.name) + " \u00B7 " + esc(DATA.owner.role) + "</div>" +
      "</div>";
    var list = cv2("#5865f2",
      sec(
        '<div class="cv2-h1">What I build</div>' +
        md("- \u{1F916} Discord bots and tools\n- \u26CF\uFE0F Minecraft addons and servers\n- \u{1F5C4}\uFE0F Hosting panels and infrastructure\n- \u{1F5A5}\uFE0F Web apps and small desktop tools")
      ) + cv2div() +
      sec('<div class="msg-text">' + md("**A small tour of this site**\n- `#projects` lists the main work. Pick a category from the menu.\n- `#hosting` and the Minecraft corner have their own looks.\n- `#bot-playground` is where the bot answers you.") + "</div>") +
      actions([
        btn("Open projects", 'data-goto="projects"', "primary"),
        btn("Open bot playground", 'data-goto="bot-playground"', "secondary"),
      ])
    );
    var spoiler = '<div class="msg-text">' + md("> **Spoiler:** seven projects are hiding around this site. Want a hint? ||Something shiny is buried in the Minecraft corner.||") + "</div>";
    return [mkMsg("bot", embed), mkMsg("bot", list), mkMsg("bot", spoiler)];
  };

  function projectCardHtml(p) {
    return sec(
      '<div class="proj-name">' + esc(p.name) + "</div>" +
      '<div class="proj-tag">' + esc(p.tagline) + "</div>" +
      tagRow(p.tags),
      '<img class="cv2-thumb" src="' + projectThumb(p) + '" alt="">'
    ) + actions([btn("Details", 'data-project="' + p.id + '"', "secondary")]);
  }
  function projectListHtml() {
    var list = state.projectFilter === "all" ? DATA.projects : DATA.projects.filter(function (p) { return p.category === state.projectFilter; });
    var inner = list.map(function (p, i) { return (i ? cv2div() : "") + projectCardHtml(p); }).join("");
    if (!list.length) inner = '<div class="dim">No projects in this category yet.</div>';
    return cv2("#5865f2",
      inner + cv2div() +
      '<div class="cv2-note">More projects are hidden around this site. Open <button type="button" class="link-btn" data-goto="cameo-hunt">#cameo-hunt</button> to start looking.</div>',
      "cv2-list"
    );
  }
  CHANNELS.projects = function () {
    var head = cv2("#5865f2",
      sec('<div class="cv2-h1">\u{1F9ED} Projects</div><div class="msg-text">' + md("Main work. Use the menu to filter by category, then press **Details** on a card.") + "</div>") +
      '<div data-select="project-filter"></div>'
    );
    return [mkMsg("bot", head), mkMsg("bot", projectListHtml(), { key: "project-list" })];
  };

  CHANNELS.hosting = function () {
    var p = project("eanhost");
    var embed = '<div class="dembed" style="--accent:' + p.accent + '">' +
      '<div class="dembed-author"><img src="' + projectThumb(p) + '" alt="">' + esc(p.name) + "</div>" +
      '<div class="dembed-title">' + esc(p.tagline) + "</div>" +
      '<div class="dembed-desc">' + esc(p.description) + "</div>" +
      '<div class="dembed-fields">' +
      '<div class="dfield"><div class="dfield-name">Built on</div><div class="dfield-val">Pelican</div></div>' +
      '<div class="dfield"><div class="dfield-name">Focus</div><div class="dfield-val">Game servers \u00B7 Panels \u00B7 Infrastructure</div></div>' +
      '<div class="dfield"><div class="dfield-name">Details</div><div class="dfield-val">More details and screenshots are coming soon.</div></div>' +
      "</div>" + tagRow(p.tags) +
      actions([btn("Project details", 'data-project="' + p.id + '"', "primary")]) +
      "</div>";
    var widget = '<div class="ore-widget">' +
      '<div class="ore-widget-head">' + PF.img("EANHOST", { scale: 2, color: "#ffe08a" }) + '<span class="ore-chip">PELICAN</span></div>' +
      '<div class="ore-widget-body">' +
      '<div class="rack" aria-hidden="true">' + ico("server", 64) + '<span class="rack-leds"><i></i><i></i><i></i></span></div>' +
      '<div class="ore-widget-text">' + md("A little piece of the hosting corner, in block form. The real panel lives in **EanHost**.") + "</div>" +
      "</div>" +
      '<div class="ore-actions">' + oreBtn("Details", 'data-project="' + p.id + '"', "primary") + oreBtn("Visit the Minecraft corner", 'data-goto="servers"', "") + "</div>" +
      "</div>";
    return [mkMsg("bot", embed), mkMsg("bot", widget)];
  };

  CHANNELS["bot-playground"] = function () {
    var intro = cv2("#5865f2",
      sec(
        '<div class="cv2-h1">\u{1F916} Bot playground</div>' +
        '<div class="msg-text">' + md(DATA.replies.playgroundIntro) + "</div>",
        '<img class="cv2-thumb" src="' + IMG.bot + '" alt="">'
      ) + cv2div() +
      '<div class="cmd-quick">' + ["help", "cameo", "roll", "ping", "ore"].map(function (n) {
        return btn("/" + n, 'data-quickcmd="' + n + '"', n === "help" ? "primary" : "secondary");
      }).join("") + "</div>" +
      '<div class="cv2-note">Buttons run the command for you. You can also type your own text.</div>'
    );
    var embed = '<div class="dembed" style="--accent:#5865f2">' +
      '<div class="dembed-title">\u{1F9F0} Commands</div>' +
      '<div class="dembed-desc">' + esc(DATA.replies.helpIntro) + "</div>" + cmdListHtml() +
      '<div class="dembed-footer">' + esc(DATA.bot.name) + " \u00B7 local replies, no servers involved</div>" +
      "</div>";
    return [mkMsg("bot", intro), mkMsg("bot", embed)];
  };

  function cameoTrackerHtml() {
    var total = DATA.cameos.length, found = state.cameos.size;
    var blocks = DATA.cameos.map(function (c) {
      var on = state.cameos.has(c.id);
      return '<span class="cameo-block' + (on ? " on" : "") + '" title="' + (on ? esc(c.name) : "Not found yet") + '"></span>';
    }).join("");
    var foundLine = found
      ? DATA.cameos.filter(function (c) { return state.cameos.has(c.id); }).map(function (c) {
          return '<span class="tag tag-gold">' + c.emoji + " " + esc(c.name) + "</span>";
        }).join("")
      : '<span class="dim">No cameos found yet.</span>';
    return cv2("#f0b232",
      sec(
        '<div class="cv2-h2">Found ' + found + " of " + total + "</div>" +
        '<div class="cameo-bar" role="img" aria-label="' + found + " of " + total + ' cameos found">' + blocks + "</div>" +
        '<div class="tag-row">' + foundLine + "</div>"
      ) + cv2div() +
      sec('<div class="msg-text">' + md("**Need a clue?** Pick one below and I'll whisper it to you.") + "</div>") +
      '<div data-select="cameo-clues"></div>' +
      '<div class="cv2-note">Tip: hidden names also work as chat messages. Try the name of a project you suspect.</div>',
      "cv2-cameo-tracker"
    );
  }
  CHANNELS["cameo-hunt"] = function () {
    var intro = cv2("#f0b232",
      sec(
        '<div class="cv2-h1">\u2728 Cameo hunt</div>' +
        '<div class="msg-text">' + md("Some projects are not listed in `#projects`. They hide around this site as cameos \u2014 seven of them.\nClick odd things, try odd buttons, or type a hidden name in chat. Each one you find shows up here.") + "</div>",
        '<img class="cv2-thumb" src="' + IMG.star + '" alt="">'
      )
    );
    return [mkMsg("bot", intro), mkMsg("bot", cameoTrackerHtml(), { key: "cameo-tracker" })];
  };

  /* ---------- Minecraft / Ore UI channels ---------- */
  CHANNELS.addons = function () {
    var p = project("blurrys-java-pvp");
    var hero = '<div class="ore-hero">' +
      '<div class="ore-hero-banner" aria-hidden="true">' +
      ico("pickaxe", 44) + ico("diamond", 36) + ico("creeper", 48) + ico("grass", 36) + ico("sword", 44) +
      "</div>" +
      '<div class="ore-hero-ground" aria-hidden="true"></div>' +
      '<div class="ore-hero-text">' +
      PF.img("EAN'S BLOCKYARD", { scale: 3, color: "#ffffff" }) +
      '<div class="ore-hero-sub">Minecraft addons, servers and blocks</div>' +
      "</div></div>";

    var card = orePanel("BLURRY'S JAVA PVP",
      '<div class="ore-split">' +
      '<div class="ore-art-col">' +
      '<img class="ore-big-art" src="' + projectThumb(p) + '" alt="">' +
      '<div class="hearts" aria-hidden="true">' + ico("heart", 18) + ico("heart", 18) + ico("heart", 18) + "</div>" +
      "</div>" +
      '<div class="ore-text"><p>' + esc(p.description) + "</p>" + tagRow(p.tags, "tag-ore") + "</div>" +
      "</div>" +
      '<div class="ore-actions">' +
      oreBtn("Details", 'data-project="' + p.id + '"', "primary") +
      oreBtn("Patreon portal \u2192", 'data-goto="patreon"', "") +
      "</div>",
      {
        cls: "ore-project",
        right: '<button type="button" class="pix-btn" data-cameo="ygcshorts" aria-label="Play preview">' + ico("play", 30) + "</button>",
      }
    );

    var mining = orePanel("NOW MINING",
      '<div class="ore-text"><p>New addons and experiments are in the works. Check back later.</p></div>' +
      '<div class="ore-vein">' +
      ico("grass", 36) + ico("pickaxe", 40) +
      '<button type="button" class="pix-btn" data-cameo="proxichat" aria-label="A shiny block">' + ico("ore", 48) + "</button>" +
      ico("pickaxe", 40) + ico("grass", 36) +
      "</div>",
      { cls: "ore-mining" }
    );

    return [mkMsg("bot", hero), mkMsg("bot", card), mkMsg("bot", mining)];
  };

  CHANNELS["java-pvp"] = function () {
    var p = project("blurrys-java-pvp");
    var panel = orePanel("BLURRY'S JAVA PVP",
      '<div class="ore-split">' +
      '<img class="ore-big-art" src="' + projectThumb(p) + '" alt="">' +
      '<div class="ore-text"><p>' + esc(p.description) + "</p>" + tagRow(p.tags, "tag-ore") +
      '<p class="ore-note">' + esc(p.note) + "</p></div>" +
      "</div>" +
      '<div class="ore-actions">' +
      oreBtn("Open Patreon portal \u2192", 'data-goto="patreon"', "primary") +
      oreBtn("Details", 'data-project="' + p.id + '"', "") +
      "</div>",
      { cls: "ore-project", right: '<span class="ore-chip">JAVA EDITION</span>' }
    );
    return [mkMsg("bot", panel)];
  };

  CHANNELS.patreon = function () {
    var p = project("blurrys-java-pvp");
    var panel = orePanel("PATREON PORTAL",
      '<div class="ore-split">' +
      '<img class="ore-big-art" src="' + IMG.heartThumb + '" alt="">' +
      '<div class="ore-text"><p>Supporter portal for <strong>Blurry\'s Java PvP</strong>. Tiers, perks and updates will be listed here soon.</p>' +
      '<p class="ore-note">This showcase is static. No payments or external links happen here.</p></div>' +
      "</div>" +
      '<div class="ore-actions">' +
      oreBtn("\u2190 Back to addons", 'data-goto="addons"', "primary") +
      oreBtn("Project details", 'data-project="' + p.id + '"', "") +
      "</div>",
      { right: ico("heart", 22) }
    );
    return [mkMsg("bot", panel)];
  };

  CHANNELS.servers = function () {
    var p = project("eanhost");
    var panel = orePanel("SERVERS",
      '<div class="ore-split">' +
      '<div class="ore-art-col">' +
      '<img class="ore-big-art" src="' + IMG.serverOre + '" alt="">' +
      '<div class="rack-leds" aria-hidden="true"><i></i><i></i><i></i></div>' +
      "</div>" +
      '<div class="ore-text"><p>I run and build Minecraft servers and the panels behind them.</p>' +
      "<p>My hosting project, <strong>EanHost</strong>, is built on Pelican.</p></div>" +
      "</div>" +
      '<div class="ore-actions">' +
      oreBtn("EanHost details", 'data-project="' + p.id + '"', "primary") +
      oreBtn("#hosting in HQ", 'data-goto="hosting"', "") +
      "</div>" +
      '<div class="ore-moss-row">' +
      ico("grass", 36) +
      '<button type="button" class="pix-btn" data-cameo="mossandmolt" aria-label="An old mossy block">' + ico("moss", 48) + "</button>" +
      ico("ore", 36) +
      '<span class="ore-note">Old blocks never really leave.</span>' +
      "</div>",
      { right: '<span class="ore-chip">INFRASTRUCTURE</span>' }
    );
    return [mkMsg("bot", panel)];
  };

    return { CHANNELS: CHANNELS, projectListHtml: projectListHtml, cameoTrackerHtml: cameoTrackerHtml };
  };
})();
