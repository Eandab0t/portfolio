/* ============================================================
   Eandab0t portfolio - app core (vanilla JS, no dependencies)
   Part 1 of 2: helpers, message shells, cameos, commands.
   Part 2 lives in assets/js/app-ui.js and loads right after this file.
   ============================================================ */
"use strict";

  "use strict";

  var DATA = window.PORTFOLIO;
  var Pixel = window.Pixel;
  var PF = window.PixelFont;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- tiny markdown (Discord-like) ---------- */
  function mdInline(s) {
    var out = s;
    out = out.replace(/\|\|([\s\S]+?)\|\|/g, '<span class="spoiler" role="button" tabindex="0" title="Click to reveal">$1</span>');
    out = out.replace(/`([^`\n]+?)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/__([\s\S]+?)__/g, "<u>$1</u>");
    out = out.replace(/~~([\s\S]+?)~~/g, "<s>$1</s>");
    out = out.replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");
    out = out.replace(/(^|[\s(])_([^_\n]+?)_(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return out;
  }
  function md(text) {
    var lines = String(text == null ? "" : text).replace(/\r\n?/g, "\n").split("\n");
    var out = [], quote = [];
    function flushQuote() {
      if (quote.length) { out.push('<blockquote class="md-quote">' + quote.join("<br>") + "</blockquote>"); quote = []; }
    }
    lines.forEach(function (raw) {
      var line = esc(raw), m;
      if (/^&gt;\s?/.test(line)) { quote.push(mdInline(line.replace(/^&gt;\s?/, ""))); return; }
      flushQuote();
      if ((m = line.match(/^###\s+(.+)$/))) { out.push('<div class="md-h3">' + mdInline(m[1]) + "</div>"); return; }
      if ((m = line.match(/^##\s+(.+)$/))) { out.push('<div class="md-h2">' + mdInline(m[1]) + "</div>"); return; }
      if ((m = line.match(/^#\s+(.+)$/))) { out.push('<div class="md-h1">' + mdInline(m[1]) + "</div>"); return; }
      if ((m = line.match(/^[-*]\s+(.+)$/))) { out.push('<div class="md-li">' + mdInline(m[1]) + "</div>"); return; }
      if (line.trim() === "") { out.push('<div class="md-br"></div>'); return; }
      out.push('<div class="md-p">' + mdInline(line) + "</div>");
    });
    flushQuote();
    return out.join("");
  }

  /* ---------- small inline SVG icons ---------- */
  var SVG = {
    hash: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3 7 21M17 3l-2 18M4 8h17M3 16h17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    chevron: '<svg class="ico ico-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    members: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.8c2 .8 3.5 2.7 3.5 5.2"/></g></svg>',
    send: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l16-8L4 4l2.6 8L4 20z" fill="currentColor"/></svg>',
    smile: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4"/></g><circle cx="9" cy="9.6" r="1.2" fill="currentColor"/><circle cx="15" cy="9.6" r="1.2" fill="currentColor"/></svg>',
    plus: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    close: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    bot: '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M6.4 1h3.2l.5 2H12a2.2 2.2 0 0 1 2.2 2.2v7A2.2 2.2 0 0 1 12 14.4H4A2.2 2.2 0 0 1 1.8 12.2v-7A2.2 2.2 0 0 1 4 3h1.9l.5-2ZM4.6 7.6v2.2h2.2V7.6H4.6Zm4.6 0v2.2h2.2V7.6H9.2Z"/></svg>',
    mic: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></g></svg>',
    headphones: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.5" width="4" height="7" rx="1.6"/><rect x="17" y="13.5" width="4" height="7" rx="1.6"/></g></svg>',
    gear: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08A1.7 1.7 0 0 0 10.12 3V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51.88Z"/></g></svg>',
  };

  /* ---------- storage ---------- */
  var store = {
    get: function (key, fallback) {
      try { var v = localStorage.getItem("eandab0t." + key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set: function (key, val) {
      try { localStorage.setItem("eandab0t." + key, JSON.stringify(val)); } catch (e) { /* private mode */ }
    },
  };

  /* ---------- generated images ---------- */
  var IMG = {
    owner: "assets/img/owner.webp",
    bot: Pixel.avatar(DATA.bot.avatar.seed, DATA.bot.avatar.palette),
    guildOre: Pixel.thumb("creeper", ["#1f4a22", "#173a1a"]),
    get star() { return Pixel.thumb("star", ["#ffcf4a", "#b57a12"]); },
  };
  var iconCache = {};
  function ico(name, size) {
    var key = name + "|" + size;
    if (!iconCache[key]) {
      iconCache[key] = '<img class="pix-ico" src="' + Pixel.icon(name) + '" width="' + size + '" height="' + size + '" alt="" aria-hidden="true" draggable="false">';
    }
    return iconCache[key];
  }
  function projectThumb(p) { return p.img || ""; }

  /* ---------- state ---------- */
  var state = {
    guildId: "hq",
    channelId: "welcome",
    logs: {},
    inited: {},
    introCount: {},
    cameos: new Set(store.get("cameos", [])),
    oreHQ: !!store.get("ore", false),
    projectFilter: "all",
    replyIndex: 0,
    msgSeq: 0,
  };
  var pending = {}; // channelId -> number of pending bot replies
  var openSelect = null;

  function guildById(id) { return DATA.guilds.find(function (g) { return g.id === id; }); }
  function channelById(id) {
    for (var i = 0; i < DATA.guilds.length; i++) {
      var g = DATA.guilds[i];
      var c = g.channels.find(function (x) { return x.id === id; });
      if (c) return { guild: g, channel: c };
    }
    return null;
  }
  function project(id) { return DATA.projects.find(function (p) { return p.id === id; }); }
  function cameo(id) { return DATA.cameos.find(function (c) { return c.id === id; }); }
  var curGuild = function () { return guildById(state.guildId); };
  var curChannel = function () { return channelById(state.channelId).channel; };
  var themeOfChannel = function (channelId) { return channelById(channelId).guild.theme; };
  function isOre() { return curGuild().theme === "ore"; }
  function timeFmt() {
    var d = new Date();
    return "Today at " + d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  /* ---------- html building blocks ---------- */
  function cv2(accent, inner, cls) {
    return '<div class="cv2' + (cls ? " " + cls : "") + '" style="--accent:' + (accent || "#5865f2") + '">' + inner + "</div>";
  }
  function sec(textHtml, thumbHtml) {
    return '<div class="cv2-section"><div class="cv2-text">' + textHtml + "</div>" + (thumbHtml || "") + "</div>";
  }
  function cv2div() { return '<div class="cv2-divider" role="presentation"></div>'; }
  function actions(btns) { return '<div class="cv2-actions">' + btns.join("") + "</div>"; }
  function btn(label, attrs, style) {
    return '<button type="button" class="dbtn dbtn-' + (style || "secondary") + '" ' + (attrs || "") + ">" + label + "</button>";
  }
  function oreBtn(label, attrs, style) {
    return '<button type="button" class="ore-btn' + (style ? " ore-btn-" + style : "") + '" ' + (attrs || "") + ">" + label + "</button>";
  }
  function tagRow(tags, cls) {
    return '<div class="tag-row' + (cls ? " " + cls : "") + '">' + tags.map(function (t) {
      return '<span class="' + (cls === "tag-ore" ? "ore-tag" : "tag") + '">' + esc(t) + "</span>";
    }).join("") + "</div>";
  }
  function cmdListHtml() {
    return '<div class="cmd-list">' + DATA.commandsFor(curGuild()).map(function (c) {
      return '<div class="cmd-row"><code class="cmd-name">/' + esc(c.name) + (c.args ? " " + esc(c.args) : "") + '</code><span class="cmd-desc">' + esc(c.description) + "</span></div>";
    }).join("") + "</div>";
  }
  function orePanel(title, body, opts) {
    opts = opts || {};
    var color = opts.color || "#ffe08a";
    return '<div class="ore-panel' + (opts.cls ? " " + opts.cls : "") + '">' +
      '<div class="ore-panel-head">' + PF.img(title, { scale: opts.scale || 2, color: color }) + (opts.right || "") + "</div>" +
      body + "</div>";
  }

  /* ---------- message shells ---------- */
  function botAvatar(guild, size) {
    var cls = "avatar avatar-" + size;
    if (guild.initials && !guild.img) return '<span class="' + cls + ' avatar-initials">' + esc(guild.initials) + '</span>';
    return '<img class="' + cls + '" src="' + (guild.img || IMG.bot) + '" alt="">';
  }
  function messageShell(msg, guild) {
    var isUser = msg.kind === "user";
    if (guild.theme === "ore") {
      var label = isUser ? "YOU" : "EANBOT";
      return '<article class="ore-msg ' + (isUser ? "from-user" : "from-bot") + '" data-msg-id="' + msg.id + '">' +
        '<div class="ore-msg-head">' +
        (msg.ephemeral ? "" : '<img class="ore-msg-avatar" src="' + (isUser ? IMG.owner : IMG.bot) + '" alt="">') +
        PF.img(label, { scale: 1, color: isUser ? "#ffd24a" : "#8be36f" }) +
        (msg.ephemeral ? '<span class="ore-eph">ONLY YOU CAN SEE THIS</span>' : "") +
        '<span class="ore-msg-time">' + esc(msg.ts) + "</span></div>" +
        '<div class="ore-msg-body">' + msg.html + "</div></article>";
    }
    var name = isUser ? "Guest" : (guild.botName || DATA.bot.name);
    return '<article class="msg ' + (isUser ? "from-user" : "from-bot") + '" data-msg-id="' + msg.id + '" data-msg-author="' + esc(name) + '">' +
      (isUser ? '<span class="avatar avatar-40 avatar-initials">G</span>' : botAvatar(guild, 40)) +
      '<div class="msg-body"><div class="msg-head">' +
      '<span class="msg-author">' + esc(name) + "</span>" +
      (isUser ? "" : '<span class="bot-tag" title="Bot">' + SVG.bot + "BOT</span>") +
      '<span class="msg-time">' + esc(msg.ts) + "</span>" +
      (msg.ephemeral ? '<span class="eph-tag" title="Only visible on this page">Only you can see this</span>' : "") +
      '</div><div class="msg-content">' + msg.html + "</div></div>" +
      '<div class="msg-tools" role="group" aria-label="Message actions">' +
      '<button type="button" class="msg-tool" data-msg-act="react" title="Add reaction" aria-label="Add reaction"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.4 14c1 1.5 2.2 2.2 3.6 2.2s2.6-.7 3.6-2.2"/></g><circle cx="9.2" cy="9.8" r="1.1" fill="currentColor"/><circle cx="14.8" cy="9.8" r="1.1" fill="currentColor"/></svg></button>' +
      '<button type="button" class="msg-tool" data-msg-act="reply" title="Reply" aria-label="Reply"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5 4 10.5 10 16v-3.4c4.2 0 7.2 1.2 9 4.4-.6-4.8-3.4-8-9-8.6V5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>' +
      '<button type="button" class="msg-tool" data-msg-act="more" title="Copy text" aria-label="Copy message text"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></g></svg></button>' +
      "</div></article>";
  }

  /* Channel content (message builders) lives in assets/js/channels.js */
  var UI = window.createChannels({
    DATA: DATA, PF: PF, esc: esc, md: md, cv2: cv2, sec: sec, cv2div: cv2div, actions: actions,
    btn: btn, oreBtn: oreBtn, tagRow: tagRow, cmdListHtml: cmdListHtml, orePanel: orePanel,
    IMG: IMG, ico: ico, projectThumb: projectThumb, project: project, mkMsg: mkMsg, state: state,
  });
  var CHANNELS = UI.CHANNELS;
  var projectListHtml = UI.projectListHtml;
  var cameoTrackerHtml = UI.cameoTrackerHtml;

  /* ---------- message store ---------- */
  function mkMsg(kind, html, extra) {
    return Object.assign({ id: "m" + (++state.msgSeq), kind: kind, html: html, ts: timeFmt() }, extra || {});
  }
  function ensureChannel(channelId) {
    if (!state.inited[channelId]) {
      state.inited[channelId] = true;
      state.logs[channelId] = [];
      var builder = CHANNELS[channelId];
      if (builder) builder().forEach(function (m) { state.logs[channelId].push(m); });
      state.introCount[channelId] = state.logs[channelId].length;
    }
    return state.logs[channelId];
  }
  function scrollToBottom(smooth) {
    var wrap = $("#messages");
    if (!wrap) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { wrap.scrollTo({ top: wrap.scrollHeight, behavior: smooth && !reduce ? "smooth" : "auto" }); }
    catch (e) { wrap.scrollTop = wrap.scrollHeight; }
  }
  function pushMessage(channelId, msg) {
    var log = ensureChannel(channelId);
    var full = Object.assign({ id: "m" + (++state.msgSeq), ts: timeFmt() }, msg);
    log.push(full);
    // ponytail: retain the channel introduction and latest 200 interactions; add history pagination only if needed.
    var intro = state.introCount[channelId] || 0;
    var removed = log.length > intro + 200 ? log.splice(intro, 1)[0] : null;
    if (state.channelId === channelId) {
      var wrap = $("#messages");
      if (removed) { var old = $('[data-msg-id="' + removed.id + '"]', wrap); if (old) old.remove(); }
      wrap.insertAdjacentHTML("beforeend", messageShell(full, curGuild()));
      hydrateWidgets(wrap.lastElementChild);
      scrollToBottom(true);
    }
    return full;
  }
  function updateMessage(channelId, key, html) {
    var log = state.logs[channelId];
    if (!log) return;
    var msg = log.find(function (m) { return m.key === key; });
    if (!msg) return;
    msg.html = html;
    if (state.channelId === channelId) {
      closeAllSelects();
      var el = $('.messages [data-msg-id="' + msg.id + '"]');
      if (el) {
        var body = $(".msg-content", el) || $(".ore-msg-body", el);
        body.innerHTML = html;
        hydrateWidgets(body);
      }
    }
  }
  function renderMessages() {
    var wrap = $("#messages");
    var g = curGuild();
    var log = ensureChannel(state.channelId);
    closeAllSelects();
    var head = "";
    if (g.theme !== "ore") {
      var now = new Date();
      var label = now.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
      head = '<div class="date-sep" role="separator"><span>' + esc(label) + "</span></div>";
    }
    wrap.innerHTML = head + log.map(function (m) { return messageShell(m, g); }).join("");
    hydrateWidgets(wrap);
    if (g.theme === "ore") wrap.scrollTop = 0;
    else scrollToBottom(false);
  }

  /* ---------- typing indicator + replies ---------- */
  function updateTyping() {
    var t = $("#typing");
    var n = pending[state.channelId] || 0;
    if (!n) { t.hidden = true; t.innerHTML = ""; return; }
    if (isOre()) {
      t.innerHTML = '<div class="ore-typing">' + PF.img("EANBOT", { scale: 1, color: "#8be36f" }) +
        '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<span class="ore-msg-time">is typing\u2026</span></div>';
    } else {
      t.innerHTML = botAvatar(curGuild(), 24) + '<span class="typing-text"><strong>' +
        esc(curGuild().botName || DATA.bot.name) + '</strong> is typing<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span></span>';
    }
    t.hidden = false;
  }
  function reply(channelId, text, opts) {
    opts = opts || {};
    var theme = themeOfChannel(channelId);
    var html = opts.html;
    if (!html) {
      var body = md(text);
      html = theme === "ore"
        ? '<div class="ore-panel ore-reply"><div class="ore-text">' + body + "</div></div>"
        : '<div class="msg-text">' + body + "</div>";
    }
    var msg = { kind: "bot", html: html, ephemeral: !!opts.ephemeral };
    var delay = Math.max(900, opts.delay || 0) + Math.random() * 750;
    pending[channelId] = (pending[channelId] || 0) + 1;
    if (state.channelId === channelId) updateTyping();
    setTimeout(function () {
      pending[channelId] = Math.max(0, (pending[channelId] || 1) - 1);
      if (state.channelId === channelId) updateTyping();
      pushMessage(channelId, msg);
    }, delay);
  }

  /* ---------- bot command packs (assets/js/bots.js) ---------- */
  window.Bots = window.createBots({
    DATA: DATA, PF: PF, esc: esc, md: md, cv2: cv2, sec: sec, cv2div: cv2div, actions: actions,
    btn: btn, oreBtn: oreBtn, tagRow: tagRow, orePanel: orePanel, IMG: IMG, ico: ico,
    projectThumb: projectThumb, project: project, reply: reply, state: state, store: store,
    toast: toast, themeOfChannel: themeOfChannel, curChannel: curChannel,
  });

  /* ---------- cameos ---------- */
  function cameoCardHtml(c, first, theme) {
    var count = DATA.cameos.length;
    var media = c.media
      ? '<div class="cameo-shots">' + c.media.map(function (m) { return '<img src="' + m.src + '" alt="' + esc(m.alt) + '" loading="lazy">'; }).join("") + "</div>"
      : "";
    var extra = window.Bots ? Bots.cameoLinks(c, theme) : "";
    var items = c.items
      ? '<div class="tag-row' + (theme === "ore" ? " tag-ore" : "") + '">' + c.items.map(function (t) {
          return '<span class="' + (theme === "ore" ? "ore-tag" : "tag") + '">' + esc(t) + "</span>";
        }).join("") + "</div>"
      : "";
    var tags = tagRow(c.tags || [], theme === "ore" ? "tag-ore" : "");
    if (theme === "ore") {
      return '<div class="ore-panel ore-cameo-panel">' +
        '<div class="ore-panel-head">' + PF.img("CAMEO FOUND", { scale: 2, color: "#ffd24a" }) +
        '<span class="ore-chip">' + c.emoji + " " + esc(c.name) + "</span></div>" +
        '<div class="ore-split">' +
        '<div class="ore-text"><p><strong>' + esc(c.name) + "</strong></p><p>" + esc(c.tagline) + "</p><p>" + esc(c.description || "") + "</p>" + media + items + tags + extra + "</div>" +
        '<img class="ore-big-art' + (c.img ? " is-photo" : "") + '" src="' + projectThumb(c) + '" alt="">' +
        "</div>" +
        '<div class="ore-note">Cameo ' + state.cameos.size + " of " + count + " found \u00B7 <button type=\"button\" class=\"link-btn ore-link\" data-goto=\"cameo-hunt\">cameo-hunt</button></div>" +
        "</div>";
    }
    var heading = first ? "\u2728 Cameo found \u2014 " + esc(c.name) : c.emoji + " " + esc(c.name);
    return cv2("#f0b232",
      sec(
        '<div class="cv2-h1">' + heading + "</div>" +
        '<div class="proj-tag">' + esc(c.tagline) + "</div>" +
        '<div class="msg-text">' + esc(c.description || "") + "</div>" + media + items + tags + extra,
        '<img class="cv2-thumb' + (c.img ? " is-photo" : "") + '" src="' + projectThumb(c) + '" alt="">'
      ) + cv2div() +
      '<div class="cv2-note">' + (first ? "Added to your cameo collection." : "You already found this one.") +
      " " + state.cameos.size + " of " + count + ' found \u00B7 <button type="button" class="link-btn" data-goto="cameo-hunt">Open cameo hunt</button></div>',
      "cv2-cameo"
    );
  }
  function refreshTracker() {
    if (state.inited["cameo-hunt"]) updateMessage("cameo-hunt", "cameo-tracker", cameoTrackerHtml());
  }
  function unlockCameo(id) {
    if (state.cameos.has(id)) return false;
    state.cameos.add(id);
    store.set("cameos", Array.from(state.cameos));
    renderRail();
    renderCameoChip();
    renderMembers();
    refreshTracker();
    return true;
  }
  var toastTimer = null;
  function toast(text, kind) {
    var t = $("#toast");
    if (kind === "ore") {
      t.className = "toast mc-adv";
      t.innerHTML = '<span class="mc-adv-top">Advancement Made!</span><span class="mc-adv-name">' + esc(text) + "</span>";
    } else {
      t.className = "toast";
      t.textContent = text;
    }
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3000);
  }
  function handleSpotClick(el) {
    var id = el.dataset.cameo;
    var c = cameo(id);
    if (!c) return;
    var first = !state.cameos.has(id);
    hidePopovers();
    if (window.innerWidth < 1100) $("#app").classList.remove("members-open");
    if (first) {
      unlockCameo(id);
      el.classList.add("spot-found");
      toast("Cameo found: " + c.name + " (" + state.cameos.size + "/" + DATA.cameos.length + ")", curGuild().theme);
    }
    var chId = state.channelId, theme = curGuild().theme;
    reply(chId, null, { html: cameoCardHtml(c, first, theme), delay: first ? 380 : 240 });
  }
  function findCameoKeyword(text) {
    var t = text.toLowerCase().replace(/\s+/g, " ");
    for (var i = 0; i < DATA.cameos.length; i++) {
      var c = DATA.cameos[i];
      for (var j = 0; j < (c.keywords || []).length; j++) {
        if (t.indexOf(c.keywords[j]) !== -1) return c;
      }
    }
    return null;
  }
  function cameoClueOptions() {
    return DATA.cameos.map(function (c, i) {
      var found = state.cameos.has(c.id);
      return { value: c.id, title: found ? "\u2705 " + c.name : "Clue " + (i + 1), desc: found ? "Found \u2014 pick to view the card" : c.clue };
    });
  }
  function showCameoClue(id) {
    var c = cameo(id);
    if (!c) return;
    if (state.cameos.has(id)) {
      reply(state.channelId, null, { html: cameoCardHtml(c, false, curGuild().theme), ephemeral: true, delay: 300 });
    } else {
      reply(state.channelId, "\u{1F50D} **" + c.clue + "**", { ephemeral: true, delay: 300 });
    }
  }

  /* ---------- commands ---------- */
  function helpHtml(theme) {
    if (theme === "ore") {
      return orePanel("COMMANDS", '<div class="ore-text"><p>' + esc(DATA.replies.helpIntro) + "</p>" + cmdListHtml() + "</div>");
    }
    return '<div class="dembed" style="--accent:#5865f2">' +
      '<div class="dembed-title">\u{1F9F0} Commands</div>' +
      '<div class="dembed-desc">' + esc(DATA.replies.helpIntro) + "</div>" + cmdListHtml() +
      '<div class="dembed-footer">' + esc(DATA.bot.name) + " \u00B7 local replies, no servers involved</div>" +
      "</div>";
  }
  function profileActionsHtml() { return actions([btn("Open #projects", 'data-goto="projects"', "primary"), btn("Cameo hunt", 'data-goto="cameo-hunt"', "secondary")]); }

  function runCommand(cmd, args, channelId) {
    var ch = channelId || state.channelId;
    var theme = themeOfChannel(ch);
    var name = cmd.name;
    var chId = ch;

    if (!DATA.commandsFor(channelById(ch).guild).some(function (c) { return c.name === name; })) { reply(ch, "This command belongs to a different application. Choose its server in the rail."); return; }
    if (window.Bots && Bots.has(name)) { Bots.run(name, args, ch); return; }

    if (name === "help") { reply(chId, null, { html: helpHtml(theme) }); return; }

    if (name === "projects") {
      var lines = DATA.projects.map(function (p) { return "- **" + p.name + "** \u2014 " + p.tagline; }).join("\n");
      var html = theme === "ore"
        ? orePanel("PROJECTS", '<div class="ore-text">' + md(lines) + '</div><div class="ore-actions">' + oreBtn("Open addons", 'data-goto="addons"', "primary") + "</div>")
        : cv2("#5865f2", sec('<div class="cv2-h1">\u{1F9ED} Projects</div><div class="msg-text">' + md(lines) + "</div>") + cv2div() + profileActionsHtml());
      reply(chId, null, { html: html, ephemeral: true });
      return;
    }

    if (name === "about") {
      var aboutHtml = theme === "ore"
        ? orePanel("ABOUT", '<div class="ore-text"><p>' + esc(DATA.owner.aboutShort) + "</p><p><strong>" + esc(DATA.owner.languages) + "</strong></p></div>")
        : '<div class="dembed" style="--accent:#3ba55c">' +
          '<div class="dembed-author"><img src="' + IMG.owner + '" alt="">' + esc(DATA.owner.name) + "</div>" +
          '<div class="dembed-title">About me</div>' +
          '<div class="dembed-desc">' + esc(DATA.owner.aboutShort) + "</div>" +
          '<div class="dembed-fields">' +
          '<div class="dfield"><div class="dfield-name">Languages</div><div class="dfield-val">' + esc(DATA.owner.languages) + "</div></div>" +
          '<div class="dfield"><div class="dfield-name">Right now</div><div class="dfield-val">' + esc(DATA.owner.now) + "</div></div>" +
          "</div>" + actions([btn("Open #about", 'data-goto="about"', "secondary")]) + "</div>";
      reply(chId, null, { html: aboutHtml, ephemeral: true });
      return;
    }

    if (name === "minecraft") {
      reply(chId, "Taking you to the Minecraft corner\u2026 \u26CF\uFE0F", { delay: 220 });
      setTimeout(function () { go("addons"); }, 520);
      return;
    }

    if (name === "cameo") {
      var left = DATA.cameos.filter(function (c) { return !state.cameos.has(c.id); });
      if (!left.length) { reply(chId, "\u{1F3C6} You found every cameo! Nothing left to hide.", { ephemeral: true }); return; }
      var pick = left[Math.floor(Math.random() * left.length)];
      reply(chId, "\u{1F50D} **Cameo hint**\n" + pick.clue, { ephemeral: true });
      return;
    }

    if (name === "ping") {
      var t0 = performance.now();
      setTimeout(function () {
        var ms = Math.max(1, Math.round(performance.now() - t0));
        reply(chId, "\u{1F3D3} Pong! `" + ms + " ms` \u2014 local reply, no network hop.", { delay: 0 });
      }, 140);
      return;
    }

    if (name === "roll") {
      var sides = parseInt(args, 10);
      if (!isFinite(sides)) sides = 6;
      sides = Math.max(2, Math.min(1000, sides));
      var n = Math.floor(Math.random() * sides) + 1;
      reply(chId, "\u{1F3B2} You rolled a **" + n + "** (1\u2013" + sides + ").");
      return;
    }

    if (name === "8ball") {
      if (!args) { reply(chId, "\u{1F3B1} Ask me a question: `/8ball will it work?`"); return; }
      var answers = DATA.replies.eightball;
      reply(chId, "\u{1F3B1} **" + esc(args) + "**\n" + answers[Math.floor(Math.random() * answers.length)]);
      return;
    }

    if (name === "ore") {
      if (theme === "ore") { reply(chId, "This corner already lives in ore mode. Try `/ore` in Eandab0t HQ."); return; }
      state.oreHQ = !state.oreHQ;
      store.set("ore", state.oreHQ);
      renderHeader();
      reply(chId, state.oreHQ
        ? "Ore mode **on**. \u{1F9F1} Pixel textures are now in the walls of HQ. Type `/ore` again to switch back."
        : "Ore mode **off**. Back to clean Discord grey.");
      return;
    }

    if (name === "clear") {
      ensureChannel(chId);
      closeAllSelects();
      state.logs[chId] = [];
      state.introCount[chId] = 0;
      pending[chId] = 0;
      if (state.channelId === chId) { renderMessages(); updateTyping(); }
      reply(chId, "\u{1F9F9} Channel cleared.", { delay: 160, ephemeral: true });
      return;
    }

    reply(chId, "Unknown command. Try `/help`.");
  }

  function genericReply(text, channelId) {
    var theme = themeOfChannel(channelId);
    var pool = theme === "ore" ? DATA.replies.oreChat : DATA.replies.chat;
    var line = pool[state.replyIndex++ % pool.length];
    reply(channelId, line);
  }

  function handleUserText(text, channelId) {
    var t = String(text).trim();
    if (t.charAt(0) === "/") {
      var m = t.slice(1).match(/^(\S+)\s*([\s\S]*)$/);
      var name = m ? m[1].toLowerCase() : "";
      var args = m ? m[2].trim() : "";
      var cmd = DATA.commands.find(function (c) { return c.name === name; });
      if (cmd) { runCommand(cmd, args, channelId); return; }
      reply(channelId, "Unknown command `/" + esc(name) + "`. Try `/help`.");
      return;
    }
    var found = findCameoKeyword(t);
    if (found) {
      var first = !state.cameos.has(found.id);
      if (first) {
        unlockCameo(found.id);
        toast("Cameo found: " + found.name + " (" + state.cameos.size + "/" + DATA.cameos.length + ")", themeOfChannel(channelId));
        reply(channelId, null, { html: cameoCardHtml(found, true, themeOfChannel(channelId)), delay: 420 });
        return;
      }
    }
    if (channelById(channelId).guild.id === "hq" || themeOfChannel(channelId) === "ore") genericReply(t, channelId);
  }

  function sendMessage() {
    var input = $("#input");
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    autosize();
    hidePopovers();
    hideSlash();
    closeAllSelects();
    var ch = state.channelId;
    var html = curGuild().theme === "ore"
      ? '<div class="ore-panel ore-user-panel"><div class="ore-text">' + md(text) + "</div></div>"
      : '<div class="msg-text">' + md(text) + "</div>";
    pushMessage(ch, { kind: "user", html: html });
    if (window.Bots && state.guildId === "eanxp" && text.charAt(0) !== "/") Bots.onUserMessage(text, ch);
    handleUserText(text, ch);
  }

  function runQuick(name) {
    var cmd = DATA.commands.find(function (c) { return c.name === name; });
    if (!cmd) return;
    var ch = state.channelId;
    var html = curGuild().theme === "ore"
      ? '<div class="ore-panel ore-user-panel"><div class="ore-text"><code>/' + esc(cmd.name) + "</code></div></div>"
      : '<div class="msg-text"><code>/' + esc(cmd.name) + "</code></div>";
    pushMessage(ch, { kind: "user", html: html });
    runCommand(cmd, "", ch);
  }
