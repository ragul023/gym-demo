export const MACHINES = [
  {
    id: "power-rack",
    num: "01",
    tag: "Free-Weight Station",
    title: "Machine N°1 · Power Rack",
    layout: "tall",
    image: "/assets/space-strength.jpg",
    alt: "Machine N°1 Eleiko Power Rack & Barbell",
    chips: ["450 kg Cap", "20 kg Bar", "2 Units"],
    specs: ["450 kg Rated", "20 kg Eleiko Bar", "Spotter Arms", "2 Stations Available"],
    description:
      "Heavy-gauge matte-charcoal power rack anchored on a shock-absorbing oak lifting platform with calibrated competition steel and micro-plates.",
    availability: "Available Now · 2 of 2 Open",
  },
  {
    id: "reformer",
    num: "02",
    tag: "Core & Mobility",
    title: "Machine N°2 · Oak Reformer",
    layout: "wide",
    image: "/assets/space-pilates.jpg",
    alt: "Machine N°2 Handcrafted Oak Reformer",
    chips: ["5 Springs", "Solid Oak", "6 Units"],
    specs: ["5 Tension Springs", "Solid White Oak", "Padded Footbar", "6 Stations Available"],
    description:
      "Handcrafted solid oak Pilates reformers engineered with silent carriage rails and variable spring tension for core control and joint mobility.",
    availability: "Available for Small Group & 1:1",
  },
  {
    id: "waterrower",
    num: "03",
    tag: "Aerobic Engine",
    title: "Machine N°3 · WaterRower & Turf",
    layout: "wide",
    image: "/assets/space-conditioning.jpg",
    alt: "Machine N°3 WaterRower & Turf Sled",
    chips: ["Flywheel", "Sprint Sled", "4 Units"],
    specs: ["Ash Wood Frame", "Water Flywheel", "20m Sprint Turf", "4 Stations Available"],
    description:
      "Self-regulating water-resistance rowing ergometers paired with a weighted push/pull sled lane and matte cast-iron kettlebell line.",
    availability: "Available Now · 3 of 4 Open",
  },
  {
    id: "cable-tower",
    num: "04",
    tag: "Functional Pulley",
    title: "Machine N°4 · Dual Cable Tower",
    layout: "tall",
    image: "/assets/machine-cable.jpg",
    alt: "Machine N°4 Dual Cable Pulley Tower",
    chips: ["2× 95 kg", "2:1 Ratio", "2 Units"],
    specs: ["2× 95 kg Stacks", "2:1 Pulley Ratio", "Walnut Cladding", "2 Stations Available"],
    description:
      "Precision dual-stack functional trainer with brass selector pins, smooth aluminum pulleys, and multi-grip chin bar for unilateral strength.",
    availability: "Available Now · 2 of 2 Open",
  },
  {
    id: "leg-press",
    num: "05",
    tag: "Lower Body Drive",
    title: "Machine N°5 · 45° Leg Press",
    layout: "tall",
    image: "/assets/machine-legpress.jpg",
    alt: "Machine N°5 45-Degree Plate-Loaded Leg Press",
    chips: ["Plate-Loaded", "Linear Rail", "1 Unit"],
    specs: ["Plate-Loaded", "Linear Bearings", "45° Sled Angle", "1 Station Available"],
    description:
      "Ultra-smooth linear-bearing 45-degree leg press finished in matte olive-charcoal steel with oversized knurled footplate and safety stops.",
    availability: "Available Now · Open Floor",
  },
  {
    id: "erg-bay",
    num: "06",
    tag: "Metabolic & Free Weight",
    title: "Machine N°6 · SkiErg & Air Bike",
    layout: "wide",
    image: "/assets/machine-erg.jpg",
    alt: "Machine N°6 SkiErg, Air Bike & Dumbbell Rack",
    chips: ["Damper 1–10", "2–40 kg DB", "3 Units"],
    specs: ["Damper 1–10", "Fan Resistance", "2–40 kg Dumbbells", "3 Stations Available"],
    description:
      "Wall-mounted SkiErg and heavy-duty fan Air Bike positioned right beside our custom oak-and-iron dumbbell wall and stitched leather bench.",
    availability: "Available Now · 3 of 3 Open",
  },
];

