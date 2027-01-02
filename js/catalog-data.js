/* Structured Sterilines Catalogue, Formula Matrix, Certifications, Testimonials & Blog Demo Data.
   Designed to connect directly to a future Admin Panel / JSON feed. */

const CERTIFICATIONS = [
  { code: "ISO", title: "ISO Certified", sub: "Quality & Process Management" },
  { code: "WHO-GMP", title: "WHO GMP", sub: "Good Manufacturing Practice" },
  { code: "FDA", title: "FDA Compliant", sub: "Formulation & Safety Standards" },
  { code: "NON-GMO", title: "NON GMO", sub: "Responsible Raw Materials" },
  { code: "HACCP", title: "HACCP Compliant", sub: "Food-Safe Hygiene Compatibility" },
  { code: "STARTUP", title: "Startup India", sub: "DPIIT Recognised Manufacturer" }
];

const PACK_OPTIONS = [
  { label: "5 Litre Jar", litres: 5, discount: 1.0 },
  { label: "50 Litre Carboy", litres: 50, discount: 0.92 },
  { label: "220 Litre Drum", litres: 220, discount: 0.85 }
];

const PRODUCTS = [
  /* PRO+ (Prefix SP) */
  {
    code: "SP01",
    range: "PRO+",
    color: "#c8101e",
    categoryCode: "01",
    category: "Floor Cleaners",
    name: "Sterilines PRO+ Neutral Floor Cleaner",
    shortDesc: "High-concentrate pH-neutral cleaner engineered for marble, granite, vitrified tile and daily hospitality lobby care.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 2500,
    dilutionParts: 100,
    dilutionLabel: "1:100",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "6.8 – 7.4 (1% Sol.)",
      gravity: "1.02 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Clear Amber-Tint Liquid",
      shelfLife: "24 Months"
    },
    safety: "Non-corrosive, safe on sealed natural stone and polished floors. Wear protective gloves during concentrate handling. Store away from direct sunlight below 40°C.",
    application: "Dilute 10 ml in 1 Litre clean water (1:100) for daily damp mopping, or 20 ml/L (1:50) for high-traffic reception areas. No rinsing required.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "PRO+ Neutral Floor Care & Dilution SOP"
  },
  {
    code: "SP02",
    range: "PRO+",
    color: "#c8101e",
    categoryCode: "02",
    category: "Washroom & Toilet Cleaners",
    name: "Sterilines PRO+ Ceramic & Descaling Bowl Cleaner",
    shortDesc: "Thickened cling-action washroom formulation that removes uric scale, hard-water rings and odours in one pass.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 420,
    dilutionParts: 15,
    dilutionLabel: "1:15",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "1.8 – 2.4 (1% Sol.)",
      gravity: "1.07 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Viscous Deep Navy Gel",
      shelfLife: "24 Months"
    },
    safety: "Acidic descaler: wear nitrile gloves and eye protection. Do not mix with chlorinated bleach or alkaline cleaners. Rinse ceramic surfaces thoroughly.",
    application: "Apply undiluted inside toilet rims for tough mineral rings; dilute 1:15 for daily ceramic wall and floor sanitising wash.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Washroom Descaling & Safety Protocol"
  },
  {
    code: "SP03",
    range: "PRO+",
    color: "#c8101e",
    categoryCode: "03",
    category: "Multi-Surface & Glass",
    name: "Sterilines PRO+ Streak-Free Glass & Multi-Surface Cleaner",
    shortDesc: "Fast-evaporating spray-and-wipe concentrate for glass facades, mirrors, stainless steel and laminated furniture.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 380,
    dilutionParts: 40,
    dilutionLabel: "1:40",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "7.2 – 7.8 (1% Sol.)",
      gravity: "0.99 ± 0.01 g/cm³",
      solubility: "Completely Miscible",
      appearance: "Crystal Sky-Blue Liquid",
      shelfLife: "24 Months"
    },
    safety: "Ammonia-free low-odour profile. Safe on tinted glass, acrylic partitions and chrome fixtures. Keep container sealed when not dispensing.",
    application: "Dilute 25 ml per 1 Litre in spray bottles (1:40). Mist onto microfibre cloth or glass and wipe with squeegee for residue-free clarity.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Lobby Glass & Microfibre Wipe Technique"
  },
  {
    code: "SP04",
    range: "PRO+",
    color: "#c8101e",
    categoryCode: "04",
    category: "Laundry Detergents",
    name: "Sterilines PRO+ Laundry Liquid Detergent",
    shortDesc: "Maximum-power 18-agent professional laundry formulation with enzyme complex, colour guard and optical brighteners.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 385,
    dilutionParts: 80,
    dilutionLabel: "1:80",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "8.2 – 8.8 (1% Sol.)",
      gravity: "1.05 ± 0.02 g/cm³",
      solubility: "Instant Cold & Hot Solubility",
      appearance: "High-Active Pearl Blue Liquid",
      shelfLife: "24 Months"
    },
    safety: "Phosphate-controlled formulation safe for automated dosing pumps in commercial tunnel and washer-extractor machines.",
    application: "Dose 6–12 ml per kg of dry linen depending on soil load. Works effectively from 30°C to 75°C across soft and hard water.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Commercial Hotel Linen Dosing Guide"
  },

  /* XTRA+ (Prefix SX) */
  {
    code: "SX01",
    range: "XTRA+",
    color: "#1259bf",
    categoryCode: "01",
    category: "Floor Cleaners",
    name: "Sterilines XTRA+ Commercial Floor Cleaner",
    shortDesc: "Balanced cost-to-performance daily floor cleaner with fresh residual fragrance for offices, malls and institutions.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 220,
    dilutionParts: 50,
    dilutionLabel: "1:50",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "7.0 – 7.8 (1% Sol.)",
      gravity: "1.01 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Clear Sapphire Liquid",
      shelfLife: "24 Months"
    },
    safety: "Low-foam formula compatible with walk-behind scrubber driers. Store upright in a cool dry warehouse.",
    application: "Dilute 20 ml per Litre (1:50) for auto-scrubbers or bucket mopping across terrazzo, epoxy and ceramic tiles.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Auto-Scrubber Floor Care Dilution"
  },
  {
    code: "SX02",
    range: "XTRA+",
    color: "#1259bf",
    categoryCode: "04",
    category: "Laundry Detergents",
    name: "Sterilines XTRA+ Laundry Liquid Detergent",
    shortDesc: "Balanced commercial detergent with enzyme stain removal, anti-redeposition polymers and water-softening builders.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 135,
    dilutionParts: 60,
    dilutionLabel: "1:60",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "8.0 – 8.6 (1% Sol.)",
      gravity: "1.03 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Azure Viscous Liquid",
      shelfLife: "24 Months"
    },
    safety: "Biodegradable surfactant blend compatible with cotton, poly-cotton and delicate hospitality linen.",
    application: "Dose 8–15 ml per kg dry fabric load. Ideal for commercial laundries and hospital housekeeping departments.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "XTRA+ 5-Stage Wash Chemistry"
  },
  {
    code: "SX03",
    range: "XTRA+",
    color: "#1259bf",
    categoryCode: "05",
    category: "Kitchen Hygiene",
    name: "Sterilines XTRA+ Concentrated Dishwashing Liquid",
    shortDesc: "Grease-cutting neutral dishwash concentrate for commercial kitchens, hotels and central catering commissaries.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 260,
    dilutionParts: 40,
    dilutionLabel: "1:40",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "6.5 – 7.5 (1% Sol.)",
      gravity: "1.03 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Rich Citrus Amber Gel",
      shelfLife: "24 Months"
    },
    safety: "HACCP-aligned food-contact utensil cleaner. Rinses cleanly without fragrance film on glassware and stainless steel.",
    application: "Dilute 25 ml per Litre in sink immersion or manual dosing stations. Rinse thoroughly with potable water.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Commercial Kitchen 3-Sink Hygiene"
  },

  /* ECO+ (Prefix SE) */
  {
    code: "SE01",
    range: "ECO+",
    color: "#0f7f45",
    categoryCode: "01",
    category: "Floor Cleaners",
    name: "Sterilines ECO+ High-Volume Floor Cleaner",
    shortDesc: "Value-engineered daily floor cleaner built for high-frequency institutional, school and facility maintenance.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 120,
    dilutionParts: 30,
    dilutionLabel: "1:30",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "7.0 – 8.0 (1% Sol.)",
      gravity: "1.00 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Clear Emerald Liquid",
      shelfLife: "18 Months"
    },
    safety: "Mild neutral formulation suitable for daily housekeeping rosters. Keep away from children.",
    application: "Mix 30–35 ml per Litre of water for routine corridor, staircase and common-area mopping.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "High-Volume Facility Mopping SOP"
  },
  {
    code: "SE02",
    range: "ECO+",
    color: "#0f7f45",
    categoryCode: "04",
    category: "Laundry Detergents",
    name: "Sterilines ECO+ Laundry Liquid Detergent",
    shortDesc: "Cost-effective daily wash detergent delivering reliable cleaning and clean rinsing for high-turnover laundry operations.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 75,
    dilutionParts: 40,
    dilutionLabel: "1:40",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "7.8 – 8.5 (1% Sol.)",
      gravity: "1.01 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Light Green Liquid",
      shelfLife: "18 Months"
    },
    safety: "Gentle on commercial textiles and low-sudsing for front-load washing machines.",
    application: "Use 12–18 ml per kg of lightly to moderately soiled cotton and blended fabrics.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "ECO+ Cost-Per-Load Optimization"
  },
  {
    code: "SE03",
    range: "ECO+",
    color: "#0f7f45",
    categoryCode: "03",
    category: "Multi-Surface & Glass",
    name: "Sterilines ECO+ Multi-Surface Cleaner",
    shortDesc: "Economical all-purpose spray cleaner for desks, walls, painted surfaces, plastic fittings and breakrooms.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 145,
    dilutionParts: 25,
    dilutionLabel: "1:25",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "7.2 – 7.9 (1% Sol.)",
      gravity: "1.00 ± 0.01 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Mint Green Liquid",
      shelfLife: "18 Months"
    },
    safety: "Free from harsh caustics and solvents. Safe for routine wipe-downs across commercial offices.",
    application: "Dilute 40 ml per Litre into trigger spray bottles (1:25) and wipe clean with a lint-free cloth.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Multi-Surface Workstation Hygiene"
  },

  /* GREENCARE+ (Prefix SG) */
  {
    code: "SG01",
    range: "GREENCARE+",
    color: "#5a8f14",
    categoryCode: "01",
    category: "Floor Cleaners",
    name: "Sterilines GREENCARE+ Plant-Based Floor Cleaner",
    shortDesc: "Readily biodegradable, low-VOC floor formulation derived from plant-based surfactants for green-certified buildings.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 340,
    dilutionParts: 80,
    dilutionLabel: "1:80",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "6.8 – 7.2 (1% Sol.)",
      gravity: "1.01 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Clear Botanical Olive Tint",
      shelfLife: "18 Months"
    },
    safety: "Non-toxic, phosphate-free, chlorine-free and greywater-compatible where local effluent standards apply.",
    application: "Dilute 12.5 ml per Litre (1:80) for LEED/IGBC-compliant eco-resorts, wellness centres and campuses.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Green Building Housekeeping SOP"
  },
  {
    code: "SG02",
    range: "GREENCARE+",
    color: "#5a8f14",
    categoryCode: "06",
    category: "Specialty Formulations",
    name: "Sterilines GREENCARE+ Bio-Enzymatic Odour & Drain Care",
    shortDesc: "Multi-strain enzymatic digester that breaks down organic grease traps, drains and washroom odours naturally.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 410,
    dilutionParts: 50,
    dilutionLabel: "1:50",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "6.5 – 7.5 (1% Sol.)",
      gravity: "1.01 ± 0.01 g/cm³",
      solubility: "Dispersible Bio-Suspension",
      appearance: "Milky Botanical Emulsion",
      shelfLife: "12 Months"
    },
    safety: "Non-pathogenic natural bacterial strains. Do not mix with bleach or strong disinfectants that deactivate enzymes.",
    application: "Dilute 1:50 for floor drains and mop-water odour control, or dose 100 ml nightly into kitchen grease traps.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Bio-Enzymatic Drain Maintenance"
  },

  /* INDUSTRIAL+ (Prefix SI) */
  {
    code: "SI01",
    range: "INDUSTRIAL+",
    color: "#d2570a",
    categoryCode: "05",
    category: "Kitchen & Industrial Degreasers",
    name: "Sterilines INDUSTRIAL+ Heavy-Duty Degreaser",
    shortDesc: "High-alkaline solvent-boosted degreaser built for machine shops, commercial kitchen hoods and factory floors.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 320,
    dilutionParts: 30,
    dilutionLabel: "1:30",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "11.5 – 12.6 (1% Sol.)",
      gravity: "1.06 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Amber High-Alkaline Liquid",
      shelfLife: "24 Months"
    },
    safety: "Alkaline heavy-duty chemical: wear chemical-resistant gloves and safety goggles. Avoid unsealed aluminium surfaces.",
    application: "Use 1:10 for carbonised grease and oil spills, or 1:30 for pressure washers and workshop floor scrubbers.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Industrial Degreasing & Pressure Wash"
  },
  {
    code: "SI02",
    range: "INDUSTRIAL+",
    color: "#d2570a",
    categoryCode: "06",
    category: "Industrial Chemicals",
    name: "Sterilines INDUSTRIAL+ Descaler & Scale Remover",
    shortDesc: "Inhibited acid descaler engineered to dissolve calcium carbonate, rust and boiler/heat-exchanger mineral scale.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 360,
    dilutionParts: 20,
    dilutionLabel: "1:20",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "1.2 – 2.0 (1% Sol.)",
      gravity: "1.11 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Clear Amber Inhibited Solution",
      shelfLife: "24 Months"
    },
    safety: "Contains corrosion inhibitors for stainless steel and copper loops. Use PPE, ventilate area and neutralise before discharge.",
    application: "Circulate at 1:10 to 1:20 concentration for 20–40 minutes depending on scale thickness, then flush thoroughly.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Safe Equipment Descaling Procedure"
  },

  /* MEDIC+ (Prefix SM) */
  {
    code: "SM01",
    range: "MEDIC+",
    color: "#b81a5b",
    categoryCode: "07",
    category: "Healthcare & Surface Hygiene",
    name: "Sterilines MEDIC+ Hospital Surface Disinfectant Cleaner",
    shortDesc: "Quaternary-ammonium broad-spectrum cleaner-disinfectant formulated for clinical rooms, ICUs and patient corridors.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 540,
    dilutionParts: 100,
    dilutionLabel: "1:100",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "7.0 – 7.6 (1% Sol.)",
      gravity: "1.01 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Clear Rose-Tint Liquid",
      shelfLife: "24 Months"
    },
    safety: "Aldehyde-free and phenol-free clinical formulation. Use according to hospital infection-control validation protocols.",
    application: "Dilute 10 ml per Litre (1:100) for general ward surfaces or 20 ml/L (1:50) for high-risk critical care zones with 5 min contact time.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "Healthcare Surface Disinfection & Contact Time"
  },
  {
    code: "SM02",
    range: "MEDIC+",
    color: "#b81a5b",
    categoryCode: "07",
    category: "Healthcare & Personal Hygiene",
    name: "Sterilines MEDIC+ Antimicrobial Liquid Hand Wash",
    shortDesc: "Skin-balanced medical-grade hand wash enriched with moisturisers for frequent clinical and food-handling hygiene.",
    image: "assets/xtra-laundry-5l.webp",
    listPricePerLitre: 290,
    dilutionParts: 1,
    dilutionLabel: "Ready-to-Use",
    unit: "Litre",
    packs: ["5 Litre", "50 Litre", "220 Litre"],
    tech: {
      ph: "5.4 – 6.2 (Neat)",
      gravity: "1.02 ± 0.02 g/cm³",
      solubility: "100% Water Soluble",
      appearance: "Pearlescent Soft White Lotion",
      shelfLife: "24 Months"
    },
    safety: "Dermatologically gentle pH-balanced cleanser without triclosan or harsh parabens.",
    application: "Dispense 2–3 ml onto wet hands, lather thoroughly for 20–30 seconds covering fingers and wrists, then rinse clean.",
    youtubeId: "dQw4w9WgXcQ",
    trainingTitle: "WHO 6-Step Hand Hygiene Compliance"
  }
];

