/*
 * Views and events. All plan strings come from window.PLAN and render verbatim.
 * Persistent state is managed by window.Store; scheduling by window.Logic.
 */
(function () {
  "use strict";

  var PLAN = window.PLAN;
  var Store = window.Store;
  var Logic = window.Logic;
  var Travel = window.Travel;
  var Mobility = window.TravelMobility;
  var W = window.TravelWorkouts;
  var preview = null;
  var pickerIndex = -1;
  var GUIDES = window.GUIDES || {};
  var MEDIA = window.MEDIA || {};
  var MOBILITY_IDS = window.MOBILITY_IDS || {};

  var app = document.getElementById("app");
  var nav = document.getElementById("nav");

  var data = Store.load();
  if (data.activeSession && (!Object.hasOwn(PLAN.sessions, data.activeSession.template) || data.activeSession.template === Travel.id)) {
    data.activeSession = null;
  }
  var renderedDay = null;
  var lastRoute = null;
  var statusMsg = null;
  var saveFailed = Store.blocked();
  var lastDelAt = 0;
  var ankleGuidancePending = false;

  var EXERCISE_NAMES = (function () {
    var map = {};
    Object.keys(PLAN.sessions).forEach(function (sid) {
      PLAN.sessions[sid].exercises.forEach(function (ex) {
        if (!map[ex.exerciseId]) map[ex.exerciseId] = ex.name;
      });
    });
    Object.keys(W.byId).forEach(function (k) { map[k] = map[k] || W.byId[k].name; });
    return map;
  })();

  var CARDIO_MODES = [
    { id: "pool", label: "Pool" },
    { id: "bike", label: "Bike" },
    { id: "elliptical", label: "Elliptical" },
    { id: "walk", label: "Walk" }
  ];

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function persist() {
    saveFailed = !Store.save(data);
    showSaveWarning();
    return !saveFailed;
  }

  function showSaveWarning() {
    var old = app.querySelector(".storage-warning");
    if (old) old.remove();
    if (!saveFailed) return;
    var msg = Store.blocked()
      ? "Storage could not be read. Check your browser settings or restore a backup before logging."
      : "Changes were not saved. Export this copy in Settings before reloading. Check storage space and other open tabs.";
    app.insertAdjacentHTML("afterbegin", '<div role="alert" class="banner storage-warning">' + msg + '</div>');
  }

  function logFor(id) {
    return id === Travel.id ? data.travel : data;
  }

  function activeLog() {
    return logFor(currentSessionId());
  }

  function painLog() {
    return location.hash === "#/paincheck/travel" ? data.travel : data;
  }

  function dayView(date) {
    var today = Store.todayStr();
    if (!Store.validDate(date) || date > today) date = today;
    var checks = data.travel.mobility[date] || Array(6).fill(false);
    return Mobility.view(date, checks.slice(), today, function (row) {
      if (row.some(Boolean)) data.travel.mobility[date] = row.slice();
      else delete data.travel.mobility[date];
      return persist();
    });
  }

  function modeLabel(id) {
    var m = CARDIO_MODES.filter(function (x) { return x.id === id; })[0];
    return m ? m.label : id;
  }

  function minutesLabel(n) {
    return n + (n === 1 ? " minute" : " minutes");
  }

  function units() {
    return data.settings.units || "kg";
  }

  function fmtSet(set, measure) {
    if (typeof measure === "string" && measure !== "reps") {
      return (set.weight === null ? "" : set.weight + " " + units() + " × ") +
        set.reps + " " + measure + (set.side ? " (" + set.side + ")" : "");
    }
    var main = set.weight === null || set.weight === undefined || set.weight === ""
      ? set.reps + " reps"
      : set.weight + " " + units() + " x " + set.reps;
    return set.side ? main + " (" + set.side + ")" : main;
  }

  function fmtDate(iso) {
    if (!iso) return "";
    var parts = iso.split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }

  function dailyChecksFor(date) {
    if (!data.dailyChecks[date]) {
      data.dailyChecks[date] = {
        reset: PLAN.reset.items.map(function () { return false; }),
        daily10: PLAN.daily10.items.map(function () { return false; })
      };
    }
    var dc = data.dailyChecks[date];
    if (!Array.isArray(dc.reset)) dc.reset = PLAN.reset.items.map(function () { return false; });
    if (!Array.isArray(dc.daily10)) dc.daily10 = PLAN.daily10.items.map(function () { return false; });
    return dc;
  }

  /* ---------- shared fragments ---------- */

  function labeled(item) {
    return (
      '<p class="labeled"><strong>' + esc(item.label) + "</strong> " + esc(item.text) + "</p>"
    );
  }

  function plainList(items, tag) {
    return (
      "<" + tag + ' class="plain-list">' +
      items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
      "</" + tag + ">"
    );
  }

  function statusLine() {
    if (!statusMsg) return "";
    var m = statusMsg;
    statusMsg = null;
    return '<p class="status">' + esc(m) + "</p>";
  }

  function phaseCard(phase) {
    var links = phase.sessions
      .map(function (id) {
        return '<a href="#/session/' + id + '">' + esc(PLAN.sessions[id].name) + "</a>";
      })
      .join("");
    return (
      '<section class="card">' +
      "<h2>" + esc(phase.title) + "</h2>" +
      '<p class="intro">' + esc(phase.intro) + "</p>" +
      '<div class="session-links">' + links + "</div>" +
      "</section>"
    );
  }

  /* ---------- Today ---------- */

  function viewToday(away) {
    if (away === undefined) away = data.travel.enabled;
    var html =
      '<header class="screen-head"><h1>Workout App</h1></header>' +
      Travel.toggle(away) + statusLine();
    if (away) return html + Travel.dashboard(data, fmtDate);

    if (!data.settings.startDate) {
      html +=
        '<section class="card">' +
        "<h2>Set your start date</h2>" +
        '<input type="date" id="start-date-input" value="' + Store.todayStr() + '">' +
        '<button class="btn block gap-top" data-action="save-start">Save start date</button>' +
        '<a class="btn block secondary gap-top" href="#/settings">Import an existing backup</a>' +
        "</section>";
    } else if (data.activeSession) {
      var act = PLAN.sessions[data.activeSession.template];
      html +=
        '<section class="card next-card">' +
        '<span class="section-label">In progress</span>' +
        "<h2>" + esc(act.name) + "</h2>" +
        '<a class="btn block" href="#/session/' + data.activeSession.template + '">Resume ' + esc(act.name) + "</a>" +
        "</section>";
    } else {
      var s = Logic.suggest(data);
      var sess = PLAN.sessions[s.template];
      var countLabel =
        s.phase === "phase1"
          ? "Phase 1, session " + s.sessionNumber + (s.sessionNumber <= s.sessionTotal ? " of " + s.sessionTotal : "")
          : "Phase 2, session " + s.sessionNumber;
      var detail = countLabel + " · " + Logic.weekLabelFor(data, s.template);
      html +=
        '<section class="card next-card">' +
        '<span class="section-label">Next session</span>' +
        "<h2>" + esc(sess.name) + "</h2>" +
        '<p class="sub2">' + esc(detail) + "</p>" +
        '<a class="btn block" href="#/session/' + s.template + '">Open ' + esc(sess.name) + "</a>" +
        "</section>";
    }

    html += PLAN.phases.map(phaseCard).join("");
    html +=
      '<section class="card">' +
      '<a class="row-link" href="#/plan">Full plan</a>' +
      "</section>";
    return html;
  }

  /* ---------- Session ---------- */

  function setInputBlock(ex, entry, travel) {
    var last = Logic.lastSetsFor(travel ? data.travel : data, ex.exerciseId);
    var lastLine = "";
    var wPh = units();
    var measure = (travel && W.measures[ex.exerciseId]) || "reps";
    var rPh = measure;
    if (last) {
      lastLine =
        '<p class="last">' + (travel ? 'Last travel sets · ' : 'Last: ') +
        esc(last.sets.slice(0, 3).map(function (set) {return fmtSet(set, measure);}).join(", ")) +
        (last.sets.length > 3 ? ", more" : "") +
        "</p>";
      var lastSet = last.sets[last.sets.length - 1];
      if (lastSet.weight !== null && lastSet.weight !== undefined) wPh = String(lastSet.weight);
      rPh = String(lastSet.reps);
    }

    if (travel && !last) lastLine = '<p class="last">Enter ' + measure + ' and weight (' + esc(units()) + ') if used.</p>';
    var logged = "";
    if (entry && entry.sets.length > 0) {
      logged =
        '<ul class="setlog">' +
        entry.sets
          .map(function (set, si) {
            return (
              "<li><span>Set " + (si + 1) + " · " + esc(fmtSet(set, measure)) + "</span>" +
              '<button class="link-btn" data-action="del-set" data-ex="' + ex.exerciseId + '" data-set="' + si + '">Remove</button></li>'
            );
          })
          .join("") +
        "</ul>";
    }

    var defaultSide = "L";
    if (ex.perSide && entry && entry.sets.length > 0) {
      defaultSide = entry.sets[entry.sets.length - 1].side === "L" ? "R" : "L";
    }
    var sideChips = ex.perSide
      ? '<div class="chips side-chips">' +
        '<button class="chip side-chip' + (defaultSide === "L" ? " active" : "") + '" data-side="L">Left</button>' +
        '<button class="chip side-chip' + (defaultSide === "R" ? " active" : "") + '" data-side="R">Right</button>' +
        "</div>"
      : "";

    return (
      lastLine +
      logged +
      '<div class="set-input" data-ex="' + ex.exerciseId + '">' +
      sideChips +
      '<div class="set-fields">' +
      '<input class="w" type="number" inputmode="decimal" step="0.5" min="0" placeholder="' + esc(wPh) + '" aria-label="Weight in ' + esc(units()) + '">' +
      '<input class="r" type="number" inputmode="numeric" step="1" min="1" placeholder="' + esc(rPh) + '" aria-label="' + (measure === "reps" ? "Reps" : esc(measure)) + '">' +
      '<button class="btn small" data-action="log-set" data-ex="' + ex.exerciseId + '">Log set</button>' +
      "</div></div>"
    );
  }

  function howtoBlock(g) {
    return (
      '<div class="howto">' +
      '<p class="howto-line"><strong>Setup</strong> ' + esc(g.howto.setup) + "</p>" +
      '<p class="howto-line"><strong>Move</strong> ' + esc(g.howto.move) + "</p>" +
      '<p class="howto-line"><strong>Avoid</strong> ' + esc(g.howto.avoid) + "</p>" +
      "</div>"
    );
  }

  function figureBlock(id, name) {
    var g = GUIDES[id];
    var media = MEDIA[id];
    return (
      (g && g.svg ? '<div class="figure">' + g.svg + "</div>" : "") +
      (media
        ? '<div class="media-slot" data-media="' + esc(media) + '" data-name="' + esc(name) + '"></div>'
        : "")
    );
  }

  function watchBlock(id, name) {
    var pinned = data.videoLinks[id] || null;
    var g = GUIDES[id];
    var url =
      pinned ||
      "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(g && g.query ? g.query : name + " form");
    return (
      '<div class="watch-row">' +
      '<a class="btn secondary watch-btn" href="' + esc(url) + '" target="_blank" rel="noopener">' +
        (id === "half-kneeling-one-arm-overhead-press" && pinned ? "Saved video" : "Watch demo") + '</a>' +
      '<button class="link-btn" data-action="edit-video" data-ex="' + id + '">' +
      (pinned ? "Edit link" : "Pin a video") +
      "</button></div>" +
      '<div class="video-edit" id="video-edit-' + id + '" hidden>' +
      '<input type="url" class="video-url" placeholder="https://" value="' + esc(pinned || "") + '" aria-label="Video link">' +
      '<button class="btn small" data-action="save-video" data-ex="' + id + '">Save</button>' +
      "</div>"
    );
  }

  /* A check-off mobility item with an expandable figure and video lookup.
     The checkbox sits outside the details so checking never toggles the row. */
  function mobilityRow(kind, i, text, checked, date) {
    var id = (MOBILITY_IDS[kind] || [])[i];
    var check =
      '<label class="check mob-check"><input type="checkbox" aria-label="' + esc(text) + '" data-action="daily-check" data-kind="' +
      kind + '" data-i="' + i + '" data-date="' + esc(date) + '"' + (checked ? " checked" : "") + "></label>";
    if (!id || !GUIDES[id]) {
      return (
        '<div class="mob-row' + (checked ? " done" : "") + '">' + check +
        '<span class="mob-text">' + esc(text) + "</span></div>"
      );
    }
    return (
      '<div class="mob-row' + (checked ? " done" : "") + '">' + check +
      '<details class="exercise mob">' +
      "<summary>" +
      '<span class="titles"><span class="mob-name">' + esc(text) + "</span></span>" +
      '<span class="chev"></span>' +
      "</summary>" +
      '<div class="ex-body">' + figureBlock(id, text) + watchBlock(id, text) + "</div>" +
      "</details></div>"
    );
  }

  function exerciseRow(sessionId, ex, i, slot) {
    var log = logFor(sessionId);
    var travel = sessionId === Travel.id;
    var active = log.activeSession && log.activeSession.template === sessionId;
    var entry = null;
    if (active) {
      entry = log.activeSession.entries.filter(function (e) { return e.exerciseId === ex.exerciseId; })[0] || null;
    }
    var count = entry && entry.sets.length > 0 ? '<span class="setcount">' + entry.sets.length + "</span>" : "";
    var g = GUIDES[ex.exerciseId];
    var original = slot && slot.base !== slot.id ? W.byId[slot.base].name : "";
    var edit = !travel ? "" : count ? '<p class="notice">To switch after a set, add another exercise below. Your logged sets stay here.</p>' :
      '<div class="lift-options"><button data-action="swap-lift" data-index="' + i + '">Swap exercise</button>' +
      '<button data-action="omit-lift" data-index="' + i + '">Skip</button></div>';
    var body = edit +
      (active && travel ? setInputBlock(ex, entry, true) : "") +
      (ex.note ? '<p class="note">' + esc(ex.note) + "</p>" : "") +
      (g && g.howto ? howtoBlock(g) : "") +
      figureBlock(ex.exerciseId, ex.name) +
      watchBlock(ex.exerciseId, ex.name) +
      (active && !travel ? setInputBlock(ex, entry, false) : "");
    return (
      '<details class="exercise" data-idx="' + i + '">' +
      "<summary>" +
      '<span class="num">' + (i + 1) + "</span>" +
      '<span class="titles">' +
      '<span class="name">' + esc(ex.name) + "</span>" +
      '<span class="target">' + esc(ex.target) + (travel ? ' · ' + esc(W.equipment[ex.exerciseId]) : '') + "</span>" +
      (original ? '<span class="swap-tag">Replaces ' + esc(original) + '</span>' : "") +
      "</span>" +
      count +
      '<span class="chev"></span>' +
      "</summary>" +
      '<div class="ex-body">' + body + "</div>" +
      "</details>"
    );
  }

  function travelLayout() {
    var draft = data.travel.activeSession;
    if (draft) {
      if (!draft.layout) draft.layout = W.build(Travel.id);
      return draft.layout;
    }
    var requested = location.hash.split("/")[3] || Travel.id;
    if (!preview || preview.source !== requested) preview = W.build(requested);
    return preview;
  }

  function openPicker(index) {
    var dialog = document.getElementById("lift-picker");
    pickerIndex = index;
    dialog.innerHTML = W.picker(travelLayout(), index);
    dialog.showModal();
  }

  function changeLift(id, index) {
    var layout = travelLayout();
    var draft = data.travel.activeSession;
    var slot = layout.slots[index];
    if (slot && draft && draft.entries.some(function (e) { return e.exerciseId === slot.id && e.sets.length; })) return;
    if (id && (!W.byId[id] || layout.slots.some(function (s) {return s.id === id;}))) return;
    if (slot) {
      var box = document.querySelector('details[data-idx="' + index + '"] .set-input');
      if (box && (box.querySelector(".w").value || box.querySelector(".r").value) &&
          !window.confirm("Discard the unlogged numbers for this exercise?")) return;
    }
    if (!id && slot) layout.slots.splice(index,1);
    else if (slot) slot.id = id;
    else layout.slots.push({base:id,id:id});
    var dialog = document.getElementById("lift-picker");
    if (dialog.open) dialog.close();
    if (draft) persist();
    rerender();
    var pos = index === -1 ? layout.slots.length-1 : index;
    var current = document.querySelector('details[data-idx="' + pos + '"]');
    if (id && current) {
      current.open = true;
      current.scrollIntoView({block:"start"});
    } else if (current) current.open = false;
  }

  function viewSession(id) {
    if (!Object.hasOwn(PLAN.sessions, id)) return viewToday();
    var session = PLAN.sessions[id];
    var travel = id === Travel.id;
    var log = logFor(id);
    var back = travel ? "#/travel" : "#/regular";
    var layout = travel ? travelLayout() : null;
    if (travel) {
      session = Object.assign({},session,{
        name: "Travel · " + W.names[layout.source],
        targetHeader: layout.slots.length + (layout.slots.length === 1 ? " exercise" : " exercises"),
        exercises: layout.slots.map(function (slot) {return W.exercise(layout, slot);})
      });
    }
    var phase = travel ? { title:"Travel log only · Regular rotation unchanged", intro:"Open a move to swap or skip it. Use comfortable loads and leave two or three reps in reserve. Skip painful movements." } : PLAN.phases.filter(function (p) { return p.id === session.phase; })[0];
    var active = log.activeSession && log.activeSession.template === id;
    var otherActive = log.activeSession && log.activeSession.template !== id;
    var today = Store.todayStr();

    var html =
      '<a class="back" href="' + back + '">Back</a>' +
      '<header class="screen-head">' +
      "<h1>" + esc(session.name) + "</h1>" +
      '<p class="sub">' + esc(phase.title) + "</p>" +
      "</header>" +
      '<a class="safety-link" href="#/plan/safety">Joint rules and pain guidance</a>' +
      statusLine();

    if (active && log.activeSession.soreAtStart === true) {
      html += '<div class="banner">Repeat the previous loads today. Do not progress.</div>';
    }

    if (travel && !session.exercises.length) {
      html += '<p class="status">Add any exercises you want to do today.</p>';
    } else if (!active && !otherActive) {
      html += '<button class="btn block gap-bottom" data-action="start-session" data-template="' + id + '">Start session</button>';
    } else if (otherActive) {
      var other = PLAN.sessions[log.activeSession.template];
      html +=
        '<section class="card">' +
        "<p>" + esc(other.name) + " is in progress.</p>" +
        '<a class="btn secondary block gap-top" href="#/session/' + log.activeSession.template + '">Go to ' + esc(other.name) + "</a>" +
        "</section>";
    }

    if (active && log.activeSession.soreAtStart === null && log.sessions.length > 0) {
      html +=
        '<section class="card ask">' +
        '<p class="ask-q">Still clearly sore from the last session?</p>' +
        '<div class="ask-btns">' +
        '<button class="btn secondary" data-action="sore-yes">Yes</button>' +
        '<button class="btn" data-action="sore-no">No</button>' +
        "</div></section>";
    }

    html += travel ? '<p class="travel-help">' + esc(phase.intro) + '</p>' :
      '<section class="card"><p class="intro">' + esc(phase.intro) + "</p></section>";
    if (!travel) html += '<section class="card ramp-card"><span class="section-label">Ramp target</span>' +
      labeled(PLAN.ramp.items[Logic.rampIndexFor(data, id)]) + "</section>";

    if (session.showReset) {
      var dc = dailyChecksFor(today);
      html +=
        '<section class="card">' +
        "<h2>" + esc(PLAN.reset.title) + "</h2>" +
        PLAN.reset.items.map(function (t, i) { return mobilityRow("reset", i, t, dc.reset[i], today); }).join("") +
        "</section>";
    }

    html +=
      (travel ? '<section class="travel-session">' : '<section>') +
      '<span class="list-label">' + esc(session.targetHeader) + "</span>" +
      session.exercises.map(function (ex, i) { return exerciseRow(id, ex, i, travel ? layout.slots[i] : null); }).join("") +
      "</section>";

    if (travel) {
      html += '<button class="btn secondary block gap-top" data-action="add-lift">＋ Add exercise</button>' +
        '<dialog id="lift-picker" aria-label="Choose an exercise"></dialog>';
    }
    if (active) {
      html += '<button class="btn block gap-top" data-action="finish-session">Finish session</button>';
      html += '<button class="btn danger block gap-top" data-action="discard-session">Discard session</button>';
    }
    return html;
  }

  /* ---------- Pain check ---------- */

  function dateDaysAgo(n) {
    var d = new Date(Date.now() - n * 86400000);
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function viewPainCheck() {
    var log = painLog();
    var last = log.sessions[log.sessions.length - 1];
    if (!last) return viewToday();

    if (ankleGuidancePending && last.painCheck && last.painCheck.ankle > 3) {
      var ankleRule = PLAN.jointRules.items[2];
      return (
        '<header class="screen-head"><h1>Pain check saved</h1></header>' +
        '<div class="banner">Ankle above 3. Read the ankle guidance before the next session.</div>' +
        '<section class="card">' + labeled(ankleRule) + "</section>" +
        '<a class="btn block" href="#/">Done</a>'
      );
    }
    if (last.painCheck) return viewToday();
    // Offer the form only for a just-finished session: dated today, or
    // yesterday when a session crosses midnight.
    if (last.date !== Store.todayStr() && last.date !== dateDaysAgo(1)) return viewToday();

    return (
      '<header class="screen-head"><h1>Pain check</h1>' +
      '<p class="sub">Optional. Rate each joint 0 to 10.</p></header>' +
      '<section class="card">' +
      '<div class="field"><span class="flabel">Ankle</span><input id="pain-ankle" type="number" inputmode="numeric" min="0" max="10" placeholder="0"></div>' +
      '<div class="field"><span class="flabel">Knee</span><input id="pain-knee" type="number" inputmode="numeric" min="0" max="10" placeholder="0"></div>' +
      '<div class="field"><span class="flabel">Shoulder</span><input id="pain-shoulder" type="number" inputmode="numeric" min="0" max="10" placeholder="0"></div>' +
      '<div class="field"><span class="flabel">Note</span><textarea id="pain-note" rows="2"></textarea></div>' +
      '<div class="ask-btns">' +
      '<button class="btn secondary" data-action="pain-skip">Skip</button>' +
      '<button class="btn" data-action="pain-save">Save</button>' +
      "</div></section>"
    );
  }

  /* ---------- Daily 10 ---------- */

  function travelChecks(when) {
    var day = Store.validDate(when) && when <= Store.todayStr() ? when : Store.todayStr();
    var row = data.travel.extras[day] || Array(11).fill(false);
    function section(list, title, offset) {
      return '<section class="card"><h2>' + title + '</h2>' + list.map(function (t,i) {
        var index = i + offset;
        return '<label class="check"><input type="checkbox" data-trip-day="' + day + '" data-move="' + index + '"' +
          (row[index] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>';
      }).join("") + '</section>';
    }
    return '<a class="back" href="#/travel">‹ Travel</a><h1>Travel checklists</h1>' +
      '<p class="notice">' + esc(fmtDate(day)) + ' · Saved separately from the six-minute routine and your regular checks.</p>' +
      '<p class="notice">Skip kneeling if it hurts. The <a href="#/mobility">room routine</a> includes a standing hip flexor stretch.</p>' +
      section(PLAN.daily10.items,"Daily 10",0) + section(PLAN.reset.items,"Foot and ankle reset",7);
  }

  function viewDaily10() {
    var today = Store.todayStr();
    var dc = dailyChecksFor(today);
    return (
      '<header class="screen-head"><h1>' + esc(PLAN.daily10.title) + "</h1></header>" +
      statusLine() +
      '<section class="card">' +
      PLAN.daily10.items.map(function (t, i) { return mobilityRow("daily10", i, t, dc.daily10[i], today); }).join("") +
      "</section>"
    );
  }

  /* ---------- Cardio ---------- */

  function viewCardio() {
    var recent = data.cardio.slice(-5).reverse();
    var recentHtml = "";
    if (recent.length > 0) {
      recentHtml =
        '<section class="card"><h2>Recent</h2><ul class="setlog">' +
        recent
          .map(function (c) {
            var realIdx = data.cardio.lastIndexOf(c);
            return (
              "<li><span>" + esc(fmtDate(c.date)) + " · " + esc(modeLabel(c.mode)) + ", " + esc(minutesLabel(c.minutes)) + "</span>" +
              '<button class="link-btn" data-action="del-cardio" data-i="' + realIdx + '">Remove</button></li>'
            );
          })
          .join("") +
        "</ul></section>";
    }
    return (
      '<header class="screen-head"><h1>Cardio log</h1>' +
      '<p class="sub">' + esc(PLAN.cardio.title) + "</p></header>" +
      statusLine() +
      '<section class="card">' +
      '<div class="field"><span class="flabel">Date</span><input id="cardio-date" type="date" value="' + Store.todayStr() + '"></div>' +
      '<div class="field"><span class="flabel">Mode</span><div class="chips" id="cardio-modes">' +
      CARDIO_MODES.map(function (m, i) {
        return '<button class="chip mode-chip' + (i === 0 ? " active" : "") + '" data-mode="' + m.id + '">' + m.label + "</button>";
      }).join("") +
      "</div></div>" +
      '<div class="field"><span class="flabel">Minutes</span><input id="cardio-minutes" type="number" inputmode="numeric" min="1" placeholder="25"></div>' +
      '<button class="btn block" data-action="cardio-save">Save cardio</button>' +
      "</section>" +
      '<section class="card"><p>' + esc(PLAN.cardio.text) + "</p></section>" +
      recentHtml
    );
  }

  /* ---------- History ---------- */

  function viewHistory() {
    var items = [];
    data.sessions.forEach(function (s, i) {
      var setCount = (s.entries || []).reduce(function (n, e) { return n + e.sets.length; }, 0);
      items.push({
        date: s.date,
        order: i,
        html:
          '<a class="row-link" href="#/history/session/' + esc(s.id) + '">' +
          esc(fmtDate(s.date)) + " · " + esc(PLAN.sessions[s.template] ? PLAN.sessions[s.template].name : s.template) +
          ' <span class="row-meta">' + setCount + (setCount === 1 ? " set" : " sets") + "</span></a>"
      });
    });
    data.cardio.forEach(function (c, i) {
      items.push({
        date: c.date,
        order: data.sessions.length + i,
        html:
          '<div class="row-link plain">' + esc(fmtDate(c.date)) + " · Cardio" +
          ' <span class="row-meta">' + esc(modeLabel(c.mode)) + ", " + esc(minutesLabel(c.minutes)) + "</span>" +
          '<button class="link-btn" data-action="del-cardio" data-i="' + i + '">Remove</button></div>'
      });
    });
    data.travel.sessions.forEach(function (s, i) {
      var count = s.entries.reduce(function (n, e) { return n + e.sets.length; }, 0);
      items.push({
        date: s.date, order: data.sessions.length + data.cardio.length + i,
        html: '<a class="row-link" href="#/history/travel/' + esc(s.id) + '"><span><span class="trip-tag">' + esc(W.title(s)) + '</span><br>' +
          esc(fmtDate(s.date)) + '</span><span class="row-meta">' + count + (count === 1 ? " set" : " sets") + '</span></a>'
      });
    });
    Object.keys(data.travel.mobility).forEach(function (date) {
      items.push({
        date: date, order: -1,
        html: '<a class="row-link" href="#/mobility/' + esc(date) + '"><span><span class="trip-tag">Travel · Mobility</span><br>' +
          esc(fmtDate(date)) + '</span><span class="row-meta">' + Travel.mobilityLabel(data.travel.mobility[date]) + '</span></a>'
      });
    });
    Object.keys(data.travel.extras).forEach(function (day) {
      var checks = data.travel.extras[day];
      items.push({date:day,order:-2,
        html:'<a class="row-link" href="#/travel-checks/' + esc(day) + '"><span><span class="trip-tag">Travel · Checklists</span><br>' +
          esc(fmtDate(day)) + '</span><span class="row-meta">Daily 10 · ' + checks.slice(0,7).filter(Boolean).length +
          '/7<br>Foot reset · ' + checks.slice(7).filter(Boolean).length + '/4</span></a>'});
    });
    items.sort(function (a, b) {
      return a.date === b.date ? b.order - a.order : (a.date < b.date ? 1 : -1);
    });

    var exercised = Object.keys(EXERCISE_NAMES).filter(function (id) {
      return Logic.lastSetsFor(data, id) !== null;
    });
    var byExercise = "";
    if (exercised.length > 0) {
      byExercise =
        '<section class="card"><h2>By exercise · Regular plan</h2>' +
        exercised
          .map(function (id) {
            var last = Logic.lastSetsFor(data, id);
            return (
              '<a class="row-link" href="#/history/exercise/' + id + '">' + esc(EXERCISE_NAMES[id]) +
              ' <span class="row-meta">' + esc(fmtSet(last.sets[last.sets.length - 1])) + "</span></a>"
            );
          })
          .join("") +
        "</section>";
    }

    return (
      '<header class="screen-head"><h1>History</h1></header>' +
      (items.length === 0
        ? '<section class="card"><p>Nothing logged yet.</p></section>'
        : '<section class="card">' + items.map(function (it) { return it.html; }).join("") + "</section>") +
      byExercise
    );
  }

  function viewHistorySession(id, travel) {
    var s = (travel ? data.travel : data).sessions.filter(function (x) { return x.id === id; })[0];
    if (!s) return viewHistory();
    var name = travel ? W.title(s) : (PLAN.sessions[s.template] ? PLAN.sessions[s.template].name : s.template);
    var entriesHtml = (s.entries || [])
      .map(function (e) {
        var slot = travel && s.layout && s.layout.slots.find(function (p) {return p.id === e.exerciseId;});
        var note = slot && slot.base !== slot.id ? '<p class="swap-tag">Replaced ' + esc(W.byId[slot.base].name) + '</p>' : '';
        return (
          '<div class="hist-entry"><p class="labeled"><strong>' + esc(EXERCISE_NAMES[e.exerciseId] || e.exerciseId) + "</strong></p>" + note +
          '<ul class="setlog">' +
          e.sets.map(function (set, si) { return "<li><span>Set " + (si + 1) + " · " + esc(fmtSet(set, travel && W.measures[e.exerciseId])) + "</span></li>"; }).join("") +
          "</ul></div>"
        );
      })
      .join("");
    var pain = "";
    if (s.painCheck) {
      pain =
        '<section class="card"><h2>Pain check</h2>' +
        "<p>Ankle " + esc(s.painCheck.ankle) + " · Knee " + esc(s.painCheck.knee) + " · Shoulder " + esc(s.painCheck.shoulder) + "</p>" +
        (s.painCheck.note ? "<p>" + esc(s.painCheck.note) + "</p>" : "") +
        "</section>";
    }
    return (
      '<a class="back" href="#/history">Back</a>' +
      '<header class="screen-head"><h1>' + esc(name) + "</h1>" +
      '<p class="sub">' + esc(fmtDate(s.date)) +
      (s.soreAtStart === true ? " · Sore at start, loads repeated" : "") +
      "</p></header>" +
      (entriesHtml
        ? '<section class="card">' + entriesHtml + "</section>"
        : '<section class="card"><p>No sets logged.</p></section>') +
      pain +
      '<button class="btn danger block gap-top" data-action="del-session" data-travel="' + (travel ? "yes" : "no") + '" data-id="' + esc(s.id) + '">Delete this session</button>'
    );
  }

  function viewHistoryExercise(id) {
    var rows = [];
    for (var i = data.sessions.length - 1; i >= 0; i--) {
      var s = data.sessions[i];
      (s.entries || []).forEach(function (e) {
        if (e.exerciseId === id && e.sets.length > 0) {
          rows.push(
            '<div class="row-link plain">' + esc(fmtDate(s.date)) +
            ' <span class="row-meta">' + esc(e.sets.map(fmtSet).join(", ")) + "</span></div>"
          );
        }
      });
    }
    return (
      '<a class="back" href="#/history">Back</a>' +
      '<header class="screen-head"><h1>' + esc(EXERCISE_NAMES[id] || id) + "</h1>" +
      '<p class="sub">Recent loads</p></header>' +
      (rows.length
        ? '<section class="card">' + rows.join("") + "</section>"
        : '<section class="card"><p>Nothing logged yet.</p></section>')
    );
  }

  /* ---------- Rules / Plan ---------- */

  function viewPlan() {
    return (
      '<header class="screen-head"><h1>Plan</h1></header>' +
      '<section class="card"><h2>' + esc(PLAN.equipment.title) + "</h2>" +
      plainList(PLAN.equipment.items, "ul") +
      "</section>" +
      '<section class="card"><h2>' + esc(PLAN.dailyTemplate.title) + "</h2>" +
      PLAN.dailyTemplate.items.map(labeled).join("") +
      "</section>" +
      '<section class="card"><h2>' + esc(PLAN.reset.title) + "</h2>" +
      plainList(PLAN.reset.items, "ol") +
      "</section>" +
      '<section class="card"><h2>' + esc(PLAN.cardio.title) + "</h2>" +
      "<p>" + esc(PLAN.cardio.text) + "</p>" +
      "</section>" +
      '<section class="card"><h2>' + esc(PLAN.ramp.title) + "</h2>" +
      PLAN.ramp.items.map(labeled).join("") +
      "</section>" +
      '<section class="card" id="joint-rules"><h2>' + esc(PLAN.jointRules.title) + "</h2>" +
      PLAN.jointRules.items.map(labeled).join("") +
      "</section>" +
      '<section class="card"><h2>' + esc(PLAN.firstTenDays.title) + "</h2>" +
      PLAN.firstTenDays.items.map(labeled).join("") +
      "</section>"
    );
  }

  /* ---------- Settings ---------- */

  function viewSettings() {
    var u = units();
    var po = data.settings.phaseOverride;
    return (
      '<header class="screen-head"><h1>Settings</h1></header>' +
      statusLine() +
      '<section class="card">' +
      '<div class="field"><span class="flabel">Start date</span>' +
      '<input id="settings-start" type="date" value="' + esc(data.settings.startDate || "") + '"></div>' +
      '<div class="field"><span class="flabel">Units</span><div class="chips">' +
      '<button class="chip' + (u === "kg" ? " active" : "") + '" data-action="set-units" data-units="kg">kg</button>' +
      '<button class="chip' + (u === "lb" ? " active" : "") + '" data-action="set-units" data-units="lb">lb</button>' +
      "</div></div>" +
      '<div class="field"><span class="flabel">Phase</span><div class="chips">' +
      '<button class="chip' + (!po ? " active" : "") + '" data-action="set-phase" data-phase="">Auto</button>' +
      '<button class="chip' + (po === "phase1" ? " active" : "") + '" data-action="set-phase" data-phase="phase1">Phase 1</button>' +
      '<button class="chip' + (po === "phase2" ? " active" : "") + '" data-action="set-phase" data-phase="phase2">Phase 2</button>' +
      "</div></div>" +
      "</section>" +
      '<section class="card"><h2>Data</h2>' +
      '<p class="notice">Logs stay on this device. Export regularly and before changing sites or clearing browser data. Backups include both modes.</p>' +
      '<p class="notice">' + esc(backupSummary(data)) + '</p>' +
      '<button class="btn block gap-top" data-action="export">Export data</button>' +
      '<label class="btn secondary block gap-top import-label">Import data' +
      '<input type="file" id="import-file" accept=".json,application/json"></label>' +
      "</section>" +
      '<p class="notice" id="offline-ready">Checking offline access…</p>' 
    );
  }

  function backupSummary(state) {
    return state.sessions.length + " regular workouts, " + state.cardio.length + " cardio entries, " +
      Object.keys(state.dailyChecks).length + " daily records, " + state.travel.sessions.length +
      " travel workouts, " + Object.keys(state.travel.mobility).length + " travel mobility days and " + Object.keys(state.travel.extras).length + " travel checklist days.";
  }

  function offlineStatus() {
    var out = document.getElementById("offline-ready");
    if (!out) return;
    out.textContent = "Offline access is not confirmed. Open the hosted app online first.";
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (!reg || reg.scope !== new URL("./", location.href).href) return;
        navigator.serviceWorker.ready.then(function () {
          out.textContent = "Ready offline. External demos still need internet.";
        });
      }).catch(function () {});
    }
  }

  /* ---------- routing ---------- */

  function route() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\//, "").split("/");
    if (parts[0] !== "paincheck") ankleGuidancePending = false;
    if (parts[0] === "travel-checks") return {view: travelChecks(parts[1]), tab:"daily10"};
    if (parts[0] === "travel") return { view: viewToday(true), tab: "today" };
    if (parts[0] === "regular") return { view: viewToday(false), tab: "today" };
    if (parts[0] === "mobility") return { view: dayView(parts[1]), tab: "daily10" };
    if (parts[0] === "history" && parts[1] === "travel") return { view: viewHistorySession(parts[2], true), tab: "history" };
    if (parts[0] === "session" && parts[1]) return { view: viewSession(parts[1]), tab: "today" };
    if (parts[0] === "paincheck") return { view: viewPainCheck(), tab: "today" };
    if (parts[0] === "daily10") return { view: viewDaily10(), tab: "daily10" };
    if (parts[0] === "cardio") return { view: viewCardio(), tab: "cardio" };
    if (parts[0] === "history" && parts[1] === "session") return { view: viewHistorySession(parts[2]), tab: "history" };
    if (parts[0] === "history" && parts[1] === "exercise") return { view: viewHistoryExercise(parts[2]), tab: "history" };
    if (parts[0] === "history") return { view: viewHistory(), tab: "history" };
    if (parts[0] === "rules") return { view: viewPlan(), tab: "today", scrollTo: "joint-rules" };
    if (parts[0] === "plan" && parts[1] === "safety") return { view: viewPlan(), tab: "today", scrollTo: "joint-rules" };
    if (parts[0] === "plan") return { view: viewPlan(), tab: "today" };
    if (parts[0] === "settings") return { view: viewSettings(), tab: "settings" };
    return { view: viewToday(), tab: "today" };
  }

  function render() {
    renderedDay = Store.todayStr();
    Mobility.leave();
    var r = route();
    app.innerHTML = r.view;
    showSaveWarning();
    if (r.tab === "settings") offlineStatus();
    var hash = location.hash;
    var away = hash.indexOf("#/travel") === 0 || hash.indexOf("#/session/travel-full") === 0 || hash.indexOf("#/mobility") === 0 ||
      (hash !== "#/regular" && hash !== "#/daily10" && hash.indexOf("#/session/") !== 0 && data.travel.enabled);
    document.body.classList.toggle("away", away);
    var routine = nav.querySelector('[data-route="daily10"]');
    routine.textContent = away ? "Mobility" : "Daily 10";
    routine.href = away ? "#/mobility" : "#/daily10";
    var links = nav.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("active", links[i].dataset.route === r.tab);
    }
    var isNewRoute = location.hash !== lastRoute;
    lastRoute = location.hash;
    if (r.scrollTo) {
      var target = document.getElementById(r.scrollTo);
      if (target) target.scrollIntoView();
    } else if (isNewRoute) {
      window.scrollTo(0, 0);
    }
  }

  /* Re-render in place, preserving open exercise rows, typed set inputs,
     side chip selection, and scroll position. */
  function rerender() {
    var open = [];
    var det = app.querySelectorAll("details.exercise");
    for (var i = 0; i < det.length; i++) if (det[i].open) open.push(i);
    var typed = {};
    var boxes = app.querySelectorAll(".set-input");
    for (var b = 0; b < boxes.length; b++) {
      var chip = boxes[b].querySelector(".side-chip.active");
      typed[boxes[b].dataset.ex] = {
        w: boxes[b].querySelector(".w").value,
        r: boxes[b].querySelector(".r").value,
        side: chip ? chip.dataset.side : null
      };
    }
    var editors = {};
    var edBoxes = app.querySelectorAll(".video-edit");
    for (var v = 0; v < edBoxes.length; v++) {
      if (!edBoxes[v].hidden) {
        editors[edBoxes[v].id] = edBoxes[v].querySelector(".video-url").value;
      }
    }
    var mediaKeep = {};
    var slots = app.querySelectorAll(".media-slot[data-media]");
    for (var m = 0; m < slots.length; m++) {
      if (slots[m].firstChild) mediaKeep[slots[m].dataset.media] = slots[m].firstChild;
    }
    var y = window.scrollY;
    render();
    det = app.querySelectorAll("details.exercise");
    open.forEach(function (idx) { if (det[idx]) det[idx].open = true; });
    boxes = app.querySelectorAll(".set-input");
    for (var b2 = 0; b2 < boxes.length; b2++) {
      var t = typed[boxes[b2].dataset.ex];
      if (!t) continue;
      if (t.w) boxes[b2].querySelector(".w").value = t.w;
      if (t.r) boxes[b2].querySelector(".r").value = t.r;
      if (t.side) {
        var chips = boxes[b2].querySelectorAll(".side-chip");
        for (var c = 0; c < chips.length; c++) {
          chips[c].classList.toggle("active", chips[c].dataset.side === t.side);
        }
      }
    }
    Object.keys(editors).forEach(function (id) {
      var box = document.getElementById(id);
      if (box) {
        box.hidden = false;
        box.querySelector(".video-url").value = editors[id];
      }
    });
    slots = app.querySelectorAll(".media-slot[data-media]");
    for (var m2 = 0; m2 < slots.length; m2++) {
      var kept = mediaKeep[slots[m2].dataset.media];
      if (kept && !slots[m2].firstChild) slots[m2].appendChild(kept);
    }
    window.scrollTo(0, y);
  }

  /* ---------- actions ---------- */

  function currentSessionId() {
    var parts = (location.hash || "").replace(/^#\//, "").split("/");
    return parts[0] === "session" ? parts[1] : null;
  }

  function ensureEntry(exerciseId) {
    var entries = activeLog().activeSession.entries;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].exerciseId === exerciseId) return entries[i];
    }
    var entry = { exerciseId: exerciseId, sets: [] };
    entries.push(entry);
    return entry;
  }

  var actions = {
    "swap-lift": function (el) { openPicker(Number(el.dataset.index)); },
    "omit-lift": function (el) { changeLift(null, Number(el.dataset.index)); },
    "add-lift": function () { openPicker(-1); },
    "choose-lift": function (el) { changeLift(el.dataset.id, pickerIndex); },
    "close-picker": function () { document.getElementById("lift-picker").close(); },
    "mode": function (el) {
      data.travel.enabled = el.dataset.mode === "travel";
      persist();
      if (location.hash === "#/") render();
      else location.hash = "#/";
    },

    "save-start": function () {
      var input = document.getElementById("start-date-input");
      if (!input || !input.value) return;
      data.settings.startDate = input.value;
      persist();
      statusMsg = "Start date saved.";
      rerender();
    },

    "start-session": function (el) {
      if (activeLog().activeSession) return;
      var chosen = el.dataset.template === Travel.id ? travelLayout() : null;
      if (chosen && !chosen.slots.length) return;
      activeLog().activeSession = {
        date: Store.todayStr(),
        template: el.dataset.template,
        soreAtStart: activeLog().sessions.length > 0 ? null : false,
        entries: []
      };
      if (chosen) {
        data.travel.activeSession.layout = chosen;
        preview = null;
      }
      persist();
      rerender();
    },

    "sore-yes": function () {
      activeLog().activeSession.soreAtStart = true;
      persist();
      rerender();
    },

    "sore-no": function () {
      activeLog().activeSession.soreAtStart = false;
      persist();
      rerender();
    },

    "log-set": function (el) {
      var box = el.closest(".set-input");
      var w = box.querySelector(".w");
      var r = box.querySelector(".r");
      var reps = parseInt(r.value, 10);
      if (w.validity.badInput || (w.value !== "" && Number(w.value) < 0)) {
        w.classList.add("invalid");
        return;
      }
      if (!reps || reps < 1 || Number(r.value) !== reps) {
        r.classList.add("invalid");
        return;
      }
      var weight = w.value === "" ? null : parseFloat(w.value);
      var sideChip = box.querySelector(".side-chip.active");
      var set = { weight: weight, reps: reps, side: sideChip ? sideChip.dataset.side : null };
      ensureEntry(el.dataset.ex).sets.push(set);
      w.value = "";
      r.value = "";
      var chips = box.querySelectorAll(".side-chip.active");
      for (var i = 0; i < chips.length; i++) chips[i].classList.remove("active");
      persist();
      rerender();
    },

    "del-set": function (el) {
      var now = Date.now();
      if (now - lastDelAt < 400) return;
      lastDelAt = now;
      var entry = ensureEntry(el.dataset.ex);
      entry.sets.splice(Number(el.dataset.set), 1);
      if (entry.sets.length === 0) {
        activeLog().activeSession.entries = activeLog().activeSession.entries.filter(function (e) { return e !== entry; });
      }
      persist();
      rerender();
    },

    "finish-session": function () {
      var draft = activeLog().activeSession;
      var setCount = draft.entries.reduce(function (n, e) { return n + e.sets.length; }, 0);
      if (draft.template === Travel.id) {
        if (setCount === 0) {
          statusMsg = "Log at least one set or discard the workout.";
          rerender();
          window.scrollTo(0, 0);
          return;
        }
        var complete = W.complete(travelLayout(),draft.entries);
        if (!complete && !window.confirm("Some sets are missing. Count this shorter session toward your trip goal?")) return;
      }
      if (setCount === 0 && !window.confirm("No sets logged. Finish this session anyway?")) return;
      // Same field order as Store's sanitize, so exports are byte-stable.
      activeLog().sessions.push({
        id: Store.newId(),
        date: draft.date,
        template: draft.template,
        soreAtStart: draft.soreAtStart === true,
        entries: draft.entries,
        painCheck: null
      });
      if (draft.layout) activeLog().sessions[activeLog().sessions.length - 1].layout = draft.layout;
      activeLog().activeSession = null;
      persist();
      location.hash = draft.template === Travel.id ? "#/paincheck/travel" : "#/paincheck";
    },

    "pain-save": function () {
      var log = painLog();
      var last = log.sessions[log.sessions.length - 1];
      var val = function (id) {
        var n = parseInt(document.getElementById(id).value, 10);
        if (isNaN(n)) return 0;
        return Math.max(0, Math.min(10, n));
      };
      last.painCheck = {
        ankle: val("pain-ankle"),
        knee: val("pain-knee"),
        shoulder: val("pain-shoulder"),
        note: document.getElementById("pain-note").value.trim()
      };
      persist();
      if (last.painCheck.ankle > 3) {
        ankleGuidancePending = true;
        rerender();
      } else {
        statusMsg = "Session saved.";
        location.hash = painLog() === data.travel ? "#/travel" : "#/regular";
      }
    },

    "pain-skip": function () {
      statusMsg = "Session saved.";
      location.hash = painLog() === data.travel ? "#/travel" : "#/regular";
    },

    "cardio-save": function () {
      var dateEl = document.getElementById("cardio-date");
      var minEl = document.getElementById("cardio-minutes");
      var date = dateEl.value;
      var minutes = parseInt(minEl.value, 10);
      var chip = document.querySelector("#cardio-modes .mode-chip.active");
      dateEl.classList.remove("invalid");
      minEl.classList.remove("invalid");
      if (!date) dateEl.classList.add("invalid");
      if (!minutes || minutes < 1) minEl.classList.add("invalid");
      if (!date || !minutes || minutes < 1) return;
      data.cardio.push({ date: date, mode: chip.dataset.mode, minutes: minutes });
      persist();
      statusMsg = "Cardio saved.";
      rerender();
    },

    "del-cardio": function (el) {
      if (!window.confirm("Delete this cardio entry?")) return;
      data.cardio.splice(Number(el.dataset.i), 1);
      persist();
      rerender();
    },

    "del-session": function (el) {
      if (!window.confirm("Delete this session? This cannot be undone.")) return;
      var log = el.dataset.travel === "yes" ? data.travel : data;
      log.sessions = log.sessions.filter(function (s) { return s.id !== el.dataset.id; });
      persist();
      location.hash = "#/history";
    },

    "discard-session": function () {
      if (!window.confirm("Discard this session? Logged sets will be lost.")) return;
      activeLog().activeSession = null;
      persist();
      rerender();
    },

    "set-units": function (el) {
      data.settings.units = el.dataset.units;
      persist();
      rerender();
    },

    "set-phase": function (el) {
      data.settings.phaseOverride = el.dataset.phase || null;
      persist();
      rerender();
    },

    "edit-video": function (el) {
      var box = document.getElementById("video-edit-" + el.dataset.ex);
      if (!box) return;
      box.hidden = !box.hidden;
      if (!box.hidden) box.querySelector(".video-url").focus();
    },

    "save-video": function (el) {
      var box = document.getElementById("video-edit-" + el.dataset.ex);
      var input = box.querySelector(".video-url");
      var url = input.value.trim();
      if (url === "") {
        delete data.videoLinks[el.dataset.ex];
        persist();
        box.hidden = true;
        statusMsg = "Video link removed.";
        rerender();
        return;
      }
      if (!/^https?:\/\//i.test(url)) {
        input.classList.add("invalid");
        return;
      }
      data.videoLinks[el.dataset.ex] = url;
      persist();
      box.hidden = true;
      statusMsg = "Video link saved.";
      rerender();
    },

    "export": function () {
      var blob = new Blob([Store.exportJson(data)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "workout-v3-" + Store.todayStr() + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }
  };

  document.addEventListener("click", function (e) {
    var side = e.target.closest(".side-chip");
    if (side) {
      var chips = side.parentElement.querySelectorAll(".side-chip");
      for (var i = 0; i < chips.length; i++) chips[i].classList.remove("active");
      side.classList.add("active");
      return;
    }
    var mode = e.target.closest(".mode-chip");
    if (mode) {
      var mchips = mode.parentElement.querySelectorAll(".mode-chip");
      for (var j = 0; j < mchips.length; j++) mchips[j].classList.remove("active");
      mode.classList.add("active");
      return;
    }
    var el = e.target.closest("[data-action]");
    if (el && actions[el.dataset.action]) {
      e.preventDefault();
      actions[el.dataset.action](el);
    }
  });

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches('[data-action="daily-check"]')) {
      if (t.dataset.date !== Store.todayStr()) {
        // Screen was rendered before midnight; refresh to the current day.
        rerender();
        return;
      }
      var dc = dailyChecksFor(Store.todayStr());
      dc[t.dataset.kind][Number(t.dataset.i)] = t.checked;
      var row = t.closest(".mob-row");
      if (row) row.classList.toggle("done", t.checked);
      persist();
      return;
    }
    if (t.id === "travel-template") {
      var link = t.closest(".trip-tile").querySelector("a");
      link.href = "#/session/travel-full" + (t.value === Travel.id ? "" : "/" + t.value);
      return;
    }
    if (t.matches("[data-trip-day]")) {
      var day = t.dataset.tripDay;
      var row = data.travel.extras[day] || Array(11).fill(false);
      row[Number(t.dataset.move)] = t.checked;
      if (row.some(Boolean)) data.travel.extras[day] = row;
      else delete data.travel.extras[day];
      persist();
      return;
    }
    if (t.id === "trip-start") {
      if (Store.validDate(t.value) && t.value <= Store.todayStr()) {
        data.travel.since = t.value;
        persist();
      }
      rerender();
      return;
    }
    if (t.id === "settings-start") {
      if (t.value) {
        data.settings.startDate = t.value;
        persist();
      }
      return;
    }
    if (t.id === "import-file") {
      var file = t.files && t.files[0];
      t.value = "";
      if (!file) return;
      var reader = new FileReader();
      reader.onerror = function () {
        statusMsg = "Import failed. Could not read the file.";
        rerender();
      };
      reader.onload = function () {
        var imported;
        try {
          imported = Store.importJson(String(reader.result));
        } catch (err) {
          statusMsg = "Import failed. " + err.message;
          rerender();
          return;
        }
        if (!window.confirm("This backup contains " + backupSummary(imported) + "\n\nImport replaces both modes and any drafts in this copy of the app. Continue?")) {
          statusMsg = "Import canceled.";
          rerender();
          return;
        }
        if (!Store.save(imported, true)) {
          statusMsg = "Import failed. No data was replaced. Check storage and reload before trying again.";
          rerender();
          return;
        }
        saveFailed = false;
        data = imported;
        preview = null;
        statusMsg = "Import complete.";
        rerender();
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.matches('#lift-picker input[type="search"]')) {
      var text = e.target.value.toLowerCase().trim();
      var dialog = e.target.closest("dialog");
      var suggestion = dialog.querySelector(".picker-suggest");
      if (suggestion) suggestion.hidden = !!text;
      var found = false;
      dialog.querySelectorAll(".picker-list > section").forEach(function (section) {
        var shown = false;
        section.querySelectorAll("button").forEach(function (btn) {
          btn.hidden = !btn.textContent.toLowerCase().includes(text);
          if (!btn.hidden) shown = found = true;
        });
        section.hidden = !shown;
      });
      dialog.querySelector(".picker-empty").hidden = found;
      dialog.querySelector(".picker-list").scrollTop = 0;
    }
    if (e.target.classList && e.target.classList.contains("invalid")) {
      e.target.classList.remove("invalid");
    }
  });

  /* Inject media files only when a row is first opened, so the app makes
     no requests the user did not ask for. */
  document.addEventListener(
    "toggle",
    function (e) {
      if (!e.target.open || !e.target.querySelector) return;
      var slot = e.target.querySelector(".media-slot[data-media]");
      if (!slot || slot.firstChild) return;
      var f = slot.dataset.media;
      var name = slot.dataset.name || "";
      if (/\.mp4$/i.test(f)) {
        slot.innerHTML =
          '<video controls playsinline preload="metadata" src="media/' + esc(f) + '"></video>';
      } else {
        slot.innerHTML = '<img src="media/' + esc(f) + '" alt="' + esc(name) + '">';
      }
      // A missing file degrades to no media instead of a broken element.
      slot.firstChild.addEventListener("error", function () {
        slot.innerHTML = "";
        slot.removeAttribute("data-media");
      });
    },
    true
  );

  /* Hide the bottom nav while a text-entry keyboard is open so it cannot
     float over the focused input on iOS or sit behind the keyboard on Android. */
  document.addEventListener("focusin", function (e) {
    if (e.target.matches('input[type="number"], input[type="date"], textarea')) {
      document.body.classList.add("kb-open");
    }
  });
  document.addEventListener("focusout", function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (!a || !a.matches('input[type="number"], input[type="date"], textarea')) {
        document.body.classList.remove("kb-open");
      }
    }, 120);
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js", {scope:"./"}).then(offlineStatus).catch(function () {});
  }
  // Refresh date-sensitive checklists on wake, without disturbing a workout draft.
  function refreshDay() {
    if (document.hidden || Store.todayStr() === renderedDay) return;
    if (["", "#/", "#/daily10", "#/travel", "#/mobility", "#/travel-checks"].includes(location.hash)) render();
  }
  document.addEventListener("visibilitychange", refreshDay);
  window.addEventListener("pageshow", refreshDay);
  window.addEventListener("hashchange", render);
  render();
})();
