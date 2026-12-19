/* Travel copies point to the original movement IDs. Only a travel draft can be edited. */
window.TravelWorkouts = (function () {
  "use strict";
  var sessions = window.PLAN.sessions;
  var names = { "travel-full":"Quick full body", "lower-a":"Lower A", "upper-a":"Upper A",
    "lower-b":"Lower B", "upper-b":"Upper B", "phase1-a":"Full body A", "phase1-b":"Full body B",
    custom:"Build your own" };
  var byId = Object.create(null);
  var groups = {
    "Lower body": ["goblet-squat","dumbbell-romanian-deadlift","split-squat-or-low-step-up",
      "supported-split-squat","reverse-lunge","dumbbell-hip-thrust","glute-bridge","leg-curl-machine",
      "calf-raise","single-leg-calf-raise","ankle-circuit"],
    "Upper body": ["dumbbell-bench-press","incline-dumbbell-press","high-incline-dumbbell-press",
      "half-kneeling-one-arm-overhead-press","lat-pulldown","seated-cable-row","chest-supported-dumbbell-row",
      "one-arm-dumbbell-row","lateral-raise","cable-face-pull","cable-rear-delt-fly-or-band-pull-apart",
      "cable-external-rotation","optional-arms"],
    "Core and carries": ["dead-bug","pallof-press","side-plank-balance","suitcase-carry"],
    "Hotel alternatives": []
  };
  var equipment = {
    "goblet-squat":"One dumbbell", "dumbbell-romanian-deadlift":"Dumbbells",
    "split-squat-or-low-step-up":"Stable support", "supported-split-squat":"Stable support",
    "reverse-lunge":"Bodyweight or dumbbells", "dumbbell-hip-thrust":"Bench and dumbbell",
    "glute-bridge":"Mat", "leg-curl-machine":"Leg curl machine", "calf-raise":"Wall or rail",
    "single-leg-calf-raise":"Wall or rail", "ankle-circuit":"Band or cable and wall",
    "dumbbell-bench-press":"Flat bench and dumbbells", "incline-dumbbell-press":"Incline bench and dumbbells",
    "high-incline-dumbbell-press":"Incline bench and dumbbells",
    "half-kneeling-one-arm-overhead-press":"Bench and dumbbell", "lat-pulldown":"Pulldown station",
    "seated-cable-row":"Low cable and seat", "chest-supported-dumbbell-row":"Incline bench and dumbbells",
    "one-arm-dumbbell-row":"Bench and dumbbell", "lateral-raise":"Light dumbbells",
    "cable-face-pull":"High cable and rope", "cable-rear-delt-fly-or-band-pull-apart":"Cable or band",
    "cable-external-rotation":"Cable", "optional-arms":"Dumbbells and cable",
    "dead-bug":"Mat", "pallof-press":"Cable", "side-plank-balance":"Mat", "suitcase-carry":"One dumbbell and space"
  };
  var measures = {"side-plank-balance":"sec", "suitcase-carry":"steps", "ankle-circuit":"rounds", "suitcase-hold":"sec", "wall-plank":"sec", "wall-side":"sec"};
  ["lower-a","upper-a","lower-b","upper-b","phase1-a","phase1-b"].forEach(function (k) {
    sessions[k].exercises.forEach(function (ex) {
      if (!byId[ex.exerciseId]) byId[ex.exerciseId] = ex;
    });
  });
  function add(id, name, gear, target, note, side) {
    groups["Hotel alternatives"].push(id);
    equipment[id] = gear;
    byId[id] = {exerciseId:id, name:name, target:target, note:note, perSide:!!side};
  }
  add("floor-knee-press","Half-kneeling press on mat","Padded mat and dumbbell","2 × 8–10 per side","Only if kneeling on the mat is comfortable.",true);
  add("seated-calf","Seated calf raise","Sturdy chair","2 × 12–15","Sit tall with feet flat. Lift both heels while keeping the balls of your feet down, then lower slowly.");
  add("sit-stand","Chair sit-to-stand","Sturdy chair","2 × 8–10","Set a firm chair against a wall. Lean forward, stand up through both feet, then sit down slowly.");
  add("free-hinge","Bodyweight hip hinge","No equipment","2 × 10","Soften your knees and move your hips back. Keep your back neutral and stand tall again.");
  add("supported-curl","Standing hamstring curl","Wall or rail","2 × 8–10 per side","Hold the support, keep your thighs parallel and bend one knee to bring the heel back. Pause and lower slowly. This is a lighter option.", true);
  add("wall-raises","Wall toe raises","Wall","2 × 10–15","Stand with your back against the wall, heels planted slightly forward. Lift your forefeet, then lower slowly. This covers only part of the ankle circuit.");
  add("wall-press","Wall push-up","Wall","2 × 8–10","Place both hands on a wall at chest height. Keep your body straight, bend your elbows gently, then push away. Step closer for less effort.");
  add("standing-row","Hand-supported dumbbell row","Dumbbell and stable support","2 × 10 per side","Keep both feet on the floor. Brace one hand on a fixed support, hinge forward and draw the other elbow toward your hip. Keep your torso still.",true);
  add("band-row","Standing band row","Band and secure anchor","2 × 10–12","With the band secured at torso height, stand tall and pull both elbows back. Return slowly. Use only a proper, stable anchor.");
  add("band-pulldown","Band pulldown","Seat, band and high anchor","2 × 10–12","Use a secure overhead band anchor. Sit tall and draw both elbows toward your ribs. Return slowly in a comfortable range.");
  add("band-pull","Band pull-apart","Light band","2 × 12–15","Hold a light band in front of your chest. Pull your hands apart with slightly bent elbows, keeping your shoulders down. Return slowly.");
  add("rear-raise","Seated rear-delt raise","Seat and light dumbbells","2 × 10–12","Sit with both feet planted. Tip forward at the hips. Lift the weights out to the sides with soft elbows, then lower slowly. Use a small comfortable range.");
  add("band-rotation","Band external rotation","Band and secure anchor","2 × 10 per side","Anchor a light band at elbow height. Keep your elbow at your side, bent 90 degrees. Rotate your forearm outward without turning your body.",true);
  add("side-rotation","Side-lying external rotation","Mat and optional light weight","2 × 8–10 per side","Lie on your side with the top elbow tucked and bent 90 degrees. Rotate the top forearm up slowly. Start unweighted and avoid lying on a painful shoulder.",true);
  add("arm-curl","Dumbbell curl","Dumbbells","1–2 × 12","Stand tall with elbows near your sides. Curl the weights without rocking back, then lower slowly.");
  add("arm-kickback","Dumbbell triceps kickback","Light dumbbell and support","1–2 × 12 per side","With feet planted, hinge at the hips and brace your free hand. Hold the upper arm still near your ribs and straighten the elbow, then lower slowly.",true);
  add("water-raise","Bottle lateral raise","Two light bottles","2 × 10–12","Hold two equal, sealed bottles. Raise your arms slightly forward of your sides without shrugging. Stop below shoulder height.");
  add("suitcase-hold","Suitcase hold","One dumbbell","2 × 20 sec per side","Stand tall with a weight at one side. Breathe steadily without leaning or twisting. Enter seconds for each side.",true);
  add("band-pallof","Band Pallof press","Band and secure anchor","2 × 10 per side","Secure the band at chest height. Stand sideways to the anchor and press the band forward with both hands. Keep your chest facing ahead.",true);
  add("wall-plank","Standing wall plank","Wall","2 × 20 sec","Place your forearms against the wall and take a small step back. Hold a straight line through your body while breathing normally.");
  add("wall-side","Standing side plank at wall","Wall","2 × 15 sec per side","Stand sideways beside the wall with your forearm against it below shoulder height. Step slightly away and hold steady. Skip if the shoulder is uncomfortable.",true);

  // The first options are the closest matches. A different movement is explicitly labeled.
  var backups = {
    "goblet-squat":["sit-stand","supported-split-squat"], "dumbbell-romanian-deadlift":["free-hinge","glute-bridge"],
    "split-squat-or-low-step-up":["supported-split-squat","sit-stand"], "supported-split-squat":["sit-stand","goblet-squat"],
    "reverse-lunge":["supported-split-squat","sit-stand"], "dumbbell-hip-thrust":["glute-bridge","free-hinge"],
    "glute-bridge":["free-hinge","dumbbell-romanian-deadlift"], "leg-curl-machine":["supported-curl"],
    "calf-raise":["seated-calf"], "single-leg-calf-raise":["calf-raise"], "ankle-circuit":["wall-raises"],
    "dumbbell-bench-press":["wall-press","incline-dumbbell-press"], "incline-dumbbell-press":["dumbbell-bench-press","wall-press"],
    "high-incline-dumbbell-press":["incline-dumbbell-press","wall-press"],
    "half-kneeling-one-arm-overhead-press":["high-incline-dumbbell-press","wall-press","floor-knee-press"],
    "lat-pulldown":["band-pulldown","standing-row"], "seated-cable-row":["chest-supported-dumbbell-row","standing-row","band-row"],
    "chest-supported-dumbbell-row":["standing-row","seated-cable-row","band-row"],
    "one-arm-dumbbell-row":["standing-row","chest-supported-dumbbell-row"], "lateral-raise":["water-raise"],
    "cable-face-pull":["band-pull","rear-raise"], "cable-rear-delt-fly-or-band-pull-apart":["rear-raise","band-pull"],
    "cable-external-rotation":["band-rotation","side-rotation"], "optional-arms":["arm-curl","arm-kickback"],
    "dead-bug":["wall-plank"], "pallof-press":["band-pallof","suitcase-hold","wall-plank"],
    "side-plank-balance":["wall-side","suitcase-hold"], "suitcase-carry":["suitcase-hold","wall-side"]
  };

  function build(source) {
    if (!Object.hasOwn(names, source)) source = "travel-full";
    var list = source === "custom" ? [] : sessions[source].exercises;
    return {source:source, slots:list.map(function (ex) { return {base:ex.exerciseId, id:ex.exerciseId}; })};
  }
  function validate(layout, entries) {
    if (!layout || !Object.hasOwn(names,layout.source) || !Array.isArray(layout.slots)) throw Error("Unknown travel workout.");
    var used = new Set();
    var slots = layout.slots.map(function (s) {
      if (!s || !byId[s.id] || !byId[s.base] || used.has(s.id)) throw Error("Invalid travel exercise list.");
      used.add(s.id);
      return {base:s.base, id:s.id};
    });
    if (entries.some(function (e) {return !used.has(e.exerciseId);})) throw Error("A travel set is missing its exercise.");
    return {source:layout.source,slots:slots};
  }
  function title(s) {
    return "Travel · " + (s.layout ? names[s.layout.source] : "Full body");
  }
  function exercise(layout, slot) {
    var original = layout.source === "custom" ? [] : sessions[layout.source].exercises;
    var ex = original.find(function (e) { return e.exerciseId === slot.id; }) || byId[slot.id];
    var result = Object.assign({},ex);
    if (!/^\d+(?:[-–]\d+)?\s*[x×]/.test(result.target) && !/rounds/.test(result.target)) result.target = "2 × " + result.target;
    if (layout.source === "travel-full" && slot.id !== slot.base) {
      result.target = result.target.replace(/^3 x /, "2 × ");
    }
    if (slot.id === "ankle-circuit") result.note = byId[slot.id].note + " Enter the number of completed rounds.";
    if (slot.id === "one-arm-dumbbell-row") result.note = "Use the padded bench if comfortable. Choose the hand-supported row to keep both feet down.";
    if (slot.id === "standing-row" && slot.base === "lat-pulldown") result.note = "This is a horizontal pull. Skip it if you already have enough rows. " + result.note;
    if (slot.id === "single-leg-calf-raise") result.note = "Hold a stable support. Use both feet if needed.";
    return result;
  }
  function complete(layout, entries) {
    return layout.slots.every(function (slot) {
      if (slot.id === "optional-arms") return true;
      var ex = exercise(layout, slot), n = parseInt(ex.target,10) || 1;
      var sets = (entries.find(function (e) {return e.exerciseId === slot.id;}) || {sets:[]}).sets;
      if (measures[slot.id] === "rounds") return sets.reduce(function (total,s) {return total+s.reps;},0) >= n;
      if (!ex.perSide) return sets.length >= n;
      return ["L","R"].every(function (side) {return sets.filter(function (s) {return s.side === side;}).length >= n;});
    });
  }
  function picker(layout, index) {
    var slot = layout.slots[index];
    var used = layout.slots.map(function (s) {return s.id;});
    function item(id, label) {
      var disabled = used.includes(id);
      return '<button type="button" data-action="choose-lift" data-id="' + id + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span>' + (label || byId[id].name) + '<small>' + equipment[id] + (disabled ? " · Already in workout" : "") + '</small></span>' +
        (disabled ? "✓" : "＋") + '</button>';
    }
    function section(label, ids) {
      return '<section><h3>' + label + '</h3>' + ids.map(function (k) {return item(k);}).join("") + '</section>';
    }
    var preferred = "";
    if (slot) {
      var choices = backups[slot.base] || [];
      if (slot.base !== slot.id) preferred += item(slot.base, "Restore " + byId[slot.base].name);
      if (choices.length) preferred += section("Backup options",choices);
      if (slot.base === "lat-pulldown") preferred += "<p>A row works in a different direction. Use it only if you want another pulling exercise.</p>";
      if (slot.base === "optional-arms") preferred += "<p>For two separate lifts, choose one now and add the other below the workout.</p>";
    }
    return '<div class="picker-top"><h2>' + (slot ? 'Swap ' + byId[slot.id].name : 'Add exercise') +
      '</h2><button data-action="close-picker" aria-label="Close">×</button></div>' +
      '<input type="search" placeholder="Exercise or equipment" aria-label="Find exercise" autocomplete="off">' +
      '<div class="picker-list">' + (preferred ? '<div class="picker-suggest">' + preferred + '</div>' : '') +
      Object.keys(groups).map(function (key) {return section(key,groups[key]);}).join("") +
      '<p class="picker-empty" hidden>No matches. Try a shorter search.</p></div>';
  }
  return {names:names, byId:byId, groups:groups, backups:backups, equipment:equipment, measures:measures,
    build:build, title:title, validate:validate, exercise:exercise, complete:complete, picker:picker};
})();
