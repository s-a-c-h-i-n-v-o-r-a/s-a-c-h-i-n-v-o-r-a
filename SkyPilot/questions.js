// Category definitions — add new categories here if needed
const CATEGORIES = {
  aero:    { name: 'Aerodynamics',     icon: '🛩️',  badge: 'badge-aero'    },
  weather: { name: 'Meteorology',      icon: '🌤️',  badge: 'badge-weather' },
  nav:     { name: 'Navigation',       icon: '🧭',  badge: 'badge-nav'     },
  systems: { name: 'Aircraft Systems', icon: '⚙️',  badge: 'badge-systems' },
  regs:    { name: 'Regulations',      icon: '📋',  badge: 'badge-regs'    },
  comms:   { name: 'Radio & Comms',    icon: '📡',  badge: 'badge-comms'   },
};

// To extend the app: add a plain object to this array following the same shape.
// Fields: category (key from CATEGORIES), q (question string),
//         options (array of 4 strings), correct (0-based index), explanation (string).
const QUESTIONS = [

  // ── Aerodynamics ──────────────────────────────────────────────────────────
  {
    category: 'aero',
    q: 'What are the four forces acting on an aircraft in flight?',
    options: [
      'Lift, Drag, Thrust, Weight',
      'Lift, Gravity, Power, Friction',
      'Thrust, Drag, Mass, Velocity',
      'Lift, Wind, Engine, Ground',
    ],
    correct: 0,
    explanation: 'The four fundamental forces are Lift (upward), Weight (downward), Thrust (forward) and Drag (rearward). Level, unaccelerated flight occurs when Lift = Weight and Thrust = Drag.',
  },
  {
    category: 'aero',
    q: "Bernoulli's principle states that as airflow speed increases, pressure:",
    options: ['Increases', 'Remains constant', 'Decreases', 'Becomes turbulent'],
    correct: 2,
    explanation: "Bernoulli's principle: faster-moving air exerts less pressure. The curved upper surface of a wing accelerates airflow, reducing pressure above the wing. The higher pressure below creates lift.",
  },
  {
    category: 'aero',
    q: 'What is the angle of attack (AoA)?',
    options: [
      'The angle between the runway and the flight path',
      'The angle between the chord line and the relative wind',
      'The pitch angle shown on the attitude indicator',
      'The angle of the propeller blade to the disc plane',
    ],
    correct: 1,
    explanation: 'AoA is the angle between the chord line of the wing and the relative wind (direction of oncoming airflow). It is the primary factor controlling lift — not aircraft pitch attitude.',
  },
  {
    category: 'aero',
    q: 'A stall occurs when:',
    options: [
      'The engine loses power',
      'Airspeed drops below 60 knots',
      'The critical angle of attack is exceeded',
      'The aircraft climbs too steeply',
    ],
    correct: 2,
    explanation: 'A stall is purely aerodynamic. It happens when the wing exceeds its critical AoA (~15–17°) and can no longer produce sufficient lift. It can occur at any airspeed or attitude.',
  },
  {
    category: 'aero',
    q: 'What is induced drag?',
    options: [
      'Drag caused by the shape of the fuselage',
      'Drag created as a by-product of lift generation',
      'Drag from the undercarriage in the airstream',
      'Drag caused by propeller wash',
    ],
    correct: 1,
    explanation: 'Induced drag is a consequence of lift. Wingtip vortices cause a downwash that tilts the lift vector rearward, producing drag. It is highest at low speeds (high AoA) and reduces as speed increases.',
  },
  {
    category: 'aero',
    q: 'As altitude increases, air density:',
    options: ['Increases', 'Stays the same', 'Decreases', 'Fluctuates with temperature only'],
    correct: 2,
    explanation: 'Air density decreases with altitude. Lower density means less lift, less thrust, and longer take-off rolls. Hot, high, and humid conditions all reduce density altitude performance.',
  },
  {
    category: 'aero',
    q: 'What does "load factor" measure?',
    options: [
      'The weight of cargo on board',
      'The ratio of lift to aircraft weight',
      'Engine power output versus weight',
      'Fuel weight as a fraction of total weight',
    ],
    correct: 1,
    explanation: 'Load factor (expressed in "G") is the ratio of the lift being generated to the aircraft\'s actual weight. In level flight, load factor = 1 G. In a 60° banked turn, load factor = 2 G.',
  },

  // ── Meteorology ───────────────────────────────────────────────────────────
  {
    category: 'weather',
    q: 'Which cloud type is associated with thunderstorms?',
    options: ['Stratus', 'Cirrus', 'Cumulonimbus', 'Altocumulus'],
    correct: 2,
    explanation: 'Cumulonimbus (Cb) is the thunderstorm cloud. It can extend from low levels to the tropopause and contains severe turbulence, icing, lightning and wind shear — all hazardous to flight.',
  },
  {
    category: 'weather',
    q: 'What does a METAR report?',
    options: [
      'A forecast for the next 24 hours',
      'Current observed weather conditions at an aerodrome',
      'Upper-wind forecasts for en-route flight',
      'Significant weather along a selected airway',
    ],
    correct: 1,
    explanation: 'METAR (Meteorological Aerodrome Report) is an observation of actual current conditions: wind, visibility, weather phenomena, cloud, temperature, dew point and QNH. TAFs are forecasts.',
  },
  {
    category: 'weather',
    q: 'In aviation, wind direction is reported as the direction the wind is:',
    options: [
      'Blowing toward, in magnetic degrees',
      'Blowing toward, in true degrees',
      'Blowing from, in magnetic degrees',
      'Blowing from, in true degrees',
    ],
    correct: 2,
    explanation: 'Wind direction is always stated as the direction FROM which the wind blows, in magnetic degrees (for ATC and surface observations). A "northerly" wind blows FROM the north.',
  },
  {
    category: 'weather',
    q: 'What is the dew point?',
    options: [
      'The temperature at which rain begins to fall',
      'The temperature at which air becomes saturated and condensation occurs',
      'The freezing point of water at altitude',
      'The temperature difference between cloud base and ground level',
    ],
    correct: 1,
    explanation: 'Dew point is the temperature to which air must be cooled (at constant pressure) to reach 100% relative humidity. When air temperature equals the dew point, fog or cloud forms.',
  },
  {
    category: 'weather',
    q: 'A small temperature/dew point spread (e.g. 2 °C) indicates:',
    options: [
      'Clear skies and good visibility',
      'High winds aloft',
      'Fog or low cloud is likely',
      'A cold front is approaching',
    ],
    correct: 2,
    explanation: 'When temperature and dew point are close, the air is near saturation. A spread of 2–3 °C or less — especially overnight in calm conditions — suggests fog, mist or low cloud is likely.',
  },
  {
    category: 'weather',
    q: 'Which type of aircraft icing is generally considered most dangerous?',
    options: ['Rime ice', 'Clear (glaze) ice', 'Frost', 'Mixed ice'],
    correct: 1,
    explanation: 'Clear ice forms from large supercooled droplets. It spreads smoothly over the airframe, adds significant weight, seriously disrupts airflow and is difficult to shed or de-ice.',
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  {
    category: 'nav',
    q: 'What is magnetic variation?',
    options: [
      'The compass error caused by onboard electrical equipment',
      'The angle between True North and Magnetic North at a given location',
      'The difference between indicated and true airspeed',
      'The change in magnetic heading needed to correct for wind',
    ],
    correct: 1,
    explanation: 'Magnetic variation (or declination) is the angular difference between True North (geographic) and Magnetic North. It varies by location and changes slowly over time. Pilots apply it when converting between true and magnetic headings.',
  },
  {
    category: 'nav',
    q: 'A VOR provides the aircraft with:',
    options: [
      'Distance and bearing to a GPS waypoint',
      'Magnetic bearing FROM the station (radial)',
      'GPS coordinates of the aircraft\'s position',
      'Altitude information relative to sea level',
    ],
    correct: 1,
    explanation: 'A VOR (VHF Omnidirectional Range) transmits 360 magnetic radials — bearings FROM the station. The aircraft receiver displays which radial the aircraft is on, enabling tracking to or from the VOR.',
  },
  {
    category: 'nav',
    q: 'What is the "1 in 60" rule used for?',
    options: [
      'Calculating fuel burn over 60 minutes',
      'Estimating track error and heading correction',
      'Setting the altimeter when QNH is unknown',
      'Calculating rate of climb required to clear terrain',
    ],
    correct: 1,
    explanation: '1 in 60 rule: for every 1 NM off track after 60 NM flown, the track error angle is 1°. It lets pilots estimate closing angles and corrections without complex trigonometry.',
  },
  {
    category: 'nav',
    q: 'When flying VFR, the pilot must remain:',
    options: [
      'In radar contact at all times',
      'Clear of cloud and in sufficient visibility to navigate visually',
      'Below 10,000 ft altitude',
      'Within 25 NM of a controlled aerodrome',
    ],
    correct: 1,
    explanation: 'VFR (Visual Flight Rules) require navigation by visual reference to the surface. Pilots must remain clear of cloud and maintain the visibility minima for the airspace class they are operating in.',
  },
  {
    category: 'nav',
    q: 'What does QNH represent?',
    options: [
      'Standard pressure (1013.25 hPa) for use above transition altitude',
      'The altimeter setting that makes the altimeter read aerodrome elevation on the ground',
      'Height above ground level (AGL)',
      'The pressure at flight level 180',
    ],
    correct: 1,
    explanation: 'QNH is the local sea-level pressure. Setting it on the altimeter sub-scale causes the instrument to read the aerodrome elevation when on the ground, and height above mean sea level (AMSL) in flight.',
  },

  // ── Aircraft Systems ──────────────────────────────────────────────────────
  {
    category: 'systems',
    q: 'The pitot-static system provides data to which instruments?',
    options: [
      'Altimeter, VSI, and airspeed indicator',
      'Altimeter, attitude indicator, and HSI',
      'Airspeed indicator and turn coordinator only',
      'VSI and directional gyro',
    ],
    correct: 0,
    explanation: 'The three pressure instruments fed by pitot-static: Altimeter (static pressure), Vertical Speed Indicator (rate of static pressure change), and Airspeed Indicator (pitot minus static pressure differential).',
  },
  {
    category: 'systems',
    q: 'If the pitot tube is fully blocked (drain hole also blocked), what happens to the ASI in a climb?',
    options: [
      'Reads zero',
      'Reads correctly',
      'Reads erroneously high',
      'Freezes at the speed when blockage occurred',
    ],
    correct: 2,
    explanation: 'With both pitot and drain blocked, trapped ram pressure is sealed. As altitude increases, static pressure in the case falls (atmosphere thins), making the pressure differential — and thus indicated airspeed — rise falsely.',
  },
  {
    category: 'systems',
    q: 'What is the function of the magneto?',
    options: [
      'To charge the aircraft battery during engine operation',
      'To generate ignition sparks independently of the electrical system',
      'To power the fuel pump at high altitude',
      'To regulate engine RPM via the governor',
    ],
    correct: 1,
    explanation: 'Magnetos use rotating permanent magnets to generate their own high-voltage electricity. They are entirely self-contained — a piston engine continues running even after a total electrical failure because magnetos need no battery.',
  },
  {
    category: 'systems',
    q: 'Carburettor icing is most likely to occur:',
    options: [
      'Only in rain or visible moisture at freezing temperatures',
      'Only during full-power take-off runs',
      'In cruise or descent at partial power in humid conditions, even on warm days',
      'Only when OAT is below 0 °C',
    ],
    correct: 2,
    explanation: 'Carb ice can form between −10 °C and +30 °C OAT with humidity above ~50%. The venturi effect drops temperature sharply inside the carburettor, freezing moisture. Risk is highest at partial power (cruise/descent).',
  },
  {
    category: 'systems',
    q: 'What does the green arc on the airspeed indicator represent?',
    options: [
      'Normal operating range — Vs1 to Vno',
      'Flap operating speed range',
      'Never-exceed speed zone',
      'Best glide speed range',
    ],
    correct: 0,
    explanation: 'Green arc: Vs1 (clean stall speed) to Vno (maximum structural cruising speed). Operations within the green arc are normal in smooth or turbulent air. Exceeding Vno in turbulence risks structural damage.',
  },

  // ── Regulations ───────────────────────────────────────────────────────────
  {
    category: 'regs',
    q: 'When must a pilot file a flight plan?',
    options: [
      'All flights lasting more than 30 minutes',
      'All IFR flights, international flights, and flights in airspace that requires it',
      'Only for night flights',
      'Only when carrying fare-paying passengers',
    ],
    correct: 1,
    explanation: 'Flight plans are mandatory for IFR flights, all international flights, and any flight entering airspace that requires one. They are also strongly recommended for cross-country VFR for search-and-rescue purposes.',
  },
  {
    category: 'regs',
    q: 'The EASA minimum VFR day fuel reserve after reaching the destination is:',
    options: [
      '15 minutes at cruise',
      '30 minutes at cruise',
      '45 minutes at cruise',
      '60 minutes at cruise',
    ],
    correct: 1,
    explanation: 'EASA: VFR day flights must carry fuel to the destination (+ alternate if required) plus 30 minutes at cruise. Night VFR requires 45 minutes. Always add personal reserves on top of legal minimums.',
  },
  {
    category: 'regs',
    q: 'Which aircraft always has right of way over all others?',
    options: [
      'The faster aircraft',
      'Aircraft operating IFR',
      'An aircraft in distress',
      'Commercial airliners',
    ],
    correct: 2,
    explanation: 'An aircraft in distress has absolute right of way over all other traffic — ICAO rules are clear on this. Beyond distress, the priority order is: balloons, gliders, airships, aircraft towing, then powered aircraft.',
  },
  {
    category: 'regs',
    q: 'When two aircraft approach head-on, each should:',
    options: [
      'The faster aircraft gives way',
      'Both alter course to the right',
      'Both alter course to the left',
      'The lower aircraft gives way',
    ],
    correct: 1,
    explanation: 'Both aircraft must turn RIGHT when approaching head-on (or nearly so). This ICAO standard mirrors maritime convention and ensures a predictable, safe outcome.',
  },

  // ── Radio & Comms ─────────────────────────────────────────────────────────
  {
    category: 'comms',
    q: 'What is the phonetic alphabet word for the letter "M"?',
    options: ['Metro', 'Mike', 'Mary', 'Motor'],
    correct: 1,
    explanation: '"Mike" is M in the ICAO phonetic alphabet. The alphabet exists to avoid confusion between similar-sounding letters (e.g. B/D/E/G/P/T/V) over noisy radio channels.',
  },
  {
    category: 'comms',
    q: '"MAYDAY MAYDAY MAYDAY" declares:',
    options: [
      'Urgency — a serious but not immediately life-threatening situation',
      'Distress — the aircraft is in immediate danger and requires immediate assistance',
      'A navigation emergency only',
      'Engine failure with a suitable field in sight',
    ],
    correct: 1,
    explanation: 'MAYDAY (×3) is the international distress call — immediate danger to life. PAN-PAN (×3) is urgency — serious but not immediately life-threatening. Both should be transmitted on 121.5 MHz if possible.',
  },
  {
    category: 'comms',
    q: 'What does squawking 7700 tell ATC?',
    options: [
      'Radio failure',
      'Unlawful interference / hijack',
      'Emergency',
      'VFR flight in uncontrolled airspace',
    ],
    correct: 2,
    explanation: 'Transponder code 7700 = Emergency. 7600 = Radio failure. 7500 = Unlawful interference (hijack). These three codes are universally recognised and cause an immediate alert on ATC radar displays.',
  },
  {
    category: 'comms',
    q: 'The phrase "WILCO" means:',
    options: [
      'Message received and understood',
      'I have received your message, understand it, and will comply',
      'Say again your last message',
      'Waiting for clearance',
    ],
    correct: 1,
    explanation: '"WILCO" = "Will comply" — used after receiving an ATC instruction to confirm you understand AND will carry it out. "ROGER" only means the message was received; it does not imply compliance.',
  },
];