const FORMULA_MATRIX = [
  { agent: "Wetting agent", fn: "Helps spread and penetrate", eco: "0.15%", xtra: "1%", pro: "3.5%" },
  { agent: "Main cleaning agent", fn: "Removes dirt & stains", eco: "14%", xtra: "21%", pro: "31%" },
  { agent: "Lifting agent", fn: "Lifts & suspends stains", eco: "1%", xtra: "2%", pro: "3%" },
  { agent: "Grease cutting agent", fn: "Breaks oily & greasy soils", eco: "2%", xtra: "3.5%", pro: "4%" },
  { agent: "Anti-redeposition agent", fn: "Prevents dirt from re-settling", eco: "0.25%", xtra: "0.75%", pro: "1.25%" },
  { agent: "Water softening agent", fn: "Works in hard water", eco: "1%", xtra: "1.5%", pro: "3.5%" },
  { agent: "Scale control agent", fn: "Reduces scale build-up", eco: "0.25%", xtra: "0.5%", pro: "1%" },
  { agent: "Foam control agent", fn: "Controls excess foam", eco: "0.15%", xtra: "0.25%", pro: "0.4%" },
  { agent: "pH balancing agent", fn: "Keeps ideal pH for cleaning", eco: "0.25%", xtra: "0.25%", pro: "0.25%" },
  { agent: "Enzyme system", fn: "Breaks protein, oil & food stains", eco: "1%", xtra: "2%", pro: "4.5%" },
  { agent: "Stain remover booster", fn: "Extra power on tough stains", eco: "0%", xtra: "0.5%", pro: "1.25%" },
  { agent: "Brightening agent", fn: "Enhances whiteness & brightness", eco: "0.05%", xtra: "0.15%", pro: "1.25%" },
  { agent: "Colour protection agent", fn: "Helps retain fabric colours", eco: "0%", xtra: "0.25%", pro: "0.75%" },
  { agent: "Fabric softening & care agent", fn: "Improves softness & feel", eco: "0%", xtra: "0.5%", pro: "1.25%" },
  { agent: "Odour control agent", fn: "Neutralises unpleasant odours", eco: "0.1%", xtra: "0.25%", pro: "0.5%" },
  { agent: "Hygiene agent", fn: "Supports hygienic & fresh wash", eco: "0%", xtra: "0.25%", pro: "0.75%" },
  { agent: "Fragrance", fn: "Long-lasting pleasant freshness", eco: "0.15%", xtra: "0.25%", pro: "0.4%" },
  { agent: "Preservative & stabiliser", fn: "Keeps product stable & safe", eco: "0.1%", xtra: "0.15%", pro: "0.2%" },
  { agent: "Base carrier system", fn: "Balanced liquid medium", eco: "79.55%", xtra: "64.95%", pro: "41.25%" }
];

