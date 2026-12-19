/*
 * Scheduling and ramp logic. Pure functions over the stored data.
 * The ramp is interpreted by session count, not by calendar:
 * Phase 1 sessions 1-4 are week 1, sessions 5-8 are week 2, then Phase 2.
 * Phase 2 sessions 1-8 are weeks 3-4, sessions 9 onward are weeks 5-6.
 */
window.Logic = (function () {
  "use strict";

  var PHASE1_ORDER = ["phase1-a", "phase1-b"];
  var PHASE2_ORDER = ["lower-a", "upper-a", "lower-b", "upper-b"];
  var PHASE1_TOTAL = 8;

  function isPhase1(template) {
    return PHASE1_ORDER.indexOf(template) >= 0;
  }

  function phase1Count(sessions) {
    return sessions.filter(function (s) { return isPhase1(s.template); }).length;
  }

  function phase2Count(sessions) {
    return sessions.filter(function (s) { return PHASE2_ORDER.indexOf(s.template) >= 0; }).length;
  }

  function lastTemplateIn(sessions, orderList) {
    for (var i = sessions.length - 1; i >= 0; i--) {
      if (orderList.indexOf(sessions[i].template) >= 0) return sessions[i].template;
    }
    return null;
  }

  /* Suggest the next session. Phase 1 alternates A and B; Phase 2 cycles
     Lower A, Upper A, Lower B, Upper B. The next template follows the last
     completed session in that phase, so training out of order never makes
     the app suggest the session that was just done. Week and ramp step stay
     count-based. settings.phaseOverride forces a phase. */
  function suggest(data) {
    var p1 = phase1Count(data.sessions);
    var p2 = phase2Count(data.sessions);
    var phase = data.settings.phaseOverride || (p1 < PHASE1_TOTAL ? "phase1" : "phase2");
    if (phase === "phase1") {
      var last1 = lastTemplateIn(data.sessions, PHASE1_ORDER);
      return {
        phase: "phase1",
        template: last1 === "phase1-a" ? "phase1-b" : "phase1-a",
        sessionNumber: p1 + 1,
        sessionTotal: PHASE1_TOTAL
      };
    }
    var last2 = lastTemplateIn(data.sessions, PHASE2_ORDER);
    return {
      phase: "phase2",
      template: last2 ? PHASE2_ORDER[(PHASE2_ORDER.indexOf(last2) + 1) % 4] : "lower-a",
      sessionNumber: p2 + 1,
      sessionTotal: null
    };
  }

  /* Index into PLAN.ramp.items for the ramp step that applies to the
     next occurrence of the given template. */
  function rampIndexFor(data, template) {
    if (isPhase1(template)) {
      return phase1Count(data.sessions) + 1 <= 4 ? 0 : 1;
    }
    return phase2Count(data.sessions) + 1 <= 8 ? 2 : 3;
  }

  function weekLabelFor(data, template) {
    if (isPhase1(template)) {
      return phase1Count(data.sessions) + 1 <= 4 ? "Week 1" : "Week 2";
    }
    return phase2Count(data.sessions) + 1 <= 8 ? "Weeks 3-4" : "Weeks 5-6";
  }

  /* Most recent completed session that logged sets for this exercise. */
  function lastSetsFor(data, exerciseId) {
    for (var i = data.sessions.length - 1; i >= 0; i--) {
      var entries = data.sessions[i].entries || [];
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].exerciseId === exerciseId && entries[j].sets.length > 0) {
          return { date: data.sessions[i].date, sets: entries[j].sets };
        }
      }
    }
    return null;
  }

  return {
    PHASE1_ORDER: PHASE1_ORDER,
    PHASE2_ORDER: PHASE2_ORDER,
    isPhase1: isPhase1,
    phase1Count: phase1Count,
    phase2Count: phase2Count,
    suggest: suggest,
    rampIndexFor: rampIndexFor,
    weekLabelFor: weekLabelFor,
    lastSetsFor: lastSetsFor
  };
})();
