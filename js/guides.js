/*
 * Exercise guidance: How To copy and inline SVG figures.
 * How To blocks are original copy following the editorial rules:
 * no em dashes, no contractions, US spelling, plain microcopy, under 60 words.
 * SVG figures are schematic memory joggers in a consistent two-tone style:
 * class p1 = start position (soft tone), p2 = end position (accent),
 * eq = equipment, gnd = ground, arr = direction arrow, hd = head.
 * query drives the default YouTube search for the Watch demo button.
 */
window.GUIDES = {
  "goblet-squat": {
    query: "goblet squat form",
    howto: {
      setup: "Hold one dumbbell vertically against the chest, elbows down, feet shoulder width.",
      move: "Sit down between the heels to a comfortable depth, chest tall, then stand back up.",
      avoid: "Do not let the heels lift or the knees cave inward."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="55" cy="21" r="7"/><line x1="55" y1="28" x2="55" y2="58"/><path d="M55 36 L48 46 M55 36 L62 46"/><circle cx="55" cy="48" r="5"/><path d="M55 58 L47 100 M55 58 L63 100"/></g><path class="arr" d="M100 54 h16 m-6 -6 l6 6 -6 6"/><g class="p2"><circle class="hd" cx="168" cy="42" r="7"/><line x1="168" y1="49" x2="165" y2="72"/><path d="M167 55 L162 64"/><circle cx="161" cy="68" r="5"/><path d="M165 72 L149 84 L153 100 M165 72 L179 84 L183 100"/></g></svg>'
  },

  "dumbbell-romanian-deadlift": {
    query: "dumbbell romanian deadlift form",
    howto: {
      setup: "Stand tall with a dumbbell in each hand resting on the thighs, knees soft.",
      move: "Push the hips back and slide the bells down the thighs until the hamstrings pull, then stand by driving the hips forward.",
      avoid: "Do not round the lower back or turn it into a squat."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="55" cy="21" r="7"/><line x1="55" y1="28" x2="55" y2="60"/><path d="M55 36 L54 62"/><circle cx="54" cy="66" r="5"/><path d="M55 60 L49 100 M55 60 L61 100"/></g><path class="arr" d="M100 54 h16 m-6 -6 l6 6 -6 6"/><g class="p2"><circle class="hd" cx="143" cy="37" r="7"/><path d="M172 62 L148 43"/><path d="M150 46 L152 72"/><circle cx="152" cy="77" r="5"/><path d="M172 62 L168 100 M172 62 L178 100"/></g></svg>'
  },

  "one-arm-dumbbell-row": {
    query: "one arm dumbbell row form",
    howto: {
      setup: "Place the free hand and same-side knee on the bench, other foot on the floor, back flat.",
      move: "Pull the dumbbell up to the hip, elbow close to the body, then lower with control.",
      avoid: "Do not twist the torso to lift the weight."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="55" y1="72" x2="150" y2="72"/><line x1="62" y1="72" x2="62" y2="100"/><line x1="143" y1="72" x2="143" y2="100"/></g><g class="p2"><circle class="hd" cx="73" cy="42" r="7"/><path d="M132 54 L82 46"/><path d="M88 47 L90 70"/><path d="M132 54 L142 70 M132 54 L160 76 L160 100"/><path d="M104 49 L116 64 L126 58"/><circle cx="128" cy="61" r="5"/></g><g class="p1"><path d="M104 49 L106 80"/><circle cx="106" cy="85" r="5"/></g></svg>'
  },

  "dumbbell-bench-press": {
    query: "dumbbell bench press form",
    howto: {
      setup: "Lie on the flat bench with the dumbbells over the chest, palms turned slightly in.",
      move: "Lower to about a fist above the chest, then press back up until the arms are long.",
      avoid: "Do not flare the elbows straight out to the sides."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="52" y1="80" x2="150" y2="80"/><line x1="62" y1="80" x2="62" y2="100"/><line x1="140" y1="80" x2="140" y2="100"/></g><g class="p2"><circle class="hd" cx="64" cy="70" r="7"/><line x1="74" y1="74" x2="130" y2="74"/><path d="M130 74 L146 58 L160 100"/><path d="M92 72 L92 36"/><circle cx="92" cy="31" r="5"/></g><g class="p1"><path d="M92 72 L92 56"/><circle cx="92" cy="51" r="5"/></g></svg>'
  },

  "calf-raise": {
    query: "standing calf raise form",
    howto: {
      setup: "Stand tall on both feet, fingertips on a rail or wall for balance.",
      move: "Rise onto the balls of the feet, pause at the top, then lower for a slow three count.",
      avoid: "Do not bounce out of the bottom."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="55" cy="24" r="7"/><line x1="55" y1="31" x2="55" y2="62"/><path d="M55 62 L49 100 L42 100 M55 62 L61 100 L68 100"/></g><path class="arr" d="M100 54 h16 m-6 -6 l6 6 -6 6"/><g class="p2"><circle class="hd" cx="165" cy="18" r="7"/><line x1="165" y1="25" x2="165" y2="58"/><path d="M165 58 L159 100 L152 94 M165 58 L171 100 L178 94"/></g></svg>'
  },

  "cable-external-rotation": {
    query: "cable external rotation shoulder form",
    howto: {
      setup: "Stand with one side to a low cable, elbow bent to 90 degrees and pinned against the ribs.",
      move: "Rotate the forearm out and away from the belly, then return slowly.",
      avoid: "Do not let the elbow drift away from the body."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="196" y1="44" x2="196" y2="100"/><circle cx="196" cy="44" r="3"/><line x1="118" y1="44" x2="193" y2="44"/></g><g class="p2"><circle class="hd" cx="90" cy="21" r="7"/><line x1="90" y1="28" x2="90" y2="60"/><path d="M90 60 L83 100 M90 60 L97 100"/><path d="M90 34 L90 44 L114 44"/></g><g class="p1"><path d="M90 44 L70 50"/></g></svg>'
  },

  "dead-bug": {
    query: "dead bug exercise form",
    howto: {
      setup: "Lie on the back, arms straight up, knees stacked over the hips, low back pressed flat.",
      move: "Lower one arm and the opposite leg toward the floor, exhale, return, then switch sides.",
      avoid: "Do not let the lower back arch off the floor."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="60" cy="86" r="7"/><line x1="69" y1="88" x2="132" y2="88"/><path d="M96 88 L96 56"/><path d="M132 88 L132 62 L150 62"/></g><g class="p2"><path d="M104 88 L76 62"/><path d="M132 88 L168 74"/></g></svg>'
  },

  "supported-split-squat": {
    query: "supported split squat form",
    howto: {
      setup: "Take a stride stance, rear foot on the floor behind you, heel free to rise, one hand on the bench or rail.",
      move: "Lower the back knee toward the floor as far as comfortable, then push up through the front foot.",
      avoid: "Do not let the front knee dive inward."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="27" y1="42" x2="27" y2="100"/><line x1="130" y1="42" x2="130" y2="100"/></g><g class="p1"><circle class="hd" cx="60" cy="21" r="7"/><line x1="60" y1="28" x2="60" y2="60"/><path d="M58 36 L30 42"/><path d="M60 60 L48 100 M60 60 L74 100"/></g><g class="p2"><circle class="hd" cx="168" cy="37" r="7"/><line x1="168" y1="44" x2="168" y2="70"/><path d="M166 50 L133 46"/><path d="M168 70 L154 82 L154 100 M168 70 L184 92 L196 98"/></g></svg>'
  },

  "glute-bridge": {
    query: "glute bridge form",
    howto: {
      setup: "Lie on the back with the knees bent, feet flat on the floor at hip width.",
      move: "Squeeze the glutes and lift the hips until the body is straight from shoulders to knees, pause, then lower.",
      avoid: "Do not push through the lower back instead of the glutes."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="60" cy="90" r="7"/><line x1="69" y1="92" x2="130" y2="92"/><path d="M130 92 L146 70 L152 98"/></g><g class="p2"><path d="M72 90 L134 66"/><path d="M134 66 L146 70 L152 98"/></g></svg>'
  },

  "lat-pulldown": {
    query: "lat pulldown form",
    howto: {
      setup: "Sit at the cable with the hands a little wider than the shoulders on the bar.",
      move: "Pull the bar smoothly down to the collarbone, chest tall, then let it rise with control.",
      avoid: "Do not lean back to heave the weight down."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="110" y1="6" x2="110" y2="14"/><line x1="86" y1="70" x2="112" y2="70"/><line x1="98" y1="70" x2="98" y2="100"/></g><g class="p1"><path d="M75 16 L145 16"/><path d="M96 42 L78 18 M124 42 L142 18"/></g><g class="p2"><circle class="hd" cx="110" cy="30" r="7"/><line x1="110" y1="37" x2="110" y2="68"/><path d="M110 68 L134 68 L134 100"/><path d="M84 44 L136 44"/><path d="M96 42 L88 46 M124 42 L132 46"/></g></svg>'
  },

  "high-incline-dumbbell-press": {
    query: "high incline dumbbell press form",
    howto: {
      setup: "Set the bench to a high incline, dumbbells at shoulder height, palms turned slightly in.",
      move: "Press up until the arms are long, then lower with control back to the shoulders.",
      avoid: "Do not let the bells drift behind the head."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><path d="M138 100 L138 60 L118 28"/></g><g class="p2"><circle class="hd" cx="112" cy="24" r="7"/><path d="M120 32 L136 58"/><path d="M136 58 L112 72 L112 100"/><path d="M122 36 L114 14"/><circle cx="113" cy="9" r="5"/></g><g class="p1"><path d="M122 36 L106 32"/><circle cx="101" cy="31" r="5"/></g></svg>'
  },

  "leg-curl-machine": {
    query: "leg curl machine form",
    howto: {
      setup: "Set the pad just above the heels and press the hips into the machine.",
      move: "Curl the heels toward the glutes, pause, then lower slowly through the full range.",
      avoid: "Do not jerk the weight or let the hips lift."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="45" y1="74" x2="160" y2="74"/><line x1="55" y1="74" x2="55" y2="100"/><line x1="150" y1="74" x2="150" y2="100"/></g><g class="p1"><circle class="hd" cx="58" cy="64" r="7"/><line x1="67" y1="68" x2="128" y2="68"/><path d="M128 68 L168 68"/><circle cx="172" cy="68" r="5"/></g><g class="p2"><path d="M128 68 L152 66 L148 38"/><circle cx="147" cy="33" r="5"/></g></svg>'
  },

  "cable-face-pull": {
    query: "cable face pull form",
    howto: {
      setup: "Set the pulley at face height and grab the rope with the thumbs pointing back.",
      move: "Pull toward the face with the elbows high and wide, pause with the hands beside the ears.",
      avoid: "Do not drop the elbows and turn it into a row."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="198" y1="30" x2="198" y2="100"/><circle cx="198" cy="30" r="3"/><line x1="148" y1="31" x2="195" y2="30"/></g><g class="p1"><path d="M88 38 L144 33"/><path d="M144 33 L146 29 M144 33 L146 37"/></g><g class="p2"><circle class="hd" cx="80" cy="24" r="7"/><line x1="80" y1="31" x2="80" y2="62"/><path d="M80 62 L73 100 M80 62 L87 100"/><path d="M80 36 L102 34 L96 22"/><path d="M80 40 L100 44 L108 36"/></g></svg>'
  },

  "side-plank-balance": {
    query: "side plank form",
    howto: {
      setup: "Lie on one side with the elbow under the shoulder, knees bent if needed.",
      move: "Lift the hips until the body forms a straight line and hold. Then stand and balance on one leg for the time given.",
      avoid: "Do not let the hips sag toward the floor."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><circle class="hd" cx="99" cy="70" r="7"/><path d="M30 98 L90 76"/><path d="M88 78 L88 98"/></g><g class="p2"><circle class="hd" cx="168" cy="22" r="7"/><line x1="168" y1="29" x2="168" y2="58"/><path d="M168 58 L168 100 M168 58 L180 70 L176 86"/><path d="M168 36 L156 46 M168 36 L180 46"/></g></svg>'
  },

  "split-squat-or-low-step-up": {
    query: "split squat form",
    howto: {
      setup: "Take a stride stance for the split squat, or stand facing a low step while holding support.",
      move: "Lower the back knee toward the floor, or step up leading with one whole foot, slow and controlled.",
      avoid: "Do not push off the trailing foot on step-ups."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><path d="M140 100 L140 84 L186 84 L186 100"/></g><g class="p1"><circle class="hd" cx="60" cy="30" r="7"/><line x1="60" y1="37" x2="60" y2="64"/><path d="M60 64 L48 78 L48 100 M60 64 L74 88 L86 96"/></g><g class="p2"><circle class="hd" cx="152" cy="24" r="7"/><line x1="152" y1="31" x2="152" y2="58"/><path d="M152 58 L156 70 L156 84 M152 58 L138 76 L138 100"/><path d="M152 38 L142 48 M152 38 L162 48"/></g></svg>'
  },

  "ankle-circuit": {
    query: "ankle eversion band exercise",
    howto: {
      setup: "Anchor the cable or band around the forefoot for eversion, and find a wall for the tibialis raises.",
      move: "Turn the sole outward against the band, then lean on the wall and lift the toes, then stand on one leg and hold.",
      avoid: "Do not rush the reps. Keep every movement slow."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="104" y1="86" x2="104" y2="100"/><line x1="82" y1="88" x2="102" y2="90"/></g><g class="p1"><path d="M58 52 L58 88"/><path d="M58 88 L80 92"/></g><g class="p2"><path d="M58 88 L82 78"/></g><g class="p2"><circle class="hd" cx="160" cy="22" r="7"/><line x1="160" y1="29" x2="160" y2="58"/><path d="M160 58 L160 100 M160 58 L172 70 L168 86"/><path d="M160 36 L148 46 M160 36 L172 46"/></g></svg>'
  },

  "seated-cable-row": {
    query: "seated cable row form",
    howto: {
      setup: "Sit tall at the low pulley with the knees soft and the arms long.",
      move: "Pull the handle to the belly, squeeze the shoulder blades together, then let the arms lengthen.",
      avoid: "Do not round the back to reach forward."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="196" y1="72" x2="196" y2="100"/><circle cx="196" cy="72" r="3"/><line x1="68" y1="72" x2="84" y2="72"/><line x1="76" y1="72" x2="76" y2="100"/></g><g class="p1"><path d="M80 44 L140 62"/><line x1="140" y1="62" x2="193" y2="71"/></g><g class="p2"><circle class="hd" cx="78" cy="26" r="7"/><line x1="78" y1="33" x2="78" y2="68"/><path d="M78 68 L112 74 L118 98"/><path d="M78 42 L96 58 L104 60"/><line x1="106" y1="61" x2="193" y2="72"/></g></svg>'
  },

  // Keep the original log ID. The bench setup has no floor-kneeling diagram.
  "half-kneeling-one-arm-overhead-press": {
    query: "one arm dumbbell shoulder press one knee supported on bench",
    howto: {
      setup: "One knee rests on a stable padded bench. The other foot stays on the floor.",
      move: "Keep your torso steady and press one dumbbell within a comfortable range. Lower it with control.",
      avoid: "Stop if you feel unsteady or have knee or shoulder pain."
    },
    svg: ""
  },

  "floor-knee-press": {
    query: "half kneeling one arm dumbbell overhead press form",
    howto: {
      setup: "Use a padded mat and skip this option if kneeling hurts.",
      move: "Press one dumbbell within a comfortable range, then lower it with control.",
      avoid: "Do not lean sideways or arch your back."
    },
    svg: ""
  },

  "optional-arms": {
    query: "dumbbell curl and cable pressdown form",
    howto: {
      setup: "Curls: stand tall with the palms forward. Pressdowns: elbows pinned to the sides at the cable.",
      move: "Curl the bells to the shoulders and lower slowly. Press the cable down until the arms are straight.",
      avoid: "Do not swing the body to move the weight."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><circle class="hd" cx="60" cy="21" r="7"/><line x1="60" y1="28" x2="60" y2="60"/><path d="M60 60 L53 100 M60 60 L67 100"/><path d="M60 36 L64 48 L62 34"/><circle cx="62" cy="29" r="5"/></g><g class="p1"><path d="M64 48 L68 62"/><circle cx="69" cy="67" r="5"/></g><g class="eq"><line x1="160" y1="6" x2="160" y2="26"/></g><g class="p1"><path d="M152 40 L160 30"/></g><g class="p2"><circle class="hd" cx="146" cy="24" r="7"/><line x1="146" y1="31" x2="146" y2="62"/><path d="M146 62 L139 100 M146 62 L153 100"/><path d="M146 38 L152 40 L160 56"/></g></svg>'
  },

  "dumbbell-hip-thrust": {
    query: "dumbbell hip thrust form",
    howto: {
      setup: "Rest the upper back on the bench, feet flat, dumbbell across the hips.",
      move: "Drive through the heels and lift the hips level with the shoulders, pause, then lower.",
      avoid: "Do not hyperextend the lower back at the top."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="48" y1="64" x2="92" y2="64"/><line x1="56" y1="64" x2="56" y2="100"/><line x1="84" y1="64" x2="84" y2="100"/></g><g class="p1"><circle class="hd" cx="82" cy="52" r="7"/><path d="M92 60 L128 84"/><path d="M128 84 L146 72 L150 98"/><circle cx="122" cy="76" r="5"/></g><g class="p2"><path d="M92 60 L136 62"/><path d="M136 62 L146 72 L150 98"/><circle cx="128" cy="54" r="5"/></g></svg>'
  },

  "reverse-lunge": {
    query: "reverse lunge form",
    howto: {
      setup: "Stand tall with the dumbbells at the sides, or hands free.",
      move: "Step one foot back, lower the back knee toward the floor, then push through the front foot to stand.",
      avoid: "Do not let the front knee slide far past the toes."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="55" cy="21" r="7"/><line x1="55" y1="28" x2="55" y2="60"/><path d="M55 60 L48 100 M55 60 L62 100"/></g><path class="arr" d="M100 54 h16 m-6 -6 l6 6 -6 6"/><g class="p2"><circle class="hd" cx="160" cy="32" r="7"/><line x1="160" y1="39" x2="160" y2="64"/><path d="M160 64 L148 80 L148 100 M160 64 L180 88 L194 96"/><path d="M160 44 L152 56 M160 44 L168 56"/></g></svg>'
  },

  "single-leg-calf-raise": {
    query: "single leg calf raise form",
    howto: {
      setup: "Stand on one foot near a wall or rail for balance.",
      move: "Rise onto the ball of the foot, pause, then lower slowly. Assist the left side with the other foot as needed.",
      avoid: "Do not roll the ankle outward at the top."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="55" cy="24" r="7"/><line x1="55" y1="31" x2="55" y2="62"/><path d="M55 62 L55 100 M55 62 L67 74 L63 88"/></g><path class="arr" d="M100 54 h16 m-6 -6 l6 6 -6 6"/><g class="p2"><circle class="hd" cx="165" cy="18" r="7"/><line x1="165" y1="25" x2="165" y2="58"/><path d="M165 58 L165 100 L158 94 M165 58 L177 70 L173 86"/></g></svg>'
  },

  "pallof-press": {
    query: "pallof press form",
    howto: {
      setup: "Stand with one side to the cable at chest height, hands clasped at the sternum.",
      move: "Press the hands straight out, hold against the pull, then bring them back in.",
      avoid: "Do not let the torso rotate toward the machine."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="196" y1="44" x2="196" y2="100"/><circle cx="196" cy="44" r="3"/></g><g class="p1"><path d="M90 44 L104 46"/><line x1="108" y1="46" x2="193" y2="44"/></g><g class="p2"><circle class="hd" cx="90" cy="21" r="7"/><line x1="90" y1="28" x2="90" y2="60"/><path d="M90 60 L83 100 M90 60 L97 100"/><path d="M90 38 L130 44"/><line x1="134" y1="44" x2="193" y2="44"/></g></svg>'
  },

  "incline-dumbbell-press": {
    query: "incline dumbbell press form",
    howto: {
      setup: "Set the bench to a moderate incline, dumbbells at the shoulders, palms turned slightly in.",
      move: "Press up over the upper chest until the arms are long, then lower with control.",
      avoid: "Do not bounce the bells off the shoulders."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><path d="M146 100 L146 66 L104 36"/></g><g class="p2"><circle class="hd" cx="100" cy="30" r="7"/><path d="M108 38 L144 64"/><path d="M144 64 L118 78 L118 100"/><path d="M116 44 L104 22"/><circle cx="102" cy="17" r="5"/></g><g class="p1"><path d="M116 44 L100 42"/><circle cx="95" cy="41" r="5"/></g></svg>'
  },

  "chest-supported-dumbbell-row": {
    query: "chest supported dumbbell row form",
    howto: {
      setup: "Lie chest down on the incline bench with a dumbbell hanging in each hand.",
      move: "Row both bells toward the hips, squeeze the shoulder blades, then lower slowly.",
      avoid: "Do not lift the chest off the bench."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><path d="M70 100 L70 78 L128 42"/></g><g class="p2"><circle class="hd" cx="132" cy="32" r="7"/><path d="M124 40 L76 72"/><path d="M76 72 L84 100"/><path d="M110 50 L120 68 L112 76"/><circle cx="110" cy="79" r="5"/></g><g class="p1"><path d="M110 50 L114 82"/><circle cx="115" cy="87" r="5"/></g></svg>'
  },

  "lateral-raise": {
    query: "dumbbell lateral raise form",
    howto: {
      setup: "Stand tall with light dumbbells at the sides, elbows slightly bent.",
      move: "Raise the arms out to shoulder height, pause, then lower with control.",
      avoid: "Do not shrug the shoulders toward the ears."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><circle class="hd" cx="110" cy="21" r="7"/><line x1="110" y1="28" x2="110" y2="60"/><path d="M110 60 L98 100 M110 60 L122 100"/><path d="M110 36 L74 36 M110 36 L146 36"/><circle cx="68" cy="36" r="5"/><circle cx="152" cy="36" r="5"/></g><g class="p1"><path d="M110 36 L92 62 M110 36 L128 62"/><circle cx="90" cy="67" r="5"/><circle cx="130" cy="67" r="5"/></g></svg>'
  },

  "cable-rear-delt-fly-or-band-pull-apart": {
    query: "cable rear delt fly form",
    howto: {
      setup: "Cross the cables at chest height, or hold a band with the hands at shoulder width.",
      move: "Open the arms wide until they line up with the shoulders, then return slowly.",
      avoid: "Do not swing or use momentum."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><path d="M110 36 L92 30 M110 36 L128 30"/><line x1="90" y1="29" x2="130" y2="29"/></g><g class="p2"><circle class="hd" cx="110" cy="21" r="7"/><line x1="110" y1="28" x2="110" y2="60"/><path d="M110 60 L98 100 M110 60 L122 100"/><path d="M110 36 L72 34 M110 36 L148 34"/><path d="M70 34 C 90 44, 130 44, 150 34" stroke-dasharray="2 6"/></g></svg>'
  },

  "suitcase-carry": {
    query: "suitcase carry form",
    howto: {
      setup: "Hold one dumbbell at the side like a suitcase.",
      move: "Walk tall for the given steps with the shoulders level, then switch hands.",
      avoid: "Do not lean toward the loaded side."
    },
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><circle class="hd" cx="105" cy="21" r="7"/><line x1="105" y1="28" x2="105" y2="60"/><path d="M105 60 L88 84 L88 100 M105 60 L122 84 L130 98"/><path d="M105 36 L96 56 M105 36 L116 60"/><circle cx="117" cy="66" r="5"/></g><path class="arr" d="M158 54 h16 m-6 -6 l6 6 -6 6"/></svg>'
  },

  /* Mobility items: Foot and Ankle Reset plus the Daily 10.
     Figure and video search only; the item text carries the instructions. */

  "short-foot-arch-lifts": {
    query: "short foot exercise arch lift",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><path d="M42 96 L94 96"/><path d="M52 96 L52 74"/></g><g class="p2"><path d="M130 96 L140 96 Q156 82 172 96 L182 96"/><path d="M140 94 L140 72"/></g><path class="arr" d="M156 100 L156 90 M151 94 L156 89 L161 94"/></svg>'
  },

  "toe-yoga": {
    query: "toe yoga exercise",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><path d="M40 96 L88 96"/><path d="M88 96 L100 86"/><path d="M50 96 L50 74"/></g><g class="p1"><path d="M132 96 L180 96"/><path d="M180 96 L192 96"/><path d="M180 92 L188 84"/><path d="M142 96 L142 74"/></g></svg>'
  },

  "tripod-stance-holds": {
    query: "tripod foot exercise",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><g class="p1"><ellipse cx="110" cy="56" rx="22" ry="40"/></g><g class="p2"><path d="M98 30 L124 34 L110 88 Z" stroke-dasharray="2 6"/><circle class="hd" cx="98" cy="30" r="5"/><circle class="hd" cx="124" cy="34" r="5"/><circle class="hd" cx="110" cy="88" r="5"/></g></svg>'
  },

  "knee-to-wall-ankle-rocks": {
    query: "knee to wall ankle mobilization",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="62" y1="26" x2="62" y2="100"/></g><g class="p1"><path d="M112 96 L112 66"/></g><g class="p2"><path d="M104 100 L128 100"/><path d="M112 96 L92 64"/><circle class="hd" cx="88" cy="60" r="6"/><path d="M92 64 L124 46"/></g><path class="arr" d="M112 34 h-16 m6 -6 l-6 6 6 6" transform="translate(20,0)"/></svg>'
  },

  "calf-stretch": {
    query: "wall calf stretch straight and bent knee",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="172" y1="20" x2="172" y2="100"/></g><g class="p2"><circle class="hd" cx="96" cy="28" r="7"/><path d="M101 34 L128 62"/><path d="M106 40 L168 48"/><path d="M128 62 L144 78 L144 100 M128 62 L96 100 L88 100"/></g></svg>'
  },

  "half-kneeling-hip-flexor-stretch": {
    query: "half kneeling hip flexor stretch",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><circle class="hd" cx="104" cy="26" r="7"/><line x1="104" y1="33" x2="104" y2="62"/><path d="M104 62 L86 72 L86 100 M104 62 L122 98 L140 98"/><path d="M104 40 L96 52 M104 40 L112 52"/></g><path class="arr" d="M120 66 h16 m-6 -6 l6 6 -6 6"/></svg>'
  },

  "lying-hamstring-stretch": {
    query: "lying hamstring stretch with towel",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p2"><circle class="hd" cx="56" cy="90" r="7"/><line x1="65" y1="92" x2="120" y2="92"/><path d="M120 92 L120 46"/><path d="M120 92 L176 92"/><path d="M76 90 L104 62"/></g><g class="eq"><path d="M120 48 L104 62"/></g></svg>'
  },

  "doorway-pec-stretch": {
    query: "doorway pec stretch",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="86" y1="16" x2="86" y2="100"/><line x1="134" y1="16" x2="134" y2="100"/></g><g class="p2"><circle class="hd" cx="110" cy="30" r="7"/><line x1="110" y1="37" x2="110" y2="68"/><path d="M110 68 L98 100 M110 68 L124 100"/><path d="M110 44 L90 40 L90 26 M110 44 L130 40 L130 26"/></g></svg>'
  },

  "open-book-thoracic-rotation": {
    query: "open book thoracic rotation stretch",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="p1"><circle class="hd" cx="62" cy="86" r="7"/><line x1="71" y1="88" x2="122" y2="88"/><path d="M122 88 L140 76 L136 94"/><path d="M82 86 L116 66"/></g><g class="p2"><path d="M82 86 L58 56"/><path d="M116 66 Q84 28 58 56" stroke-dasharray="2 6"/></g></svg>'
  },

  "single-leg-balance": {
    query: "single leg balance exercise",
    svg: '<svg viewBox="0 0 220 110" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><line class="gnd" x1="15" y1="100" x2="205" y2="100"/><g class="eq"><line x1="56" y1="20" x2="56" y2="100"/></g><g class="p2"><circle class="hd" cx="120" cy="20" r="7"/><line x1="120" y1="27" x2="120" y2="56"/><path d="M120 56 L120 100 M120 56 L134 68 L130 84"/><path d="M120 34 L102 44 M120 34 L136 44"/></g><g class="p1"><path d="M102 44 L60 40" stroke-dasharray="2 6"/></g></svg>'
  }
};

/* Item order matches PLAN.reset.items and PLAN.daily10.items. */
window.MOBILITY_IDS = {
  reset: [
    "short-foot-arch-lifts",
    "toe-yoga",
    "tripod-stance-holds",
    "knee-to-wall-ankle-rocks"
  ],
  daily10: [
    "knee-to-wall-ankle-rocks",
    "calf-stretch",
    "half-kneeling-hip-flexor-stretch",
    "lying-hamstring-stretch",
    "doorway-pec-stretch",
    "open-book-thoracic-rotation",
    "single-leg-balance"
  ]
};
