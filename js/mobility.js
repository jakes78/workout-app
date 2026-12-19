/* Travel mobility. Only explicit user actions update the daily checklist.
   A timed routine can end, pause, or be abandoned without logging a move. */
window.TravelMobility = (function () {
  "use strict";

  var moves = [
    {
      name: "Ankle rocks", dose: "5 each side",
      cue: "Face the wall. Put one foot close to it. Keep that heel down and gently rock the knee toward the wall.",
      side: ["Left foot forward", "Right foot forward"], action: "5 slow rocks"
    },
    {
      name: "Standing hip flexor stretch", dose: "25 sec per side",
      cue: "Hold the wall. Step one foot back and gently tuck your tailbone. Shift forward to stretch the front of that hip.",
      side: ["Left foot back", "Right foot back"], action: "Hold"
    },
    {
      name: "Wall calf stretch", dose: "25 sec per side",
      cue: "Step back. Keep the back knee straight and heel down. Bend the front knee until you feel a gentle calf stretch.",
      side: ["Left foot back", "Right foot back"], action: "Hold"
    },
    {
      name: "Seated hamstring stretch", dose: "25 sec per side",
      cue: "Sit near the front of the chair. Reach one heel forward. Keep your knee soft and tip forward from your hips.",
      side: ["Left heel forward", "Right heel forward"], action: "Hold"
    },
    {
      name: "Seated upper-back turns", dose: "3 each side",
      cue: "Fold your arms loosely. Keep your hips still, turn your chest a little, pause for a breath and return to center.",
      side: ["Turn to the left", "Turn to the right"], action: "3 slow turns"
    },
    {
      name: "Seated chest opener", dose: "5 holds of 5 sec",
      cue: "Sit tall with arms low and slightly out. Ease shoulders back and lift your chest gently. Relax between holds."
    }
  ];

  var screen = null;
  var timer = null;

  function button(action, label, secondary) {
    return '<button type="button" class="btn' + (secondary ? ' secondary' : '') +
      '" data-tm="' + action + '">' + label + '</button>';
  }

  function group(start, end, title) {
    return '<section class="card tm-list"><h2>' + title + '</h2>' +
      moves.slice(start, end).map(function (m, i) {
        var n = start + i;
        return '<label class="tm-move"><input type="checkbox" data-tm-check="' + n +
          '" aria-label="' + m.name + '"' + (screen.checks[n] ? ' checked' : '') + '>' +
          '<span><strong>' + m.name + '</strong><b>' + m.dose + '</b>' + m.cue + '</span></label>';
      }).join('') + '</section>';
  }

  function progress() {
    var count = screen.checks.filter(Boolean).length;
    if (count === 6) return "All 6 moves logged";
    if (count === 2 && screen.checks[0] && screen.checks[1]) return "First 2 moves logged";
    return count + " of 6 moves logged";
  }

  function view(date, checks, today, onChange) {
    leave();
    screen = { checks: checks.slice(), onChange: onChange, undo: null };
    var current = date === today;
    var heading = new Date(date + "T12:00:00").toLocaleDateString("en-US",
      { month: "short", day: "numeric", year: "numeric" });
    return '<div id="travel-mobility">' +
      '<div class="tm-line"><a class="back" href="#/travel">‹ Travel</a>' +
      (current ? '' : '<a href="#/mobility">Go to today</a>') + '</div>' +
      '<header class="screen-head"><h1>Travel mobility</h1>' +
      '<p class="sub">' + (current ? 'Today · ' : 'Editing · ') + heading + '</p></header>' +
      '<section id="tm-player" class="card" hidden></section>' +
      '<div id="tm-checklist">' +
      (current ? '<section class="card tm-start"><h2>Guided timer</h2>' +
        '<p>After a 5–10 minute walk, find a wall and a sturdy chair without wheels.</p>' +
        '<div class="ask-btns">' + button('start2', 'Start 2 min', true) + button('start6', 'Start 6 min') + '</div>' +
        '<p class="notice">Start gently and breathe normally. Skip any move that hurts, pinches or feels unstable.</p></section>' : '') +
      '<section class="card tm-progress"><div class="tm-line"><h2 aria-live="polite">' + progress() + '</h2>' +
      '<button type="button" data-tm="undo" hidden>Undo</button></div>' +
      '<div class="ask-btns">' + button("log2", "Log first 2", true) + button("log6", "Log all 6", true) + '</div></section>' +
      group(0, 2, "First 2 minutes") + group(2, 6, "Next 4 minutes") + '</div></div>';
  }

  function find(selector) {
    return document.querySelector("#travel-mobility " + selector);
  }

  function commit(next, undo) {
    if (next.every(function (v, i) { return v === screen.checks[i]; })) return;
    screen.undo = undo ? null : screen.checks;
    screen.checks = next;
    find(".tm-progress h2").textContent = progress();
    find('[data-tm="undo"]').hidden = !screen.undo;
    next.forEach(function (checked, i) {
      find('[data-tm-check="' + i + '"]').checked = checked;
    });
    screen.onChange(next.slice());
  }

  // A quick log only adds checks. In particular, it preserves later moves.
  function log(count) {
    commit(screen.checks.map(function (done, i) { return done || i < count; }));
  }

  // Each minute matches the portable timer. Prepare for five seconds,
  // then use 25 seconds per side, with five seconds to switch.
  function phase(index, s) {
    var m = moves[index];
    if (index < 5) {
      var right = s >= 30, t = s % 30;
      return {
        side: m.side[right ? 1 : 0],
        call: t >= 5 ? m.action : right ? "Switch sides" : index === 3 ? "Take a seat" : "Get ready",
        remaining: (t < 5 ? 5 : 30) - t, length: t < 5 ? 5 : 25
      };
    }
    var hold = s % 10 >= 5;
    return {
      side: s < 5 ? "Sit tall" : s >= 55 ? "Take a breath" : "Chest lift " + Math.ceil((s - 4) / 10) + " of 5",
      call: s < 5 ? "Get ready" : s >= 55 ? "Rest" : hold ? "Hold" : "Relax",
      remaining: 5 - s % 5, length: 5
    };
  }

  function elapsed() {
    return timer.offset + (timer.paused ? 0 : Math.max(0, Date.now() - timer.start));
  }

  function tick() {
    var s = Math.floor(elapsed() / 1000);
    if (s === timer.second) return;
    timer.second = s;
    var i = Math.floor(s / 60);
    if (i >= timer.count) {
      clearInterval(timer.id);
      releaseWakeLock(timer);
      timer.done = true;
      find("#tm-player").innerHTML =
        '<h2 tabindex="-1">Timer complete</h2><p>Log the moves you finished. If you skipped any, check them individually.</p>' +
        '<div class="tm-finish">' + button("confirm", timer.count === 2 ? "Log first 2" : "Log all 6") +
        button("stop", "Review moves", true) + '</div>';
      find("#tm-player h2").focus({ preventScroll: true });
      return;
    }
    var p = phase(i, s % 60);
    var cue = timer.paused ? "Paused" : p.call;
    var side = p.side;
    var key = i + side + cue;
    if (key !== timer.phase) {
      timer.phase = key;
      find(".tm-turn").textContent = "Move " + (i + 1) + " of " + timer.count + (i < 3 ? " · Wall" : " · Chair");
      find(".tm-name").textContent = moves[i].name;
      find(".tm-side").textContent = side;
      find(".tm-call").textContent = cue;
      find(".tm-cue").textContent = moves[i].cue;
      find(".tm-announce").textContent = moves[i].name + ". " + side + ". " + cue + ".";
    }
    find(".tm-seconds").textContent = p.remaining;
    find(".tm-ring").style.setProperty("--sweep", (p.remaining / p.length * 360) + "deg");
    find(".tm-elapsed").textContent = i + ":" + String(s % 60).padStart(2, "0") + " / " + timer.count + ":00";
  }

  // Best effort on supported phones. The timer works without this permission.
  async function keepAwake(run) {
    if (!navigator.wakeLock || run.lock) return;
    try {
      var lock = await navigator.wakeLock.request("screen");
      if (timer !== run || run.done || run.paused || run.lock) {
        await lock.release();
      } else {
        run.lock = lock;
      }
    } catch (e) { /* Screen lock can be unavailable in low power mode. */ }
  }

  function releaseWakeLock(run) {
    if (run.lock) run.lock.release().catch(function () {});
    run.lock = null;
  }

  function start(count) {
    var player = find("#tm-player");
    player.innerHTML =
      '<div class="tm-line"><span class="tm-turn"></span><span class="tm-elapsed"></span></div>' +
      '<h2 class="tm-name" tabindex="-1"></h2><p class="tm-side"></p>' +
      '<div class="tm-ring"><strong role="timer" class="tm-seconds"></strong><span class="tm-call"></span></div>' +
      '<span class="tm-announce" aria-live="polite"></span><p class="tm-cue"></p>' +
      '<div class="ask-btns">' + button("pause", "Pause") + button("stop", "Stop", true) + '</div>' +
      '<p class="notice">Keep this screen open. Stop if it hurts.</p>';
    timer = { count: count, start: Date.now(), paused: false, offset: 0 };
    find("#tm-checklist").hidden = true;
    player.hidden = false;
    tick();
    player.scrollIntoView({ block: "nearest" });
    find(".tm-name").focus({ preventScroll: true });
    keepAwake(timer);
    timer.id = setInterval(tick, 200);
  }

  function togglePause() {
    if (timer.paused) {
      timer.paused = false;
      timer.start = Date.now();
      keepAwake(timer);
    } else {
      timer.offset = elapsed();
      timer.paused = true;
      releaseWakeLock(timer);
    }
    find('[data-tm="pause"]').textContent = timer.paused ? "Resume" : "Pause";
    timer.second = -1;
    tick();
  }

  function disposeTimer() {
    if (!timer) return;
    clearInterval(timer.id);
    releaseWakeLock(timer);
    timer = null;
  }

  function leave() {
    disposeTimer();
    screen = null;
  }

  document.addEventListener("visibilitychange", function () {
    if (timer && !timer.done && !timer.paused && document.hidden) togglePause();
  });

  document.addEventListener("change", function (e) {
    if (!screen || !e.target.matches("#travel-mobility input[data-tm-check]")) return;
    var checks = screen.checks.slice();
    checks[Number(e.target.dataset.tmCheck)] = e.target.checked;
    commit(checks);
  });

  document.addEventListener("click", function (e) {
    if (!screen) return;
    var el = e.target.closest("#travel-mobility button[data-tm]");
    if (!el) return;
    var action = el.dataset.tm;
    if (action === "log2" || action === "log6") log(action === "log2" ? 2 : 6);
    if (action === "undo" && screen.undo) commit(screen.undo, true);
    if (!timer && (action === "start2" || action === "start6")) start(action === "start2" ? 2 : 6);
    if (!timer) return;
    if (action === "pause" && !timer.done) togglePause();
    if (action === "stop" || (action === "confirm" && timer.done)) {
      var count = timer.count;
      disposeTimer();
      find("#tm-player").hidden = true;
      find("#tm-player").innerHTML = "";
      find("#tm-checklist").hidden = false;
      if (action === "confirm") log(count);
      var target = find(".tm-progress");
      if (target) target.scrollIntoView({ block: "nearest" });
    }
  });

  return { view: view, leave: leave };
})();
