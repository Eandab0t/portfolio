/* Original pixel art, avatars, project thumbnails and tile textures.
   Everything is drawn locally on small canvases -> data URLs. No image files. */
(function () {
  "use strict";

  /* ---------- 8x8-ish pixel art ---------- */
  var ART = {
    creeper: {
      palette: { X: "#8be36f" },
      rows: ["........", ".XX..XX.", ".XX..XX.", "...XX...", "..XXXX..", "..XXXX..", "..X..X..", "........"],
    },
    sword: {
      palette: { H: "#ffffff", L: "#c9d3e0", h: "#8a97ab", g: "#b07a3a", G: "#f2c14e" },
      rows: ["......HH", ".....HLh", "....HLh.", "...HLh..", "..HLh...", ".gHh....", "gGh.....", "gg......"],
    },
    pickaxe: {
      palette: { H: "#d9e2ef", L: "#9fb0c7", S: "#b07a3a", s: "#7a5228" },
      rows: ["..HHHH..", ".HLLLLH.", "HL....LH", "......sS", ".....sS.", "....sS..", "...sS...", "..sS...."],
    },
    diamond: {
      palette: { G: "#22b8cf", W: "#7ff0ff", L: "#ffffff" },
      rows: ["...GG...", "..GWWG..", ".GWWWWG.", "GWWLLWWG", "GWWLLWWG", ".GWWWWG.", "..GWWG..", "...GG..."],
    },
    heart: {
      palette: { X: "#ff4d5a" },
      rows: [".XX.XX..", "XXXXXXX.", "XXXXXXX.", ".XXXXX..", "..XXX...", "...X...."],
    },
    grass: {
      palette: { G: "#6cc551", g: "#3f8f3a", D: "#8b5a2b", d: "#6b431f" },
      rows: ["GGgGGgGG", "GgGggGgG", "GGGGGGGG", "GGgGGgGG", "DDdDdDDd", "DdDDDdDD", "DDdDdDDd", "DDDdDDdD"],
    },
    ore: {
      palette: { S: "#7d7d7d", s: "#5d5d5d", D: "#2bb8d4", W: "#a8f4ff" },
      rows: ["sSSSSSsS", "SSDWSSSS", "sSDDSSsS", "SSSSSDWs", "SsSSDDSS", "SDWSSSsS", "sSSSSSSS", "SSsSSSsS"],
    },
    moss: {
      palette: { M: "#6fa83f", m: "#4a7a2b", L: "#9bd45f" },
      rows: ["MLmMMmMM", "mMMMmMLm", "MMmMmMMm", "mMMMMmMM", "MMmMLMmM", "mMMMmmMm", "MMmMMMmM", "mMmMMLmM"],
    },
    play: {
      palette: { X: "#ffffff" },
      rows: ["X.......", "XXX.....", "XXXXX...", "XXXXXXX.", "XXXXXXX.", "XXXXX...", "XXX.....", "X......."],
    },
    note: {
      palette: { X: "#ffffff" },
      rows: ["....XXXX", "....X..X", "....X..X", "....X...", "....X...", "..XXX...", ".XXXX...", "..XX...."],
    },
    signal: {
      palette: { X: "#4ade80" },
      rows: ["......XX", "......XX", "....X.XX", "....X.XX", "..X.X.XX", "..X.X.XX", "X.X.X.XX", "X.X.X.XX"],
    },
    chat: {
      palette: { X: "#ffffff" },
      rows: [".XXXXX..", "XXXXXXX.", "XXXXXXX.", "XXXXXXX.", ".XXXXX..", "..XX....", "..X....."],
    },
    bolt: {
      palette: { X: "#ffffff" },
      rows: ["....XX.", "...XX..", "..XX...", ".XXXXX.", "...XX..", "..XX...", ".XX....", ".X....."],
    },
    leaf: {
      palette: { X: "#7ed957" },
      rows: ["......XX", "....XXXX", "...XXXXX", "..XXXXXX", ".XXXXXX.", ".XXXXX..", ".XXX....", "..X....."],
    },
    grid: {
      palette: { X: "#ffffff" },
      rows: ["XXXXXXXX", "X..X..XX", "XXXXXXXX", "X..X..XX", "XXXXXXXX", "X..X..XX", "XXXXXXXX", "........"],
    },
    cube: {
      palette: { X: "#ffffff" },
      rows: ["..XXXX..", ".X....X.", "X..XX..X", "X.X..X.X", "X.X..X.X", "X..XX..X", ".X....X.", "..XXXX.."],
    },
    globe: {
      palette: { X: "#ffffff" },
      rows: ["..XXXX..", ".X.XX.X.", "X..XX..X", "XXX..XXX", "XXX..XXX", "X..XX..X", ".X.XX.X.", "..XXXX.."],
    },
    logo: {
      palette: { X: "#ffffff" },
      rows: ["........", ".XXXXXX.", ".XXXXXX.", ".XX.....", ".XXXXX..", ".XX.....", ".XXXXXX.", ".XXXXXX."],
    },
    star: {
      palette: { X: "#ffd24a" },
      rows: ["...XX...", "...XX...", "..XXXX..", "XXXXXXXX", "XXXXXXXX", "..XXXX..", "...XX...", "...XX..."],
    },
    server: {
      palette: { X: "#eef2fa", D: "#8d9ab5", L: "#6ff09a" },
      rows: [".XXXXXX.", "XDDDDDDX", "XDLLDDDX", "XDDDDDDX", "XXXXXXXX", "XDDDDDDX", "XDLLLDDX", "XXXXXXXX"],
    },
  };

  /* ---------- helpers ---------- */
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    var a = typeof seed === "number" ? seed : hashStr(String(seed));
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeCanvas(w, h) {
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  /* ---------- icon(name) ---------- */
  var iconUrls = Object.create(null);
  function icon(name) {
    if (iconUrls[name]) return iconUrls[name];
    var art = ART[name];
    if (!art) return "";
    var cell = 8; // 8 device px per art pixel
    var cols = 0;
    art.rows.forEach(function (r) { cols = Math.max(cols, r.length); });
    var c = makeCanvas(cols * cell, art.rows.length * cell);
    var ctx = c.getContext("2d");
    art.rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var col = art.palette[row[x]];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    });
    return (iconUrls[name] = c.toDataURL("image/png"));
  }

  /* ---------- avatar(seed, palette) : symmetric 8x8 pixel face ---------- */
  function avatar(seed, palette) {
    var pal = palette || ["#2b2d31", "#5865f2", "#a6b0ff", "#141735"];
    var cell = 8, n = 8;
    var c = makeCanvas(n * cell, n * cell);
    var ctx = c.getContext("2d");
    var rnd = rng(seed + "|avatar");
    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, c.width, c.height);
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n / 2; x++) {
        var r = rnd();
        var col = null;
        if (r < 0.44) col = pal[1];
        else if (r < 0.56) col = pal[2];
        else if (r < 0.62) col = pal[3];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x * cell, y * cell, cell, cell);
        ctx.fillRect((n - 1 - x) * cell, y * cell, cell, cell);
      }
    }
    return c.toDataURL("image/png");
  }

  /* ---------- thumb(iconName, [c1, c2]) : 12x12 tile with icon ---------- */
  var thumbUrls = new Map();
  function thumb(iconName, bg) {
    bg = bg || ["#5865f2", "#3b43b5"];
    var key = JSON.stringify([iconName, bg]);
    if (thumbUrls.has(key)) return thumbUrls.get(key);
    var art = ART[iconName];
    var n = 12, cell = 8;
    var c = makeCanvas(n * cell, n * cell);
    var ctx = c.getContext("2d");
    var rnd = rng(iconName + "|thumb");
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        ctx.fillStyle = x + y >= 13 ? bg[1] : bg[0];
        ctx.fillRect(x * cell, y * cell, cell, cell);
        if (rnd() < 0.07) {
          ctx.fillStyle = x + y >= 13 ? bg[0] : bg[1];
          ctx.fillRect(x * cell, y * cell, cell, cell);
        }
      }
    }
    if (art) {
      var rows = art.rows;
      var cols = 0;
      rows.forEach(function (r) { cols = Math.max(cols, r.length); });
      var ox = Math.floor((n - cols) / 2), oy = Math.floor((n - rows.length) / 2);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      rows.forEach(function (row, ry) {
        for (var rx = 0; rx < row.length; rx++) {
          if (art.palette[row[rx]]) ctx.fillRect((ox + rx + 1) * cell, (oy + ry + 1) * cell, cell, cell);
        }
      });
      rows.forEach(function (row, ry) {
        for (var rx = 0; rx < row.length; rx++) {
          var col = art.palette[row[rx]];
          if (!col) continue;
          ctx.fillStyle = col;
          ctx.fillRect((ox + rx) * cell, (oy + ry) * cell, cell, cell);
        }
      });
    }
    var url = c.toDataURL("image/png");
    thumbUrls.set(key, url);
    return url;
  }

  /* ---------- texture(kind) : 16x16 logical tile, 128x128 png ---------- */
  var TEXTURES = {
    stone: ["#2c2e32", "#313439", "#282a2e", "#35383d", "#2a2c30"],
    deepslate: ["#1b1c1f", "#202124", "#17181a", "#242528", "#1d1e21"],
    dirt: ["#4a3220", "#3f2b1b", "#553a25", "#352416", "#4f3522"],
    grass: ["#4f9a3f", "#458a37", "#5aa848", "#3f7f32", "#61b24f"],
    moss: ["#5b8f3a", "#4f7f31", "#6aa247", "#44702b", "#74ad52"],
    planks: ["#8a6a3f", "#7d5f37", "#96754a", "#6f5430"],
  };
  function texture(kind) {
    var cols = TEXTURES[kind] || TEXTURES.stone;
    var n = 16, cell = 8;
    var c = makeCanvas(n * cell, n * cell);
    var ctx = c.getContext("2d");
    var rnd = rng(kind + "|tex");
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        var i;
        if (kind === "planks") {
          i = (y % 4 === 0) ? 3 : Math.floor(rnd() * cols.length);
          if (x === ((y < 8) ? 7 : 12) && y % 4 !== 0) i = 3;
        } else {
          i = Math.floor(rnd() * cols.length);
        }
        ctx.fillStyle = cols[i];
        ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    }
    return c.toDataURL("image/png");
  }

  window.Pixel = { icon: icon, avatar: avatar, thumb: thumb, texture: texture };
})();
