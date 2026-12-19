/* Travel logs have their own draft, recent sets, and mobility dates. */
window.Travel = (function () {
  "use strict";
  var id = "travel-full";
  var lifts = [
    ["goblet-squat", "Goblet squat", "Stay within a comfortable depth."],
    ["dumbbell-romanian-deadlift", "Dumbbell Romanian deadlift", "Keep the weights close and move slowly."],
    ["chest-supported-dumbbell-row", "Chest-supported dumbbell row", "Use an incline bench and keep both feet on the floor."],
    ["dumbbell-bench-press", "Dumbbell bench press", "Keep your palms turned slightly inward."]
  ];
  window.PLAN.sessions[id] = {
    phase: "travel", name: "Travel · Full body", showReset: false,
    targetHeader: "Four exercises · 2 sets each",
    exercises: lifts.map(function (l) {
      return {exerciseId: l[0], name: l[1], note: l[2], target: "2 × 10", perSide: false};
    })
  };

  function stats(log) {
    var dates = Object.keys(log.mobility).concat(log.sessions.map(function (s) { return s.date; }));
    var since = log.since || dates.sort()[0] || Store.todayStr();
    var strength = log.sessions.filter(function (s) { return s.date >= since; }).length;
    var full = 0, quick = 0;
    Object.keys(log.mobility).forEach(function (day) {
      if (day < since) return;
      var row = log.mobility[day];
      if (row.every(Boolean)) full++;
      else if (row[0] && row[1]) quick++;
    });
    return {since: since, strength: strength, full: full, quick: quick};
  }
  function mobilityLabel(row) {
    var count = row.filter(Boolean).length;
    if (count === 6) return "Full routine";
    if (count === 2 && row[0] && row[1]) return "Quick routine";
    return count + " of 6 moves";
  }

  var icons = {
    home:'<path d="M3 10 12 3l9 7v11H3z M9 21v-8h6v8"/>',
    travel:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M7 7v14M17 7v14"/>',
    weights:'<path d="M3 8v8m3-11v14m12-14v14m3-11v8M1 12h5m0 0h12m0 0h5"/>',
    mobility:'<circle cx="12" cy="5" r="2"/><path d="m3 7 9 3 9-3m-9 3v5m-6 6 6-6 6 6"/>'
  };
  function icon(key) {
    return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + '</svg>';
  }
  function toggle(away) {
    function btn(k, label, chosen) {
      return '<button data-action="mode" data-mode="' + k + '" aria-pressed="' + chosen + '">' + icon(k) + label + '</button>';
    }
    return '<div class="place-switch" role="group" aria-label="Workout mode">' + btn("home","Regular",!away) + btn("travel","Travel",away) + '</div>';
  }
  function meter(count, goal) {
    var dots = "";
    for (var i = 0; i < goal; i++) dots += '<i class="' + (i < count ? 'met' : '') + '"></i>';
    return '<span class="trip-progress" aria-hidden="true">' + dots + '</span>';
  }
  function dashboard(data, fmtDate) {
    var t = data.travel, s = stats(t), day = Store.todayStr();
    var active = data.activeSession, home = active ? active.template : Logic.suggest(data).template;
    var draft = t.activeSession;
    var W = window.TravelWorkouts;
    var sub = draft ? '<p>' + W.title(draft) + ' · ' + fmtDate(draft.date) + '</p>' :
      '<label class="trip-choose"><span>Choose a workout</span><select id="travel-template">' +
      Object.keys(W.names).map(function (k) {
        var count = k === "custom" ? "" : " · " + PLAN.sessions[k].exercises.length + " exercises";
        return '<option value="' + k + '">' + W.names[k] + count + '</option>';
      }).join("") + '</select></label>';
    var today = t.mobility[day];
    var more = s.quick ? '<p class="notice">Plus ' + s.quick + (s.quick === 1 ? ' quick day' : ' quick days') + '</p>' : '';
    return '<div class="trip-heading"><strong>Trip goals</strong><details><summary>Since ' + fmtDate(s.since) + '</summary>' +
        '<label>Count from<input type="date" id="trip-start" value="' + s.since + '" max="' + day + '"></label>' +
        '<p class="notice">Change the start date for a new trip. All previous logs stay in History.</p></details></div>' +
      '<section class="card trip-tile"><h2>' + icon("weights") + 'Strength<span>' + s.strength + ' / 2</span></h2>' +
        meter(s.strength,2) + sub +
        '<a class="btn block" href="#/session/travel-full">' + (draft ? 'Resume workout' : 'Open workout') + '</a></section>' +
      '<section class="card trip-tile"><h2>' + icon("mobility") + 'Room mobility<span>' + s.full + ' / 4</span></h2>' +
        meter(s.full,4) + '<p>' + (today ? 'Today · ' + mobilityLabel(today) : '2 or 6 minutes · Wall and chair') + '</p>' + more +
        '<a class="btn block" href="#/mobility">' + (today ? 'Review mobility' : 'Open mobility') + '</a>' +
        '<a class="travel-more" href="#/travel-checks">Daily 10 and foot reset ›</a></section>' +
      '<div class="card trip-regular"><strong>Regular plan</strong><span>' + (active ? 'In progress' : 'Next') + ' · ' + PLAN.sessions[home].name + '</span>' +
        '<p>Travel logs leave your rotation and regular weights unchanged.</p></div>';
  }
  return { id: id, dashboard: dashboard, toggle: toggle, mobilityLabel: mobilityLabel, stats: stats };
})();
