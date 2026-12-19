/* Regular workout templates and public exercise cues. */
window.PLAN = {
  planVersion: "v2",
  title: "Return-to-Training Plan (v2)",

  changesFromV1: {
    title: "Changes from v1:",
    items: [
      "Weeks 1-2 now run as full-body A and B mornings before shifting to the four-day upper and lower split in week 3.",
      "A daily 5-minute foot and ankle reset (short foot, toe yoga, tripod holds) is added at the start of every morning session.",
      "Band improvisations are replaced with the cable station: real lat pulldowns, seated rows, face pulls, external rotations, and Pallof presses.",
      "Towel hamstring curls are replaced by the leg curl machine, which is easier to dose gently.",
      "Cardio moves from off days to a separate easy afternoon or evening session most days."
    ]
  },

  equipment: {
    title: "Equipment on Site",
    items: [
      "Treadmills, elliptical, upright bike",
      "Cable multi-station with high and low pulleys",
      "Dumbbell rack with adjustable bench",
      "Selectorized leg machine (curl and extension)",
      "Mats, stability ball, open floor space",
      "Not available: barbells, squat rack, leg press, landmine"
    ]
  },

  dailyTemplate: {
    title: "Daily Template",
    items: [
      { label: "Morning:", text: "strength and mobility in the gym, 35-45 minutes." },
      { label: "Afternoon or evening:", text: "easy cardio, 20-30 minutes." },
      { label: "Every day:", text: "the Daily 10 in the room." },
      { label: "Rule:", text: "if a busy day forces a cut, cut the afternoon cardio, never the morning strength." }
    ]
  },

  reset: {
    id: "foot-ankle-reset",
    title: "Foot and Ankle Reset (5 minutes, start of every morning session)",
    items: [
      "Short-foot arch lifts: 6 x 5-second holds per foot. Toes stay relaxed; lift the arch without curling the toes.",
      "Toe yoga: big toe up with the others down, then switch. 10 per foot.",
      "Tripod stance holds: weight on the heel, base of the big toe, and base of the little toe. 2 x 20-30 seconds per foot.",
      "Knee-to-wall ankle rocks: 10 per side."
    ]
  },

  phases: [
    {
      id: "phase1",
      title: "Phase 1: Weeks 1-2. Full-Body Restart",
      intro: "Four mornings per week, alternating A and B (for example Monday A, Tuesday B, Thursday A, Friday B). Week 1: 1 set per exercise. Week 2: 2 sets. Every set ends with 3-4 easy reps still in the tank.",
      sessions: ["phase1-a", "phase1-b"]
    },
    {
      id: "phase2",
      title: "Phase 2: Week 3 Onward. Four-Day Upper and Lower",
      intro: "Keep the foot and ankle reset on lower days; it appears in the Daily 10 on the others. Any weekly pattern works with at least two days between the two lower sessions and two between the two upper sessions.",
      sessions: ["lower-a", "upper-a", "lower-b", "upper-b"]
    }
  ],

  sessions: {
    "phase1-a": {
      name: "Day A",
      phase: "phase1",
      showReset: true,
      targetHeader: "Reps",
      exercises: [
        { exerciseId: "goblet-squat", name: "Goblet squat", target: "10-12", perSide: false, note: "Comfortable, pain-free depth." },
        { exerciseId: "dumbbell-romanian-deadlift", name: "Dumbbell Romanian deadlift", target: "8-10", perSide: false, note: "Light. Grade the hinge, not the load." },
        { exerciseId: "one-arm-dumbbell-row", name: "One-arm dumbbell row", target: "10-12 per side", perSide: true, note: "Free hand and knee braced on the bench." },
        { exerciseId: "dumbbell-bench-press", name: "Dumbbell bench press", target: "8-12", perSide: false, note: "Palms turned slightly in. Stop the descent about a fist above the chest. Incline push-ups are fine for week 1 if the shoulder feels rusty." },
        { exerciseId: "calf-raise", name: "Standing calf raise", target: "12-15", perSide: false, note: "Both feet, 3-second lowering." },
        { exerciseId: "cable-external-rotation", name: "Cable external rotation", target: "12-15 per side", perSide: true, note: "Elbow pinned to the ribs. Use controlled movement." },
        { exerciseId: "dead-bug", name: "Dead bug", target: "8 per side", perSide: true, note: "Slow, low back flat." }
      ]
    },
    "phase1-b": {
      name: "Day B",
      phase: "phase1",
      showReset: true,
      targetHeader: "Reps",
      exercises: [
        { exerciseId: "supported-split-squat", name: "Supported split squat", target: "8-10 per side", perSide: true, note: "Rear foot on the floor, hand on the bench or rail. Low step-ups may replace this only after the ankle has been quiet for a full week." },
        { exerciseId: "glute-bridge", name: "Glute bridge", target: "12-15", perSide: false, note: "Pause at the top. Move to a dumbbell hip thrust on the bench in week 2." },
        { exerciseId: "lat-pulldown", name: "Lat pulldown (cable)", target: "10-12", perSide: false, note: "Smooth pull to the collarbone, no leaning back." },
        { exerciseId: "high-incline-dumbbell-press", name: "High-incline dumbbell press", target: "8-10", perSide: false, note: "The shoulder-friendly pressing angle for now." },
        { exerciseId: "leg-curl-machine", name: "Leg curl machine", target: "10-12", perSide: false, note: "Week 1: one gentle set only. This lift drives the most soreness." },
        { exerciseId: "cable-face-pull", name: "Cable face pull", target: "12-15", perSide: false, note: "Pulley at face height, elbows high, pause with the hands beside the ears." },
        { exerciseId: "side-plank-balance", name: "Side plank + balance", target: "20-30 s per side", perSide: true, note: "From the knees is fine. Then single-leg stand 30 seconds per side." }
      ]
    },
    "lower-a": {
      name: "Lower A",
      phase: "phase2",
      showReset: true,
      targetHeader: "Sets x Reps",
      exercises: [
        { exerciseId: "goblet-squat", name: "Goblet squat", target: "3 x 10-12", perSide: false, note: "Pain-free depth." },
        { exerciseId: "dumbbell-romanian-deadlift", name: "Dumbbell Romanian deadlift", target: "3 x 10-12", perSide: false, note: "" },
        { exerciseId: "split-squat-or-low-step-up", name: "Split squat or low step-up", target: "2-3 x 8-10 per side", perSide: true, note: "Step-ups return on a low step, holding support, once the ankle has stayed calm for a week." },
        { exerciseId: "calf-raise", name: "Calf raise", target: "3 x 12-15", perSide: false, note: "Both feet, 3-second lowering. Progress to single leg when pain free." },
        { exerciseId: "ankle-circuit", name: "Ankle circuit", target: "2 rounds", perSide: false, note: "Cable or band eversion x 15 per side, wall-lean tibialis raise x 15, single-leg stand 30-45 seconds per side." },
        { exerciseId: "dead-bug", name: "Dead bug", target: "2 x 8 per side", perSide: true, note: "" }
      ]
    },
    "upper-a": {
      name: "Upper A",
      phase: "phase2",
      showReset: false,
      targetHeader: "Sets x Reps",
      exercises: [
        { exerciseId: "dumbbell-bench-press", name: "Dumbbell bench press", target: "3 x 10-12", perSide: false, note: "Palms slightly in, controlled bottom range." },
        { exerciseId: "seated-cable-row", name: "Seated cable row", target: "3 x 10-12", perSide: false, note: "Chest tall, squeeze the shoulder blades." },
        { exerciseId: "half-kneeling-one-arm-overhead-press", name: "One-arm shoulder press (knee on bench)", target: "2 x 8-10 per side", perSide: true, note: "Use a stable, padded bench for knee support. If the setup feels unsteady or uncomfortable, skip this variation." },
        { exerciseId: "cable-face-pull", name: "Cable face pull", target: "2 x 15", perSide: false, note: "" },
        { exerciseId: "cable-external-rotation", name: "Cable external rotation", target: "2 x 12-15 per side", perSide: true, note: "" },
        { exerciseId: "optional-arms", name: "Optional arms", target: "1-2 x 12 each", perSide: false, note: "Dumbbell curl, cable pressdown." }
      ]
    },
    "lower-b": {
      name: "Lower B",
      phase: "phase2",
      showReset: true,
      targetHeader: "Sets x Reps",
      exercises: [
        { exerciseId: "dumbbell-hip-thrust", name: "Dumbbell hip thrust", target: "3 x 10-12", perSide: false, note: "Upper back on the bench, dumbbell across the hips." },
        { exerciseId: "leg-curl-machine", name: "Leg curl machine", target: "3 x 8-12", perSide: false, note: "The machine replaces towel curls; add weight slowly." },
        { exerciseId: "reverse-lunge", name: "Reverse lunge", target: "2-3 x 8-10 per side", perSide: true, note: "Keep each step comfortable and controlled." },
        { exerciseId: "single-leg-calf-raise", name: "Single-leg calf raise", target: "2 x 10-12 per side", perSide: true, note: "Assist the left side with the other foot until it is ready." },
        { exerciseId: "ankle-circuit", name: "Ankle circuit", target: "2 rounds", perSide: false, note: "Same as Lower A." },
        { exerciseId: "pallof-press", name: "Pallof press (cable)", target: "2 x 10 per side", perSide: true, note: "Slow press and hold. Side plank is the in-room substitute." }
      ]
    },
    "upper-b": {
      name: "Upper B",
      phase: "phase2",
      showReset: false,
      targetHeader: "Sets x Reps",
      exercises: [
        { exerciseId: "lat-pulldown", name: "Lat pulldown", target: "3 x 10-12", perSide: false, note: "" },
        { exerciseId: "incline-dumbbell-press", name: "Incline dumbbell press", target: "3 x 10-12", perSide: false, note: "Use a comfortable incline and stay within a pain-free range." },
        { exerciseId: "chest-supported-dumbbell-row", name: "Chest-supported dumbbell row", target: "3 x 10-12", perSide: false, note: "Chest down on the incline bench." },
        { exerciseId: "lateral-raise", name: "Lateral raise", target: "2 x 12-15", perSide: false, note: "Light, stop at shoulder height, no shrugging." },
        { exerciseId: "cable-rear-delt-fly-or-band-pull-apart", name: "Cable rear-delt fly or band pull-apart", target: "2 x 15-20", perSide: false, note: "" },
        { exerciseId: "suitcase-carry", name: "Suitcase carry", target: "2-3 x 30-40 steps per side", perSide: true, note: "One dumbbell at your side, walk tall. Dead bugs on a bad ankle day." }
      ]
    }
  },

  cardio: {
    title: "Afternoon Cardio (20-30 minutes, easy)",
    text: "Priority order for the ankle: pool swim or pool walking, upright bike, elliptical, flat treadmill walk. Keep every session at a pace where full sentences are easy; this block builds work capacity without stealing recovery from the mornings. Beach walks are fine on the firm, wet sand near the waterline and kept short for now; long stretches of soft, dry sand are exactly the unpredictable surface an irritated ankle does not need. In hot weather, favor the pool or an air-conditioned gym."
  },

  daily10: {
    title: "The Daily 10 (mobility, every day, in the room)",
    items: [
      "Knee-to-wall ankle rocks: 2 x 10 per side",
      "Calf stretch, straight knee then bent knee: 30 seconds each per side",
      "Half-kneeling hip flexor stretch: 45 seconds per side",
      "Lying hamstring stretch with a towel: 45 seconds per side",
      "Doorway pec stretch: 45 seconds per side",
      "Open-book thoracic rotation: 8 per side",
      "Single-leg balance: 30-60 seconds per side, fingertips on the wall as needed"
    ]
  },

  ramp: {
    title: "Ramping Back In",
    items: [
      { label: "Week 1 (Phase 1):", text: "1 set per exercise, loads around half of your pre-break weights, 3-4 reps in reserve. It should feel almost too easy." },
      { label: "Week 2 (Phase 1):", text: "2 sets, 3 reps in reserve." },
      { label: "Weeks 3-4 (Phase 2):", text: "2-3 sets, 2-3 reps in reserve. Once you hit the top of a rep range on all sets, add a small amount of weight next session." },
      { label: "Weeks 5-6:", text: "full listed sets, 1-2 reps in reserve, at or near pre-break loads." },
      { label: "Soreness valve:", text: "if a muscle group is still clearly sore when its next session arrives, repeat the previous loads instead of progressing." },
      { label: "Dumbbell ceiling:", text: "if the rack tops out before your goblet squat or Romanian deadlift catches up, slow the lowering to 3-4 seconds, add a 2-second pause at the bottom, or extend reps to 15 before adding sets. Strength keeps coming without heavier bells." }
    ]
  },

  jointRules: {
    title: "Joint Rules",
    items: [
      { label: "Knees.", text: "Squat and lunge to pain-free depth and do not chase range. Include hamstring, glute and quad work. Reverse lunges over forward lunges; step-ups return only when the ankle allows them." },
      { label: "Shoulders.", text: "Dumbbells with a neutral or slightly turned-in grip, controlled bottom range on presses, nothing behind the neck. The cable station makes the external rotations and face pulls easy to load, so they stay in every upper session even when short on time." },
      { label: "Ankles.", text: "The foot reset, eversion, tibialis raises, calf raises and balance work are part of the plan. Stop any movement that causes pain or instability. Skip running and jumping. Have persistent pain or swelling assessed." }
    ]
  },

  firstTenDays: {
    title: "First 10 Days: Normal Versus Not Normal",
    items: [
      { label: "Normal:", text: "mild muscle soreness that fades within 48 hours, general fatigue, stiffness that eases during the warm-up." },
      { label: "Not normal:", text: "sharp ankle pain, shoulder catching or a night ache, knee swelling or instability, or soreness that worsens across days. Any of these means dropping the offending movement, and if it repeats, getting it looked at." }
    ]
  }
};
