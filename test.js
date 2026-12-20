// Run with node test.js. Exercise the browser parser without opening a real log.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = file => fs.readFileSync(__dirname + "/" + file, "utf8");
const html = read("index.html");
const context = vm.createContext({
  window: {},
  document: {
    getElementById(id) {
      assert.ok(html.includes('id="' + id + '"'), id);
      return {};
    },
    querySelector: () => ({}),
    querySelectorAll: () => []
  }
});
vm.runInContext(read("locations.js"), context);
vm.runInContext(read("app.js").replace("  init();",
  "  window.api = { restoredStartDate, classify, refreshClassification, parseLines, recalculateRunCounts, renderSummary, renderTable, state, els, humanizeCode };"), context);
const api = context.window.api;
assert.equal(api.state.startDate, "2026-12-11");
assert.equal(api.restoredStartDate({version:13, startDate:"2026-05-29"}), "2026-12-11");
assert.equal(api.restoredStartDate({version:13, startDate:"2026-06-02"}), "2026-06-02");
assert.equal(api.restoredStartDate({version:14, startDate:"2026-05-29"}), "2026-05-29");
const ids = new Set();
for (const [name, type, , , codes] of context.window.POE2_LOCATION_DATA.maps) {
  for (const id of typeof codes === "string" ? [codes] : Object.keys(codes || {})) {
    assert.ok(!ids.has(id.toLowerCase()), id);
    ids.add(id.toLowerCase());
    const record = api.refreshClassification({ name: api.humanizeCode(id), code: id });
    assert.equal(record.name, name, id);
    assert.equal(record.type, type, id);
  }
}
assert.ok(ids.size >= 240);
assert.equal(api.classify("Oasis", "MapOasis").type, "map");
assert.equal(api.classify("The Oasis", "").type, "expedition");
assert.equal(api.classify("Vaal City", "MapOverlook").biome, "Island, Forest, Grass, Breach Stronghold");
assert.equal(api.classify("Unknown", "MapPortals").known, false);
const old = api.refreshClassification({name:"Hostage Encampment", code:"Conquerors_ForestCamp_Endgame", type:"town", deaths:["t"]});
assert.equal(old.type, "conquerors");
assert.deepEqual(old.deaths, ["t"]);
const lines = ["MapBirdColony", "Conquerors_ForestCamp_Endgame", "MapBirdColony", "MapHideoutEstate_Claimable", "MapCabaret"].flatMap((code, i) => {
  const time = "2026/12/12 10:0" + i + ":00";
  const line = time + ' Generating level 80 area "' + code + '" with seed ' + i;
  return i === 4 ? [line, time + " [LOADING SCREEN] (Cabaret) Duration = 1.2"] : [line];
});
const {records} = api.parseLines(lines, {reset:true});
api.recalculateRunCounts();
api.renderSummary();
assert.equal(records.length, 4);
assert.equal(records[1].durationMs, 60000);
assert.equal(records[2].runCount, 2);
assert.equal(records[2].durationMs, 60000);
assert.equal(records[3].boss, "Valentino, the Bohemian");
assert.equal(api.els.conquerorsCount.textContent, 1);
assert.equal(api.els.mapCount.textContent, 3);
api.state.activeFilter = "conquerors";
api.renderTable();
assert.match(api.els.historyBody.innerHTML, /Hostage Encampment/);
assert.doesNotMatch(api.els.historyBody.innerHTML, /Cabaret/);
console.log(ids.size, "area IDs verified. Parser and filter checks passed.");
