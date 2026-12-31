/* ============================================================
   Eandab0t portfolio - app core, part 2 of 2:
   select menus, modal, shell rendering, routing, composer, events, boot.
   ============================================================ */
"use strict";

  /* ---------- custom select menu ---------- */
  function closeAllSelects() {
    if (openSelect) { openSelect.close(); openSelect = null; }
  }
  function mountSelect(host, cfg) {
    var value = cfg.value == null ? null : cfg.value;
    var wrap = document.createElement("div");
    wrap.className = "dselect";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dselect-btn";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    var menu = document.createElement("div");
    menu.className = "dselect-menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;
    var isOpen = false;
    var api = {};

    function optionById(v) { return cfg.options.find(function (o) { return o.value === v; }); }
    function renderButton() {
      var o = value != null ? optionById(value) : null;
      btn.innerHTML = '<span class="dselect-value' + (o ? "" : " placeholder") + '">' + esc(o ? o.title : (cfg.placeholder || "Select\u2026")) + "</span>" + SVG.chevron;
    }
    function close() {
      isOpen = false;
      menu.hidden = true;
      wrap.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      if (openSelect === api) openSelect = null;
    }
    function open() {
      closeAllSelects();
      menu.innerHTML = cfg.options.map(function (o) {
        var sel = o.value === value;
        return '<button type="button" class="dselect-opt' + (sel ? " sel" : "") + '" role="option" aria-selected="' + sel + '" data-value="' + esc(o.value) + '">' +
          '<span class="opt-check">' + (sel ? SVG.check : "") + "</span>" +
          '<span class="opt-text"><span class="dselect-opt-title">' + esc(o.title) + "</span>" +
          (o.desc ? '<span class="dselect-opt-desc">' + esc(o.desc) + "</span>" : "") + "</span></button>";
      }).join("");
      var r = btn.getBoundingClientRect();
      var width = Math.max(r.width, 250);
      width = Math.min(width, window.innerWidth - 16);
      var left = Math.max(8, Math.min(r.left, window.innerWidth - width - 8));
      menu.style.width = width + "px";
      menu.style.left = left + "px";
      menu.style.maxHeight = "none";
      menu.style.top = "0px";
      menu.hidden = false;
      var natural = Math.min(menu.scrollHeight, 300);
      var below = window.innerHeight - r.bottom - 12;
      var above = r.top - 12;
      if (below >= Math.min(natural, 150) || below >= above) {
        menu.style.maxHeight = Math.max(110, Math.min(300, below)) + "px";
        menu.style.top = (r.bottom + 4) + "px";
      } else {
        var h = Math.max(110, Math.min(300, above));
        menu.style.maxHeight = h + "px";
        menu.style.top = Math.max(8, r.top - Math.min(menu.scrollHeight, h) - 4) + "px";
      }
      isOpen = true;
      openSelect = api;
      wrap.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      var first = menu.querySelector('[aria-selected="true"]') || menu.firstElementChild;
      if (first) first.focus();
    }

    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!isOpen) open(); } });
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (isOpen) close(); else open();
    });
    menu.addEventListener("keydown", function (e) {
      var options = Array.from(menu.querySelectorAll(".dselect-opt"));
      var index = options.indexOf(document.activeElement);
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); btn.focus(); }
      else if (["ArrowDown","ArrowUp","Home","End"].includes(e.key) && options.length) {
        e.preventDefault();
        var next = e.key === "Home" ? 0 : e.key === "End" ? options.length-1 : (index + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
        options[next].focus();
      } else if (e.key === "Tab") { close(); btn.focus(); }
    });
    menu.addEventListener("click", function (e) {
      e.stopPropagation();
      var opt = e.target.closest(".dselect-opt");
      if (!opt) return;
      var v = opt.dataset.value;
      value = v;
      renderButton();
      close();
      btn.focus();
      if (cfg.onChange) cfg.onChange(v);
    });
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    host.replaceChildren(wrap);
    api.close = close;
    api.reset = function () { value = cfg.value == null ? null : cfg.value; renderButton(); };
    host._reset = api.reset;
    renderButton();
  }
  function hydrateWidgets(root) {
    $$("[data-select]", root).forEach(function (host) {
      if (host.dataset.mounted) return;
      host.dataset.mounted = "1";
      var name = host.dataset.select;
      if (name === "welcome-jump") {
        mountSelect(host, {
          options: DATA.welcomeJumps.map(function (j) { return { value: j.value, title: j.emoji + "  " + j.label, desc: j.description }; }),
          placeholder: "Choose a destination\u2026",
          onChange: function (v) { if (v) go(v); },
        });
      } else if (name === "project-filter") {
        mountSelect(host, {
          options: DATA.categories.map(function (c) { return { value: c.id, title: c.emoji + "  " + c.label }; }),
          value: state.projectFilter,
          onChange: function (v) { state.projectFilter = v; updateMessage("projects", "project-list", projectListHtml()); },
        });
      } else if (name === "cameo-clues") {
        mountSelect(host, {
          options: cameoClueOptions(),
          placeholder: "Choose a clue\u2026",
          onChange: function (v) {
            if (!v) return;
            showCameoClue(v);
            if (host._reset) host._reset();
          },
        });
      }
    });
  }

  /* ---------- modal ---------- */
  var lastFocus = null;
  function closeModal() {
    var layer = $("#modalLayer");
    if (layer.hidden) return;
    layer.classList.remove("open");
    layer.hidden = true;
    layer.innerHTML = "";
    $("#app").inert = false;
    if (lastFocus && lastFocus.isConnected && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* ignore */ } }
    lastFocus = null;
  }
  function activateModal(layer) {
    if (!lastFocus) lastFocus = document.activeElement;
    $("#app").inert = true;
    layer.hidden = false;
    layer.classList.add("open");
  }
  function openProjectModal(id) {
    var p = project(id);
    if (!p) return;
    var ore = isOre();
    var layer = $("#modalLayer");
    var tags = tagRow(p.tags, ore ? "tag-ore" : "");
    var footBtns = [];
    (p.actions || []).forEach(function (a) {
      footBtns.push(btn(esc(a.label), 'data-modal-goto="' + esc(a.channel) + '"', a.style || "secondary"));
    });
    (p.links || []).forEach(function (l) {
      footBtns.push('<a class="dbtn dbtn-secondary" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + " \u2197</a>");
    });
    footBtns.push(btn("Close", "data-close-modal", "primary"));
    var head = ore
      ? '<h2 id="modalTitle" class="modal-title">' + PF.img(p.name, { scale: 2, color: "#ffe08a" }) + '</h2>'
      : '<h2 class="modal-title" id="modalTitle">' + esc(p.name) + "</h2>";
    layer.innerHTML = '<div class="modal' + (ore ? " ore-modal" : "") + '" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
      '<div class="modal-head">' + head + '<button type="button" class="modal-x" data-close-modal aria-label="Close">' + SVG.close + "</button></div>" +
      '<div class="modal-body">' +
      '<div class="modal-project-head">' +
      (p.img ? '<img class="modal-thumb is-photo" src="' + projectThumb(p) + '" alt="" decoding="async">' : "") +
      '<div><div class="modal-tagline">' + esc(p.tagline) + '</div><div class="modal-meta">' + esc(p.categoryLabel) + "</div></div>" +
      "</div>" +
      "<p>" + esc(p.description) + "</p>" +
      (p.shot ? '<img class="modal-shot" src="' + p.shot + '" alt="' + esc(p.name) + ' preview" loading="lazy">' : "") +
      (p.facts && p.facts.length ? '<div class="dembed-fields modal-facts">' + p.facts.map(function (f) {
        return '<div class="dfield"><div class="dfield-name">' + esc(f[0]) + '</div><div class="dfield-val">' + esc(f[1]) + "</div></div>";
      }).join("") + "</div>" : "") +
      tags +
      '<p class="modal-note">' + esc(p.note || "More details are coming soon.") + "</p>" +
      "</div>" +
      '<div class="modal-foot">' + footBtns.join("") + "</div>" +
      "</div>";
    activateModal(layer);
    setTimeout(function () { var b = $(".modal-x", layer); if (b) b.focus(); }, 30);
  }

  /* ---------- shell rendering ---------- */
  function renderRail() {
    var found = state.cameos.size, total = DATA.cameos.length;
    var html = DATA.guilds.map(function (g) {
      var active = g.id === state.guildId;
      var icon = g.img || (g.icon === "creeper" ? IMG.guildOre : g.initials ? "" : IMG.owner);
      return '<a href="#/' + g.id + '/' + (g.lastChannel || g.home) + '" class="rail-btn' + (active ? " active" : "") + '" data-guild="' + g.id + '" aria-label="' + esc(g.name) + '" title="' + esc(g.name) + '"' + (active ? ' aria-current="true"' : "") + ">" + (icon ? '<img src="' + icon + '" alt="">' : '<span class="rail-initials">' + esc(g.initials) + "</span>") + "</a>";
    }).join("");
    html += '<span class="rail-sep" aria-hidden="true"></span>';
    html += '<button type="button" class="rail-btn rail-hunt' + (state.channelId === "cameo-hunt" ? " active" : "") + (found >= total ? " complete" : "") +
      '" data-goto="cameo-hunt" aria-label="Cameo hunt" title="Cameo hunt"><img src="' + Pixel.icon("star") + '" alt=""><span class="rail-badge">' + found + "/" + total + "</span></button>";
    $("#rail").innerHTML = html;
  }

  function renderSidebar() {
    var g = curGuild();
    var head = $("#sidebarHead");
    if (g.theme === "ore") {
      head.innerHTML = PF.img(g.short || g.name, { scale: 2, color: "#ffe08a" });
    } else {
      head.innerHTML = '<span class="side-name">' + esc(g.name) + '</span><img class="side-mark" src="' + Pixel.icon("star") + '" width="16" height="16" alt="">';
    }
    var groups = [];
    g.channels.forEach(function (c) {
      var grp = groups.find(function (x) { return x.name === c.group; });
      if (!grp) { grp = { name: c.group, items: [] }; groups.push(grp); }
      grp.items.push(c);
    });
    $("#channelList").innerHTML = groups.map(function (grp) {
      return '<div class="ch-group"><div class="ch-label">' + esc(grp.name) + "</div>" +
        grp.items.map(function (c) {
          var active = c.id === state.channelId;
          var mark = c.voice ? '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>' : g.theme === "ore" && c.icon ? ico(c.icon, 18) : SVG.hash;
          return '<a href="#/' + g.id + '/' + c.id + '" class="ch' + (active ? " active" : "") + '" data-goto="' + c.id + '"' + (active ? ' aria-current="page"' : "") + ">" + mark + '<span class="ch-name">' + esc(c.name) + "</span></a>";
        }).join("") + "</div>";
    }).join("");
  }

  function renderCameoChip() {
    var el = $("#cameoChip");
    if (!el) return;
    var found = state.cameos.size, total = DATA.cameos.length;
    el.innerHTML = ico("star", 16) + '<span class="chip-text">Cameos</span><span class="chip-count">' + found + "/" + total + "</span>";
    el.setAttribute("aria-label", "Cameo hunt: " + found + " of " + total + " found");
    el.classList.toggle("complete", found >= total);
  }

  function renderHeader() {
    var g = curGuild(), c = curChannel();
    var app = $("#app");
    if (g.theme === "ore") prepareOreTextures();
    app.dataset.theme = g.theme;
    app.classList.remove("ore-hq");
    var titleEl = $("#hdrTitle"), hashEl = $("#hdrHash");
    if (g.theme === "ore") {
      hashEl.hidden = true;
      titleEl.innerHTML = PF.img("# " + c.name, { scale: 2, color: "#ffffff" });
    } else {
      hashEl.hidden = false;
      titleEl.textContent = c.name;
    }
    $("#hdrTopic").textContent = c.topic || "";
    $("#input").placeholder = "Message #" + c.name;
    document.title = "#" + c.name + " \u00B7 " + g.name + " \u00B7 " + DATA.owner.name;
    renderCameoChip();
    renderMcHud();
  }

  function renderMembers() {
    var fusionFound = state.cameos.has("fusionstudio");
    $("#members").innerHTML =
      '<div class="mem-group"><span>Owner</span><span class="mem-count">1</span></div>' +
      '<button type="button" class="member" data-cameo="fusionstudio" aria-label="' + esc(DATA.owner.name) + ' \u2014 ' + (fusionFound ? "online" : "idle") + '">' +
      '<span class="mem-avatar"><img class="avatar avatar-32" src="' + IMG.owner + '" alt=""><span class="status-dot ' + (fusionFound ? "online" : "idle") + '"></span></span>' +
      '<span class="mem-info"><span class="mem-name owner">' + esc(DATA.owner.name) + '</span><span class="mem-sub">' + esc(DATA.owner.status) + "</span></span>" +
      "</button>" +
      '<div class="mem-group"><span>Bots</span><span class="mem-count">1</span></div>' +
      '<div class="member member-static">' +
      '<span class="mem-avatar">' + botAvatar(curGuild(), 32) + '<span class="status-dot online"></span></span>' +
      '<span class="mem-info"><span class="mem-name bot">' + esc(curGuild().botName || DATA.bot.name) + "</span>" + '<span class="mem-bot">' + SVG.bot + "BOT</span></span>" +
      "</div>" +
      '<div class="mem-group"><span>Visitor</span><span class="mem-count">1</span></div><div class="member member-static"><span class="avatar avatar-32 avatar-initials">G</span><span class="mem-name">Guest</span></div>' + '<div class="mem-foot">Unofficial independent portfolio. Not affiliated with Discord, Mojang or Microsoft. Bot demos run locally.</div>';
  }

  /* ---------- sidebar user panel (Discord-style) ---------- */
  var voiceMuted = false, voiceDeaf = false;
  function renderUserPanel() {
    var el = $("#userPanel");
    if (!el) return;
    el.hidden = curGuild().theme === "ore";
    el.innerHTML =
      '<div class="user-me"><span class="up-avatar"><span class="avatar avatar-32 avatar-initials">G</span><span class="status-dot online"></span></span>' +
      '<span class="up-info"><span class="up-name">' + "Guest" + '</span><span class="up-sub">Online</span></span></div>' +
      '<div class="up-btns">' +
      '<button type="button" class="user-btn' + (voiceMuted ? " off" : "") + '" data-user-btn="mic" aria-pressed="' + voiceMuted + '" title="' + (voiceMuted ? "Unmute microphone" : "Mute microphone") + '" aria-label="Mute microphone">' + SVG.mic + "</button>" +
      '<button type="button" class="user-btn' + (voiceDeaf ? " off" : "") + '" data-user-btn="deaf" aria-pressed="' + voiceDeaf + '" title="' + (voiceDeaf ? "Undeafen" : "Deafen") + '" aria-label="Deafen">' + SVG.headphones + "</button>" +
      '<button type="button" class="user-btn" data-user-btn="settings" title="User settings" aria-label="User settings">' + SVG.gear + "</button>" +
      "</div>";
  }

  function openSettingsModal() {
    var layer = $("#modalLayer");
    if (!layer.hidden) return;
    layer.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
      '<div class="modal-head"><h2 class="modal-title" id="modalTitle">User settings</h2><button type="button" class="modal-x" data-close-modal aria-label="Close">' + SVG.close + "</button></div>" +
      '<div class="modal-body">' +
      '<div class="dembed-fields modal-facts">' +
      '<div class="dfield"><div class="dfield-name">Theme</div><div class="dfield-val">Discord-style HQ \u00B7 Minecraft corner</div></div>' +
      '<div class="dfield"><div class="dfield-name">Data</div><div class="dfield-val">Kept in this browser only</div></div>' +
      "</div>" +
      '<p class="modal-note">Discord and Minecraft have separate themes. Reset clears cameos, XP, linked bot accounts and saved settings on this browser.</p>' +
      "</div>" +
      '<div class="modal-foot">' +
      '<button type="button" class="dbtn dbtn-danger" data-ui="reset-data">Reset local data</button>' +
      '<button type="button" class="dbtn dbtn-secondary" data-close-modal>Close</button>' +
      "</div></div>";
    activateModal(layer);
    setTimeout(function () { var b = $(".modal-x", layer); if (b) b.focus(); }, 30);
  }

  /* ---------- Minecraft hotbar HUD (ore guild only) ---------- */
  var HOTBAR = [
    { ch: "addons", icon: "pickaxe", label: "Addons" },
    { ch: "java-pvp", icon: "sword", label: "Blurry's Java PvP" },
    { ch: "patreon", icon: "heart", label: "Patreon portal" },
    { ch: "servers", icon: "grass", label: "Servers" },
    { cmd: "addon", icon: "chat", label: "/addon" },
    { cmd: "profile", icon: "star", label: "/profile" },
    { cmd: "credits", icon: "diamond", label: "/credits" },
    { cmd: "bp-update", icon: "server", label: "/bp-update" },
    { ch: "welcome", icon: "logo", label: "Back to HQ" },
  ];
  function renderMcHud() {
    var el = $("#mcHud");
    if (!el) return;
    if (curGuild().theme !== "ore") { el.hidden = true; el.innerHTML = ""; return; }
    var hearts = "";
    for (var i = 0; i < 10; i++) hearts += ico("heart", 15);
    el.hidden = false;
    el.innerHTML = '<div class="mc-stats" aria-hidden="true"><div class="mc-hearts">' + hearts + '</div><span class="mc-level">7</span></div>' +
      '<div class="mc-xp" aria-hidden="true"><i></i></div>' +
      '<div class="mc-hotbar" role="group" aria-label="Quick travel">' +
      HOTBAR.map(function (s) {
        var active = !!s.ch && s.ch === state.channelId;
        var attrs = s.ch ? 'data-goto="' + s.ch + '"' : 'data-quickcmd="' + s.cmd + '"';
        return '<button type="button" class="mc-slot' + (active ? " sel" : "") + '" ' + attrs + (active ? ' aria-current="page"' : "") + ' title="' + esc(s.label) + '" aria-label="' + esc(s.label) + '">' + ico(s.icon, 28) + "</button>";
      }).join("") + "</div>";
  }

  var renderedGuild = null;
  function renderAll() {
    if (renderedGuild !== state.guildId) {
      renderRail();
      renderSidebar();
      renderUserPanel();
      renderMembers();
      renderedGuild = state.guildId;
    } else {
      // Update selection, not the entire navigation tree.
      $$("#channelList [data-goto]").forEach(function (el) {
        var active = el.dataset.goto === state.channelId;
        el.classList.toggle("active", active);
        if (active) el.setAttribute("aria-current", "page");
        else el.removeAttribute("aria-current");
      });
      var hunt = $("#rail .rail-hunt");
      if (hunt) hunt.classList.toggle("active", state.channelId === "cameo-hunt");
    }
    var activeRail = $('#rail [data-guild="' + state.guildId + '"]');
    if (activeRail) activeRail.setAttribute("href", "#/" + state.guildId + "/" + state.channelId);
    renderHeader();
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var m = location.hash.match(/^#\/([a-z0-9-]+)\/([a-z0-9-]+)$/i);
    if (!m) return null;
    var g = guildById(m[1]);
    if (!g) return null;
    var c = g.channels.find(function (x) { return x.id === m[2]; });
    if (!c) return null;
    return c.id;
  }
  function go(channelId) {
    var found = channelById(channelId);
    if (!found) return;
    var target = "#/" + found.guild.id + "/" + found.channel.id;
    if (location.hash === target) openChannel(channelId);
    else location.hash = target;
  }
  function openChannel(channelId) {
    var found = channelById(channelId);
    if (!found) return;
    state.guildId = found.guild.id;
    state.channelId = found.channel.id;
    found.guild.lastChannel = channelId;
    ensureChannel(channelId);
    hidePopovers();
    hideSlash();
    closeAllSelects();
    closeModal();
    var app = $("#app");
    app.classList.remove("sidebar-open");
    if (window.innerWidth < 1100) app.classList.remove("members-open");
    var canon = "#/" + found.guild.id + "/" + found.channel.id;
    if (location.hash !== canon) { try { history.replaceState(null, "", canon); } catch (e) { /* ignore */ } }
    renderAll();
    renderMessages();
    updateTyping();
  }

  /* ---------- composer bits ---------- */
  function autosize() {
    var input = $("#input");
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 140) + "px";
  }
  function hidePopovers() {
    ["emojiPop", "stickerPop", "searchPop"].forEach(function (id) {
      var p = document.getElementById(id);
      if (p) p.hidden = true;
    });
    ["emojiBtn", "plusBtn", "searchBtn"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  function togglePop(id, btnId) {
    var pop = document.getElementById(id);
    var wasHidden = pop.hidden;
    hidePopovers();
    if (wasHidden) {
      if (!pop.hasChildNodes() && (id === "emojiPop" || id === "stickerPop")) buildPopovers(id);
      pop.hidden = false;
      document.getElementById(btnId).setAttribute("aria-expanded", "true");
    }
  }
  function insertAtCursor(text) {
    var input = $("#input");
    var start = input.selectionStart == null ? input.value.length : input.selectionStart;
    var end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
    input.value = input.value.slice(0, start) + text + input.value.slice(end);
    var pos = start + text.length;
    input.focus();
    try { input.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
    autosize();
    renderSlash(input.value);
  }

  var slashItems = [];
  var slashIndex = 0;
  function hideSlash() {
    var pop = $("#slashPop");
    if (pop) pop.hidden = true;
    slashItems = [];
    slashIndex = 0;
  }
  function renderSlash(value) {
    var pop = $("#slashPop");
    if (value.charAt(0) !== "/" || /\s/.test(value)) { hideSlash(); return; }
    var q = value.slice(1).toLowerCase();
    slashItems = DATA.commandsFor(curGuild()).filter(function (c) { return c.name.indexOf(q) === 0; });
    if (!slashItems.length) { hideSlash(); return; }
    if (slashIndex >= slashItems.length) slashIndex = 0;
    pop.innerHTML = '<div class="slash-head">Commands</div>' + slashItems.map(function (c, i) {
      return '<button type="button" class="slash-item' + (i === slashIndex ? " sel" : "") + '" data-slash="' + c.name + '" role="option" aria-selected="' + (i === slashIndex) + '">' +
        '<span class="slash-cmd">/' + esc(c.name) + (c.args ? " " + esc(c.args) : "") + "</span>" +
        '<span class="slash-desc">' + esc(c.description) + "</span></button>";
    }).join("");
    pop.hidden = false;
  }
  function completeSlash(name) {
    var input = $("#input");
    input.value = "/" + name + " ";
    hideSlash();
    input.focus();
    autosize();
  }
  function moveSlash(dir) {
    if (!slashItems.length) return;
    slashIndex = (slashIndex + dir + slashItems.length) % slashItems.length;
    $$(".slash-item", $("#slashPop")).forEach(function (el, i) {
      el.classList.toggle("sel", i === slashIndex);
      el.setAttribute("aria-selected", i === slashIndex ? "true" : "false");
    });
  }

  /* ---------- quick switcher (header search) ---------- */
  var searchList = [];
  var searchIndex = -1;
  function searchResults(q) {
    q = String(q || "").trim().toLowerCase();
    var out = [];
    DATA.guilds.forEach(function (g) {
      g.channels.forEach(function (c) {
        var hay = (c.name + " " + (c.topic || "") + " " + g.name).toLowerCase();
        if (!q || hay.indexOf(q) !== -1) out.push({ type: "channel", title: "#" + c.name, desc: g.name + (c.topic ? " \u00B7 " + c.topic : ""), go: c.id });
      });
    });
    DATA.commandsFor(curGuild()).forEach(function (c) {
      var hay = (c.name + " " + c.description).toLowerCase();
      if (q && hay.indexOf(q) !== -1) out.push({ type: "command", title: "/" + c.name + (c.args ? " " + c.args : ""), desc: c.description, cmd: c.name });
    });
    return out.slice(0, 12);
  }
  function renderSearch(q) {
    searchList = searchResults(q);
    searchIndex = searchList.length ? 0 : -1;
    var host = $("#searchResults");
    if (!host) return;
    host.innerHTML = searchList.length ? searchList.map(function (r, i) {
      var attrs = r.go ? 'data-search-goto="' + esc(r.go) + '"' : 'data-search-cmd="' + esc(r.cmd) + '"';
      return '<button type="button" class="search-item' + (i === 0 ? " sel" : "") + '" ' + attrs + ' role="option"><span class="search-kind">' + (r.type === "channel" ? "#" : "/") + '</span><span class="search-text"><span class="search-title">' + esc(r.title) + '</span><span class="search-desc">' + esc(r.desc) + "</span></span></button>";
    }).join("") : '<div class="search-empty">No channel or command matches.</div>';
  }
  function hideSearch() {
    var pop = $("#searchPop");
    if (pop) pop.hidden = true;
    var b = $("#searchBtn");
    if (b) b.setAttribute("aria-expanded", "false");
    searchList = [];
    searchIndex = -1;
  }
  function moveSearch(dir) {
    if (!searchList.length) return;
    searchIndex = (searchIndex + dir + searchList.length) % searchList.length;
    $$(".search-item", $("#searchPop")).forEach(function (el, i) { el.classList.toggle("sel", i === searchIndex); });
  }
  function pickSearch(i) {
    var r = searchList[i];
    if (!r) return;
    hideSearch();
    if (r.go) go(r.go);
    else if (r.cmd) runQuick(r.cmd);
  }
  function openSearch() {
    var pop = $("#searchPop");
    closeAllSelects();
    pop.hidden = false;
    var btn = $("#searchBtn");
    if (btn) btn.setAttribute("aria-expanded", "true");
    pop.innerHTML = '<div class="search-head"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></g></svg>' +
      '<input id="searchInput" type="search" placeholder="Search channels and commands" autocomplete="off" spellcheck="false" aria-label="Search channels and commands" role="combobox" aria-expanded="true" aria-controls="searchResults">' +
      '<button type="button" class="search-close" data-search-close aria-label="Close search">&times;</button></div>' +
      '<div class="search-results" id="searchResults" role="listbox"></div>';
    renderSearch("");
    var si = $("#searchInput");
    si.addEventListener("input", function () { renderSearch(si.value); });
    si.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); moveSearch(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveSearch(-1); }
      else if (e.key === "Enter") { e.preventDefault(); pickSearch(searchIndex); }
    });
    setTimeout(function () { si.focus(); }, 20);
  }

  /* ---------- static popovers ---------- */
  function buildPopovers(id) {
    if (id === "emojiPop") {
    var emojis = ["\u{1F600}", "\u{1F602}", "\u{1F60E}", "\u{1F914}", "\u{1F440}", "\u{1F525}", "\u2728", "\u{1F48E}", "\u26CF\uFE0F", "\u{1F9F1}", "\u{1F33F}", "\u26A1", "\u{1F3B2}", "\u{1F680}", "\u{1F916}", "\u{1F6E0}\uFE0F", "\u2764\uFE0F", "\u{1F389}"];
    $("#emojiPop").innerHTML = '<div class="pop-title">Emoji</div><div class="emoji-grid">' +
      emojis.map(function (e) { return '<button type="button" class="emoji-item" data-emoji="' + e + '" aria-label="Insert ' + e + '">' + e + "</button>"; }).join("") +
      '<button type="button" class="emoji-item emoji-secret" data-cameo="soundloom" aria-label="A pixel note">' + ico("note", 26) + "</button>" +
      "</div>";
      return;
    }
    var stickers = [
      { name: "tidy-sheet" },
      { name: "csvledger" },
      { name: "market-day" },
      { name: "studio-notebook" },
    ];
    $("#stickerPop").innerHTML = '<div class="pop-title">Stickers</div><div class="sticker-grid">' +
      stickers.map(function (s) {
        return '<button type="button" class="sticker" data-cameo="deskwell" aria-label="' + s.name + '"><img src="assets/img/' + s.name + '.webp" alt="" loading="lazy" decoding="async"><span>' + s.name + "</span></button>";
      }).join("") + "</div>";
  }

  /* ---------- events ---------- */
  function bindEvents() {
    $$("[data-close-modal]").forEach(function () { /* delegated */ });
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!(t instanceof Element)) return;
      if (openSelect) openSelect.close();

      if (t.closest("[data-close-modal]")) { closeModal(); return; }
      if (t === $("#modalLayer")) { closeModal(); return; }
      var mg = t.closest("[data-modal-goto]");
      if (mg) { closeModal(); go(mg.dataset.modalGoto); return; }

      if (t.closest(".skip-link")) { e.preventDefault(); $("#input").focus(); return; }
      if (t.closest("#menuBtn")) { $("#app").classList.toggle("sidebar-open"); return; }
      if (t.closest("#membersBtn")) { $("#app").classList.toggle("members-open"); return; }
      if (t.closest("#scrim")) { $("#app").classList.remove("sidebar-open", "members-open"); return; }
      if (t.closest("#emojiBtn")) { togglePop("emojiPop", "emojiBtn"); return; }
      if (t.closest("#plusBtn")) { togglePop("stickerPop", "plusBtn"); return; }
      if (t.closest("#searchBtn")) {
        var spop = $("#searchPop");
        if (spop && spop.hidden) openSearch(); else hideSearch();
        return;
      }
      if (t.closest("[data-search-close]")) { hideSearch(); return; }
      var sres = t.closest("[data-search-goto], [data-search-cmd]");
      if (sres) {
        hideSearch();
        if (sres.dataset.searchGoto) go(sres.dataset.searchGoto);
        else if (sres.dataset.searchCmd) runQuick(sres.dataset.searchCmd);
        return;
      }

      var ubtn = t.closest("[data-user-btn]");
      if (ubtn) {
        var ukind = ubtn.dataset.userBtn;
        if (ukind === "mic") { voiceMuted = !voiceMuted; renderUserPanel(); toast(voiceMuted ? "Microphone muted (local only)" : "Microphone on (local only)"); }
        else if (ukind === "deaf") { voiceDeaf = !voiceDeaf; renderUserPanel(); toast(voiceDeaf ? "Deafened (local only)" : "Undeafened (local only)"); }
        else if (ukind === "settings") { openSettingsModal(); }
        return;
      }
      var uiact = t.closest("[data-ui]");
      if (uiact) {
        if (uiact.dataset.ui === "reset-data") {
          try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("eandab0t.") === 0) localStorage.removeItem(k); }); } catch (e) { /* ignore */ }
          location.reload();
        }
        return;
      }

      var mtool = t.closest("[data-msg-act]");
      if (mtool) {
        var msgEl = mtool.closest("[data-msg-id]");
        var mact = mtool.dataset.msgAct;
        if (msgEl && mact === "reply") {
          var inpEl = $("#input");
          inpEl.value = "@" + (msgEl.dataset.msgAuthor || DATA.bot.name) + " " + inpEl.value;
          inpEl.focus();
          autosize();
        } else if (msgEl && mact === "react") {
          var mcontent = $(".msg-content", msgEl);
          if (mcontent) {
            var pill = $(".msg-react", mcontent);
            if (!pill) {
              pill = document.createElement("button");
              pill.type = "button";
              pill.className = "msg-react me";
              pill.setAttribute("aria-pressed", "true");
              pill.textContent = "\u{1F525} 1";
              mcontent.appendChild(pill);
            } else {
              var on = pill.classList.toggle("me");
              pill.textContent = "\u{1F525} " + (on ? 1 : 0);
              pill.setAttribute("aria-pressed", on ? "true" : "false");
            }
          }
        } else if (msgEl && mact === "more") {
          var mtext = (msgEl.querySelector(".msg-content") || msgEl).textContent.trim().slice(0, 300);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(mtext).then(function () { toast("Message text copied"); }, function () { toast("Copy is blocked in this browser"); });
          } else toast("Copy is not available here");
        }
        return;
      }

      var cameoEl = t.closest("[data-cameo]");
      if (cameoEl) { handleSpotClick(cameoEl); return; }

      var emojiBtn = t.closest("[data-emoji]");
      if (emojiBtn) { insertAtCursor(emojiBtn.dataset.emoji); hidePopovers(); return; }

      var gotoEl = t.closest("[data-goto]");
      if (gotoEl) {
        if (gotoEl.tagName === "A" && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return;
        if (gotoEl.tagName === "A") e.preventDefault();
        go(gotoEl.dataset.goto); return;
      }

      var guildEl = t.closest("[data-guild]");
      if (guildEl) { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); var g = guildById(guildEl.dataset.guild); if (g) go(g.lastChannel || g.home); return; }

      var projEl = t.closest("[data-project]");
      if (projEl) { openProjectModal(projEl.dataset.project); return; }

      var qc = t.closest("[data-quickcmd]");
      if (qc) { runQuick(qc.dataset.quickcmd); return; }

      var sl = t.closest("[data-slash]");
      if (sl) { completeSlash(sl.dataset.slash); return; }

      var react = t.closest('[data-action="react"]');
      if (react) {
        var me = react.classList.toggle("me");
        react.setAttribute("aria-pressed", me ? "true" : "false");
        var cEl = $(".react-c", react);
        cEl.textContent = String(parseInt(cEl.textContent, 10) + (me ? 1 : -1));
        return;
      }

      var spr = t.closest(".spoiler");
      if (spr) { spr.classList.toggle("revealed"); return; }

      if (!t.closest(".popover")) hidePopovers();
    });

    document.addEventListener("keydown", function (e) {
      var layer = $("#modalLayer");
      if (!layer.hidden && e.key === "Tab") {
        var items = Array.from(layer.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter(function (el) { return el.getClientRects().length; });
        if (!items.length) return;
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !layer.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !layer.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
      if (e.key === "Escape") {
        if (!$("#modalLayer").hidden) { closeModal(); return; }
        if (openSelect) { closeAllSelects(); return; }
        hideSearch();
        hidePopovers();
        hideSlash();
        var app = $("#app");
        app.classList.remove("sidebar-open", "members-open");
        return;
      }
      var spr = e.target.closest && e.target.closest(".spoiler");
      if (spr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); spr.classList.toggle("revealed"); }
    });

    var input = $("#input");
    input.addEventListener("input", function () {
      autosize();
      if (input.value.charAt(0) === "/") { slashIndex = 0; renderSlash(input.value); } else hideSlash();
    });
    input.addEventListener("keydown", function (e) {
      var pop = $("#slashPop");
      var open = pop && !pop.hidden;
      if (open) {
        if (e.key === "ArrowDown") { e.preventDefault(); moveSlash(1); return; }
        if (e.key === "ArrowUp") { e.preventDefault(); moveSlash(-1); return; }
        if (e.key === "Tab" || (e.key === "Enter" && !e.shiftKey)) {
          var pick = slashItems[slashIndex];
          if (pick) {
            e.preventDefault();
            var exact = input.value.trim().toLowerCase() === "/" + pick.name;
            if (e.key === "Enter" && exact) { hideSlash(); sendMessage(); }
            else completeSlash(pick.name);
            return;
          }
        }
        if (e.key === "Escape") { e.preventDefault(); hideSlash(); return; }
      }
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    $("#composerForm").addEventListener("submit", function (e) {
      e.preventDefault();
      sendMessage();
    });

    window.addEventListener("hashchange", function () {
      var id = parseHash();
      openChannel(id || "welcome");
    });
    window.addEventListener("resize", function () {
      closeAllSelects();
    });
    window.addEventListener("scroll", function () { if (openSelect) openSelect.close(); }, true);
  }

  /* ---------- boot ---------- */
  var oreReady = false;
  function prepareOreTextures() {
    if (oreReady) return;
    oreReady = true;
    // Generate only when the Minecraft interface is opened.
    var rootStyle = document.documentElement.style;
    ["stone", "deepslate", "dirt", "grass", "moss", "planks"].forEach(function (k) {
      rootStyle.setProperty("--tex-" + k, 'url("' + Pixel.texture(k) + '")');
    });
  }
  function boot() {
    document.documentElement.style.setProperty("--img-owner", 'url("' + IMG.owner + '")');

    $("#signalBtn").innerHTML = '<img src="' + Pixel.icon("signal") + '" width="24" height="24" alt="" draggable="false">';

    bindEvents();

    if (window.innerWidth >= 1100) $("#app").classList.add("members-open");
    var first = parseHash() || "welcome";
    openChannel(first);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