const BOOSTERS = [
  { code: "SB01", name: "Water Softening Booster", note: "Hard-water chelation for bright washes", packs: "1 Litre & 5 Litre" },
  { code: "SB02", name: "Stain Remover Booster", note: "Targeted protein, grease & ink treatment", packs: "1 Litre & 5 Litre" },
  { code: "SB03", name: "Wetting Booster", note: "Rapid liquor penetration on dense linen", packs: "1 Litre & 5 Litre" },
  { code: "SB04", name: "Scale Control Booster", note: "Protects heating coils & drum lifespans", packs: "1 Litre & 5 Litre" },
  { code: "SB05", name: "Foam Control Booster", note: "Faster rinsing & lower water usage", packs: "1 Litre & 5 Litre" },
  { code: "SB06", name: "Enzyme Complex Booster", note: "Multi-enzyme biological soil breakdown", packs: "1 Litre & 5 Litre" },
  { code: "SB07", name: "Fabric Softener Booster", note: "Anti-static towel & sheet softness", packs: "1 Litre & 5 Litre" },
  { code: "SB08", name: "Hygiene Booster", note: "Hygienic linen protection for clinics", packs: "1 Litre & 5 Litre" },
  { code: "SB09", name: "Fragrance Booster", note: "Encapsulated long-hold hospitality scent", packs: "1 Litre & 5 Litre" }
];

