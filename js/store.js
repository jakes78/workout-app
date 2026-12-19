/*
 * Storage layer. All persistent state lives in one localStorage key,
 * versioned with schemaVersion so future migrations are possible.
 * Reads are guarded: corrupt data is backed up, never clobbered silently.
 * Imported data is sanitized field by field so no malformed file can
 * put the app into a state that crashes rendering.
 */
window.Store = (function () {
  "use strict";

  var LEGACY_KEY = "hua-hin-workout";
  var KEY = LEGACY_KEY + "-v3";
  var SCHEMA_VERSION = 3;
  var snapshot = null;
  var blocked = false;

  function todayStr() {
    var d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function defaults() {
    return {
      schemaVersion: SCHEMA_VERSION,
      settings: { startDate: null, units: "kg", phaseOverride: null },
      videoLinks: {},
      sessions: [],
      cardio: [],
      dailyChecks: {},
      activeSession: null,
      travel: { enabled: false, since: null, sessions: [], activeSession: null, mobility: {}, extras: {} }
    };
  }

  function isObj(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function numOrNull(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  function cleanSet(set) {
    if (!isObj(set)) return null;
    var reps = Number(set.reps);
    if (!isFinite(reps) || reps < 1) return null;
    var side = set.side === "L" || set.side === "R" ? set.side : null;
    return { weight: numOrNull(set.weight), reps: Math.round(reps), side: side };
  }

  function cleanEntry(entry) {
    if (!isObj(entry) || typeof entry.exerciseId !== "string") return null;
    var sets = (Array.isArray(entry.sets) ? entry.sets : []).map(cleanSet).filter(Boolean);
    return { exerciseId: entry.exerciseId, sets: sets };
  }

  function cleanPainCheck(pc) {
    if (!isObj(pc)) return null;
    var clamp = function (v) {
      var n = Number(v);
      if (!isFinite(n)) return 0;
      return Math.max(0, Math.min(10, Math.round(n)));
    };
    return {
      ankle: clamp(pc.ankle),
      knee: clamp(pc.knee),
      shoulder: clamp(pc.shoulder),
      note: typeof pc.note === "string" ? pc.note : ""
    };
  }

  function cleanSession(s) {
    if (!isObj(s) || typeof s.template !== "string") return null;
    return {
      id: typeof s.id === "string" ? s.id : newId(),
      date: typeof s.date === "string" ? s.date : "",
      template: s.template,
      soreAtStart: s.soreAtStart === true,
      entries: (Array.isArray(s.entries) ? s.entries : []).map(cleanEntry).filter(Boolean),
      painCheck: cleanPainCheck(s.painCheck)
    };
  }

  function cleanActiveSession(s) {
    if (!isObj(s) || typeof s.template !== "string") return null;
    return {
      date: typeof s.date === "string" ? s.date : todayStr(),
      template: s.template,
      soreAtStart: s.soreAtStart === true ? true : s.soreAtStart === false ? false : null,
      entries: (Array.isArray(s.entries) ? s.entries : []).map(cleanEntry).filter(Boolean)
    };
  }

  function cleanCardio(c) {
    if (!isObj(c) || typeof c.date !== "string" || typeof c.mode !== "string") return null;
    var minutes = Number(c.minutes);
    if (!isFinite(minutes) || minutes < 1) return null;
    return { date: c.date, mode: c.mode, minutes: Math.round(minutes) };
  }

  function validDate(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = new Date(s + "T00:00:00Z");
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === s;
  }

  function sanitize(parsed) {
    var base = defaults();
    var out = base;

    var settings = isObj(parsed.settings) ? parsed.settings : {};
    out.settings.startDate = typeof settings.startDate === "string" ? settings.startDate : null;
    out.settings.units = settings.units === "lb" ? "lb" : "kg";
    out.settings.phaseOverride =
      settings.phaseOverride === "phase1" || settings.phaseOverride === "phase2"
        ? settings.phaseOverride
        : null;

    if (isObj(parsed.videoLinks)) {
      Object.keys(parsed.videoLinks).forEach(function (k) {
        // Same rule as the in-app save path: http(s) URLs only.
        if (typeof parsed.videoLinks[k] === "string" && /^https?:\/\//i.test(parsed.videoLinks[k])) {
          out.videoLinks[k] = parsed.videoLinks[k];
        }
      });
    }

    out.sessions = (Array.isArray(parsed.sessions) ? parsed.sessions : [])
      .map(cleanSession)
      .filter(Boolean);

    out.cardio = (Array.isArray(parsed.cardio) ? parsed.cardio : [])
      .map(cleanCardio)
      .filter(Boolean);

    if (isObj(parsed.dailyChecks)) {
      Object.keys(parsed.dailyChecks).forEach(function (date) {
        var dc = parsed.dailyChecks[date];
        if (!isObj(dc)) return;
        out.dailyChecks[date] = {
          reset: (Array.isArray(dc.reset) ? dc.reset : []).map(Boolean),
          daily10: (Array.isArray(dc.daily10) ? dc.daily10 : []).map(Boolean)
        };
      });
    }

    out.activeSession = cleanActiveSession(parsed.activeSession);
    if (parsed.schemaVersion >= 2) {
      var t = parsed.travel;
      out.travel.enabled = t.enabled === true;
      out.travel.since = validDate(t.since) ? t.since : null;
      function copyLayout(raw, item) {
        if (item && raw.layout) item.layout = window.TravelWorkouts.validate(raw.layout, item.entries);
        return item;
      }
      out.travel.sessions = t.sessions.map(function (raw) {
        return copyLayout(raw, cleanSession(raw));
      }).filter(function (s) {
        return s && s.template === "travel-full" && validDate(s.date);
      });
      out.travel.activeSession = copyLayout(t.activeSession, cleanActiveSession(t.activeSession));
      if (out.travel.activeSession && out.travel.activeSession.template !== "travel-full") {
        throw new Error("Unrecognized travel workout.");
      }
      if (isObj(t.extras)) {
        Object.keys(t.extras).forEach(function (day) {
          var row = t.extras[day];
          if (!validDate(day) || !Array.isArray(row) || row.length !== 11) throw Error("Invalid travel checklist.");
          out.travel.extras[day] = row.map(function (v) {return v === true;});
        });
      }
      Object.keys(t.mobility).forEach(function (date) {
        var row = t.mobility[date];
        if (validDate(date) && Array.isArray(row)) {
          var moves = Array.from({ length: 6 }, function (_, i) { return row[i] === true; });
          if (moves.some(Boolean)) out.travel.mobility[date] = moves;
        }
      });
      if (out.travel.sessions.length !== t.sessions.length ||
          Object.keys(t.mobility).length !== Object.keys(out.travel.mobility).length) {
        throw new Error("The travel history is incomplete.");
      }
    }
    return out;
  }

  function validate(parsed) {
    if (!isObj(parsed)) {
      throw new Error("The file does not look like exported workout data.");
    }
    if (![1, 2, SCHEMA_VERSION].includes(parsed.schemaVersion)) {
      throw new Error("Unsupported schema version: " + parsed.schemaVersion);
    }
    if (!Array.isArray(parsed.sessions) || !Array.isArray(parsed.cardio) ||
        !isObj(parsed.settings) || !isObj(parsed.dailyChecks) ||
        (parsed.schemaVersion >= 2 && (!isObj(parsed.travel) ||
          !Array.isArray(parsed.travel.sessions) || !isObj(parsed.travel.mobility)))) {
      throw new Error("The backup is incomplete. Choose a full workout export.");
    }
    return sanitize(parsed);
  }

  function load() {
    var raw = null;
    try {
      snapshot = localStorage.getItem(KEY);
      raw = snapshot === null ? (localStorage.getItem(LEGACY_KEY + "-v2") || localStorage.getItem(LEGACY_KEY)) : snapshot;
      blocked = false;
    } catch (e) {
      blocked = true;
      return defaults();
    }
    if (!raw) return defaults();
    try {
      return validate(JSON.parse(raw));
    } catch (e) {
      // Do not overwrite unreadable records with a blank workout log.
      blocked = true;
      try {
        localStorage.setItem(KEY + "-backup", raw);
      } catch (e2) {}
      return defaults();
    }
  }

  function save(data, replacing) {
    try {
      if ((blocked && !replacing) || localStorage.getItem(KEY) !== snapshot) return false;
      var raw = JSON.stringify(data);
      localStorage.setItem(KEY, raw);
      snapshot = raw;
      blocked = false;
      return true;
    } catch (e) {
      return false;
    }
  }

  function exportJson(data) {
    return JSON.stringify(data, null, 2);
  }

  function importJson(text) {
    return validate(JSON.parse(text));
  }

  return {
    KEY: KEY,
    blocked: function () { return blocked; },
    validDate: validDate,
    SCHEMA_VERSION: SCHEMA_VERSION,
    todayStr: todayStr,
    newId: newId,
    defaults: defaults,
    load: load,
    save: save,
    exportJson: exportJson,
    importJson: importJson
  };
})();
