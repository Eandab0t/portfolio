/* ============================================================
   Eandab0t portfolio - bot packs, reimplemented locally in the browser.
   Mirrors the real bots read from the owner's repos:
     - EanXP (E_XP): /profile, /leaderboard, /daily
     - Blurry's Verify Bot: /bp-link, /bp-ping, /bp-config, /bp-update
     - ProxiChat: /connect, /account, /token, /addon, /credits
   No API calls, no live bots, no outside requests. State stays in localStorage.
   ============================================================ */
(function () {
  "use strict";

  window.createBots = function (H) {
    var DATA = H.DATA, esc = H.esc, md = H.md;
    var CURSE = "https://www.curseforge.com/minecraft-bedrock/addons/proxichat";
    var NAMES = ["profile", "leaderboard", "daily", "connect", "account", "token", "addon", "credits", "bp-link", "bp-ping", "bp-config", "bp-update"];

    /* ---------- shared html helpers ---------- */
    function fld(n, v) { return '<div class="dfield"><div class="dfield-name">' + n + '</div><div class="dfield-val">' + v + "</div></div>"; }
    function fields(list) { return '<div class="dembed-fields">' + list.map(function (f) { return fld(f[0], f[1]); }).join("") + "</div>"; }
    function btnHtml(ore, b) {
      if (b.href) return '<a class="' + (ore ? "ore-btn" : "dbtn dbtn-" + (b.style || "secondary")) + '" href="' + esc(b.href) + '" target="_blank" rel="noopener noreferrer">' + esc(b.label) + " \u2197</a>";
      if (b.goto) return '<button type="button" class="' + (ore ? "ore-btn" : "dbtn dbtn-" + (b.style || "secondary")) + '" data-goto="' + esc(b.goto) + '">' + esc(b.label) + "</button>";
      return '<button type="button" class="' + (ore ? "ore-btn" + (b.style ? " ore-btn-" + b.style : "") : "dbtn dbtn-" + (b.style || "secondary")) + '" data-bot="' + b.act + '"' + (b.arg ? ' data-arg="' + esc(b.arg) + '"' : "") + ">" + esc(b.label) + "</button>";
    }
    function actRow(ore, list) { return '<div class="' + (ore ? "ore-actions" : "cv2-actions") + '">' + list.map(function (b) { return btnHtml(ore, b); }).join("") + "</div>"; }
    /* o: { accent, title (html-safe), inner (html), list, footer, desc } */
    function card(theme, o) {
      var ore = theme === "ore";
      var inner = (o.desc ? (ore ? "<p>" + o.desc + "</p>" : '<div class="dembed-desc">' + o.desc + "</div>") : "") + (o.inner || "");
      var row = o.list && o.list.length ? actRow(ore, o.list) : "";
      var foot = o.footer ? (ore ? '<p class="ore-note">' + esc(o.footer) + "</p>" : '<div class="dembed-footer">' + esc(o.footer) + "</div>") : "";
      if (ore) return H.orePanel(String(o.title).replace(/[^\x20-\x7E]+/g, "").trim().toUpperCase() || "EANBOT", '<div class="ore-text">' + inner + foot + "</div>" + row);
      return '<div class="dembed" style="--accent:' + (o.accent || "#5865f2") + '"><div class="dembed-title">' + o.title + "</div>" + inner + row + foot + "</div>";
    }
    function send(ch, theme, o) { H.reply(ch, null, { html: card(theme, o), ephemeral: o.eph !== false, delay: o.delay == null ? 420 : o.delay }); }

    /* ---------- modal helpers (reuse #modalLayer from app-ui.js) ---------- */
    function closeIt() {
      if (typeof closeModal === "function") closeModal();
      else { var l = document.getElementById("modalLayer"); l.hidden = true; l.classList.remove("open"); l.innerHTML = ""; }
    }
    function openModal(html, onReady) {
      var layer = document.getElementById("modalLayer");
      layer.innerHTML = html;
      var heading = layer.querySelector(".modal-title");
      if (heading) { heading.id = "modalTitle"; layer.querySelector('[role="dialog"]').setAttribute("aria-labelledby", "modalTitle"); }
      activateModal(layer);
      if (onReady) onReady(layer);
      setTimeout(function () { var f = layer.querySelector(".bot-input, .modal-x"); if (f) f.focus(); }, 40);
    }
    function formModal(o) {
      openModal('<div class="modal bot-modal" role="dialog" aria-modal="true">' +
        '<div class="modal-head"><h2 class="modal-title">' + esc(o.title) + '</h2><button type="button" class="modal-x" data-close-modal aria-label="Close">&times;</button></div>' +
        '<div class="modal-body"><form class="bot-form" novalidate>' +
        '<label class="bot-label" for="botField">' + esc(o.label) + "</label>" +
        '<input class="bot-input" id="botField" aria-describedby="botErr" type="text" maxlength="' + (o.maxlength || 64) + '" placeholder="' + esc(o.placeholder || "") + '" value="' + esc(o.initial || "") + '" autocomplete="off" spellcheck="false">' +
        '<div class="bot-err" id="botErr" role="alert" hidden></div>' +
        '<div class="bot-form-btns"><button type="button" class="dbtn dbtn-secondary" data-close-modal>Cancel</button><button type="submit" class="dbtn dbtn-primary">Submit</button></div>' +
        "</form></div></div>", function (layer) {
          var form = layer.querySelector("form"), input = layer.querySelector("#botField"), err = layer.querySelector("#botErr");
          form.addEventListener("submit", function (e) {
            e.preventDefault();
            var v = input.value.trim();
            var msg = v ? (o.validate ? o.validate(v) : "") : o.errEmpty;
            if (msg) { err.textContent = msg; err.hidden = false; input.setAttribute("aria-invalid","true"); input.focus(); return; }
            closeIt();
            o.onOk(v);
          });
        });
    }

    /* ============ EanXP (E_XP) ============ */
    var DEMO = [
      { name: "MinerMika", text: 480, voice: 160, prestige: 1 },
      { name: "OreoOtter", text: 1210, voice: 80, prestige: 0 },
      { name: "PixelPilot", text: 260, voice: 420, prestige: 0 },
      { name: "Blockfan_01", text: 95, voice: 0, prestige: 0 },
    ];
    function xpS() { return H.store.get("xp", null) || { text: 0, voice: 0, messages: 0, lastMsg: 0, lastDaily: null, streak: 0, prestige: 0 }; }
    function saveXp(s) { H.store.set("xp", s); }
    function levelInfo(total) {
      var lvl = 1, rem = Math.max(0, total), need = Math.round(125 * Math.pow(1.05, lvl));
      while (rem >= need) { rem -= need; lvl++; need = Math.round(125 * Math.pow(1.05, lvl)); }
      return { level: lvl, rem: rem, need: need };
    }
    function tierOf(l) { return l >= 100 ? "Diamond" : l >= 75 ? "Champion" : l >= 50 ? "Gold" : l >= 35 ? "Silver" : l >= 20 ? "Bronze" : l >= 10 ? "Star" : l >= 5 ? "Shield" : "Newcomer"; }
    function bar(pct) { var n = Math.max(0, Math.min(20, Math.round(pct * 20))), s = ""; for (var i = 0; i < 20; i++) s += i < n ? "\u2588" : "\u2591"; return s; }
    function totalOf(r) { return r.text + r.voice; }
    function xpRows(s) {
      var rows = DEMO.map(function (m) { return { name: m.name, text: m.text, voice: m.voice, prestige: m.prestige, me: false }; });
      rows.push({ name: DATA.owner.name, text: s.text, voice: s.voice, prestige: s.prestige || 0, me: true });
      return rows;
    }
    function cmdProfile(theme, ch) {
      var s = xpS(), rows = xpRows(s);
      var lt = levelInfo(s.text + s.voice), tt = levelInfo(s.text), vt = levelInfo(s.voice);
      var pt = Math.round(tt.rem / tt.need * 100), pv = Math.round(vt.rem / vt.need * 100);
      var rank = rows.slice().sort(function (a, b) { return totalOf(b) - totalOf(a); }).findIndex(function (r) { return r.me; }) + 1;
      send(ch, theme, {
        accent: "#5865f2", title: "\u{1F4CA} Profile",
        inner: fields([
          ["Rank", "#" + rank + " of " + rows.length],
          ["Tier", tierOf(lt.level) + " \u00B7 Level " + lt.level],
          ["Text XP", "Level " + tt.level + " \u00B7 " + pt + "%<br><code>" + bar(tt.rem / tt.need) + "</code><br>" + s.text + " XP total"],
          ["Voice XP", "Level " + vt.level + " \u00B7 " + s.voice + " XP total<br>voice tracking is off in this demo"],
          ["Stats", s.messages + " messages \u00B7 0 voice minutes"],
          ["Prestige", (s.prestige || 0) + " \u00B7 unlocks at level 50"],
        ]),
        list: [{ label: "Leaderboard", act: "xplb", style: "secondary" }, { label: "Claim daily", act: "daily", style: "primary" }],
        footer: "EanXP \u00B7 local demo \u00B7 15\u201325 XP per message, 60 s cooldown \u00B7 curve 125 \u00D7 1.05^level",
      });
    }
    function cmdLeaderboard(theme, ch, raw) {
      var type = String(raw || "total").toLowerCase();
      if (type === "economy" || type === "money" || type === "bga") {
        send(ch, theme, { accent: "#f0b232", title: "\u{1F4B0} Leaderboard \u00B7 Economy", desc: "Economy (BGAKB) is managed by admins in EanXP. This local demo keeps no economy data.", footer: "EanXP \u00B7 /leaderboard [type]" });
        return;
      }
      if (["text", "voice", "prestige"].indexOf(type) === -1) type = "total";
      var rows = xpRows(xpS());
      rows.sort(function (a, b) {
        if (type === "prestige") return (b.prestige - a.prestige) || (totalOf(b) - totalOf(a));
        if (type === "text") return b.text - a.text;
        if (type === "voice") return b.voice - a.voice;
        return totalOf(b) - totalOf(a);
      });
      var medals = ["\u{1F947}", "\u{1F948}", "\u{1F949}"];
      var label = type === "total" ? "Total XP" : type === "text" ? "Text XP" : type === "voice" ? "Voice XP" : "Prestige";
      var listHtml = '<div class="bot-rows">' + rows.map(function (r, i) {
        var val = type === "text" ? r.text + " XP" : type === "voice" ? r.voice + " XP" : type === "prestige" ? (r.prestige ? "\u2605 " + r.prestige : "\u2014") : "Lv " + levelInfo(totalOf(r)).level + " \u00B7 " + totalOf(r) + " XP";
        return '<div class="bot-row"><span class="bot-rank">' + (medals[i] || i + 1) + '</span><span class="bot-name">' + esc(r.name) + (r.me ? ' <span class="bot-you">you</span>' : "") + '</span><span class="bot-val">' + val + "</span></div>";
      }).join("") + "</div>";
      send(ch, theme, {
        accent: "#f0b232", title: "\u{1F3C6} Leaderboard \u00B7 " + label,
        inner: (theme === "ore" ? listHtml : listHtml) + (theme === "ore" ? "" : '<div class="dembed-footer">Top ' + rows.length + " \u00B7 demo members are local samples</div>"),
        list: [
          { label: "Total", act: "xplb", arg: "total", style: type === "total" ? "primary" : "secondary" },
          { label: "Text", act: "xplb", arg: "text", style: type === "text" ? "primary" : "secondary" },
          { label: "Voice", act: "xplb", arg: "voice", style: type === "voice" ? "primary" : "secondary" },
          { label: "Prestige", act: "xplb", arg: "prestige", style: type === "prestige" ? "primary" : "secondary" },
        ],
        footer: "EanXP \u00B7 local demo \u00B7 /leaderboard [type]",
      });
    }
    function cmdDaily(theme, ch) {
      var s = xpS();
      var today = new Date().toISOString().slice(0, 10);
      if (s.lastDaily === today) {
        send(ch, theme, { accent: "#ed4245", title: "Already Claimed", desc: "Come back tomorrow!", footer: "EanXP \u00B7 local demo" });
        return;
      }
      var y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      s.streak = s.lastDaily === y ? (s.streak || 0) + 1 : 1;
      var reward = 100 + 10 * (s.streak - 1);
      s.text += reward;
      s.lastDaily = today;
      saveXp(s);
      send(ch, theme, {
        accent: "#23a55a", title: "\u{1F381} Daily reward claimed",
        desc: "+" + reward + " XP \u00B7 streak " + s.streak + (s.streak === 1 ? " day" : " days"),
        inner: theme === "ore" ? "" : fields([["Next reward", "+" + (100 + 10 * s.streak) + " XP tomorrow"], ["Total text XP", s.text + " XP"]]),
        footer: "EanXP \u00B7 base 100 XP + 10 XP for each streak day",
      });
    }

    /* ============ Blurry's Verify Bot ============ */
    function bvbS() { return H.store.get("bvb", null) || { tag: null, xuid: null, patreon: false, config: null, pending: null, history: [] }; }
    function saveB(b) { H.store.set("bvb", b); }
    function fakeXuid(tag) {
      var h = 0;
      for (var i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) >>> 0;
      return "2535" + String(h % 100).padStart(2, "0") + String((h * 7 + 1234567) % 100000000).padStart(8, "0");
    }
    var TAG_RE = /^[A-Za-z0-9 _]{3,16}$/;
    var TAG_ERR = "Gamertag must be 3\u201316 characters: letters, numbers, spaces or underscores.";

    function bvbAccount(theme, ch, note) {
      var b = bvbS();
      send(ch, theme, {
        accent: "#e08a2b", title: "Minecraft account",
        desc: note || "",
        inner: fields([
          ["Gamertag", esc(b.tag)],
          ["XUID", "<code>" + esc(b.xuid) + "</code>"],
          ["Verification", "<strong>Verified</strong>"],
          ["Patreon", b.patreon ? "<strong>Verified</strong>" : "Not verified"],
        ]),
        list: [{ label: "Unlink", act: "bvb-unlink", style: "danger" }],
        footer: "Blurry's Verify Bot \u00B7 local demo \u00B7 nothing is sent to Xbox or Patreon",
      });
    }
    function bvbResolve(tag, theme, ch) {
      if (!TAG_RE.test(tag)) {
        send(ch, theme, { accent: "#ed4245", title: "Link Minecraft Account", desc: esc(TAG_ERR), footer: "Blurry's Verify Bot \u00B7 local demo" });
        return;
      }
      var b = bvbS();
      b.pending = tag;
      saveB(b);
      send(ch, theme, {
        accent: "#e08a2b", title: "Confirm Minecraft account",
        inner: fields([
          ["Gamertag", esc(tag)],
          ["XUID", "<code>" + fakeXuid(tag) + "</code>"],
          ["Verification", "Pending XUID \u00B7 Verity will retry the lookup automatically."] ,
          ["Patreon", "Not verified"],
        ]),
        desc: "Confirm this is your Xbox / Minecraft account. The real bot looks up the XUID and checks your Patreon role. This local demo makes both up.",
        list: [{ label: "Confirm", act: "bvb-confirm", style: "primary" }, { label: "Cancel", act: "bvb-cancel", style: "secondary" }],
        footer: "Blurry's Verify Bot \u00B7 local demo",
      });
    }
    function cmdBpLink(theme, ch, args) {
      var b = bvbS();
      if (b.tag) { bvbAccount(theme, ch); return; }
      if (args) { bvbResolve(args, theme, ch); return; }
      formModal({
        title: "Link Minecraft Account", label: "Xbox / Minecraft Gamertag", placeholder: "Enter your Xbox gamertag", maxlength: 16,
        errEmpty: "Please enter a gamertag.",
        validate: function (v) { return TAG_RE.test(v) ? "" : TAG_ERR; },
        onOk: function (v) { bvbResolve(v, theme, ch); },
      });
    }
    function cmdBpConfig(theme, ch, args) {
      function save(code, hidden) {
        var b = bvbS();
        b.config = code;
        saveB(b);
        send(ch, theme, {
          accent: "#23a55a", title: "Addon Share Code",
          desc: hidden ? "Share code saved. The addon reads it from <code>configByDiscord/" + "<span class=\"bot-id\">your Discord ID</span></code>." : "Share code saved (" + code.length + " characters). The addon reads it from <code>configByDiscord/your Discord ID</code>.",
          footer: "Blurry's Verify Bot \u00B7 local demo \u00B7 for Patreon supporters",
        });
      }
      if (args) { save(args, false); return; }
      formModal({
        title: "Addon Share Code", label: "Share code", placeholder: "Paste the share code from the addon", maxlength: 128,
        errEmpty: "Please enter a share code.",
        onOk: function (v) { save(v, true); },
      });
    }
    var demoOwner = false;
    function cmdBpUpdate(theme, ch) {
      if (!demoOwner) { send(ch, theme, {accent:"#ed4245", title:"Missing permissions", desc:"The update panel is restricted to the owner. You are browsing as Guest.", list:[{label:"Preview as owner (sandbox)",act:"demo-owner",style:"secondary"}], footer:"Local role simulation; no real permissions are changed"}); return; }
      var b = bvbS();
      var hist = b.history && b.history.length
        ? b.history.map(function (h) { return "- `" + esc(h.at) + "` " + esc(h.outcome) + " `" + esc(h.sha) + "`"; }).join("\n")
        : "No deploys recorded yet.";
      if (theme !== "ore") hist = md(hist);
      send(ch, theme, {
        accent: "#5865f2", title: "\u{1F504} Update panel",
        inner: fields([["Example version", "<code>2.1.0-pre3</code> \u00B7 <code>0f1313d</code>"], ["Recent deploys", hist]]),
        desc: "Owner-only panel. Each button below runs the real updater wording against a local, fake checkout.",
        list: [
          { label: "Update", act: "bvb-update", style: "primary" },
          { label: "Reload cogs", act: "bvb-reload", style: "secondary" },
          { label: "Rollback", act: "bvb-rollback", style: "secondary" },
          { label: "Restart", act: "bvb-restart", style: "danger" },
          { label: "Return to guest", act: "demo-guest", style: "secondary" },
        ],
        footer: "Blurry's Verify Bot \u00B7 local demo \u00B7 nothing is fetched or restarted",
      });
    }

    /* ============ ProxiChat ============ */
    function pxcS() { return H.store.get("pxc", null) || { tag: null, xuid: null, world: false, code: null, pending: null }; }
    function saveP(p) { H.store.set("pxc", p); }
    function genCode() {
      var abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
      for (var i = 0; i < 5; i++) s += abc.charAt(Math.floor(Math.random() * abc.length));
      return s;
    }
    var PXC_NOACC = "You must connect ProxiChat first. Use `/connect` before requesting a world token.";
    function pxcAccount(theme, ch) {
      var p = pxcS();
      if (!p.tag) {
        send(ch, theme, { accent: "#ed4245", title: "Your ProxiChat account", desc: "You haven't connected ProxiChat yet. Run <code>/connect</code> first.", footer: "ProxiChat \u00B7 local demo" });
        return;
      }
      send(ch, theme, {
        accent: "#a870ff", title: "Your ProxiChat account",
        inner: fields([
          ["Gamertag", esc(p.tag)],
          ["XUID", "Unavailable"],
          ["Registered voice channels", "1"],
          ["Authenticated worlds", p.world ? "1" : "0"],
          ["Access", "Active"],
        ]),
        desc: "Voice channel: <strong>ProxiChat \u00B7 " + esc(p.tag) + "</strong> (private)",
        list: [{ label: "Get a world token", act: "pxc-token", style: "primary" }, { label: "Delete account", act: "pxc-delete", style: "danger" }],
        footer: "ProxiChat \u00B7 local demo",
      });
    }
    function pxcTokenPanel(theme, ch) {
      var p = pxcS();
      if (!p.tag) { send(ch, theme, { accent: "#ed4245", title: "Authenticate your world", desc: md(PXC_NOACC), footer: "ProxiChat \u00B7 local demo" }); return; }
      if (p.world) {
        send(ch, theme, { accent: "#23a55a", title: "This world token is active", desc: "Your simulated Minecraft world is already authenticated with ProxiChat.", footer: "ProxiChat \u00B7 local demo" });
        return;
      }
      if (!p.code || Date.now() >= (p.codeUntil || 0)) { p.code = genCode(); p.codeUntil = Date.now() + 300000; saveP(p); }
      send(ch, theme, {
        accent: "#a870ff", title: "Authenticate your world",
        desc: "<strong>1. Copy this code</strong><br><code class=\"pxc-code\">" + p.code + "</code><br><strong>2. Run this command in Minecraft</strong><br><code>/proxichat:token " + p.code + "</code>",
        inner: fields([["Expires", "Expires in 5 minutes."], ["Where", "The server where you will use ProxiChat"]]),
        list: [{ label: "Simulate world auth", act: "pxc-auth", style: "primary" }, { label: "New code", act: "pxc-newtoken", style: "secondary" }],
        footer: "ProxiChat \u00B7 local demo \u00B7 no world is contacted",
      });
    }
    function cmdConnect(theme, ch, args) {
      var p = pxcS();
      if (p.tag && !args) {
        send(ch, theme, { accent: "#a870ff", title: "ProxiChat", desc: "Your Minecraft account is already linked as <strong>" + esc(p.tag) + "</strong>.", list: [{ label: "Your account", act: "pxc-account", style: "primary" }], footer: "ProxiChat \u00B7 local demo" });
        return;
      }
      function preview(tag) {
        var q = pxcS();
        q.pending = tag;
        q.pendingUntil = Date.now() + 60000;
        saveP(q);
        send(ch, theme, {
          accent: "#a870ff", title: "Confirm your Minecraft account",
          desc: "Check the profile and confirm to link this account to ProxiChat.",
          inner: fields([["Gamertag", esc(tag)], ["Profile", "Minecraft Bedrock"], ["XUID", "Unavailable"]]),
          list: [{ label: "Confirm", act: "pxc-confirm", style: "primary" }, { label: "Cancel", act: "pxc-cancel", style: "secondary" }],
          footer: "ProxiChat \u00B7 local demo \u00B7 confirm within 60 seconds; if it runs out, run /connect again",
        });
      }
      if (args) {
        if (!TAG_RE.test(args)) { send(ch, theme, { accent: "#ed4245", title: "Connect Minecraft account", desc: esc(TAG_ERR), footer: "ProxiChat \u00B7 local demo" }); return; }
        preview(args);
        return;
      }
      formModal({
        title: "Connect Minecraft account", label: "Xbox / Minecraft Gamertag", placeholder: "Enter your Xbox gamertag", maxlength: 16,
        errEmpty: "Please enter a gamertag.",
        validate: function (v) { return TAG_RE.test(v) ? "" : TAG_ERR; },
        onOk: preview,
      });
    }
    function cmdAddon(theme, ch) {
      send(ch, theme, {
        accent: "#a870ff", title: "ProxiChat addon",
        desc: "Proximity voice chat for Minecraft Bedrock, bridged into Discord voice.",
        inner: fields([["Demo version", "Historical beta 1.0.37"], ["Platform", "Minecraft Bedrock \u00B7 Windows for now"], ["Price", "Free on CurseForge"], ["Group size", "Up to 15 players"]]),
        list: [{ label: "Addon on CurseForge", href: CURSE, style: "primary" }, { label: "Distance demo", act: "pxc-demo", style: "secondary" }, { label: "Voice room preview", act: "pxc-room", style: "secondary" }],
        footer: "ProxiChat \u00B7 local demo \u00B7 opening CurseForge is the only outside link",
      });
    }
    function cmdCredits(theme, ch) {
      send(ch, theme, {
        accent: "#a870ff", title: "ProxiChat credits",
        desc: "Created by Eandab0t. ProxiChat is a proximity voice addon for Minecraft Bedrock, with a relay bot that brings players into a Discord voice channel.",
        inner: fields([["Addon", "Example beta 1.0.37 \u00B7 public addon listing"], ["In-game", "<code>/proxichat:group</code> \u00B7 <code>/proxichat:token</code>"], ["Discord", "<code>/connect</code> \u00B7 <code>/account</code> \u00B7 <code>/token</code> \u00B7 <code>/addon</code> \u00B7 <code>/credits</code>"]]),
        list: [{ label: "Addon on CurseForge", href: CURSE, style: "primary" }],
        footer: "ProxiChat \u00B7 local demo",
      });
    }

    /* ---------- ProxiChat voice distance demo modal ---------- */
    function gainAt(d, sneak) {
      var full = sneak ? 1.5 : 6.5, zero = sneak ? 5.8 : 36;
      if (d <= full) return 1;
      if (d >= zero) return 0;
      return (zero - d) / (zero - full);
    }
    function openDemo() {
      openModal('<div class="modal bot-modal" role="dialog" aria-modal="true">' +
        '<div class="modal-head"><h2 class="modal-title">ProxiChat voice demo</h2><button type="button" class="modal-x" data-close-modal aria-label="Close">&times;</button></div>' +
        '<div class="modal-body">' +
        '<p class="modal-note">Move the slider to see how the addon fades a voice by distance. Real rules: full volume up to 6.5 blocks, fade out to silence at 36; while sneaking it is a whisper (full at 1.5 blocks, gone at 5.8).</p>' +
        '<div class="pxc-demo">' +
        '<div class="pxc-heads"><img src="assets/img/head-steve.webp" alt="" width="64" height="64"><span class="pxc-waves" aria-hidden="true"><i></i><i></i><i></i></span><img src="assets/img/head-alex.webp" alt="" width="64" height="64"></div>' +
        '<div class="pxc-gain"><span>Volume</span><div class="pxc-bar"><i id="pxcBar"></i></div><b id="pxcPct">100%</b></div>' +
        '<label class="pxc-row" for="pxcRange"><span>Distance</span><span><b id="pxcDist">4.0</b> blocks</span></label>' +
        '<input id="pxcRange" class="pxc-range" type="range" min="0" max="40" step="0.1" value="4" aria-label="Distance in blocks">' +
        '<label class="pxc-check"><input type="checkbox" id="pxcSneak"> Sneaking (whisper mode)</label>' +
        '<div class="pxc-state" id="pxcState">Full volume</div>' +
        "</div>" +
        '<p class="modal-note">Local demo: two heads and a gain bar. No audio, no microphone and no connection to the bot.</p>' +
        "</div></div>", function (layer) {
          var range = layer.querySelector("#pxcRange"), sneak = layer.querySelector("#pxcSneak");
          var barEl = layer.querySelector("#pxcBar"), pct = layer.querySelector("#pxcPct");
          var dist = layer.querySelector("#pxcDist"), state = layer.querySelector("#pxcState");
          function update() {
            var d = parseFloat(range.value) || 0, sn = sneak.checked, g = gainAt(d, sn);
            dist.textContent = d.toFixed(1);
            pct.textContent = Math.round(g * 100) + "%";
            barEl.style.width = Math.round(g * 100) + "%";
            barEl.className = g === 0 ? "off" : g < 1 ? "fade" : "full";
            state.textContent = g === 1
              ? (sn ? "Whisper \u00B7 full volume" : "Full volume")
              : g === 0
                ? (sn ? "Out of whisper range \u00B7 silent" : "Out of range \u00B7 silent")
                : (sn ? "Whisper \u00B7 fading" : "Fading with distance");
          }
          range.addEventListener("input", update);
          sneak.addEventListener("change", update);
          update();
        });
    }

    /* ---------- ProxiChat voice room preview ---------- */
    function pxcRoom(theme, ch) {
      send(ch, theme, {
        accent: "#a870ff", title: "ProxiChat voice room",
        inner: '<img class="bot-shot" src="assets/img/proxichat-voice.webp" alt="ProxiChat voice page with a room list, voice controls and a chat panel" loading="lazy">' +
          (theme === "ore"
            ? "<p>Browser voice rooms run in Chrome, Edge or Safari 26+. In Discord, <code>/connect</code> makes your private voice channel and the relay bot joins it. In Minecraft, <code>/proxichat:group</code> starts a proximity group for up to 15 players.</p>"
            : '<div class="dembed-desc">Browser voice rooms run in Chrome, Edge or Safari 26+. In Discord, <code>/connect</code> makes your private voice channel and the relay bot joins it. In Minecraft, <code>/proxichat:group</code> starts a proximity group for up to 15 players.</div>'),
        list: [{ label: "Distance demo", act: "pxc-demo", style: "primary" }],
        footer: "Screenshot from the ProxiChat website repo \u00B7 local demo",
      });
    }

    /* ---------- Blurry's Java PvP portal info ---------- */
    function relNotes(theme, ch) {
      var fixed = [
        "Thrown tridents no longer go through a raised shield",
        "Holding a spear in your offhand no longer causes wrong damage when you fall on someone",
        "Webs under water no longer get stuck or disappear",
        "Your shield lowers after you throw a potion",
        "The shield raise animation plays again",
        "The resting shield shows on the Low and Small shield profiles",
        "Your body no longer twists when you crouch while blocking",
        "Competitive Mode mace hits and inventory changes",
        "A script error from status effects",
      ];
      var changed = [
        "Attacking while blocking lowers your shield for 1 second",
        "The resting offhand shield sits lower",
        "Sneak Shield has been removed. Block with the use button",
      ];
      var list = function (a) { return md(a.map(function (x) { return "- " + x; }).join("\n")); };
      send(ch, theme, {
        accent: "#e08a2b", title: "Blurry's Java PvP 2.1.0-pre3",
        desc: "<strong>Fixes from the Pre-Release 2 reports.</strong>",
        inner: (theme === "ore" ? "<p><strong>Fixed</strong></p>" : '<div class="dembed-title bot-sub">Fixed</div>') + list(fixed) +
          (theme === "ore" ? "<p><strong>Changed</strong></p>" : '<div class="dembed-title bot-sub">Changed</div>') + list(changed),
        list: [{ label: "Link flow", act: "rel-flow", style: "secondary" }, { label: "Open patreon channel", goto: "patreon", style: "primary" }],
        footer: "Release notes from the blurrys-patreon-website repo \u00B7 package: Blurry's Java PvP 2.1.0-pre3.mcaddon",
      });
    }
    function relFlow(theme, ch) {
      send(ch, theme, {
        accent: "#e08a2b", title: "Patreon portal \u00B7 link flow",
        desc: "What the Blurry's Java PvP Patreon Access Portal does:",
        inner: md("- Connect your Patreon account\n- Link one Minecraft Bedrock account\n- The Verify Bot checks the account and shows its verification state\n- Download previews of Blurry's Java PvP\n- Run `/bp-config` to save your addon share code"),
        list: [{ label: "Release notes", act: "rel-notes", style: "secondary" }, { label: "Open patreon channel", goto: "patreon", style: "primary" }],
        footer: "Summary from the blurrys-patreon-website repo \u00B7 local demo, no sign-in or payment",
      });
    }

    /* ---------- actions (button clicks in chat) ---------- */
    var ACTS = {
      "demo-owner": function (theme, ch) { demoOwner = true; cmdBpUpdate(theme, ch); },
      "demo-guest": function (theme, ch) { demoOwner = false; cmdBpUpdate(theme, ch); },
      xplb: function (theme, ch, arg) { cmdLeaderboard(theme, ch, arg); },
      daily: function (theme, ch) { cmdDaily(theme, ch); },
      "bvb-confirm": function (theme, ch) {
        var b = bvbS();
        if (!b.pending) { send(ch, theme, { accent: "#ed4245", title: "Link Minecraft Account", desc: "No link request is waiting. Run <code>/bp-link</code> again.", footer: "Blurry's Verify Bot \u00B7 local demo" }); return; }
        b.tag = b.pending;
        b.xuid = fakeXuid(b.tag);
        b.pending = null;
        saveB(b);
        bvbAccount(theme, ch, "Your Minecraft account is linked. Verification: <strong>Verified</strong>. Run <code>/bp-config</code> to save your addon share code.");
      },
      "bvb-cancel": function (theme, ch) {
        var b = bvbS();
        b.pending = null;
        saveB(b);
        send(ch, theme, { accent: "#4e5058", title: "Cancelled", desc: "Nothing changed.", footer: "Blurry's Verify Bot \u00B7 local demo" });
      },
      "bvb-unlink": function (theme, ch) {
        send(ch, theme, {
          accent: "#ed4245", title: "Confirm Unlink",
          desc: "Are you sure you want to unlink your Minecraft account?<br><br>This action will remove your linked account.",
          list: [{ label: "Yes, Unlink", act: "bvb-unlink-yes", style: "danger" }, { label: "Cancel", act: "bvb-cancel", style: "secondary" }],
          footer: "Blurry's Verify Bot \u00B7 local demo",
        });
      },
      "bvb-unlink-yes": function (theme, ch) {
        var b = bvbS();
        var had = !!b.tag;
        b.tag = null; b.xuid = null; b.pending = null; b.patreon = false;
        saveB(b);
        send(ch, theme, { accent: "#23a55a", title: "Account unlinked", desc: had ? "Your Minecraft account was unlinked." : "No Minecraft account was linked.", footer: "Blurry's Verify Bot \u00B7 local demo" });
      },
      "bvb-update": function (theme, ch) {
        send(ch, theme, { accent: "#23a55a", title: "Updater", desc: "Already up to date.", footer: "Blurry's Verify Bot \u00B7 local demo" });
      },
      "bvb-reload": function (theme, ch) {
        var b = bvbS();
        b.history = (b.history || []).concat([{ at: "Today at " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), outcome: "deployed", sha: "0f1313d" }]).slice(-3);
        saveB(b);
        send(ch, theme, { accent: "#23a55a", title: "Updater", desc: "Updated to <code>0f1313d</code>. Reloaded: cogs.admin, cogs.minecraft, cogs.staff.", footer: "Blurry's Verify Bot \u00B7 local demo" });
      },
      "bvb-rollback": function (theme, ch) {
        var b = bvbS();
        if (!b.history || !b.history.length) { send(ch, theme, { accent: "#ed4245", title: "Updater", desc: "No successful deploy in history to roll back to.", footer: "Blurry's Verify Bot \u00B7 local demo" }); return; }
        var last = b.history.pop();
        saveB(b);
        send(ch, theme, { accent: "#f0b232", title: "Updater", desc: "Rolled back to <code>" + esc(last.sha) + "</code>.", footer: "Blurry's Verify Bot \u00B7 local demo" });
      },
      "bvb-restart": function (theme, ch) {
        send(ch, theme, {
          accent: "#ed4245", title: "Confirm Restart",
          desc: "The process will exit so the supervisor can start the updated code. Expect a few seconds of downtime.",
          list: [{ label: "Restart now", act: "bvb-restart-yes", style: "danger" }, { label: "Cancel", act: "bvb-cancel", style: "secondary" }],
          footer: "Blurry's Verify Bot \u00B7 local demo",
        });
      },
      "bvb-restart-yes": function (theme, ch) {
        var b = bvbS();
        b.history = (b.history || []).concat([{ at: "Today at " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), outcome: "deployed", sha: "0f1313d" }]).slice(-3);
        saveB(b);
        send(ch, theme, { accent: "#23a55a", title: "Restarting", desc: "Restarting. The bot will be back in a few seconds.", footer: "Blurry's Verify Bot \u00B7 local demo" });
      },
      "pxc-account": function (theme, ch) { pxcAccount(theme, ch); },
      "pxc-token": function (theme, ch) { pxcTokenPanel(theme, ch); },
      "pxc-confirm": function (theme, ch) {
        var p = pxcS();
        if (!p.pending || Date.now() >= (p.pendingUntil || 0)) { p.pending = null; saveP(p); send(ch, theme, { accent: "#ed4245", title: "Connect Minecraft account", desc: "No profile is waiting for confirmation. Run <code>/connect</code> again.", footer: "ProxiChat \u00B7 local demo" }); return; }
        p.tag = p.pending; p.pending = null; p.world = false; p.code = null;
        saveP(p);
        send(ch, theme, {
          accent: "#a870ff", title: "Minecraft account linked",
          desc: "<strong>" + esc(p.tag) + "</strong> is linked to ProxiChat.",
          inner: fields([["Gamertag", esc(p.tag)], ["Voice channel", "ProxiChat \u00B7 " + esc(p.tag) + " (private)"], ["Next step", "Join your voice channel and the relay bot joins too."]]),
          list: [{ label: "Your account", act: "pxc-account", style: "secondary" }, { label: "Get a world token", act: "pxc-token", style: "primary" }],
          footer: "ProxiChat \u00B7 local demo \u00B7 no real Discord account or voice channel is touched",
        });
      },
      "pxc-cancel": function (theme, ch) {
        var p = pxcS();
        p.pending = null;
        saveP(p);
        send(ch, theme, { accent: "#4e5058", title: "Cancelled", desc: "Nothing changed.", footer: "ProxiChat \u00B7 local demo" });
      },
      "pxc-newtoken": function (theme, ch) {
        var p = pxcS();
        if (!p.tag) { send(ch, theme, { accent: "#ed4245", title: "Authenticate your world", desc: md(PXC_NOACC), footer: "ProxiChat \u00B7 local demo" }); return; }
        p.code = genCode();
        p.codeUntil = Date.now() + 300000;
        saveP(p);
        pxcTokenPanel(theme, ch);
      },
      "pxc-auth": function (theme, ch) {
        var p = pxcS();
        if (!p.tag) { send(ch, theme, { accent: "#ed4245", title: "Authenticate your world", desc: md(PXC_NOACC), footer: "ProxiChat \u00B7 local demo" }); return; }
        if (!p.code || Date.now() >= (p.codeUntil || 0)) { send(ch, theme, { accent:"#ed4245", title:"World code expired", desc:"Run /token to generate a new code.", footer:"ProxiChat · local demo" }); return; }
        p.world = true; p.code = null; p.codeUntil = 0;
        saveP(p);
        send(ch, theme, {
          accent: "#23a55a", title: "World verified",
          desc: "Your Minecraft world is now authenticated with ProxiChat.",
          inner: fields([["Gamertag", esc(p.tag)], ["Authenticated worlds", "1"], ["Next in-game", "<code>/proxichat:group</code> \u00B7 up to 15 players"]]),
          list: [{ label: "Your account", act: "pxc-account", style: "primary" }],
          footer: "ProxiChat \u00B7 local demo \u00B7 the code was not sent to any server",
        });
      },
      "pxc-delete": function (theme, ch) {
        send(ch, theme, {
          accent: "#ed4245", title: "Delete account",
          desc: "This removes your linked Minecraft account, your private voice channel and any authenticated worlds.",
          list: [{ label: "Delete account", act: "pxc-delete-yes", style: "danger" }, { label: "Cancel", act: "pxc-cancel", style: "secondary" }],
          footer: "ProxiChat \u00B7 local demo",
        });
      },
      "pxc-delete-yes": function (theme, ch) {
        saveP({ tag: null, xuid: null, world: false, code: null, pending: null });
        send(ch, theme, { accent: "#23a55a", title: "Account deleted", desc: "Your ProxiChat account was deleted.", footer: "ProxiChat \u00B7 local demo" });
      },
      "pxc-demo": function () { openDemo(); },
      "pxc-room": function (theme, ch) { pxcRoom(theme, ch); },
      "rel-notes": function (theme, ch) { relNotes(theme, ch); },
      "rel-flow": function (theme, ch) { relFlow(theme, ch); },
    };

    /* ---------- click bridge for [data-bot] buttons ---------- */
    document.addEventListener("click", function (e) {
      var t = e.target instanceof Element ? e.target.closest("[data-bot]") : null;
      if (!t) return;
      var fn = ACTS[t.dataset.bot];
      if (!fn) return;
      e.preventDefault();
      var ch = H.state.channelId;
      if (/^(bvb-(update|reload|rollback|restart(?:-yes)?)|demo-(owner|guest))$/.test(t.dataset.bot) && H.state.guildId !== "verify") return;
      if (/^bvb-(update|reload|rollback|restart(?:-yes)?)$/.test(t.dataset.bot) && !demoOwner) { cmdBpUpdate(H.themeOfChannel(ch), ch); return; }
      fn(H.themeOfChannel(ch), ch, t.dataset.arg || "");
    });

    /* ---------- command entry points ---------- */
    function run(name, args, ch) {
      var theme = H.themeOfChannel(ch);
      switch (name) {
        case "profile": cmdProfile(theme, ch); break;
        case "leaderboard": cmdLeaderboard(theme, ch, args); break;
        case "daily": cmdDaily(theme, ch); break;
        case "connect": cmdConnect(theme, ch, args); break;
        case "account": pxcAccount(theme, ch); break;
        case "token": pxcTokenPanel(theme, ch); break;
        case "addon": cmdAddon(theme, ch); break;
        case "credits": cmdCredits(theme, ch); break;
        case "bp-link": cmdBpLink(theme, ch, args); break;
        case "bp-ping": {
          var t0 = performance.now();
          setTimeout(function () {
            var ms = Math.max(1, Math.round(performance.now() - t0));
            send(ch, theme, { accent: "#2b2d31", title: "\u{1F3D3} Pong!", desc: "Latency: <strong>" + ms + "ms</strong>", eph: true, delay: 0, footer: "Blurry's Verify Bot \u00B7 local reply, no network hop" });
          }, 60);
          break;
        }
        case "bp-config": cmdBpConfig(theme, ch, args); break;
        case "bp-update": cmdBpUpdate(theme, ch); break;
      }
    }

    /* ---------- XP for messages (EanXP: 15-25 XP, 60 s cooldown) ---------- */
    function onUserMessage() {
      var s = xpS(), now = Date.now();
      if (now - (s.lastMsg || 0) < 60000) return;
      s.text += 15 + Math.floor(Math.random() * 11);
      s.messages = (s.messages || 0) + 1;
      s.lastMsg = now;
      saveXp(s);
    }

    /* ---------- links and demo buttons inside cameo cards ---------- */
    function cameoLinks(c, theme) {
      var ore = theme === "ore", out = [];
      if (c.id === "proxichat") {
        out.push(btnHtml(ore, { label: "Voice demo", act: "pxc-demo", style: "primary" }));
        out.push(btnHtml(ore, { label: "Voice room preview", act: "pxc-room", style: "secondary" }));
      }
      (c.links || []).forEach(function (l) { out.push(btnHtml(ore, { label: l.label, href: l.url, style: "secondary" })); });
      if (c.id === "deskwell") out.push(btnHtml(ore, { label: "Open cameo hunt", goto: "cameo-hunt", style: "secondary" }));
      return out.length ? '<div class="cameo-links">' + out.join("") + "</div>" : "";
    }

    return {
      names: NAMES,
      has: function (n) { return NAMES.indexOf(n) !== -1; },
      run: run,
      onUserMessage: onUserMessage,
      cameoLinks: cameoLinks,
    };
  };
})();
