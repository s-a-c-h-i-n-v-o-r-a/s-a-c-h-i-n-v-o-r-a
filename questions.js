// ============================================================
//  SKYPILOT — Pilot Theory Question Bank
//  Source: FAA Pilot's Handbook of Aeronautical Knowledge (PHAK)
//          FAA Aeronautical Information Manual (AIM)
// ============================================================

const CATEGORIES = [
  { id: "aerodynamics",  label: "Aerodynamics",      icon: "🛫", color: "#4A90D9" },
  { id: "airspace",      label: "Airspace",           icon: "🗺️", color: "#7B68EE" },
  { id: "weather",       label: "Weather",            icon: "🌤️", color: "#5BA4CF" },
  { id: "navigation",   label: "Navigation",         icon: "🧭", color: "#48A999" },
  { id: "regulations",  label: "Regulations (FAR)",  icon: "📋", color: "#E07B39" },
  { id: "instruments",  label: "Instruments",        icon: "🎛️", color: "#C56DB3" },
  { id: "performance",  label: "Performance",        icon: "📈", color: "#E8A838" },
  { id: "procedures",   label: "Procedures",         icon: "✅", color: "#56A64B" },
];

const QUESTIONS = [

  // ─── AERODYNAMICS ───────────────────────────────────────────
  {
    cat: "aerodynamics",
    q: "What is the definition of 'angle of attack'?",
    answers: [
      "The angle between the wing chord line and the relative wind",
      "The angle between the aircraft nose and the horizon",
      "The pitch angle displayed on the attitude indicator",
      "The angle between the runway and the glide slope"
    ],
    correct: 0,
    exp: "Angle of attack (AoA) is the angle between the chord line of the wing and the direction of the relative wind — NOT the pitch attitude."
  },
  {
    cat: "aerodynamics",
    q: "What happens to the lift of a wing as airspeed doubles (all else equal)?",
    answers: [
      "Lift doubles",
      "Lift quadruples",
      "Lift remains the same",
      "Lift halves"
    ],
    correct: 1,
    exp: "Lift is proportional to V² (velocity squared). Doubling airspeed quadruples the dynamic pressure and therefore the lift."
  },
  {
    cat: "aerodynamics",
    q: "What is 'induced drag'?",
    answers: [
      "Drag caused by skin friction on the fuselage",
      "Drag that is a byproduct of lift production",
      "Drag caused by the landing gear",
      "Drag due to compressibility at high speed"
    ],
    correct: 1,
    exp: "Induced drag is the inevitable drag created as a consequence of generating lift. It increases as angle of attack (and lift) increases, and decreases with airspeed."
  },
  {
    cat: "aerodynamics",
    q: "At what angle of attack does a wing reach its critical angle and stall?",
    answers: [
      "It depends on airspeed only",
      "When the angle of attack exceeds the critical angle (typically ~16–18°), regardless of airspeed",
      "Only when airspeed drops below Vs",
      "At 45° nose-up pitch attitude"
    ],
    correct: 1,
    exp: "A stall occurs when the critical angle of attack is exceeded. This can happen at any airspeed or attitude — not just at low airspeed."
  },
  {
    cat: "aerodynamics",
    q: "What are the four forces acting on an aircraft in level flight?",
    answers: [
      "Lift, Drag, Thrust, Gravity",
      "Power, Weight, Velocity, Altitude",
      "Pitch, Roll, Yaw, Thrust",
      "Bernoulli, Newton, Drag, Gravity"
    ],
    correct: 0,
    exp: "The four forces are Lift (up), Gravity/Weight (down), Thrust (forward), and Drag (rearward). In straight-and-level unaccelerated flight they are balanced."
  },
  {
    cat: "aerodynamics",
    q: "What is the purpose of the horizontal stabilizer?",
    answers: [
      "To provide lateral stability (roll)",
      "To provide longitudinal stability (pitch)",
      "To increase lift at low speeds",
      "To reduce induced drag"
    ],
    correct: 1,
    exp: "The horizontal stabilizer provides longitudinal (pitch) stability, countering the nose-down pitching moment of the main wings."
  },
  {
    cat: "aerodynamics",
    q: "What does 'load factor' measure?",
    answers: [
      "The weight of passengers and cargo",
      "The ratio of lift produced to the gross weight of the aircraft",
      "Engine power output as a percentage of maximum",
      "Fuel burn rate"
    ],
    correct: 1,
    exp: "Load factor (expressed in 'g') = Lift ÷ Weight. In level flight it equals 1g. In a 60° banked turn it equals 2g."
  },

  // ─── AIRSPACE ───────────────────────────────────────────────
  {
    cat: "airspace",
    q: "What is the cloud clearance requirement for VFR flight in Class G airspace below 1,200 ft AGL during the day?",
    answers: [
      "1,000 ft above, 500 ft below, 2,000 ft horizontal",
      "Clear of clouds",
      "500 ft above, 1,000 ft below, 2,000 ft horizontal",
      "3 SM visibility and clear of clouds"
    ],
    correct: 1,
    exp: "In Class G airspace below 1,200 ft AGL during the day, the only cloud clearance requirement is 'clear of clouds' with 1 SM visibility."
  },
  {
    cat: "airspace",
    q: "What are the lateral dimensions of Class D airspace?",
    answers: [
      "Up to 10 NM radius around the airport",
      "Generally a 4.4 NM radius from the primary airport (depicted on charts)",
      "Fixed 5 NM radius for all Class D airports",
      "Varies but always extends to 18,000 ft MSL"
    ],
    correct: 1,
    exp: "Class D airspace typically extends about 4.4 NM from the center of the airport and up to 2,500 ft AGL. The exact shape is shown on sectional charts."
  },
  {
    cat: "airspace",
    q: "Which airspace requires a Mode C transponder?",
    answers: [
      "All airspace above 10,000 ft MSL (excluding below 2,500 ft AGL)",
      "Only Class B airspace",
      "Class C and Class D only",
      "Anywhere within 50 NM of a Class B airport"
    ],
    correct: 0,
    exp: "Above 10,000 ft MSL (excluding airspace at and below 2,500 ft AGL), and within 30 NM of Class B airports, a Mode C transponder is required."
  },
  {
    cat: "airspace",
    q: "What is Class A airspace and when does it begin?",
    answers: [
      "Controlled airspace from the surface to 18,000 ft MSL",
      "Airspace from 18,000 ft MSL (FL180) to FL600",
      "Only exists over the ocean",
      "Any airspace requiring ATC clearance"
    ],
    correct: 1,
    exp: "Class A airspace extends from FL180 (18,000 ft MSL) to FL600. IFR clearance and equipment are required. It is depicted on charts in blue."
  },
  {
    cat: "airspace",
    q: "What does a solid blue circle on a sectional chart around an airport indicate?",
    answers: [
      "Class B airspace",
      "Class C airspace",
      "Class D airspace",
      "Military Operations Area (MOA)"
    ],
    correct: 2,
    exp: "Class D airspace is depicted on sectional charts with a dashed blue circle. Class C is a solid magenta circle. Class B is solid blue lines."
  },
  {
    cat: "airspace",
    q: "You are flying VFR in Class E airspace above 10,000 ft MSL. What is the minimum flight visibility required?",
    answers: [
      "3 statute miles",
      "5 statute miles",
      "1 statute mile",
      "10 statute miles"
    ],
    correct: 1,
    exp: "Above 10,000 ft MSL in Class E (or G) airspace, VFR visibility minimums increase to 5 statute miles due to higher speeds and reduced reaction time."
  },

  // ─── WEATHER ────────────────────────────────────────────────
  {
    cat: "weather",
    q: "What causes wind to flow counterclockwise around a low-pressure system in the Northern Hemisphere?",
    answers: [
      "The jet stream",
      "The Coriolis effect combined with pressure gradient force",
      "Surface friction only",
      "Thermal convection"
    ],
    correct: 1,
    exp: "The Coriolis effect (caused by Earth's rotation) deflects air to the right in the Northern Hemisphere, causing counterclockwise flow around low pressure."
  },
  {
    cat: "weather",
    q: "What type of fog forms when warm moist air moves over a colder surface?",
    answers: [
      "Radiation fog",
      "Advection fog",
      "Upslope fog",
      "Steam fog"
    ],
    correct: 1,
    exp: "Advection fog forms when warm moist air flows over a colder surface (e.g., warm ocean air moving over cold land). Radiation fog forms due to ground cooling at night."
  },
  {
    cat: "weather",
    q: "What is the standard lapse rate for temperature in the International Standard Atmosphere (ISA)?",
    answers: [
      "3°C per 1,000 ft",
      "2°C per 1,000 ft",
      "1°C per 1,000 ft",
      "5°C per 1,000 ft"
    ],
    correct: 1,
    exp: "The ISA standard lapse rate is approximately 2°C (3.5°F) per 1,000 ft of altitude gain."
  },
  {
    cat: "weather",
    q: "What weather phenomenon is most associated with cumulonimbus clouds?",
    answers: [
      "Light drizzle and fog",
      "Thunderstorms, severe turbulence, icing, and hail",
      "Smooth VMC flying conditions",
      "High altitude winds only"
    ],
    correct: 1,
    exp: "Cumulonimbus (CB) clouds are thunderstorm clouds associated with severe turbulence, lightning, hail, icing, microbursts, and wind shear — all extremely hazardous."
  },
  {
    cat: "weather",
    q: "What is a METAR?",
    answers: [
      "A terminal area forecast valid for 24 hours",
      "A routine aviation weather observation report for a specific airport",
      "An en-route weather advisory",
      "A pilot report (PIREP)"
    ],
    correct: 1,
    exp: "A METAR (Meteorological Aerodrome Report) is a standardized hourly weather observation at an airport, reporting wind, visibility, clouds, temperature, dew point, and altimeter."
  },
  {
    cat: "weather",
    q: "What does 'dew point' represent?",
    answers: [
      "The temperature at which water vapour in the air condenses into liquid",
      "The current outside air temperature",
      "The freezing level altitude",
      "The humidity percentage"
    ],
    correct: 0,
    exp: "The dew point is the temperature at which air becomes saturated and water vapour begins to condense. When temperature and dew point are close (≤5°F), fog or clouds are likely."
  },
  {
    cat: "weather",
    q: "A TAF forecast shows 'BKN010'. What does this mean?",
    answers: [
      "Broken clouds at 10,000 ft MSL",
      "Broken clouds at 1,000 ft AGL",
      "Below 10 knots wind",
      "Visibility below 10 statute miles"
    ],
    correct: 1,
    exp: "In TAF/METAR, cloud heights are always reported in hundreds of feet AGL. BKN010 = broken cloud layer at 1,000 ft AGL."
  },

  // ─── NAVIGATION ─────────────────────────────────────────────
  {
    cat: "navigation",
    q: "What is the difference between 'true north' and 'magnetic north'?",
    answers: [
      "They are the same in most of the USA",
      "Magnetic north is at the geographic North Pole; true north is where compasses point",
      "True north is geographic North Pole; magnetic north is where compasses point, offset by 'variation'",
      "True north changes daily; magnetic north is fixed"
    ],
    correct: 2,
    exp: "True north is geographic north (the Earth's axis). Magnetic north is where compass needles point — offset by 'magnetic variation' (also called declination), which varies by location."
  },
  {
    cat: "navigation",
    q: "What is 'magnetic variation'?",
    answers: [
      "The unreliability of a compass in turbulence",
      "The angular difference between true north and magnetic north",
      "Changes in compass deviation caused by aircraft metal",
      "Magnetic interference from thunderstorms"
    ],
    correct: 1,
    exp: "Magnetic variation is the angle between true north and magnetic north at a given location. Variation lines (isogonic lines) are shown on sectional charts."
  },
  {
    cat: "navigation",
    q: "What does a VOR radial represent?",
    answers: [
      "A magnetic bearing FROM the VOR station",
      "A true bearing TO the VOR station",
      "The aircraft's heading relative to the VOR",
      "Distance from the VOR in nautical miles"
    ],
    correct: 0,
    exp: "A VOR radial is a magnetic bearing FROM the station. The 360° radial points magnetic north FROM the VOR. To fly TO the station on the 090° radial, you fly a heading of approximately 270°."
  },
  {
    cat: "navigation",
    q: "How does GPS determine your position?",
    answers: [
      "By measuring the strength of radio signals from ground stations",
      "By triangulating time-stamped signals from at least 4 satellites",
      "By comparing magnetic field data against a database",
      "By measuring barometric pressure changes"
    ],
    correct: 1,
    exp: "GPS requires signals from at least 4 satellites to calculate 3D position (lat, lon, altitude) using trilateration based on signal travel times."
  },
  {
    cat: "navigation",
    q: "What is a 'sectional chart' used for?",
    answers: [
      "Instrument approach procedures",
      "VFR navigation — it shows airspace, terrain, obstacles, and airports",
      "Performance calculations",
      "Oceanic route planning"
    ],
    correct: 1,
    exp: "Sectional aeronautical charts are the primary VFR navigation tool, showing airspace boundaries, terrain, obstacles, airports, navaids, and restricted areas."
  },
  {
    cat: "navigation",
    q: "What does 'dead reckoning' mean in navigation?",
    answers: [
      "Navigation using GPS as a backup",
      "Estimating current position based on a known starting point, heading, speed, and elapsed time",
      "Flying by reference to visual landmarks only",
      "ATC radar vectoring"
    ],
    correct: 1,
    exp: "Dead reckoning is estimating your position using last known position, heading, airspeed, wind correction angle, and elapsed time — without external navigation aids."
  },

  // ─── REGULATIONS (FAR) ──────────────────────────────────────
  {
    cat: "regulations",
    q: "Under FAR 91.151, what is the minimum fuel required for VFR day flight to a destination?",
    answers: [
      "Enough to reach destination plus 30 minutes at normal cruise",
      "Enough to reach destination plus 45 minutes at normal cruise",
      "Enough to reach destination plus 1 hour reserve",
      "No specific fuel requirement in Part 91"
    ],
    correct: 0,
    exp: "FAR 91.151: VFR day operations require enough fuel to fly to the first point of intended landing and fly after that for 30 minutes (45 minutes at night)."
  },
  {
    cat: "regulations",
    q: "What does 'VFR' stand for and what are the basic requirements?",
    answers: [
      "Visual Flight Rules — flying with external visual reference in VMC",
      "Variable Flight Regulations — rules that change with aircraft type",
      "Vertical Flight Restrictions — altitude limits near airports",
      "Voluntary Flight Rules — optional guidelines for private pilots"
    ],
    correct: 0,
    exp: "VFR (Visual Flight Rules) requires the pilot to navigate primarily by visual reference to the ground, in Visual Meteorological Conditions (VMC) meeting minimum visibility and cloud clearance requirements."
  },
  {
    cat: "regulations",
    q: "Under FAR Part 91, what documents must be on board the aircraft (memory aid: ARROW)?",
    answers: [
      "Airworthiness certificate, Registration, Radio station license, Operating handbook (AFM/POH), Weight and balance",
      "Airworthiness certificate, Radar certificate, Registration, Operating license, Weather briefing",
      "Annual inspection record, Radio log, Registration, Owner's manual, Warranty",
      "Aircraft logbook, Radar transponder cert, Route clearance, Operating limits, Weight limits"
    ],
    correct: 0,
    exp: "ARROW: Airworthiness certificate (displayed), Registration (on board), Radio station license (if flying internationally), Operating handbook/AFM, Weight and balance data."
  },
  {
    cat: "regulations",
    q: "What is the maximum speed limit in Class D airspace (unless otherwise authorized)?",
    answers: [
      "200 knots",
      "250 knots",
      "156 knots",
      "No speed limit in Class D"
    ],
    correct: 0,
    exp: "FAR 91.117: Below 2,500 ft AGL within 4 NM of a Class C or D airport, maximum speed is 200 knots indicated airspeed (KIAS)."
  },
  {
    cat: "regulations",
    q: "What is the speed limit below 10,000 ft MSL in the contiguous USA?",
    answers: [
      "200 knots",
      "250 knots",
      "300 knots",
      "No federal speed limit below 10,000 ft"
    ],
    correct: 1,
    exp: "FAR 91.117(a): No person may operate an aircraft at or below 10,000 ft MSL at an indicated airspeed of more than 250 knots."
  },
  {
    cat: "regulations",
    q: "How often must an altimeter and static system be tested for IFR flight?",
    answers: [
      "Every 12 calendar months",
      "Every 24 calendar months",
      "Every annual inspection",
      "Every 100 hours"
    ],
    correct: 1,
    exp: "FAR 91.411 requires the altimeter and static system to be tested by an authorized person within the preceding 24 calendar months for IFR flight."
  },

  // ─── INSTRUMENTS ─────────────────────────────────────────────
  {
    cat: "instruments",
    q: "What does the altimeter measure and what must it be set to?",
    answers: [
      "GPS altitude — no setting needed",
      "Barometric altitude — the local altimeter setting (QNH) must be entered",
      "Radar altitude above the terrain",
      "Pressure altitude is always used, set to 29.92 inHg"
    ],
    correct: 1,
    exp: "The altimeter measures barometric pressure and converts it to altitude. It must be set to the local altimeter setting (QNH) to read altitude above MSL accurately."
  },
  {
    cat: "instruments",
    q: "What instrument indicates the rate of climb or descent?",
    answers: [
      "Airspeed Indicator (ASI)",
      "Attitude Indicator (AI)",
      "Vertical Speed Indicator (VSI)",
      "Altimeter"
    ],
    correct: 2,
    exp: "The VSI (Vertical Speed Indicator) shows rate of climb or descent in feet per minute by sensing the rate of change of static pressure."
  },
  {
    cat: "instruments",
    q: "The attitude indicator uses what principle to maintain its reference?",
    answers: [
      "Barometric pressure",
      "Magnetic field",
      "Gyroscopic rigidity in space",
      "GPS reference"
    ],
    correct: 2,
    exp: "The attitude indicator (AI) uses a gyroscope whose principle of 'rigidity in space' keeps it pointing in a fixed direction, allowing pitch and bank to be measured against it."
  },
  {
    cat: "instruments",
    q: "What is 'Pitot-static' system and which instruments use it?",
    answers: [
      "Electrical system — powers all avionics",
      "Pneumatic system using pitot (ram air) and static pressure — feeds ASI, VSI, and altimeter",
      "Gyro vacuum system for attitude instruments",
      "System that feeds the magnetic compass only"
    ],
    correct: 1,
    exp: "The pitot-static system uses pitot (ram air) pressure and static (ambient) pressure. The ASI uses both; the altimeter and VSI use static pressure only."
  },
  {
    cat: "instruments",
    q: "What error affects the magnetic compass in a turn?",
    answers: [
      "Acceleration error — compass dips during turns",
      "Northerly turning error — compass lags or leads when turning through north or south",
      "Gyroscopic precession during turns",
      "There is no error; the magnetic compass is always accurate"
    ],
    correct: 1,
    exp: "The magnetic compass has northerly turning error (UNOS: Undershoot North, Overshoot South) — it lags behind when turning through north and overshoots when turning through south in the Northern Hemisphere."
  },

  // ─── PERFORMANCE ─────────────────────────────────────────────
  {
    cat: "performance",
    q: "What is 'density altitude' and why does it matter?",
    answers: [
      "The altitude above sea level — important for routing",
      "Pressure altitude corrected for non-standard temperature — determines actual aircraft performance",
      "The altitude indicated on the altimeter when set to 29.92 inHg",
      "Weight per unit volume of the air"
    ],
    correct: 1,
    exp: "Density altitude is pressure altitude corrected for temperature deviation from ISA. High density altitude (hot, high, humid) means the air is less dense, reducing engine power, propeller efficiency, and wing lift."
  },
  {
    cat: "performance",
    q: "How does a headwind affect takeoff distance?",
    answers: [
      "Increases takeoff distance",
      "Has no effect on takeoff distance",
      "Decreases takeoff distance",
      "Only affects climb after rotation, not ground roll"
    ],
    correct: 2,
    exp: "A headwind reduces takeoff distance because the aircraft reaches flying speed (airspeed) sooner over the ground. A rule of thumb: a headwind equal to 10% of takeoff speed reduces ground roll by about 19%."
  },
  {
    cat: "performance",
    q: "What is Vx and when would you use it?",
    answers: [
      "Max endurance speed — used when trying to stay aloft as long as possible",
      "Best angle-of-climb speed — used to gain the most altitude over the shortest horizontal distance (e.g., clearing an obstacle)",
      "Best rate-of-climb speed — used for fastest altitude gain",
      "Never-exceed speed"
    ],
    correct: 1,
    exp: "Vx = best angle of climb. Use it to clear obstacles after takeoff. Vy = best rate of climb (most altitude per unit time). Vx is always slower than Vy."
  },
  {
    cat: "performance",
    q: "What happens to stall speed in a level banked turn?",
    answers: [
      "Stall speed decreases because of increased lift",
      "Stall speed remains the same regardless of bank angle",
      "Stall speed increases because load factor increases",
      "Stall speed only changes if power is reduced"
    ],
    correct: 2,
    exp: "In a banked turn, load factor increases. Stall speed increases with the square root of the load factor. In a 60° bank (2g), stall speed increases by ~41%."
  },

  // ─── PROCEDURES ──────────────────────────────────────────────
  {
    cat: "procedures",
    q: "What is the proper radio call when first calling a tower at a towered airport?",
    answers: [
      "[Airport] Tower, [callsign], requesting landing",
      "[Airport] Tower, [callsign], [position & altitude], with [ATIS identifier], [intentions]",
      "MAYDAY MAYDAY MAYDAY on 121.5",
      "[Airport] Unicom, [callsign], inbound for landing"
    ],
    correct: 1,
    exp: "Standard initial call: [Facility], [who you are], [where you are and altitude], [what you have — ATIS], [what you want]. E.g., 'Denver Tower, Cessna 123AB, 10 miles south at 7,500, information Bravo, request landing.'"
  },
  {
    cat: "procedures",
    q: "What is a 'CTAF' and when is it used?",
    answers: [
      "Control Tower Approach Frequency — used only for IFR approaches",
      "Common Traffic Advisory Frequency — used for self-announce position reports at non-towered airports",
      "Central Traffic Air Flow — a national ATC system",
      "Clearance to Avoid Frequency — used when avoiding other traffic"
    ],
    correct: 1,
    exp: "CTAF (Common Traffic Advisory Frequency) is used at non-towered airports. Pilots self-announce their position and intentions so other traffic is aware. It's shown in the Chart Supplement and on sectional charts."
  },
  {
    cat: "procedures",
    q: "In a standard traffic pattern, which direction is the pattern flown?",
    answers: [
      "Always clockwise (right-hand turns)",
      "Left-hand turns, unless otherwise indicated by runway markings or NOTAMs",
      "Determined by wind direction only",
      "Counter-clockwise as seen from above (right turns)"
    ],
    correct: 1,
    exp: "Standard traffic patterns use left-hand turns. Right-hand traffic patterns are noted on sectional charts with 'RP' and the runway number."
  },
  {
    cat: "procedures",
    q: "What is the 'sterile cockpit rule'?",
    answers: [
      "No food or drink allowed in the cockpit",
      "During critical phases of flight (taxi, takeoff, landing, below 10,000 ft), crew must avoid non-essential conversation and tasks",
      "All passengers must be silent below 10,000 ft",
      "A rule that applies only to commercial Part 121 operators"
    ],
    correct: 1,
    exp: "FAR 121.542 (sterile cockpit rule): During critical phases of flight, flight crew must avoid non-essential activities and conversation. It prevents distraction during the most accident-prone phases of flight."
  },
  {
    cat: "procedures",
    q: "What does 'IMSAFE' stand for in preflight self-assessment?",
    answers: [
      "Instruments, Maps, Speed, Airspace, Fuel, Equipment",
      "Illness, Medication, Stress, Alcohol, Fatigue, Emotion",
      "IFR, Minimum visibility, Safety briefing, Alternate, Fuel, Emergency",
      "Instruments, METeor, Stall awareness, Altitude, Fuel, Emergencies"
    ],
    correct: 1,
    exp: "IMSAFE is a personal checklist: Illness, Medication, Stress, Alcohol (8 hours bottle-to-throttle minimum, 0.04% BAC limit), Fatigue, Emotion. If any item is a concern, it's best not to fly."
  },
];

// Build a lookup: category id → questions array
const QUESTIONS_BY_CAT = {};
CATEGORIES.forEach(c => {
  QUESTIONS_BY_CAT[c.id] = QUESTIONS.filter(q => q.cat === c.id);
});
