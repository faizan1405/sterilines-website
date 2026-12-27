/* Everything the client may want to edit lives in this file. */

const SITE = {
  // Fill these in and the enquiry form gets "Send on WhatsApp" / "Send by email" buttons.
  whatsapp: "",   // digits only with country code, e.g. "919800000000"
  email: "",      // e.g. "sales@example.com"
  wiperEvery: 5   // seconds the hero glass rests before the wiper comes back
};

const RANGES = [
  { name: "PRO+", color: "#c8101e", text: "Premium professional performance for demanding applications, hospitality and institutional customers." },
  { name: "XTRA+", color: "#1259bf", text: "Enhanced performance with balanced cost and functionality, for professional commercial use." },
  { name: "ECO+", color: "#0f7f45", text: "Economical cleaning for value-conscious customers and high-volume use. Here, ECO stands for economical." },
  { name: "GREENCARE+", color: "#5a8f14", text: "Environment-conscious cleaning, with biodegradable and low-VOC options where the product specification supports it." },
  { name: "INDUSTRIAL+", color: "#d2570a", text: "Heavy-duty cleaning and specialty chemical solutions for industrial environments." },
  { name: "MEDIC+", color: "#b81a5b", text: "Environmental hygiene for professional healthcare settings, subject to product validation and local regulation." }
];

const JOBS = [
  { name: "Penetrate and release", agents: [
    ["Wetting agent", "Spreads wash liquor so cleaning reaches deep into the fibre."],
    ["Main cleaning agent", "Removes dirt, body soil and stains."],
    ["Lifting agent", "Lifts soil off the fabric and holds it in the water."]] },
  { name: "Remove tough soil", agents: [
    ["Grease cutting agent", "Breaks down oily and greasy soils."],
    ["Enzyme system", "Breaks down protein, oil and food stains."],
    ["Stain remover booster", "Adds extra power on tough stains."]] },
  { name: "Keep the wash controlled", agents: [
    ["Anti-redeposition agent", "Helps stop removed dirt settling back."],
    ["Water softening agent", "Helps the detergent work in hard water."],
    ["Scale control agent", "Reduces scale on fabric and in the machine."],
    ["Foam control agent", "Controls foam for faster rinsing."],
    ["pH balancing agent", "Maintains a suitable wash range."]] },
  { name: "Care for linen", agents: [
    ["Brightening agent", "Improves whiteness and brightness."],
    ["Colour protection agent", "Helps coloured linen keep its shade."],
    ["Fabric softening and care agent", "Improves softness and helps fabric last longer."]] },
  { name: "Finish and stabilise", agents: [
    ["Odour control agent", "Neutralises unpleasant odours."],
    ["Hygiene agent", "Supports a hygienic, fresh wash."],
    ["Fragrance", "Leaves a pleasant, lasting freshness."],
    ["Preservative and stabiliser", "Keeps the product stable in storage."],
    ["Base carrier system", "Carries every agent evenly into the wash."]] }
];

const CATALOGUE = [
  { name: "Laundry", items: ["Liquid detergents", "Oxy bleach", "Stain removers", "Water softeners", "Laundry boosters", "Fabric-care products"] },
  { name: "Housekeeping", items: ["Floor cleaners", "Toilet cleaners", "Glass cleaners", "Multipurpose cleaners", "Surface-care products"] },
  { name: "Kitchen hygiene", items: ["Dishwashing liquids", "Heavy-duty degreasers", "Specialised kitchen cleaners"] },
  { name: "Industrial", items: ["Heavy-duty cleaning chemicals", "Scale removers", "Specialty industrial formulations", "Industrial hygiene products"] },
  { name: "Personal and surface hygiene", items: ["Hand wash", "Surface disinfectants", "Environmental hygiene products"] },
  { name: "Specialty formulations", items: ["Organic-oriented solutions", "Biodegradable solutions", "Application-specific solutions"] }
];

const INDUSTRIES = [
  { name: "Hotels and resorts", img: "hotel", text: "Sheets, towels, floors, glass and washrooms across a property." },
  { name: "Hospitals and healthcare", img: "hospital", text: "Patient gowns, uniforms, bed linen and environmental surfaces." },
  { name: "Commercial laundries", img: "laundry", text: "Detergents, boosters, softeners and stain removers for linen management." },
  { name: "Restaurants and food service", img: "kitchen", text: "Dishwashing, degreasing, table linen and chef uniforms." },
  { name: "Offices, malls and facilities", img: "corporate", text: "Floor, glass and multipurpose cleaning for facility-management teams." },
  { name: "Plants and factories", img: "industrial", text: "Heavy-duty cleaning chemicals, scale removers and workwear care." }
];

const ENQUIRY_TYPES = ["Product supply", "Distribution or export", "Third-party manufacturing", "Something else"];