const ASSOCIATES = [
  { name: "Founders India", role: "Featured Startup & Manufacturing Story", badge: "Media Spotlight" },
  { name: "News Nation", role: "Industrial Hygiene & Make-in-India Coverage", badge: "Broadcast Feature" },
  { name: "Gujarat Hospitality Guild", role: "Institutional Linen & Housekeeping Partner", badge: "Associate Network" },
  { name: "MedCare Facility Alliance", role: "Healthcare Environmental Hygiene Partner", badge: "Clinical Associate" }
];

const TESTIMONIALS = [
  {
    quote: "Switching our 140-room property to PRO+ SP01 and XTRA+ laundry formulations cut our ready-to-use floor & linen chemical spend by nearly 28% while improving marble gloss.",
    author: "Rohan Deshmukh",
    org: "Executive Housekeeper, Grand Courtyard Hotel (Placeholder)",
    rating: 5,
    verified: "Verified B2B Review"
  },
  {
    quote: "The 18-agent formula transparency and ready Technical Data Sheets made audit compliance effortless for our central kitchen and hospital housekeeping teams.",
    author: "Dr. Meenakshi Iyer",
    org: "Facility & Infection Control Lead, CarePlus Hospitals (Placeholder)",
    rating: 5,
    verified: "Verified B2B Review"
  },
  {
    quote: "Consistent batch quality across 50 Litre and 220 Litre drums from Changodar, with reliable dilution ratios that our laundry staff can dose accurately every shift.",
    author: "Sandeep Patel",
    org: "Operations Director, Prime Commercial Laundry (Placeholder)",
    rating: 5,
    verified: "Verified B2B Review"
  }
];

