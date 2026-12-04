/* DEMO scenarios for the public skills tester demo (skills-tester-demo/).
   These are made up for demonstration and are NOT the real exam scenarios,
   which stay behind the evaluator login. */

const SCENARIOS = {
 "medical-1": {
  "title": "DEMO · Possible Stroke — 72F",
  "tag": "Medical · Demo scenario",
  "autoComplaint": "neurological",
  "brief": [
   {
    "title": "Dispatch",
    "fullWidth": true,
    "body": "<p>\"Medic 7 — 72-year-old female, sudden weakness and trouble speaking. 400 Lakeview Terrace. Daughter on scene. Time out: 1305.\"</p>"
   },
   {
    "title": "Scene & Presentation",
    "fullWidth": true,
    "body": "<p>Kitchen of a single-family home. Daughter meets you: \"She was fine at lunch, then her face changed.\"</p><p><strong>Patient:</strong> 72F seated at the kitchen table. Right side of her face droops; her right arm rests limp in her lap. Speech is slurred but she is trying to answer. No signs of a fall.</p>"
   },
   {
    "title": "Vitals (Reference)",
    "type": "vitals",
    "afterNote": "Recheck en route, ~10 min:",
    "rows": [
     [
      "BP",
      "178 / 96 → 174 / 94"
     ],
     [
      "HR",
      "84, irregular, strong"
     ],
     [
      "RR",
      "16, regular, unlabored"
     ],
     [
      "SpO₂",
      "95% on room air"
     ],
     [
      "Skin",
      "Pink, warm, dry"
     ],
     [
      "Lung sounds",
      "Clear bilaterally"
     ],
     [
      "BGL",
      "112 mg/dL"
     ],
     [
      "Pupils",
      "PEARL, 3 mm"
     ]
    ]
   },
   {
    "title": "Hidden Details (only if directly assessed)",
    "type": "hidden",
    "items": [
     [
      "Last known well",
      "12:40 (daughter watched her sit down to lunch)"
     ],
     [
      "Arm drift",
      "Right arm drifts down within 5 seconds"
     ],
     [
      "Grip",
      "Right weak, left strong"
     ],
     [
      "Speech",
      "Slurred; repeats a phrase with effort"
     ],
     [
      "Blood thinner",
      "Stopped her anticoagulant last month"
     ],
     [
      "Head trauma",
      "None"
     ]
    ]
   },
   {
    "title": "Expected Treatment",
    "fullWidth": true,
    "body": "<p>Recognize a positive Cincinnati Stroke Scale, <strong>check BGL</strong> to rule out hypoglycemia, establish <strong>last known well</strong>, keep her NPO, position of comfort, O₂ only if SpO₂ &lt; 94%, rapid transport with stroke-center pre-notification.</p>"
   },
   {
    "title": "Common Pitfalls",
    "fullWidth": true,
    "body": "<p>• Not checking blood glucose<br>• Not getting an exact last-known-well time<br>• Giving anything by mouth<br>• Delaying transport for a long scene</p>"
   }
  ],
  "itemResponses": {
   "Takes or verbalizes appropriate BSI/PPE precautions": "Standard PPE.",
   "Determines the scene/situation is safe": "Scene safe.",
   "Determines the mechanism of injury or nature of illness": "Medical: sudden weakness and trouble speaking.",
   "Determines the number of patients": "One patient.",
   "Requests additional help (ALS, PD, FD) if necessary": "\"ALS is 15 minutes out.\"",
   "Patient description (age, sex assigned at birth)": "72-year-old female.",
   "Determines responsiveness — AVPU": "Alert.",
   "If alert → A&O out of 4 (who/where/when/general)": "A&O x 3: knows who and where she is, unsure of the time. Speech slurred.",
   "Considers spine stabilization": "Not necessary: sat down, no fall.",
   "Determines apparent life threats": "None that you can see.",
   "Determines chief complaint": "Per daughter: \"Her face looks droopy and she can't lift her right arm.\"",
   "Identifies if there is an obstruction": "Patent; handling her secretions.",
   "Opens/clears airway if needed": "Not needed.",
   "Tidal volume (adequate chest rise/fall)": "Adequate.",
   "Relative rate (fast, slow, regular)": "Regular (16).",
   "Respiratory pattern (regular, irregular)": "Regular, unlabored.",
   "Accessory muscle use": "No.",
   "SpO₂": "95% on room air.",
   "Lung sounds": "Clear bilaterally.",
   "Initiates appropriate oxygen therapy / ventilatory mgmt if needed": "Not indicated at 95%.",
   "Assess/control major bleeding": "No bleeding.",
   "Color": "Normal.",
   "Temperature": "Warm.",
   "Moisture": "Dry.",
   "Strength (weak, strong, bounding)": "Strong.",
   "Rate (fast, slow, regular)": "Normal (84).",
   "Regularity (regular, irregular)": "Irregular.",
   "Equality (symmetrical, asymmetrical)": "Symmetrical.",
   "Capillary refill": "2 seconds.",
   "Identify if patient is in shock": "No.",
   "If shock → initiate shock treatment": "Not indicated.",
   "Identify patient priority (stable/unstable) and transport decision": "Unstable: possible stroke. Rapid transport to a stroke center.",
   "Onset": "Daughter: \"It started all at once, right when she sat down to lunch.\"",
   "Provocation / palliation": "\"Nothing makes it better or worse.\"",
   "Quality": "Right-sided weakness, slurred speech.",
   "Radiation": "N/A",
   "Severity": "N/A",
   "Time": "Last known well 12:40, about 25 minutes ago.",
   "Allergies": "\"Penicillin.\"",
   "Medications": "\"Lisinopril. She stopped her blood thinner last month.\"",
   "Past pertinent medical history": "\"High blood pressure and an irregular heartbeat.\"",
   "Last oral intake": "\"A few bites of soup at lunch.\"",
   "Events leading up to present illness": "\"She was fine, then she dropped her spoon and her words came out wrong.\"",
   "Blood pressure": "178 / 96.",
   "Pulse rate and quality": "84, irregular, strong.",
   "Ventilatory rate and quality": "16, regular, unlabored.",
   "Blood glucose level": "112 mg/dL.",
   "Onset of symptoms (gradual vs sudden)": "Sudden.",
   "Headache, vision changes": "Mild headache. No vision changes reported.",
   "Recent trauma, fall, head injury": "None.",
   "Recent illness, fever, drug/alcohol use": "None.",
   "Diabetes / insulin / time of last meal": "Not diabetic. Lunch about 30 minutes ago.",
   "Cincinnati Stroke Scale (Face, Arms, Speech, Time)": "POSITIVE: right facial droop, right arm drifts, slurred speech. Last known well 12:40.",
   "Look: pupils (PEARL)": "PEARL, 3 mm.",
   "Look: facial droop": "Right-sided facial droop.",
   "Look: posturing / abnormal movements": "None.",
   "Assess motor — grip strength bilateral": "Right grip weak; left grip strong.",
   "Assess sensation": "Decreased sensation in the right arm.",
   "Proper oxygen therapy": "Not indicated at 95%. Give O₂ if SpO₂ falls below 94%.",
   "States field impression of patient": "Possible stroke (CVA).",
   "Administers proper treatment": "Position of comfort, nothing by mouth, protect the weak arm, rapid transport.",
   "Provides accurate verbal report to receiving facility": "Pre-notify the stroke center with last known well time.",
   "Headache": "Mild.",
   "Blurred vision": "No.",
   "Cloudiness or confusion": "Slightly unsure of the time.",
   "Other noticeable deficits": "Right arm weakness, slurred speech.",
   "Seeing/hearing things not there?": "No.",
   "Want to hurt yourself or others?": "No.",
   "Is presentation normal for patient? What is different / when did it begin?": "Daughter: \"Not at all. This started at 12:40.\"",
   "Recent drugs or alcohol? When/what/how much?": "No.",
   "History of diabetes? Recent blood sugars?": "No diabetes.",
   "Fever?": "No.",
   "Open wounds?": "None.",
   "Look: drug/alcohol paraphernalia": "None.",
   "Look: active seizure": "None.",
   "Feel: head injuries": "None.",
   "Feel: PMS (pulse, motor, sensory)": "Pulses present. Right arm weak with decreased sensation.",
   "Cincinnati Stroke Scale (FAST)": "Positive (face, arm, speech).",
   "Smell: fruity/acetone breath": "No.",
   "Smell: alcohol on breath": "No.",
   "If hypoglycemic → 15 g oral glucose": "Not indicated: BGL 112.",
   "If possible opiate OD → 2 mg Narcan intranasally": "Not indicated.",
   "If risky weather → remove patient from environment": "Not applicable.",
   "Reassesses patient complaints": "Unchanged.",
   "Repeats primary assessment": "Unchanged.",
   "Determines reassessment frequency & re-evaluates transport decision": "Every 5 minutes (unstable).",
   "Evaluates response to treatments": "No change in deficits."
  }
 },
 "trauma-1": {
  "title": "DEMO · Bicycle Crash — Wrist Fracture, 19M",
  "tag": "Trauma · Demo scenario",
  "brief": [
   {
    "title": "Dispatch",
    "fullWidth": true,
    "body": "<p>\"Medic 7 — bicyclist down, conscious, arm injury. Sheridan Road at Noyes Street. Police on scene. Time out: 1612.\"</p>"
   },
   {
    "title": "Scene & Presentation",
    "fullWidth": true,
    "body": "<p>Daylight, light traffic held by police. Bike on its side near the curb.</p><p><strong>Patient:</strong> 19M sitting on the curb, helmet on, cradling his left wrist. Visible deformity of the left wrist, abrasions on the left forearm and knee. Talking clearly, in pain.</p>"
   },
   {
    "title": "Vitals (Reference)",
    "type": "vitals",
    "afterNote": "After splinting, ~10 min:",
    "rows": [
     [
      "BP",
      "132 / 84 → 128 / 80"
     ],
     [
      "HR",
      "104, regular, strong → 96"
     ],
     [
      "RR",
      "20, regular"
     ],
     [
      "SpO₂",
      "99% on room air"
     ],
     [
      "Skin",
      "Pink, warm, dry"
     ],
     [
      "Pupils",
      "PEARL"
     ]
    ]
   },
   {
    "title": "Hidden Findings (only if directly assessed)",
    "type": "hidden",
    "items": [
     [
      "Head / helmet",
      "Helmet intact, no head strike, no LOC"
     ],
     [
      "Neck",
      "No tenderness"
     ],
     [
      "Left wrist",
      "Deformity, swelling, crepitus; radial pulse present"
     ],
     [
      "Left knee",
      "Abrasion only, full range of motion"
     ],
     [
      "Chest / abdomen / pelvis",
      "No injury"
     ]
    ]
   },
   {
    "title": "Expected Treatment",
    "fullWidth": true,
    "body": "<p>Check PMS, <strong>splint the wrist in the position found</strong> immobilizing the joint above and below, sling and swathe, cold pack, recheck PMS, dress abrasions, transport.</p>"
   },
   {
    "title": "Common Pitfalls",
    "fullWidth": true,
    "body": "<p>• Not checking PMS before <em>and</em> after splinting<br>• Straightening the deformity<br>• Skipping the full assessment because of the obvious injury</p>"
   }
  ],
  "itemResponses": {
   "Takes or verbalizes appropriate BSI/PPE precautions": "Standard PPE.",
   "Determines the scene/situation is safe": "Scene safe; police are holding traffic.",
   "Determines the mechanism of injury or nature of illness": "Trauma: bicyclist fell onto an outstretched arm at moderate speed.",
   "Determines the number of patients": "One patient.",
   "Requests additional help (ALS, PD, FD) if necessary": "\"ALS not needed at this time.\"",
   "Patient description (age, sex assigned at birth)": "19-year-old male.",
   "Determines responsiveness — AVPU": "Alert.",
   "If alert → A&O out of 4": "A&O x 4.",
   "Considers spine stabilization": "Helmet on, no head strike, no neck pain: manual stabilization not required after assessment.",
   "Determines apparent life threats": "None.",
   "Determines chief complaint": "\"My left wrist and forearm. I think it's broken.\"",
   "Identifies if there is an obstruction": "Patent.",
   "Opens/clears airway if needed": "Not needed.",
   "Tidal volume": "Adequate.",
   "Relative rate": "Slightly fast (20).",
   "Respiratory pattern": "Regular.",
   "Accessory muscle use": "No.",
   "SpO₂": "99% on room air.",
   "Lung sounds": "Clear bilaterally.",
   "Initiates oxygen therapy / ventilatory mgmt if needed": "Not indicated.",
   "Assess/control major bleeding": "Abrasions on the left forearm and knee, minor oozing only.",
   "Color": "Normal.",
   "Temperature": "Warm.",
   "Moisture": "Dry.",
   "Strength (weak, strong, bounding)": "Strong.",
   "Rate (fast, slow, regular)": "Fast (104).",
   "Regularity (regular, irregular)": "Regular.",
   "Equality (symmetrical, asymmetrical)": "Symmetrical.",
   "Capillary refill": "2 seconds.",
   "Identify if patient is in shock": "No.",
   "If shock → initiate shock treatment": "Not indicated.",
   "Patient priority & transport decision": "Stable. Splint, then transport.",
   "Blood pressure": "132 / 84.",
   "Pulse rate and quality": "104, regular, strong.",
   "Ventilatory rate and quality": "20, regular.",
   "Blood glucose level": "Not indicated.",
   "Allergies": "\"None.\"",
   "Medications": "\"None.\"",
   "Past pertinent history": "\"Nothing.\"",
   "Last oral intake": "\"Granola bar an hour ago.\"",
   "Events leading up": "\"My front wheel caught the trolley track and I went over the handlebars.\"",
   "Inspect face & scalp for DCAP-BTLS": "Nothing found.",
   "Inspect head for bleeding": "None.",
   "Inspect neck for DCAP-BTLS": "Nothing found.",
   "Inspect neck for bleeding": "None.",
   "Inspect chest for DCAP-BTLS": "Nothing found.",
   "Inspect chest for bleeding": "None.",
   "Inspect abdomen for DCAP-BTLS": "Nothing found.",
   "Inspect abdomen for bleeding": "None.",
   "Inspect pelvis for DCAP-BTLS": "Nothing found.",
   "Inspect pelvis for bleeding": "None.",
   "Inspect lower extremities for DCAP-BTLS": "Abrasion on the left knee.",
   "Inspect lower extremities for bleeding": "Minor oozing from the knee abrasion.",
   "Inspect upper extremities for DCAP-BTLS": "Left wrist: obvious deformity, swelling, tenderness. Abrasion on the forearm.",
   "Inspect upper extremities for bleeding": "Minor oozing from the forearm abrasion.",
   "Inspect posterior for DCAP-BTLS": "Nothing found.",
   "Inspect posterior for bleeding": "None.",
   "Inspect for Raccoon Eyes": "None.",
   "Inspect for Battle's Sign": "None.",
   "Inspect ears & nose for fluid (CSF, blood)": "None.",
   "Inspect mouth (missing teeth, injury, abnormal odors)": "Nothing found.",
   "Assess eyes — PEARL": "PEARL.",
   "Palpate facial structures (crepitus, instability, deformity)": "Nothing found.",
   "Inspect for JVD": "None.",
   "Inspect for subcutaneous emphysema on neck": "None.",
   "Inspect for subcutaneous emphysema on chest": "None.",
   "Inspect for subcutaneous emphysema on back": "None.",
   "Palpate trachea — deviation": "Midline.",
   "Palpate cervical spine — inline, deformity, tenderness, fracture": "No tenderness or deformity.",
   "Inspect for sucking chest wound on chest": "None.",
   "Inspect for sucking chest wound on back": "None.",
   "Inspect for paradoxical movement": "None.",
   "Assess rate, tidal volume, rhythm, accessory muscle use": "20, adequate, regular, no accessory muscle use.",
   "Palpate shoulders": "Nothing found.",
   "Palpate clavicles": "Nothing found.",
   "Palpate sternum": "Nothing found.",
   "Palpate ribs": "Nothing found.",
   "Listen to lung sounds": "Clear bilaterally.",
   "Inspect for evisceration": "None.",
   "Inspect for bruising around umbilicus (Cullen's)": "None.",
   "Inspect for bruising on flanks (Grey-Turner's)": "None.",
   "Palpate all four quadrants — rigidity": "Soft, non-tender.",
   "Palpate quadrants — pulsating masses": "None.",
   "Palpate quadrants — unusual masses": "None.",
   "If male → inspect for priapism": "None.",
   "Push pelvic bones together and down — crepitus, instability": "Stable.",
   "Assess each lower extremity for PMS": "Intact bilaterally.",
   "Palpate down lower extremities — crepitus, instability, deformity": "Nothing found besides the knee abrasion.",
   "Palpate down upper extremities — crepitus, instability, deformity": "Left distal forearm: crepitus and deformity. Right arm normal.",
   "Assess each upper extremity for PMS": "Left: radial pulse present, fingers move, sensation intact. Right: intact.",
   "Treatment: head — control bleeding (direct pressure, soft tissue only)": "Not needed.",
   "Treatment: head — bandage injury": "Not needed.",
   "Treatment: neck — control bleeding": "Not needed.",
   "Treatment: neck — bandage": "Not needed.",
   "Treatment: apply C-collar if needed": "Not needed.",
   "Treatment: chest — control bleeding": "Not needed.",
   "Treatment: chest — bandage": "Not needed.",
   "Treatment: chest — immobilize if needed": "Not needed.",
   "Treatment: abdomen — control bleeding": "Not needed.",
   "Treatment: abdomen — bandage": "Not needed.",
   "Treatment: abdomen — immobilize if needed": "Not needed.",
   "Treatment: pelvis — control bleeding": "Not needed.",
   "Treatment: pelvis — bandage": "Not needed.",
   "Treatment: pelvis — immobilize if needed": "Not needed.",
   "Treatment: lower ext — control bleeding": "Dress the knee abrasion.",
   "Treatment: lower ext — splint area if fracture": "Not needed.",
   "Treatment: lower ext — immobilize if needed": "Not needed.",
   "Treatment: upper ext — control bleeding": "Dress the forearm abrasion.",
   "Treatment: upper ext — splint area if fracture": "Splint the left wrist in position found (joint above and below), then sling and swathe. Check PMS before and after.",
   "Treatment: upper ext — immobilize if needed": "Sling and swathe.",
   "Treatment: posterior — control bleeding": "Not needed.",
   "Treatment: posterior — bandage": "Not needed.",
   "Treatment: posterior — immobilize if needed": "Not needed.",
   "States field impression of patient": "Isolated closed fracture of the left distal forearm.",
   "Determines reassessment frequency & re-evaluates transport decision": "Every 15 minutes (stable).",
   "Repeats primary assessment": "Unchanged.",
   "Administers proper treatment": "Splint, sling and swathe, cold pack, dress abrasions.",
   "Reassesses patient complaints": "Pain slightly better after splinting.",
   "Provides accurate verbal report to receiving facility": "Report given.",
   "Evaluates response to treatments": "PMS intact after splinting."
  }
 }
};
