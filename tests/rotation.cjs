/* Run with node tests/rotation.cjs. No dependencies or personal log required. */
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const memory = new Map();
const context = vm.createContext({
  localStorage: {
    getItem: key => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value)
  }
});
context.window = context;
for (const file of ["plan", "store", "logic", "travel", "workouts"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/" + file + ".js"), "utf8"), context);
}
const {Store, Logic, Travel} = context;
const day = "2015-01-01";
const entry = kg => ({exerciseId: "goblet-squat", sets:[{weight:kg,reps:9,side:null}]});
const session = (template, id, kg) => ({id:String(id),date:day,template,soreAtStart:false,entries:[entry(kg)],painCheck:null});
const backup = state => JSON.parse(Store.exportJson(state));
for (let length = 0; length <= 24; length++) {
  const v1 = backup(Store.defaults());
  delete v1.travel;
  v1.schemaVersion = 1;
  for (let i=0;i<length;i++) {
    v1.sessions.push(session(i<8 ? Logic.PHASE1_ORDER[i%2] : Logic.PHASE2_ORDER[i%4],i,13));
  }
  const old = JSON.stringify(v1);
  const data = Store.importJson(old);
  const next = Logic.suggest(data);
  const last = Logic.lastSetsFor(data,"goblet-squat");
  const draft = {template:next.template, date:day, soreAtStart:null, entries:[entry(11)]};
  data.activeSession = draft;
  data.travel.enabled = true;
  data.travel.sessions.push(session(Travel.id,"away",5));
  data.travel.activeSession = {...draft,template:Travel.id};
  data.travel.mobility[day] = [true,true,false,false,false,false];
  const restored = Store.importJson(Store.exportJson(data));
  assert.deepEqual(backup(restored), backup(data));
  assert.deepEqual(Logic.suggest(restored),next);
  assert.deepEqual(backup(restored.activeSession),draft);
  assert.deepEqual(backup(Logic.lastSetsFor(restored,"goblet-squat")),backup(last));
  assert.equal(Logic.lastSetsFor(restored.travel,"goblet-squat").sets[0].weight,5);
  assert.equal(Travel.stats(restored.travel).quick,1);
  assert.equal(Travel.stats(restored.travel).full,0);
  restored.travel.mobility[day].fill(true);
  assert.equal(Travel.stats(restored.travel).full,1);
  assert.equal(Travel.stats(restored.travel).quick,0);
  restored.travel.since = "2015-01-02";
  assert.equal(Travel.stats(restored.travel).strength,0);
  assert.equal(restored.travel.sessions.length,1);
  assert.deepEqual(backup(restored.sessions),v1.sessions);
}
const initial = Store.load();
assert.equal(Store.save(initial),true);
const otherTab = Store.exportJson(initial);
memory.set(Store.KEY,otherTab);
assert.equal(Store.save(initial),false);
assert.equal(memory.get(Store.KEY),otherTab);
assert.throws(()=>Store.importJson('{"schemaVersion":1}'));
assert.throws(()=>Store.importJson('{"schemaVersion":42}'));
console.log("Passed rotation, history, drafts, trip totals, backups and stale-save tests.");
const W = context.TravelWorkouts;
const exercises = new Set(Object.keys(W.byId));
assert.equal(exercises.size, Object.values(W.groups).flat().length);
assert.equal(exercises.size, new Set(Object.values(W.groups).flat()).size);
let swaps = 0;
for (const source of Object.keys(W.names)) {
  const layout = W.build(source);
  for (const slot of layout.slots) {
    assert(exercises.has(slot.id) && W.equipment[slot.id] && W.backups[slot.id].length);
    const choices = W.backups[slot.id].filter(id => !layout.slots.some(s=>s.id===id));
    assert(choices.length > 0);
    for (const alt of choices) {
      assert(exercises.has(alt) && W.equipment[alt]);
      const copy = W.build(source);
      const selected = copy.slots.find(s=>s.base===slot.base);
      selected.id = alt;
      assert.equal(W.exercise(copy,selected).exerciseId,alt);
      const current = Store.defaults();
      const record = {...session(Travel.id,"travel",4),layout:copy};
      record.entries[0].exerciseId = alt;
      current.travel.sessions.push(record);
      current.travel.activeSession = {date:day, template:Travel.id, soreAtStart:null, entries:record.entries,layout:copy};
      const restored = Store.importJson(Store.exportJson(current));
      assert.deepEqual(backup(restored),backup(current));
      assert.equal(Logic.suggest(restored).sessionNumber,1);
      assert.equal(Logic.lastSetsFor(restored,alt),null);
      assert.equal(Logic.lastSetsFor(restored.travel,alt).sets[0].weight,4);
      swaps++;
    }
  }
}
const oldTravel = backup(Store.defaults());
oldTravel.schemaVersion = 2;
delete oldTravel.travel.extras;
oldTravel.travel.sessions.push(session(Travel.id,"old",9));
const migrated = Store.importJson(JSON.stringify(oldTravel));
assert.deepEqual(backup(migrated.travel.sessions),oldTravel.travel.sessions);
assert.equal(migrated.schemaVersion,3);
const bad = W.build("upper-b");
bad.slots[1].id=bad.slots[0].id;
assert.throws(()=>W.validate(bad,[]));
console.log("Passed " + swaps + " backup choices, version 2 migration and duplicate exercise validation.");
