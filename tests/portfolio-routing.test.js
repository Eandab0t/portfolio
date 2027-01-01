// Run: node tests/portfolio-routing.test.js
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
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
