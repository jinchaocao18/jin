// HYROX Workout Library data — edit here to add/change workouts
const WORKOUTS = [
 {
  "id": "w001",
  "name": "Eight Gate Primer",
  "subtitle": "Saturday race rehearsal",
  "focus": "simulation",
  "duration": "long",
  "intensity": "race",
  "equipment": "full gym",
  "time": "70-85 min",
  "main": [
   "1 km run + 750 m SkiErg",
   "1 km run + 30 m sled push",
   "1 km run + 30 m sled pull",
   "1 km run + 50 m burpee broad jump",
   "1 km run + 750 m row",
   "1 km run + 150 m farmers carry",
   "1 km run + 70 m sandbag lunge",
   "1 km run + 60 wall balls"
  ],
  "finish": [
   "Use race division loads or 70-80%",
   "Walk 5 min, then easy hips, calves, lats."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 8
 },
 {
  "id": "w002",
  "name": "Half Rox Split",
  "subtitle": "Midweek benchmark",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "45-55 min",
  "main": [
   "500 m run + 500 m SkiErg",
   "500 m run + 25 m sled push",
   "500 m run + 25 m sled pull",
   "500 m run + 40 m burpee broad jump",
   "500 m run + 500 m row",
   "500 m run + 100 m farmers carry",
   "500 m run + 50 m sandbag lunge",
   "500 m run + 50 wall balls"
  ],
  "finish": [
   "Race loads if clean; otherwise smooth and unbroken",
   "Record total time and station notes."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 8
 },
 {
  "id": "w003",
  "name": "No-Sled Race Loop",
  "subtitle": "Travel or busy gym day",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "no sled",
  "time": "45-60 min",
  "main": [
   "800 m run + 600 m SkiErg or 60 banded pulldowns",
   "800 m run + 40 heavy walking lunges",
   "800 m run + 40 deadlifts",
   "800 m run + 50 m burpee broad jump",
   "800 m run + 600 m row",
   "800 m run + 120 m farmers carry",
   "800 m run + 60 sandbag lunges",
   "800 m run + 60 wall balls"
  ],
  "finish": [
   "Moderate dumbbells and sandbag",
   "Easy 6 min nasal-breathing walk."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 8
 },
 {
  "id": "w004",
  "name": "Relay Legs",
  "subtitle": "Doubles or relay practice",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "50-60 min",
  "main": [
   "Partner A: 1 km run + 500 m SkiErg",
   "Partner B: 1 km run + 25 m sled push",
   "Partner A: 1 km run + 25 m sled pull",
   "Partner B: 1 km run + 40 m burpee broad jump",
   "Partner A: 1 km run + 500 m row",
   "Partner B: 1 km run + 100 m carry",
   "Together: 80 wall balls, switch every 10 reps"
  ],
  "finish": [
   "Split stations evenly or by strength",
   "Both partners note fastest and slowest run split."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 7
 },
 {
  "id": "w005",
  "name": "Open Pace Builder",
  "subtitle": "Aerobic base",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "45-55 min",
  "main": [
   "4 rounds",
   "1 km easy run",
   "20 air squats",
   "15 push-ups",
   "20 alternating reverse lunges",
   "60 sec easy wall sit"
  ],
  "finish": [
   "Keep all work conversational",
   "Finish feeling like one more round was possible."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w006",
  "name": "Redline Rows",
  "subtitle": "Short conditioning",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "30-38 min",
  "main": [
   "5 rounds",
   "600 m run",
   "500 m row",
   "Rest 90 sec",
   "Hold every round within 10 sec of round one"
  ],
  "finish": [
   "Rower damper moderate",
   "3 min very easy row."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w007",
  "name": "Ski Under Fatigue",
  "subtitle": "Station technique",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "full gym",
  "time": "32-40 min",
  "main": [
   "5 rounds",
   "400 m run",
   "350 m SkiErg",
   "12 burpees",
   "Rest 60 sec"
  ],
  "finish": [
   "Efficient strokes over max power",
   "2 x 90 sec SkiErg at smooth race cadence."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w008",
  "name": "Wall Ball Ladder",
  "subtitle": "Wall ball confidence",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "30-40 min",
  "main": [
   "10-20-30-40-30-20-10 wall balls",
   "After each set: 300 m run",
   "Rest only after the run"
  ],
  "finish": [
   "Choose a ball you can cycle well",
   "Accumulate 2 min deep squat breathing."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w009",
  "name": "Carry Tax",
  "subtitle": "Grip and posture",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-52 min",
  "main": [
   "6 rounds",
   "500 m run",
   "80 m farmers carry",
   "16 DB front rack step-ups",
   "Rest 75 sec"
  ],
  "finish": [
   "Heavy but no dropped shoulders",
   "3 x 30 sec dead hang or towel grip hold."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w010",
  "name": "Lunge Furnace",
  "subtitle": "Leg stamina",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "45-55 min",
  "main": [
   "5 rounds",
   "600 m run",
   "30 m sandbag walking lunge",
   "20 wall balls",
   "Rest 90 sec"
  ],
  "finish": [
   "Sandbag light enough for clean steps",
   "Easy bike or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w011",
  "name": "Push Pull Substitute",
  "subtitle": "Sled replacement",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "no sled",
  "time": "35-42 min",
  "main": [
   "5 rounds",
   "400 m run",
   "12 heavy front squats",
   "12 Romanian deadlifts",
   "20 m bear crawl",
   "Rest 90 sec"
  ],
  "finish": [
   "Heavy dumbbells or barbell",
   "Slow hamstring and hip flexor stretch."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w012",
  "name": "Tempo Brick",
  "subtitle": "Long steady day",
  "focus": "engine",
  "duration": "long",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "60-75 min",
  "main": [
   "3 rounds",
   "2 km steady run",
   "40 walking lunges",
   "30 push-ups",
   "40 sit-ups",
   "30 air squats"
  ],
  "finish": [
   "Bodyweight only",
   "10 min walk, no racing the last round."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 3
 },
 {
  "id": "w013",
  "name": "Threshold Sandwich",
  "subtitle": "Run durability",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "48-58 min",
  "main": [
   "1.5 km run at controlled hard pace",
   "4 rounds: 20 wall balls + 250 m row",
   "1.5 km run at same pace",
   "4 rounds: 20 sandbag lunges + 250 m row",
   "1 km run strong"
  ],
  "finish": [
   "Moderate wall ball",
   "Compare first and last run pace."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w014",
  "name": "Chassis Builder",
  "subtitle": "Strength endurance",
  "focus": "strength",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "50-60 min",
  "main": [
   "4 rounds",
   "8 front squats",
   "10 strict press",
   "12 bent-over rows",
   "600 m run",
   "Rest 2 min"
  ],
  "finish": [
   "Quality reps",
   "2 rounds easy: 12 glute bridges + 12 dead bugs."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w015",
  "name": "Easy Flush 45",
  "subtitle": "Recovery day",
  "focus": "recovery",
  "duration": "medium",
  "intensity": "easy",
  "equipment": "minimal",
  "time": "40-50 min",
  "main": [
   "30-35 min easy run, bike, or row",
   "Every 5 min: 10 air squats + 10 scap push-ups",
   "Keep effort smooth"
  ],
  "finish": [
   "Nasal breathing only",
   "8 min mobility: ankles, hips, thoracic spine."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w016",
  "name": "Station Skills Only",
  "subtitle": "Technique reset",
  "focus": "recovery",
  "duration": "short",
  "intensity": "easy",
  "equipment": "full gym",
  "time": "28-35 min",
  "main": [
   "3 easy rounds",
   "300 m SkiErg",
   "10 m sled push",
   "10 m sled pull",
   "250 m row",
   "20 m sandbag lunge",
   "15 wall balls"
  ],
  "finish": [
   "50-60% race load",
   "Stop before fatigue changes technique."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 3
 },
 {
  "id": "w017",
  "name": "Track Engine 1",
  "subtitle": "Monday option",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "6 rounds",
   "500 m run",
   "10 burpees",
   "20 air squats",
   "Rest 60 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Fast repeatable running under light fatigue."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w018",
  "name": "Erg Engine 1",
  "subtitle": "Monday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "4 rounds",
   "700 m run",
   "500 m row",
   "20 walking lunges",
   "Rest 75 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Keep the row calm so the next run stays sharp."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w019",
  "name": "Cruise Intervals 1",
  "subtitle": "Monday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "40-60 min",
  "main": [
   "5 rounds",
   "800 m run",
   "20 push-ups",
   "30 sit-ups",
   "Rest 60 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Volume without heavy legs."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w020",
  "name": "Heavy Carry Mile 1",
  "subtitle": "Monday option",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "25-40 min",
  "main": [
   "4 rounds",
   "400 m run",
   "100 m farmers carry",
   "12 goblet squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Grip, trunk, and breathing under load."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w021",
  "name": "Sandbag Legs 1",
  "subtitle": "Monday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "5 rounds",
   "500 m run",
   "24 sandbag reverse lunges",
   "16 sandbag squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "A lunge-station builder without much space."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w022",
  "name": "Sled Day 1",
  "subtitle": "Monday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "6 rounds",
   "300 m run",
   "15 m sled push",
   "15 m sled pull",
   "Rest 2 min"
  ],
  "finish": [
   "Challenging but repeatable",
   "Powerful but controlled."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w023",
  "name": "Burpee Broad Control 1",
  "subtitle": "Monday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "8 sets",
   "100 m run",
   "10 m burpee broad jump",
   "Walk back recovery"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Clean landings and patient breathing."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 8
 },
 {
  "id": "w024",
  "name": "Wall Ball Composure 1",
  "subtitle": "Monday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "EMOM 24",
   "Odd minutes: 12 wall balls",
   "Even minutes: 150 m run"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Smooth sets while heart rate climbs."
  ],
  "trackerLabel": "Blocks",
  "trackerTotal": 8
 },
 {
  "id": "w025",
  "name": "Four Station Bite 1",
  "subtitle": "Monday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "2 rounds",
   "1 km run + 500 m SkiErg",
   "1 km run + 25 m sled push",
   "1 km run + 500 m row",
   "1 km run + 50 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "A compact race-feel session."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 3
 },
 {
  "id": "w026",
  "name": "Back Half Bite 1",
  "subtitle": "Monday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "1 km run + 750 m row",
   "1 km run + 150 m farmers carry",
   "1 km run + 70 m sandbag lunge",
   "1 km run + 70 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "Practice finishing strong when legs are dull."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 4
 },
 {
  "id": "w027",
  "name": "You Go I Go 1",
  "subtitle": "Monday option",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "30 min alternating work",
   "Partner 1 runs 400 m",
   "Partner 2 accumulates row meters, carries, lunges, or wall balls",
   "Switch after every run"
  ],
  "finish": [
   "Challenging but repeatable",
   "Score total station reps or meters."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w028",
  "name": "Zone Two Stations 1",
  "subtitle": "Monday option",
  "focus": "recovery",
  "duration": "medium",
  "intensity": "easy",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "35 min easy continuous",
   "Rotate every 5 min: run, row, SkiErg, carry walk, mobility"
  ],
  "finish": [
   "Light and smooth",
   "Leave fresher than you started."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w029",
  "name": "Track Engine 2",
  "subtitle": "Tuesday option",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "7 rounds",
   "500 m run",
   "10 burpees",
   "20 air squats",
   "Rest 60 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Fast repeatable running under light fatigue."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w030",
  "name": "Erg Engine 2",
  "subtitle": "Tuesday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "700 m run",
   "500 m row",
   "20 walking lunges",
   "Rest 75 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Keep the row calm so the next run stays sharp."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w031",
  "name": "Cruise Intervals 2",
  "subtitle": "Tuesday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "800 m run",
   "20 push-ups",
   "30 sit-ups",
   "Rest 60 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Volume without heavy legs."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w032",
  "name": "Heavy Carry Mile 2",
  "subtitle": "Tuesday option",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "25-40 min",
  "main": [
   "7 rounds",
   "400 m run",
   "100 m farmers carry",
   "12 goblet squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Grip, trunk, and breathing under load."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w033",
  "name": "Sandbag Legs 2",
  "subtitle": "Tuesday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "500 m run",
   "24 sandbag reverse lunges",
   "16 sandbag squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "A lunge-station builder without much space."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w034",
  "name": "Sled Day 2",
  "subtitle": "Tuesday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "300 m run",
   "15 m sled push",
   "15 m sled pull",
   "Rest 2 min"
  ],
  "finish": [
   "Challenging but repeatable",
   "Powerful but controlled."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w035",
  "name": "Burpee Broad Control 2",
  "subtitle": "Tuesday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "8 sets",
   "100 m run",
   "10 m burpee broad jump",
   "Walk back recovery"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Clean landings and patient breathing."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 8
 },
 {
  "id": "w036",
  "name": "Wall Ball Composure 2",
  "subtitle": "Tuesday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "EMOM 24",
   "Odd minutes: 12 wall balls",
   "Even minutes: 150 m run"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Smooth sets while heart rate climbs."
  ],
  "trackerLabel": "Blocks",
  "trackerTotal": 8
 },
 {
  "id": "w037",
  "name": "Four Station Bite 2",
  "subtitle": "Tuesday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "2 rounds",
   "1 km run + 500 m SkiErg",
   "1 km run + 25 m sled push",
   "1 km run + 500 m row",
   "1 km run + 50 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "A compact race-feel session."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 3
 },
 {
  "id": "w038",
  "name": "Back Half Bite 2",
  "subtitle": "Tuesday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "1 km run + 750 m row",
   "1 km run + 150 m farmers carry",
   "1 km run + 70 m sandbag lunge",
   "1 km run + 70 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "Practice finishing strong when legs are dull."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 4
 },
 {
  "id": "w039",
  "name": "You Go I Go 2",
  "subtitle": "Tuesday option",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "30 min alternating work",
   "Partner 1 runs 400 m",
   "Partner 2 accumulates row meters, carries, lunges, or wall balls",
   "Switch after every run"
  ],
  "finish": [
   "Challenging but repeatable",
   "Score total station reps or meters."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w040",
  "name": "Zone Two Stations 2",
  "subtitle": "Tuesday option",
  "focus": "recovery",
  "duration": "medium",
  "intensity": "easy",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "35 min easy continuous",
   "Rotate every 5 min: run, row, SkiErg, carry walk, mobility"
  ],
  "finish": [
   "Light and smooth",
   "Leave fresher than you started."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w041",
  "name": "Track Engine 3",
  "subtitle": "Wednesday option",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "8 rounds",
   "500 m run",
   "10 burpees",
   "20 air squats",
   "Rest 60 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Fast repeatable running under light fatigue."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w042",
  "name": "Erg Engine 3",
  "subtitle": "Wednesday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "8 rounds",
   "700 m run",
   "500 m row",
   "20 walking lunges",
   "Rest 75 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Keep the row calm so the next run stays sharp."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w043",
  "name": "Cruise Intervals 3",
  "subtitle": "Wednesday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "800 m run",
   "20 push-ups",
   "30 sit-ups",
   "Rest 60 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Volume without heavy legs."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w044",
  "name": "Heavy Carry Mile 3",
  "subtitle": "Wednesday option",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "25-40 min",
  "main": [
   "8 rounds",
   "400 m run",
   "100 m farmers carry",
   "12 goblet squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Grip, trunk, and breathing under load."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w045",
  "name": "Sandbag Legs 3",
  "subtitle": "Wednesday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "500 m run",
   "24 sandbag reverse lunges",
   "16 sandbag squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "A lunge-station builder without much space."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w046",
  "name": "Sled Day 3",
  "subtitle": "Wednesday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "8 rounds",
   "300 m run",
   "15 m sled push",
   "15 m sled pull",
   "Rest 2 min"
  ],
  "finish": [
   "Challenging but repeatable",
   "Powerful but controlled."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w047",
  "name": "Burpee Broad Control 3",
  "subtitle": "Wednesday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "8 sets",
   "100 m run",
   "10 m burpee broad jump",
   "Walk back recovery"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Clean landings and patient breathing."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 8
 },
 {
  "id": "w048",
  "name": "Wall Ball Composure 3",
  "subtitle": "Wednesday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "EMOM 24",
   "Odd minutes: 12 wall balls",
   "Even minutes: 150 m run"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Smooth sets while heart rate climbs."
  ],
  "trackerLabel": "Blocks",
  "trackerTotal": 8
 },
 {
  "id": "w049",
  "name": "Four Station Bite 3",
  "subtitle": "Wednesday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "2 rounds",
   "1 km run + 500 m SkiErg",
   "1 km run + 25 m sled push",
   "1 km run + 500 m row",
   "1 km run + 50 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "A compact race-feel session."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 3
 },
 {
  "id": "w050",
  "name": "Back Half Bite 3",
  "subtitle": "Wednesday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "1 km run + 750 m row",
   "1 km run + 150 m farmers carry",
   "1 km run + 70 m sandbag lunge",
   "1 km run + 70 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "Practice finishing strong when legs are dull."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 4
 },
 {
  "id": "w051",
  "name": "You Go I Go 3",
  "subtitle": "Wednesday option",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "30 min alternating work",
   "Partner 1 runs 400 m",
   "Partner 2 accumulates row meters, carries, lunges, or wall balls",
   "Switch after every run"
  ],
  "finish": [
   "Challenging but repeatable",
   "Score total station reps or meters."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w052",
  "name": "Zone Two Stations 3",
  "subtitle": "Wednesday option",
  "focus": "recovery",
  "duration": "medium",
  "intensity": "easy",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "35 min easy continuous",
   "Rotate every 5 min: run, row, SkiErg, carry walk, mobility"
  ],
  "finish": [
   "Light and smooth",
   "Leave fresher than you started."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w053",
  "name": "Track Engine 4",
  "subtitle": "Thursday option",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "9 rounds",
   "500 m run",
   "10 burpees",
   "20 air squats",
   "Rest 60 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Fast repeatable running under light fatigue."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 9
 },
 {
  "id": "w054",
  "name": "Erg Engine 4",
  "subtitle": "Thursday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "7 rounds",
   "700 m run",
   "500 m row",
   "20 walking lunges",
   "Rest 75 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Keep the row calm so the next run stays sharp."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w055",
  "name": "Cruise Intervals 4",
  "subtitle": "Thursday option",
  "focus": "engine",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "40-60 min",
  "main": [
   "8 rounds",
   "800 m run",
   "20 push-ups",
   "30 sit-ups",
   "Rest 60 sec"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Volume without heavy legs."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w056",
  "name": "Heavy Carry Mile 4",
  "subtitle": "Thursday option",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "25-40 min",
  "main": [
   "7 rounds",
   "400 m run",
   "100 m farmers carry",
   "12 goblet squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "Grip, trunk, and breathing under load."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w057",
  "name": "Sandbag Legs 4",
  "subtitle": "Thursday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "8 rounds",
   "500 m run",
   "24 sandbag reverse lunges",
   "16 sandbag squats",
   "Rest 90 sec"
  ],
  "finish": [
   "Challenging but repeatable",
   "A lunge-station builder without much space."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w058",
  "name": "Sled Day 4",
  "subtitle": "Thursday option",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "9 rounds",
   "300 m run",
   "15 m sled push",
   "15 m sled pull",
   "Rest 2 min"
  ],
  "finish": [
   "Challenging but repeatable",
   "Powerful but controlled."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 9
 },
 {
  "id": "w059",
  "name": "Burpee Broad Control 4",
  "subtitle": "Thursday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "8 sets",
   "100 m run",
   "10 m burpee broad jump",
   "Walk back recovery"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Clean landings and patient breathing."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 8
 },
 {
  "id": "w060",
  "name": "Wall Ball Composure 4",
  "subtitle": "Thursday option",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "minimal",
  "time": "25-40 min",
  "main": [
   "EMOM 24",
   "Odd minutes: 12 wall balls",
   "Even minutes: 150 m run"
  ],
  "finish": [
   "Moderate; no failed reps",
   "Smooth sets while heart rate climbs."
  ],
  "trackerLabel": "Blocks",
  "trackerTotal": 8
 },
 {
  "id": "w061",
  "name": "Four Station Bite 4",
  "subtitle": "Thursday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "40-60 min",
  "main": [
   "2 rounds",
   "1 km run + 500 m SkiErg",
   "1 km run + 25 m sled push",
   "1 km run + 500 m row",
   "1 km run + 50 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "A compact race-feel session."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 3
 },
 {
  "id": "w062",
  "name": "Back Half Bite 4",
  "subtitle": "Thursday option",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "1 km run + 750 m row",
   "1 km run + 150 m farmers carry",
   "1 km run + 70 m sandbag lunge",
   "1 km run + 70 wall balls"
  ],
  "finish": [
   "Challenging but repeatable",
   "Practice finishing strong when legs are dull."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 4
 },
 {
  "id": "w063",
  "name": "You Go I Go 4",
  "subtitle": "Thursday option",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "30 min alternating work",
   "Partner 1 runs 400 m",
   "Partner 2 accumulates row meters, carries, lunges, or wall balls",
   "Switch after every run"
  ],
  "finish": [
   "Challenging but repeatable",
   "Score total station reps or meters."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w064",
  "name": "Zone Two Stations 4",
  "subtitle": "Thursday option",
  "focus": "recovery",
  "duration": "medium",
  "intensity": "easy",
  "equipment": "basic gym",
  "time": "40-60 min",
  "main": [
   "35 min easy continuous",
   "Rotate every 5 min: run, row, SkiErg, carry walk, mobility"
  ],
  "finish": [
   "Light and smooth",
   "Leave fresher than you started."
  ],
  "trackerLabel": "Segments",
  "trackerTotal": 3
 },
 {
  "id": "w065",
  "name": "Ski Switch 1",
  "subtitle": "Station day",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "full gym",
  "time": "28-40 min",
  "main": [
   "5 rounds",
   "350 m SkiErg",
   "300 m run",
   "12 wall balls",
   "Rest 60 sec"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w066",
  "name": "Pulling Power 1",
  "subtitle": "Station day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "5 rounds",
   "400 m run",
   "20 m sled pull",
   "12 kettlebell swings",
   "Rest 90 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w067",
  "name": "Push Control 1",
  "subtitle": "Station day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "6 rounds",
   "300 m run",
   "20 m sled push",
   "12 step-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w068",
  "name": "Row Reset 1",
  "subtitle": "Station day",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "6 rounds",
   "250 m row hard",
   "250 m run",
   "Rest 60 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w069",
  "name": "Carry and Climb 1",
  "subtitle": "Station day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "5 rounds",
   "500 m run",
   "80 m farmers carry",
   "20 box step-ups",
   "Rest 75 sec"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w070",
  "name": "Wall Ball Finish 1",
  "subtitle": "Station day",
  "focus": "simulation",
  "duration": "short",
  "intensity": "race",
  "equipment": "minimal",
  "time": "28-40 min",
  "main": [
   "1 km run",
   "80 wall balls",
   "800 m run",
   "60 wall balls",
   "600 m run",
   "40 wall balls"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w071",
  "name": "Lunge Lock 1",
  "subtitle": "Station day",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "Every 4 min for 7 sets",
   "300 m run",
   "20 m sandbag lunge",
   "Remaining time rest"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 7
 },
 {
  "id": "w072",
  "name": "Burpee Engine 1",
  "subtitle": "Station day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "42-58 min",
  "main": [
   "4 rounds",
   "700 m run",
   "20 m burpee broad jump",
   "20 sit-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w073",
  "name": "Sled Sandwich 1",
  "subtitle": "Station day",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "800 m run",
   "30 m sled push",
   "800 m run",
   "30 m sled pull",
   "800 m run",
   "500 m row"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w074",
  "name": "Grip After Row 1",
  "subtitle": "Station day",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "5 rounds",
   "350 m row",
   "70 m farmers carry",
   "15 wall balls",
   "Rest 75 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w075",
  "name": "Lactate Laundry 1",
  "subtitle": "Station day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "no sled",
  "time": "42-58 min",
  "main": [
   "4 rounds",
   "1 km run",
   "25 burpees",
   "30 walking lunges",
   "Rest 2 min"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 4
 },
 {
  "id": "w076",
  "name": "Doubles Sync 1",
  "subtitle": "Station day",
  "focus": "partner",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "5 rounds together",
   "600 m run",
   "60 wall balls split",
   "100 m farmers carry split",
   "20 synchronized lunges"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w077",
  "name": "Ski Switch 2",
  "subtitle": "Compromised run day",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "full gym",
  "time": "28-40 min",
  "main": [
   "7 rounds",
   "350 m SkiErg",
   "300 m run",
   "12 wall balls",
   "Rest 60 sec"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w078",
  "name": "Pulling Power 2",
  "subtitle": "Compromised run day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "400 m run",
   "20 m sled pull",
   "12 kettlebell swings",
   "Rest 90 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w079",
  "name": "Push Control 2",
  "subtitle": "Compromised run day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "300 m run",
   "20 m sled push",
   "12 step-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w080",
  "name": "Row Reset 2",
  "subtitle": "Compromised run day",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "7 rounds",
   "250 m row hard",
   "250 m run",
   "Rest 60 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w081",
  "name": "Carry and Climb 2",
  "subtitle": "Compromised run day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "500 m run",
   "80 m farmers carry",
   "20 box step-ups",
   "Rest 75 sec"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w082",
  "name": "Wall Ball Finish 2",
  "subtitle": "Compromised run day",
  "focus": "simulation",
  "duration": "short",
  "intensity": "race",
  "equipment": "minimal",
  "time": "28-40 min",
  "main": [
   "1 km run",
   "80 wall balls",
   "800 m run",
   "60 wall balls",
   "600 m run",
   "40 wall balls"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w083",
  "name": "Lunge Lock 2",
  "subtitle": "Compromised run day",
  "focus": "skill",
  "duration": "short",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "Every 4 min for 7 sets",
   "300 m run",
   "20 m sandbag lunge",
   "Remaining time rest"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 7
 },
 {
  "id": "w084",
  "name": "Burpee Engine 2",
  "subtitle": "Compromised run day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "42-58 min",
  "main": [
   "5 rounds",
   "700 m run",
   "20 m burpee broad jump",
   "20 sit-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w085",
  "name": "Sled Sandwich 2",
  "subtitle": "Compromised run day",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "800 m run",
   "30 m sled push",
   "800 m run",
   "30 m sled pull",
   "800 m run",
   "500 m row"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w086",
  "name": "Grip After Row 2",
  "subtitle": "Compromised run day",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "7 rounds",
   "350 m row",
   "70 m farmers carry",
   "15 wall balls",
   "Rest 75 sec"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w087",
  "name": "Lactate Laundry 2",
  "subtitle": "Compromised run day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "no sled",
  "time": "42-58 min",
  "main": [
   "5 rounds",
   "1 km run",
   "25 burpees",
   "30 walking lunges",
   "Rest 2 min"
  ],
  "finish": [
   "60-75% race load",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 5
 },
 {
  "id": "w088",
  "name": "Doubles Sync 2",
  "subtitle": "Compromised run day",
  "focus": "partner",
  "duration": "medium",
  "intensity": "moderate",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "7 rounds together",
   "600 m run",
   "60 wall balls split",
   "100 m farmers carry split",
   "20 synchronized lunges"
  ],
  "finish": [
   "60-75% race load",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w089",
  "name": "Ski Switch 3",
  "subtitle": "Race prep day",
  "focus": "skill",
  "duration": "short",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "28-40 min",
  "main": [
   "7 rounds",
   "350 m SkiErg",
   "300 m run",
   "12 wall balls",
   "Rest 60 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w090",
  "name": "Pulling Power 3",
  "subtitle": "Race prep day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "400 m run",
   "20 m sled pull",
   "12 kettlebell swings",
   "Rest 90 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w091",
  "name": "Push Control 3",
  "subtitle": "Race prep day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "8 rounds",
   "300 m run",
   "20 m sled push",
   "12 step-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w092",
  "name": "Row Reset 3",
  "subtitle": "Race prep day",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "8 rounds",
   "250 m row hard",
   "250 m run",
   "Rest 60 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w093",
  "name": "Carry and Climb 3",
  "subtitle": "Race prep day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "500 m run",
   "80 m farmers carry",
   "20 box step-ups",
   "Rest 75 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w094",
  "name": "Wall Ball Finish 3",
  "subtitle": "Race prep day",
  "focus": "simulation",
  "duration": "short",
  "intensity": "race",
  "equipment": "minimal",
  "time": "28-40 min",
  "main": [
   "1 km run",
   "80 wall balls",
   "800 m run",
   "60 wall balls",
   "600 m run",
   "40 wall balls"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w095",
  "name": "Lunge Lock 3",
  "subtitle": "Race prep day",
  "focus": "skill",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "Every 4 min for 7 sets",
   "300 m run",
   "20 m sandbag lunge",
   "Remaining time rest"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 7
 },
 {
  "id": "w096",
  "name": "Burpee Engine 3",
  "subtitle": "Race prep day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "42-58 min",
  "main": [
   "6 rounds",
   "700 m run",
   "20 m burpee broad jump",
   "20 sit-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w097",
  "name": "Sled Sandwich 3",
  "subtitle": "Race prep day",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "800 m run",
   "30 m sled push",
   "800 m run",
   "30 m sled pull",
   "800 m run",
   "500 m row"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w098",
  "name": "Grip After Row 3",
  "subtitle": "Race prep day",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "7 rounds",
   "350 m row",
   "70 m farmers carry",
   "15 wall balls",
   "Rest 75 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w099",
  "name": "Lactate Laundry 3",
  "subtitle": "Race prep day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "no sled",
  "time": "42-58 min",
  "main": [
   "6 rounds",
   "1 km run",
   "25 burpees",
   "30 walking lunges",
   "Rest 2 min"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 6
 },
 {
  "id": "w100",
  "name": "Doubles Sync 3",
  "subtitle": "Race prep day",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "7 rounds together",
   "600 m run",
   "60 wall balls split",
   "100 m farmers carry split",
   "20 synchronized lunges"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w101",
  "name": "Ski Switch 4",
  "subtitle": "Confidence day",
  "focus": "skill",
  "duration": "short",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "28-40 min",
  "main": [
   "8 rounds",
   "350 m SkiErg",
   "300 m run",
   "12 wall balls",
   "Rest 60 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w102",
  "name": "Pulling Power 4",
  "subtitle": "Confidence day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "8 rounds",
   "400 m run",
   "20 m sled pull",
   "12 kettlebell swings",
   "Rest 90 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w103",
  "name": "Push Control 4",
  "subtitle": "Confidence day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "9 rounds",
   "300 m run",
   "20 m sled push",
   "12 step-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 9
 },
 {
  "id": "w104",
  "name": "Row Reset 4",
  "subtitle": "Confidence day",
  "focus": "engine",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "9 rounds",
   "250 m row hard",
   "250 m run",
   "Rest 60 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 9
 },
 {
  "id": "w105",
  "name": "Carry and Climb 4",
  "subtitle": "Confidence day",
  "focus": "strength",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "8 rounds",
   "500 m run",
   "80 m farmers carry",
   "20 box step-ups",
   "Rest 75 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w106",
  "name": "Wall Ball Finish 4",
  "subtitle": "Confidence day",
  "focus": "simulation",
  "duration": "short",
  "intensity": "race",
  "equipment": "minimal",
  "time": "28-40 min",
  "main": [
   "1 km run",
   "80 wall balls",
   "800 m run",
   "60 wall balls",
   "600 m run",
   "40 wall balls"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w107",
  "name": "Lunge Lock 4",
  "subtitle": "Confidence day",
  "focus": "skill",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "Every 4 min for 7 sets",
   "300 m run",
   "20 m sandbag lunge",
   "Remaining time rest"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Sets",
  "trackerTotal": 7
 },
 {
  "id": "w108",
  "name": "Burpee Engine 4",
  "subtitle": "Confidence day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "minimal",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "700 m run",
   "20 m burpee broad jump",
   "20 sit-ups",
   "Rest 90 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w109",
  "name": "Sled Sandwich 4",
  "subtitle": "Confidence day",
  "focus": "simulation",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "full gym",
  "time": "42-58 min",
  "main": [
   "800 m run",
   "30 m sled push",
   "800 m run",
   "30 m sled pull",
   "800 m run",
   "500 m row"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Stations",
  "trackerTotal": 6
 },
 {
  "id": "w110",
  "name": "Grip After Row 4",
  "subtitle": "Confidence day",
  "focus": "strength",
  "duration": "short",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "28-40 min",
  "main": [
   "8 rounds",
   "350 m row",
   "70 m farmers carry",
   "15 wall balls",
   "Rest 75 sec"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 },
 {
  "id": "w111",
  "name": "Lactate Laundry 4",
  "subtitle": "Confidence day",
  "focus": "engine",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "no sled",
  "time": "42-58 min",
  "main": [
   "7 rounds",
   "1 km run",
   "25 burpees",
   "30 walking lunges",
   "Rest 2 min"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Easy jog or walk 6 min."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 7
 },
 {
  "id": "w112",
  "name": "Doubles Sync 4",
  "subtitle": "Confidence day",
  "focus": "partner",
  "duration": "medium",
  "intensity": "hard",
  "equipment": "basic gym",
  "time": "42-58 min",
  "main": [
   "8 rounds together",
   "600 m run",
   "60 wall balls split",
   "100 m farmers carry split",
   "20 synchronized lunges"
  ],
  "finish": [
   "Race load if movement quality holds",
   "Mobility: calves, hip flexors, adductors."
  ],
  "trackerLabel": "Rounds",
  "trackerTotal": 8
 }
];