const BLOG_POSTS = [
  {
    id: "true-cost-in-use",
    category: "Hospitality",
    date: "Jan 2027",
    readTime: "4 min read",
    title: "Why Concentrate Price Per Litre Misleads Buyers — Understanding True Cost-in-Use",
    excerpt: "Comparing a ₹120/L ready-to-dilute cleaner against a ₹2,500/L 1:100 super-concentrate changes how hotels budget chemical rooms.",
    body: [
      "Most procurement teams compare cleaning chemicals solely by the invoice price of a 5 Litre jar. Yet in daily commercial housekeeping, water makes up 95% to 99% of the mop bucket.",
      "When a super-concentrated neutral floor cleaner like SP01 dilutes cleanly at 1:100, a single 5 Litre jar yields 500 Litres of active floor solution — bringing the true cost-in-use down to ₹25.00 per ready Litre.",
      "Beyond unit economics, high-dilution concentrates reduce plastic waste, lower warehouse shelf footprint, and cut transport freight across multi-property hotel groups."
    ]
  },
  {
    id: "formula-transparency",
    category: "Commercial Laundry",
    date: "Jan 2027",
    readTime: "5 min read",
    title: "Inside a 18-Agent Commercial Laundry Detergent: ECO+ vs XTRA+ vs PRO+",
    excerpt: "How wetting agents, enzyme complexes, anti-redeposition polymers and water softeners work together to protect linen lifespan.",
    body: [
      "Commercial hotel and hospital linen endures 3x more wash cycles than domestic clothing. Using harsh caustic builders strips cotton fibres and yellows white sheets prematurely.",
      "Sterilines publishes its complete functional architecture across three clear tiers: ECO+ (14% main active) for economical daily washes, XTRA+ (21% main active + enzymes & softeners) for commercial laundries, and PRO+ (31% main active + full 18-agent protection) for premium hospitality.",
      "Paired with single-job Laundry Boosters in 1 Litre and 5 Litre packs, plants can fine-tune hard-water chelation or grease cutting without switching their core detergent."
    ]
  },
  {
    id: "hospital-disinfection",
    category: "Healthcare",
    date: "Dec 2026",
    readTime: "4 min read",
    title: "Aldehyde-Free Surface Disinfection & Contact-Time Compliance in Clinics",
    excerpt: "Key standards for selecting MEDIC+ disinfectants across wards, ICUs, waiting lobbies and sterile utility zones.",
    body: [
      "Effective infection control relies equally on broad-spectrum chemistry and staff adherence to wet contact times. Strong fumes or corrosive residues often push housekeeping teams to over-dilute.",
      "MEDIC+ SM01 combines quaternary-ammonium actives with neutral surface surfactants so wards can be cleaned and disinfected in one predictable step.",
      "Always pair chemical selection with colour-coded microfibre cloths and downloadable Technical Data Sheets (TDS) for routine NABH or internal clinical audits."
    ]
  },
  {
    id: "packaging-scale-5-50-220",
    category: "Sustainability",
    date: "Dec 2026",
    readTime: "3 min read",
    title: "Choosing Between 5 Litre Jars, 50 Litre Carboys & 220 Litre Industrial Drums",
    excerpt: "Matching container volume to site storage, dosing automation and freight efficiency from Changodar to pan-India facilities.",
    body: [
      "Every Sterilines core range is standardised around three industrial pack benchmarks: 5 Litre handles for multi-floor carts, 50 Litre carboys for central laundry pumps, and 220 Litre drums for high-throughput factories.",
      "Moving from 5 Litre jars to 50 Litre or 220 Litre returnable drums trims packaging overhead by up to 15% and keeps chemical inventory streamlined."
    ]
  }
];
