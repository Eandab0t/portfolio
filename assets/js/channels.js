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

  function channelLink(id, label, primary) {
    return '<a class="dbtn dbtn-' + (primary ? "primary" : "secondary") + '" href="#/hq/' + esc(id) + '" data-goto="' + esc(id) + '">' + esc(label) + '</a>';
  }
  function evidenceLinks(p) {
    return (p.links || []).map(function(l) {
      return '<a class="dbtn dbtn-secondary" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ↗</a>';
    });
  }
  function caseCard(p) {
    var info = DATA.owner.professional.cases[p.id];
    var sections = [["Problem",info.problem],["Technical approach",info.approach],["Evidence",info.evidence]];
    return cv2(p.accent,
      '<div class="portfolio-kicker">PROJECT CASE STUDY · ' + esc(info.stage) + '</div>' +
      sec('<h2 class="portfolio-title">' + esc(p.name) + '</h2><p class="portfolio-lead">' + esc(p.tagline) + '</p>' + tagRow(p.tags), p.img ? '<img class="cv2-thumb is-photo" width="80" height="80" src="' + esc(p.img) + '" alt="" decoding="async">' : "") +
      '<div class="portfolio-case">' + sections.map(function(s){return '<section><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></section>';}).join("") + '</div>' +
      (p.note ? '<p class="portfolio-note">' + esc(p.note) + '</p>' : '') +
      actions(evidenceLinks(p).concat((p.actions || []).map(function(a){return btn(esc(a.label),'data-goto="' + esc(a.channel) + '"',"primary");}),[btn("Project details",'data-project="' + p.id + '"',"secondary"),channelLink("welcome","Back to overview")]))
    ,"portfolio-card");
  }
  CHANNELS.welcome = function () {
    var owner = DATA.owner;
    var featured = owner.professional.selected.map(function(id){
      var p = project(id), info = owner.professional.cases[id], route = id === "eanhost" ? "hosting" : id;
      return '<a class="portfolio-tile" href="#/hq/' + route + '" data-goto="' + route + '">' +
        '<div class="portfolio-tile-head">' + (p.img ? '<img src="' + esc(p.img) + '" width="32" height="32" alt="" decoding="async">' : "") + '<strong>' + esc(p.name) + '</strong><span aria-hidden="true">↗</span></div>' +
        '<span class="portfolio-stage">' + esc(info.stage) + '</span><span class="portfolio-tile-desc">' + esc(p.tagline) + '</span></a>';
    }).join("");
    var hero = cv2("#5865f2",
      '<div class="portfolio-kicker">EANDAB0T / INDEPENDENT DEVELOPER</div>' +
      sec('<h2 class="portfolio-title">' + esc(owner.headline) + '</h2><p class="portfolio-lead">' + esc(owner.intro) + '</p>',
        '<img class="portfolio-avatar" width="72" height="72" src="' + IMG.owner + '" alt="" fetchpriority="high">') +
      actions([channelLink("skills","Skills & experience",true),channelLink("contact","Contact"),'<a class="dbtn dbtn-secondary" href="https://github.com/Eandab0t" target="_blank" rel="noopener noreferrer">GitHub ↗</a>']) +
      cv2div() +
      '<div class="portfolio-section-head"><h3>Selected work</h3><span>Project evidence &amp; status</span></div><div class="portfolio-grid">' + featured + '</div>' +
      actions([channelLink("projects","All projects"),channelLink("contributions","Contributions")]) +
      cv2div() + '<h3 class="portfolio-subtitle">Explore the interactive portfolio</h3><p class="portfolio-note">Switch servers on the left to try individual bot demos, or visit the separate Minecraft-themed Blockyard. All demonstrations run locally.</p>' +
      actions([channelLink("bot-playground","Bot servers"),btn("Minecraft corner",'data-goto="addons"',"secondary"),channelLink("cameo-hunt","Cameo hunt")]) +
      '<div data-select="welcome-jump"></div>'
    ,"portfolio-card portfolio-welcome");
    return [mkMsg("bot",hero)];
  };

  CHANNELS.skills = function () {
    var skills = DATA.owner.professional.skills.map(function(s){return '<section><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></section>';}).join("");
    return [mkMsg("bot",cv2("#5865f2",
      '<div class="portfolio-kicker">TECHNICAL PROFILE</div><h2 class="portfolio-title">Skills &amp; experience</h2><p class="portfolio-lead">Self-directed project work across software, infrastructure and research. Explore the cases for specific implementations, current status and limitations.</p>' +
      '<div class="portfolio-case">' + skills + '</div>' +
      '<h3 class="portfolio-subtitle">How I work</h3><p class="portfolio-note">Build a working baseline, test the behavior, measure before optimizing, document limitations and keep deployments reviewable.</p>' +
      actions([channelLink("fusion-studio","Software",true),channelLink("hosting","Infrastructure"),channelLink("pocketforge","Research"),channelLink("webtimize","Web tooling"),channelLink("contact","Contact")])
    ,"portfolio-card"))];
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
      '<div class="dfield"><div class="dfield-name">Contact</div><div class="dfield-val"><a href="mailto:' + esc(DATA.owner.email) + '">' + esc(DATA.owner.email) + '</a><br><a href="' + esc(DATA.owner.discordUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(DATA.owner.discordText) + "</a></div></div>" +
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
    var spoiler = '<div class="msg-text">' + md("> **Spoiler:** eight projects are hiding around this site. Want a hint? ||Something shiny is buried in the Minecraft corner.||") + "</div>";
    return [mkMsg("bot", embed), mkMsg("bot", list), mkMsg("bot", spoiler)];
  };

  CHANNELS.contact = function () {
    var row = '<div class="contact-grid">' +
      '<div class="contact-card"><div class="contact-label">Email</div><div class="contact-val">' + esc(DATA.owner.email) + '</div>' +
      '<a class="dbtn dbtn-primary" href="mailto:' + esc(DATA.owner.email) + '">Send email</a></div>' +
      '<div class="contact-card"><div class="contact-label">Discord</div><div class="contact-val">' + esc(DATA.owner.discordText) + '</div>' +
      '<a class="dbtn dbtn-primary" href="' + esc(DATA.owner.discordUrl) + '" target="_blank" rel="noopener noreferrer">Join the Discord</a></div>' +
      "</div>";
    var card = cv2("#3ba55c",
      sec(
        '<div class="cv2-h1">\u{1F4EC} Contact</div>' +
        '<div class="cv2-lead">Want to talk about a project, a bot or an addon? These are the two ways to reach me.</div>'
      ) + cv2div() + row +
      '<div class="cv2-note">The buttons open your mail app or Discord in a new tab. Nothing else leaves this page, and there is no form or backend.</div>'
    );
    var extra = '<div class="dembed" style="--accent:#3ba55c">' +
      '<div class="dembed-author"><img src="' + IMG.owner + '" alt="">' + esc(DATA.owner.name) + "</div>" +
      '<div class="dembed-title">Reach ' + esc(DATA.owner.name) + "</div>" +
      '<div class="dembed-fields">' +
      '<div class="dfield"><div class="dfield-name">Email</div><div class="dfield-val"><a href="mailto:' + esc(DATA.owner.email) + '">' + esc(DATA.owner.email) + "</a></div></div>" +
      '<div class="dfield"><div class="dfield-name">Discord</div><div class="dfield-val"><a href="' + esc(DATA.owner.discordUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(DATA.owner.discordText) + "</a></div></div>" +
      "</div>" +
      '<div class="dembed-footer">Email and Discord only \u00B7 no contact forms</div>' +
      "</div>";
    var socials = DATA.owner.socials || [];
    var socialCard = socials.length ? cv2("#5865f2",
      sec(
        '<div class="cv2-h1">\u{1F310} Find me around</div>' +
        '<div class="cv2-lead">Every public profile in one place. All open in a new tab.</div>'
      ) + cv2div() +
      '<div class="social-grid">' + socials.map(function (s) {
        return '<a class="social-chip" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer"><span class="social-label">' + esc(s.label) + '</span><span class="social-handle">' + esc(s.handle) + " \u2197</span></a>";
      }).join("") + "</div>" +
      '<div class="cv2-note">Profiles listed on my CurseForge and GitHub pages. Your browser only opens a tab when you click.</div>'
    ) : "";
    return socialCard ? [mkMsg("bot", card), mkMsg("bot", extra), mkMsg("bot", socialCard)] : [mkMsg("bot", card), mkMsg("bot", extra)];
  };

  function projectCardHtml(p) {
    return sec(
      '<div class="proj-name">' + esc(p.name) + "</div>" +
      '<div class="proj-tag">' + esc(p.tagline) + "</div>" +
      tagRow(p.tags),
      p.img ? '<img class="cv2-thumb is-photo" width="80" height="80" src="' + projectThumb(p) + '" alt="" loading="lazy" decoding="async">' : ""
    ) + actions([btn("Details", 'data-project="' + p.id + '"', "secondary")]);
  }
  function projectListHtml() {
    var list = state.projectFilter === "all" ? DATA.projects : DATA.projects.filter(function (p) { return p.category === state.projectFilter; });
    var inner = list.map(function (p, i) { return (i ? cv2div() : "") + projectCardHtml(p); }).join("");
    if (!list.length) inner = '<div class="dim">No projects in this category yet.</div>';
    var also = (DATA.moreRepos && DATA.moreRepos.length && state.projectFilter === "all")
      ? cv2div() +
        '<div class="cv2-h2">Also public on GitHub</div>' +
        '<div class="also-links">' + DATA.moreRepos.map(function (r) {
          return '<a class="also-link" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(r.name) + ' \u2197</strong><span>' + esc(r.note) + "</span></a>";
        }).join("") + "</div>"
      : "";
    var contributed = (DATA.contributedRepos && DATA.contributedRepos.length && state.projectFilter === "all")
      ? cv2div() +
        '<div class="cv2-h2">Contributed &amp; forked</div>' +
        '<div class="also-links">' + DATA.contributedRepos.map(function (r) {
          return '<a class="also-link" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(r.name) + ' \u2197</strong><span>' + esc(r.note) + "</span></a>";
        }).join("") + "</div>"
      : "";
    return cv2("#5865f2",
      inner + also + contributed + cv2div() +
      '<div class="cv2-note">More projects are hidden around this site. Open <button type="button" class="link-btn" data-goto="cameo-hunt">#cameo-hunt</button> to start looking.</div>',
      "cv2-list"
    );
  }
  CHANNELS.projects = function () {
    var head = cv2("#5865f2",
      sec('<div class="cv2-h1">\u{1F9ED} Projects</div><div class="msg-text">' + md("Main work, with Discord bots first. Use the menu to filter by category, then press **Details** on a card.") + "</div>") +
      '<div data-select="project-filter"></div>'
    );
    return [mkMsg("bot", head), mkMsg("bot", projectListHtml(), { key: "project-list" })];
  };

  CHANNELS.hosting = function () {
    var p = project("eanhost");
    var liveUrl = (DATA.owner && DATA.owner.eanhostUrl) || "https://eanhost.dpdns.org";
    var embed = '<div class="dembed" style="--accent:' + p.accent + '">' +
      '<div class="dembed-author"><img src="' + projectThumb(p) + '" alt="">' + esc(p.name) + "</div>" +
      '<div class="dembed-title">' + esc(p.tagline) + "</div>" +
      '<div class="dembed-desc">' + esc(p.description) + "</div>" +
      '<div class="dembed-fields">' +
      '<div class="dfield"><div class="dfield-name">Status</div><div class="dfield-val"><strong>Hosting project</strong> \u00B7 availability unverified</div></div>' +
      '<div class="dfield"><div class="dfield-name">Sign in</div><div class="dfield-val"><a href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">eanhost.dpdns.org</a></div></div>' +
      '<div class="dfield"><div class="dfield-name">Built on</div><div class="dfield-val">Pelican</div></div>' +
      '<div class="dfield"><div class="dfield-name">Public repo</div><div class="dfield-val">EanHost-Android \u00B7 MIT</div></div>' +
      "</div>" + tagRow(p.tags) +
      actions([
        '<a class="dbtn dbtn-primary" href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">Open EanHost \u2197</a>',
        btn("Project details", 'data-project="' + p.id + '"', "secondary"),
        '<a class="dbtn dbtn-secondary" href="https://github.com/Eandab0t/EanHost-Android" target="_blank" rel="noopener noreferrer">EanHost-Android \u2197</a>',
      ]) +
      "</div>";
    var panel = '<div class="eh-panel" role="img" aria-label="Preview of the EanHost sign-in page">' +
      '<div class="eh-top"><img src="assets/img/eanhost-64.webp" alt="" width="22" height="22"><span>EanHost</span><span class="eh-live"><i></i>Preview</span></div>' +
      '<div class="eh-title">Sign in</div>' +
      '<div class="eh-sub">or <span class="eh-link">sign up for an account</span></div>' +
      '<div class="eh-field"><span>Login *</span><div class="eh-input"></div></div>' +
      '<div class="eh-field"><span>Password *</span><div class="eh-input"></div></div>' +
      '<div class="eh-row"><span class="eh-box"></span>Remember me<span class="eh-forgot">Forgot password?</span></div>' +
      '<div class="eh-btn">Sign in</div>' +
      '<div class="eh-foot">\u00A9 2026 EanHost \u00B7 Powered by Pelican</div>' +
      "</div>";
    var liveCard = cv2("#3b82f6",
      '<div class="cv2-section eh-sec"><div class="cv2-text">' +
      '<div class="cv2-h1">\u{1F7E2} EanHost sign-in preview</div>' +
      '<div class="cv2-lead">A real hosting service at <a href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">eanhost.dpdns.org</a>. Current availability has not been checked.</div>' +
      '<div class="msg-text">' + md("The sign-in card on the right is an illustrative local preview \u2014 the real one opens in a new tab.") + "</div>" +
      "</div>" + panel + "</div>" +
      actions([
        '<a class="dbtn dbtn-primary" href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">Open EanHost \u2197</a>',
        btn("Project details", 'data-project="' + p.id + '"', "secondary"),
      ]) +
      '<div class="reactions" role="group" aria-label="Reactions">' +
      [["\u{1F525}", 4], ["\u{1F7E2}", 3], ["\u{1F5C4}\uFE0F", 2]].map(function (r) {
        return '<button type="button" class="react" data-action="react" data-emoji="' + r[0] + '" aria-pressed="false"><span class="react-e">' + r[0] + '</span><span class="react-c">' + r[1] + "</span></button>";
      }).join("") + "</div>"
    );
    return [mkMsg("bot", embed), mkMsg("bot", liveCard)];
  };

  CHANNELS["bot-playground"] = function () {
    var intro = cv2("#5865f2",
      sec(
        '<div class="cv2-h1">\u{1F916} Bot playground</div>' +
        '<div class="msg-text">' + md(DATA.replies.playgroundIntro) + "</div>",
        '<img class="cv2-thumb" src="' + IMG.bot + '" alt="">'
      ) + cv2div() +
      '<div class="cmd-quick">' + ["help", "projects", "about", "ping"].map(function (n) {
        return btn("/" + n, 'data-quickcmd="' + n + '"', n === "help" ? "primary" : "secondary");
      }).join("") + "</div>" +
      '<div class="cv2-note">Buttons run the command for you. You can also type your own text.</div>'
    );
    var embed = '<div class="dembed" style="--accent:#5865f2">' +
      '<div class="dembed-title">\u{1F9F0} Commands</div>' +
      '<div class="dembed-desc">' + esc(DATA.replies.helpIntro) + "</div>" + cmdListHtml() +
      '<div class="dembed-footer">' + esc(DATA.bot.name) + " \u00B7 local replies, no servers involved</div>" +
      "</div>";
    return [mkMsg("bot", intro), mkMsg("bot", cv2("#5865f2", sec("<strong>Application servers</strong>") + actions(DATA.guilds.filter(function (g) { return g.botName; }).map(function (g) { return btn(esc(g.name), 'data-goto="' + g.home + '"', "secondary"); })))), mkMsg("bot", embed)];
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
        '<div class="msg-text">' + md("Some projects are not listed in `#projects`. They hide around this site as cameos \u2014 eight of them.\nClick odd things, try odd buttons, or type a hidden name in chat. Each one you find shows up here.") + "</div>",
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
      ico("pickaxe", 44) + ico("diamond", 36) + ico("creeper", 48) + ico("grass", 36) +
      '<button type="button" class="pix-btn" data-cameo="swordpacks" aria-label="A sharp sword">' + ico("sword", 44) + "</button>" +
      '<span class="mc-cloud mc-cloud-1"></span><span class="mc-cloud mc-cloud-2"></span>' +
      '<span class="mc-block mc-block-grass"></span><span class="mc-block mc-block-ore"></span>' +
      "</div>" +
      '<div class="ore-hero-ground" aria-hidden="true"></div>' +
      '<div class="ore-hero-text">' +
      PF.img("EAN'S BLOCKYARD", { scale: 3, color: "#ffffff" }) +
      '<div class="ore-hero-sub">Minecraft addons, servers and blocks</div>' +
      "</div></div>";

    var card = orePanel("BLURRY'S JAVA PVP",
      '<div class="ore-split">' +
      '<div class="ore-art-col">' +
      '<img class="ore-big-art' + (p.img ? " is-photo" : "") + '" src="' + projectThumb(p) + '" alt="">' +
      '<div class="hearts" aria-hidden="true">' + ico("heart", 18) + ico("heart", 18) + ico("heart", 18) + "</div>" +
      "</div>" +
      '<div class="ore-text"><p>' + esc(p.tagline) + " " + esc(p.description) + "</p>" + tagRow(p.tags, "tag-ore") + "</div>" +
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
      '<div class="ore-text"><p>New addons and experiments are in the works. Check back later. Explore the ProxiChat demo in <button type="button" class="link-btn ore-link" data-goto="proxi-addon">ProxiChat</button>.</p></div>' +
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
      '<img class="ore-big-art' + (p.img ? " is-photo" : "") + '" src="' + projectThumb(p) + '" alt="">' +
      '<div class="ore-text"><p>' + esc(p.tagline) + " " + esc(p.description) + "</p>" + tagRow(p.tags, "tag-ore") +
      '<p class="ore-note">Example preview: 2.1.0-pre3. The Verify Bot links your Minecraft account; the portal handles preview downloads.</p></div>' +
      "</div>" +
      '<div class="ore-actions">' +
      oreBtn("Open Patreon portal \u2192", 'data-goto="patreon"', "primary") +
      oreBtn("Verify Bot server", 'data-goto="verify-updates"', "") +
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
      '<img class="ore-big-art is-photo" src="assets/img/blurry.webp" alt="Blurry\'s Java PvP logo">' +
      '<div class="ore-text"><p><strong>Blurry\'s Java PvP Patreon Access Portal.</strong> Connect your Patreon account, link one Minecraft Bedrock account and download previews of Blurry\'s Java PvP.</p>' +
      '<p class="ore-note">Example preview: <strong>Blurry\'s Java PvP 2.1.0-pre3</strong> \u2014 \u201CFixes from the Pre-Release 2 reports.\u201D</p></div>' +
      "</div>" +
      '<div class="ore-actions">' +
      oreBtn("Release notes", 'data-bot="rel-notes"', "primary") +
      oreBtn("Link flow", 'data-bot="rel-flow"', "") +
      oreBtn("\u2190 Back to addons", 'data-goto="addons"', "") +
      oreBtn("Project details", 'data-project="' + p.id + '"', "") +
      "</div>" +
      '<div class="ore-note bot-panel-foot">Local showcase: no payments, sign-ins or downloads happen here.</div>',
      { right: ico("heart", 22) }
    );
    return [mkMsg("bot", panel)];
  };

  CHANNELS.servers = function () {
    var p = project("eanhost");
    var liveUrl = (DATA.owner && DATA.owner.eanhostUrl) || "https://eanhost.dpdns.org";
    var panel = orePanel("SERVERS",
      '<div class="ore-split">' +
      '<div class="ore-art-col">' +
      '<img class="ore-big-art' + (p.img ? " is-photo" : "") + '" src="' + projectThumb(p) + '" alt="">' +
      '<div class="rack-leds" aria-hidden="true"><i></i><i></i><i></i></div>' +
      "</div>" +
      '<div class="ore-text"><p>I run and build Minecraft servers and the panels behind them.</p>' +
      '<p>My hosting service, <strong>EanHost</strong>, has a project link at <a class="ore-link" href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">eanhost.dpdns.org</a> . It is built on Pelican. <strong>EanHost-Android</strong> turns old Android tablets into a supervised fleet over adb.</p></div>' +
      "</div>" +
      '<div class="ore-actions">' +
      '<a class="ore-btn ore-btn-primary" href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">Open EanHost \u2197</a>' +
      oreBtn("EanHost details", 'data-project="' + p.id + '"', "") +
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

    var originalHosting = CHANNELS.hosting;
    DATA.guilds.forEach(function (g) {
      g.channels.forEach(function (c) {
        if (c.demo) CHANNELS[c.id] = function () {
          var controls = (c.commands || []).map(function (n) { return btn("/" + n, 'data-quickcmd="' + n + '"', "secondary"); });
          if (c.voice) controls.push(btn("Open voice room preview", 'data-bot="pxc-room"', "primary"), btn("Distance simulator", 'data-bot="pxc-demo"', "secondary"));
          return [mkMsg("bot", cv2("#5865f2", sec('<div class="cv2-h1">' + esc(g.name) + '</div><div class="msg-text">' + esc(c.topic) + '</div>') + (controls.length ? actions(controls) : "") + '<div class="cv2-note">Local sandbox · no real accounts, voice connection or deployments.</div>'))];
        };
        if (c.project && DATA.owner.professional.cases[c.project]) CHANNELS[c.id] = function () {
          var cards = [mkMsg("bot",caseCard(project(c.project)))];
          return c.id === "hosting" ? cards.concat(originalHosting()) : cards;
        };
        else if (c.project && !CHANNELS[c.id]) CHANNELS[c.id] = function () {
          var p = project(c.project);
          return [mkMsg("bot", cv2(p.accent, projectCardHtml(p) + cv2div() + sec('<div class="msg-text">' + esc(p.description) + '</div>') + actions((p.actions || []).map(function (a) { return btn(esc(a.label), 'data-goto="' + esc(a.channel) + '"', "primary"); }).concat((p.links || []).map(function (l) { return '<a class="dbtn dbtn-secondary" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + '</a>'; })))))];
        };
      });
    });
    return { CHANNELS: CHANNELS, projectListHtml: projectListHtml, cameoTrackerHtml: cameoTrackerHtml };
  };
})();
