// Run: node tests/portfolio-routing.test.js
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const landingPath = path.join(__dirname,"../index.html");
const landingHtml = fs.readFileSync(landingPath,"utf8");
const readme = fs.readFileSync(path.join(__dirname,"../README.md"),"utf8");
const context = {window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../assets/js/data.js"),"utf8"),context);
const d=context.window.PORTFOLIO;
const ids=d.guilds.flatMap(g=>g.channels.map(c=>c.id));
assert.equal(new Set(ids).size,ids.length);
for(const g of d.guilds) {
  assert(g.channels.some(c=>c.id===g.home));
  for(const c of g.channels) for(const n of c.commands||[]) assert(d.commandsFor(g).some(cmd=>cmd.name===n));
}
for(const [id,command] of [["eanxp","profile"],["verify","bp-link"],["proxi","token"]]) {
  assert.equal(d.guilds.filter(g=>d.commandsFor(g).some(c=>c.name===command)).map(g=>g.id).join(","),id);
}
assert(d.projects.find(p=>p.id==="blurrys-java-pvp").description.includes("Blurry owns the addon"));
console.log("Portfolio route and command checks passed");

assert(d.guilds.find(g=>g.id==="proxi").channels.some(c=>c.voice));
for(const g of d.guilds.filter(g=>g.botName)) assert(g.channels.some(c=>c.name==="commands"));

// Public project links must not regress to a private or superseded repository.
assert(d.projects.find(p=>p.id==="pocketforge").links.some(l=>l.url==="https://github.com/Eandab0t/iOS-Terminal-Research"));
assert(!d.projects.find(p=>p.id==="ean-hub").links.some(l=>l.url==="https://github.com/Eandab0t/EAN-Hub"));
assert(!JSON.stringify(d.moreRepos).includes("github.com/Eandab0t/PocketForge"));

assert(d.guilds.find(g=>g.id==="hq").channels.some(c=>c.id==="skills"));
for(const id of d.owner.professional.selected) { assert(d.projects.some(p=>p.id===id)); assert(d.owner.professional.cases[id]); assert(d.guilds[0].channels.some(c=>c.project===id)); }

// Keep the static recruiter cards aligned with the canonical project case stages.
for(const id of d.owner.professional.selected) {
  const channel=d.guilds.flatMap(g=>g.channels).find(c=>c.project===id);
  assert(channel,`missing channel for selected project ${id}`);
  const card=landingHtml.match(new RegExp(`<a class="project" href="interactive\\.html#/hq/${channel.id}">([\\s\\S]*?)</a>`));
  assert(card,`missing landing card for ${id}`);
  const stage=card[1].match(/<span class="stage">([^<]*)<\/span>/);
  assert(stage,`missing landing stage for ${id}`);
  assert.equal(stage[1],d.owner.professional.cases[id].stage,`landing stage drift for ${id}`);
}

// Social metadata must match the existing title/description and the documented live site.
function meta(attribute,value) {
  const found=landingHtml.match(new RegExp(`<meta\\s+${attribute}="${value}"\\s+content="([^"]*)"`));
  assert(found,`missing ${attribute}=${value}`);
  return found[1];
}
const title=landingHtml.match(/<title>([^<]*)<\/title>/)?.[1];
const description=meta("name","description");
const liveSite=readme.match(/^- Live site: (https:\/\/\S+)/m)?.[1];
assert(title && liveSite,"missing title or documented live site URL");
assert.equal(landingHtml.includes(`<link rel="canonical" href="${liveSite}">`),true,"canonical URL differs from README live site");
assert.equal(meta("property","og:title"),title);
assert.equal(meta("property","og:description"),description);
assert.equal(meta("property","og:type"),"website");
assert.equal(meta("property","og:url"),liveSite);
const imageUrl=new URL("assets/img/owner.webp",liveSite).href;
assert.equal(meta("property","og:image"),imageUrl);
assert.equal(meta("name","twitter:card"),"summary");
assert.equal(meta("name","twitter:title"),title);
assert.equal(meta("name","twitter:description"),description);
assert.equal(meta("name","twitter:image"),imageUrl);
assert(fs.existsSync(path.join(__dirname,"..","assets/img/owner.webp")),"social preview image asset is missing");
assert(landingHtml.includes("Independent portfolio · No site analytics"),"privacy copy must stay narrowly scoped");