export const TIMETABLE = [
  { time: "07:00", name: "Foundational Barbell", space: "Studio N°1 · Lukas", spots: "2 spots left", day: "Today" },
  { time: "08:30", name: "Athletic Reformer Flow", space: "Studio N°2 · Elena", spots: "3 spots left", day: "Today" },
  { time: "12:15", name: "Engine 45 · Turf & Row", space: "Studio N°3 · Marco", spots: "4 spots left", day: "Today" },
  { time: "17:30", name: "Lower Body Strength", space: "Studio N°1 · Lukas", spots: "1 spot left", day: "Today" },
  { time: "19:30", name: "Sauna & Breath Reset", space: "Studio N°4 · Elena", spots: "5 spots left", day: "Today" },
  { time: "07:30", name: "Morning Mobility & Rings", space: "Studio N°6 · Elena", spots: "4 spots left", day: "Tomorrow" },
  { time: "09:00", name: "Full-Body Kettlebell", space: "Studio N°3 · Marco", spots: "3 spots left", day: "Tomorrow" },
  { time: "18:00", name: "Olympic Tempo Lift", space: "Studio N°1 · Lukas", spots: "2 spots left", day: "Tomorrow" },
  { time: "09:30", name: "Saturday Long Engine", space: "Studio N°3 · Marco", spots: "4 spots left", day: "Weekend" },
  { time: "11:00", name: "Reformer & Contrast", space: "Studio N°2 + N°4 · Elena", spots: "2 spots left", day: "Weekend" },
];

export const MEMBERSHIPS = [
  {
    name: "Atelier Essential",
    price: "€115 / mo",
    desc: "Full open barbell access (06:00–22:00), Nordic sauna & cold plunge, and 2 coach-led sessions per month.",
  },
  {
    name: "Full Sanctuary",
    price: "€165 / mo",
    desc: "Unlimited small-group Strength, Conditioning, Reformer & Mobility classes plus unlimited contrast recovery.",
  },
  {
    name: "Private Coaching",
    price: "€390 / mo",
    desc: "Weekly 1-on-1 strength & movement coaching with Lukas or Elena, custom programming, and full club access.",
  },
];

export const REVIEWS = [
  {
    stars: 5,
    score: "5.00 / 5",
    quote:
      "“No neon mirrors, no blaring speakers, and never waiting for a squat rack. Training at 7am with morning light pouring onto the oak floor changed my entire week.”",
    initials: "MK",
    name: "Maja K.",
    role: "Full Sanctuary · 14 months",
  },
  {
    stars: 5,
    score: "5.00 / 5",
    quote:
      "“Lukas rebuilt my deadlift mechanics after years of lower-back tightness. Ending Friday training in the 90°C cedar sauna and cold plunge is unmatched.”",
    initials: "TH",
    name: "Thomas H.",
    role: "Private Coaching · 9 months",
  },
  {
    stars: 5,
    score: "5.00 / 5",
    quote:
      "“The Reformer Loft feels like an architectural gallery rather than a studio. Six reformers maximum means Elena adjusts every single alignment cue.”",
    initials: "SL",
    name: "Sofia L.",
    role: "Full Sanctuary · 11 months",
  },
  {
    stars: 5,
    score: "5.00 / 5",
    quote:
      "“Every piece of equipment has its place and feels solid—from Eleiko steel to the water rowers. It’s the calmest hour of my day.”",
    initials: "DB",
    name: "David B.",
    role: "Atelier Essential · 7 months",
  },
  {
    stars: 5,
    score: "5.00 / 5",
    quote:
      "“I used to dread gyms. SOMA feels like a quiet design hotel where people happen to lift seriously and take care of their longevity.”",
    initials: "NW",
    name: "Nina W.",
    role: "Full Sanctuary · 18 months",
  },
  {
    stars: 5,
    score: "5.00 / 5",
    quote:
      "“Conditioning classes actually follow a structured progression instead of random exhaustion. My 10K pace dropped by four minutes in one block.”",
    initials: "JR",
    name: "Jonas R.",
    role: "Full Sanctuary · 10 months",
  },
];

export const TIME_SLOTS = ["07:30 Morning", "12:15 Midday", "17:30 Evening", "19:00 Recovery"];
