import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = readdirSync(join(ROOT, "public", "products"));

function images(slug) {
  return files
    .filter((f) => f.startsWith(`${slug}-`) && f.endsWith(".jpg"))
    .sort()
    .map((f) => `/products/${f}`);
}

const records = [
  ["p01", "highland-linen-duvet", "Highland Linen Duvet Set", "Home", "home", "Washed linen duvet cover and shams in a warm natural tone, made for unfussy, comfortable bedrooms.", ["Washed linen blend", "Duvet cover with shams", "Breathable year-round weight", "Machine washable"], { Set: "Duvet cover + shams", Material: "Washed linen", Color: "Natural flax", Care: "Machine wash cold" }, 168, 148, 4.8, 214, 28, "Sale", true, true, false, "DNA-HM-001"],
  ["p02", "hearth-knit-throw", "Hearth Knit Throw", "Home", "home", "A substantial knit throw for the end of a sofa or the foot of the bed — warm, textured, and easy to live with.", ["Heavy knit texture", "Generous throw size", "Soft hand feel", "Folds neatly for storage"], { Size: "50 × 60 in", Material: "Acrylic knit", Color: "Warm oatmeal", Care: "Gentle cycle" }, 64, null, 4.7, 186, 42, null, true, true, false, "DNA-HM-002"],
  ["p03", "porchlight-linen-cushion", "Porchlight Linen Cushion", "Home", "home", "A linen cushion cover with a relaxed, lived-in drape. Mix it with other neutrals on a sofa or reading chair.", ["Linen cushion cover", "Hidden zipper closure", "Soft, matte texture", "Easy to layer"], { Size: "18 × 18 in", Material: "Linen", Color: "Warm sand", Insert: "Cover only" }, 32, null, 4.6, 97, 64, null, true, false, true, "DNA-HM-003"],
  ["p04", "mill-creek-woven-rug", "Mill Creek Woven Rug", "Home", "home", "A patterned woven rug that grounds a living room without overwhelming it. Low-profile weave for everyday traffic.", ["Woven pattern", "Low-profile pile", "Indoor use", "Pairs with timber and stone"], { Size: "5 × 7 ft", Material: "Woven fiber", Color: "Ivory / taupe", Style: "Patterned" }, 189, 169, 4.7, 142, 18, "Sale", true, false, false, "DNA-HM-004"],
  ["p05", "cedar-lane-side-table", "Cedar Lane Side Table", "Home", "home", "A compact wooden side table for a lamp, a book, or an evening glass. Simple joinery, honest grain.", ["Solid wood construction", "Compact footprint", "Protective finish", "Living room or bedside"], { Material: "Wood", Height: "22 in", Finish: "Natural", Use: "Indoor" }, 129, null, 4.8, 88, 16, null, true, false, false, "DNA-HM-005"],
  ["p06", "river-stone-dinner-plates", "River Stone Dinner Plates", "Kitchen & Dining", "kitchen-dining", "Stoneware dinner plates with a quiet, hand-finished look. Stackable pieces for everyday meals and weekend hosting.", ["Stoneware dinner plates", "Matte, food-safe glaze", "Microwave and dishwasher safe", "Sold as a set of 4"], { Pieces: "Set of 4", Material: "Stoneware", Color: "Warm stone", Care: "Dishwasher safe" }, 58, null, 4.8, 231, 40, null, true, true, false, "DNA-KD-001"],
  ["p07", "grove-cutting-board", "Grove Serving Board", "Kitchen & Dining", "kitchen-dining", "A wooden serving board for cheese, bread, or weeknight prep. Smooth grain with a generous work surface.", ["Hardwood serving surface", "Juice groove edge", "Food-safe oil finish", "Kitchen or table use"], { Material: "Hardwood", Size: "16 × 10 in", Finish: "Food-safe oil", Care: "Hand wash" }, 42, null, 4.7, 164, 36, null, true, false, false, "DNA-KD-002"],
  ["p08", "morning-stovetop-kettle", "Morning Stovetop Kettle", "Kitchen & Dining", "kitchen-dining", "A classic stovetop kettle for tea and pour-over mornings. Whistles when ready and sits comfortably on gas or electric.", ["Stovetop kettle", "Audible whistle", "Stay-cool handle", "Works on gas and electric"], { Capacity: "1.7 L", Material: "Stainless steel", Use: "Stovetop", Color: "Polished steel" }, 48, 39, 4.6, 198, 44, "Sale", true, true, false, "DNA-KD-003"],
  ["p09", "homestead-ceramic-mug", "Homestead Ceramic Mug", "Kitchen & Dining", "kitchen-dining", "A generously sized ceramic mug with a comfortable handle. Made for coffee, tea, and lingering at the table.", ["Ceramic mug", "Comfortable handle", "Everyday capacity", "Dishwasher safe"], { Capacity: "12 oz", Material: "Ceramic", Color: "Ivory", Care: "Dishwasher safe" }, 18, null, 4.8, 276, 90, null, true, true, false, "DNA-KD-004"],
  ["p10", "cellar-wine-glass", "Cellar Wine Glass", "Kitchen & Dining", "kitchen-dining", "A clear-stemmed wine glass with a balanced bowl. Simple enough for weeknights, refined enough for guests.", ["Clear stemmed glass", "Balanced bowl", "Dishwasher safe", "Sold individually"], { Material: "Glass", Capacity: "15 oz", Care: "Dishwasher safe", Color: "Clear" }, 16, null, 4.5, 121, 80, null, false, false, false, "DNA-KD-005"],
  ["p11", "gathering-serving-bowl", "Gathering Serving Bowl", "Kitchen & Dining", "kitchen-dining", "A generous serving bowl for salads, bread, or family-style sides. Quiet glaze, substantial weight.", ["Large serving bowl", "Stoneware body", "Everyday entertaining", "Dishwasher safe"], { Material: "Stoneware", Diameter: "11 in", Color: "Warm white", Care: "Dishwasher safe" }, 36, null, 4.7, 109, 32, null, false, false, true, "DNA-KD-006"],
  ["p12", "burr-coffee-mill", "Burr Coffee Mill", "Kitchen & Dining", "kitchen-dining", "A compact burr mill for consistent grounds from espresso to French press. A daily ritual piece for the counter.", ["Conical burr grinding", "Multiple grind settings", "Removable hopper", "Countertop footprint"], { Settings: "18 grind levels", Capacity: "8 oz beans", Power: "Electric", Color: "Matte black" }, 72, null, 4.6, 154, 24, null, true, false, false, "DNA-KD-007"],
  ["p13", "afternoon-picnic-blanket", "Afternoon Picnic Blanket", "Outdoor & Patio", "outdoor-patio", "A portable picnic blanket for lawns, porches, and park afternoons. Soft face with a water-resistant backing.", ["Water-resistant backing", "Folds into a carry strap", "Soft woven face", "Outdoor and indoor use"], { Size: "60 × 70 in", Material: "Woven textile", Backing: "Water-resistant", Color: "Warm plaid mix" }, 44, null, 4.7, 133, 38, null, true, false, true, "DNA-OD-001"],
  ["p14", "shade-garden-hammock", "Shade Garden Hammock", "Outdoor & Patio", "outdoor-patio", "A hammock for quiet hours on the patio or under a tree. Lightweight, packable, and easy to hang.", ["Portable hammock", "Included hanging straps", "Breathable fabric", "Packs into a stuff sack"], { Material: "Woven nylon", Capacity: "250 lb", Includes: "Straps + sack", Use: "Outdoor" }, 54, null, 4.6, 97, 22, null, false, false, false, "DNA-OD-002"],
  ["p15", "copper-watering-can", "Copper Watering Can", "Outdoor & Patio", "outdoor-patio", "A watering can with a long spout for indoor plants and patio pots. Balanced pour, handsome enough to leave out.", ["Long-spout pour", "Indoor and patio use", "Comfortable handle", "Decorative when not in use"], { Capacity: "1.5 L", Material: "Metal", Finish: "Copper tone", Use: "Plants" }, 34, null, 4.5, 76, 30, null, false, false, false, "DNA-OD-003"],
  ["p16", "songbird-patio-feeder", "Songbird Patio Feeder", "Outdoor & Patio", "outdoor-patio", "A simple bird feeder for a patio, garden, or kitchen window view. Fill, hang, and enjoy the morning traffic.", ["Hanging feeder", "Easy-fill opening", "Weather-ready finish", "Suitable for mixed seed"], { Material: "Wood / metal", Mount: "Hanging", Use: "Outdoor", Color: "Natural" }, 28, null, 4.6, 84, 26, null, false, false, false, "DNA-OD-004"],
  ["p17", "patio-garden-tool-set", "Patio Garden Tool Set", "Outdoor & Patio", "outdoor-patio", "A compact set of garden tools for pots, beds, and weekend planting. Practical pieces that earn their keep.", ["Multi-piece hand tool set", "Comfort grips", "For pots and beds", "Stores together"], { Pieces: "3-piece set", Material: "Steel + wood", Use: "Gardening", Care: "Wipe dry" }, 29, 24, 4.5, 112, 48, "Sale", false, false, false, "DNA-OD-005"],
  ["p18", "overnight-canvas-weekender", "Overnight Canvas Weekender", "Travel", "travel", "A canvas weekender with enough structure for a Friday-to-Sunday trip. Soft sides, sturdy handles, easy to stow.", ["Canvas weekender", "Dual carry handles", "Interior slip pocket", "Fits a weekend wardrobe"], { Material: "Canvas", Size: "Weekender", Color: "Khaki", Carry: "Handles + shoulder" }, 89, null, 4.8, 167, 28, null, true, true, false, "DNA-TR-001"],
  ["p19", "commuter-daypack", "Commuter Daypack", "Travel", "travel", "A clean daypack for work, errands, and short trips. Laptop sleeve, quiet exterior, comfortable straps.", ["Padded laptop sleeve", "Everyday carry size", "Adjustable straps", "Streamlined exterior"], { Material: "Nylon", Laptop: "Up to 15 in", Color: "Charcoal", Style: "Daypack" }, 74, null, 4.7, 149, 34, null, true, false, false, "DNA-TR-002"],
  ["p20", "travel-document-sleeve", "Travel Document Sleeve", "Travel", "travel", "A slim leather sleeve for passport, tickets, and cards. Keeps the essentials together at the gate.", ["Leather document sleeve", "Passport-sized", "Card slots", "Fits in a jacket or bag"], { Material: "Leather", Fits: "Passport + cards", Color: "Cognac", Style: "Slim" }, 38, null, 4.6, 91, 50, null, false, false, true, "DNA-TR-003"],
  ["p21", "leather-luggage-tag", "Leather Luggage Tag", "Travel", "travel", "A leather luggage tag with a clear ID window. Small, useful, and easy to spot on a carousel.", ["Leather luggage tag", "ID window", "Secure strap", "Fits most handles"], { Material: "Leather", Color: "Tan", Includes: "ID insert", Use: "Luggage" }, 16, null, 4.5, 64, 70, null, false, false, false, "DNA-TR-004"],
  ["p22", "rolling-carry-suitcase", "Heritage Travel Suitcase", "Travel", "travel", "A structured vintage-inspired suitcase for weekends and longer trips. Distinctive silhouette with a secure latch.", ["Hard-sided suitcase", "Latch closure", "Interior straps", "Carry handle"], { Material: "Structured case", Size: "Carry-on inspired", Color: "Warm brown", Style: "Vintage" }, 159, 139, 4.6, 73, 12, "Sale", false, false, true, "DNA-TR-005"],
  ["p23", "linen-hardcover-journal", "Linen Hardcover Journal", "Workspace", "workspace", "A hardcover journal with a linen wrap and lined pages. For lists, notes, and the kind of writing that stays on a desk.", ["Hardcover linen wrap", "Lined pages", "Ribbon marker", "Lies reasonably flat"], { Pages: "192 lined", Size: "A5", Cover: "Linen hardcover", Color: "Warm gray" }, 24, null, 4.8, 188, 60, null, true, true, false, "DNA-WS-001"],
  ["p24", "brass-fountain-pen", "Brass Fountain Pen", "Workspace", "workspace", "A fountain pen with a comfortable weight and a reliable nib. Meant for daily notes, not a display case.", ["Fountain pen", "Smooth steel nib", "Refillable converter", "Balanced barrel"], { Nib: "Medium steel", Finish: "Brass tone", Includes: "Converter + cartridge", Use: "Writing" }, 42, null, 4.7, 102, 28, null, false, false, false, "DNA-WS-002"],
  ["p25", "oak-laptop-stand", "Oak Laptop Stand", "Workspace", "workspace", "A raised laptop stand that improves posture and frees desk space. Stable, quiet, and easy to move.", ["Elevated laptop platform", "Ventilated design", "Stable base", "Fits most notebooks"], { Material: "Wood / aluminum", Fits: "Up to 16 in", Color: "Natural / silver", Use: "Desk" }, 49, null, 4.6, 134, 22, null, true, false, false, "DNA-WS-003"],
  ["p26", "weekly-desk-planner", "Weekly Desk Planner", "Workspace", "workspace", "An undated weekly planner for the desk or bag. Clear layout, room for notes, no unused months.", ["Undated weekly format", "Notes pages", "Lay-flat binding", "Compact desk size"], { Format: "Weekly undated", Size: "A5", Pages: "Paper", Color: "Ivory" }, 22, null, 4.5, 87, 55, null, false, false, true, "DNA-WS-004"],
  ["p27", "ceramic-pen-cup", "Ceramic Pen Cup", "Workspace", "workspace", "A ceramic cup for pens, scissors, and the odds that collect on a desk. Weighted, simple, useful.", ["Ceramic desk cup", "Weighted base", "Holds everyday tools", "Glazed interior"], { Material: "Ceramic", Color: "Stone", Diameter: "3.5 in", Use: "Desk" }, 18, null, 4.6, 71, 48, null, false, false, false, "DNA-WS-005"],
  ["p28", "everyday-cotton-tee", "Everyday Cotton Tee", "Apparel", "apparel", "A midweight cotton tee with a clean crew neck. Cut to wear on its own or under an overshirt.", ["Midweight cotton", "Crew neck", "Regular fit", "Pre-washed hand"], { Material: "Cotton", Fit: "Regular", Color: "Warm white", Care: "Machine wash" }, 28, null, 4.6, 203, 70, null, true, false, false, "DNA-AP-001"],
  ["p29", "merino-crew-sweater", "Merino Crew Sweater", "Apparel", "apparel", "A fine-knit crew sweater for cool mornings and indoor evenings. Soft, breathable, and easy to layer.", ["Fine knit crew", "Soft hand feel", "Ribbed cuffs and hem", "Layering weight"], { Material: "Knit wool blend", Fit: "Regular", Color: "Oatmeal", Care: "Hand wash" }, 78, 64, 4.8, 156, 26, "Sale", true, true, false, "DNA-AP-002"],
  ["p30", "tailored-chino-trouser", "Tailored Chino Trouser", "Apparel", "apparel", "Straight-leg chinos with a clean drape. Desk to dinner without looking overdressed.", ["Straight-leg chino", "Belt loops", "Front and back pockets", "Easy everyday drape"], { Material: "Cotton twill", Fit: "Straight", Color: "Khaki", Care: "Machine wash" }, 68, null, 4.5, 119, 34, null, false, false, false, "DNA-AP-003"],
  ["p31", "utility-overshirt", "Utility Overshirt", "Apparel", "apparel", "A light overshirt with chest pockets and a relaxed shoulder. The extra layer you reach for most days.", ["Chest utility pockets", "Button front", "Relaxed shoulder", "Light layering weight"], { Material: "Cotton blend", Fit: "Relaxed", Color: "Olive taupe", Care: "Machine wash" }, 72, null, 4.7, 94, 22, null, false, false, true, "DNA-AP-004"],
  ["p32", "slim-leather-bifold", "Slim Leather Bifold", "Accessories", "accessories", "A slim bifold in smooth leather. Card slots, a bill compartment, and a profile that sits well in a pocket.", ["Slim bifold profile", "Card slots + bill pocket", "Smooth leather", "Everyday carry size"], { Material: "Leather", Slots: "8 card + bill", Color: "Brown", Style: "Bifold" }, 48, null, 4.7, 211, 40, null, true, true, false, "DNA-AC-001"],
  ["p33", "polarized-everyday-sun", "Polarized Everyday Suns", "Accessories", "accessories", "A classic frame with polarized lenses for driving, walking, and bright afternoons. Includes a protective case.", ["Polarized lenses", "UV protection", "Lightweight frame", "Hard case included"], { Lens: "Polarized", Frame: "Metal", Color: "Tortoise / gold", Includes: "Case" }, 36, 29, 4.5, 128, 55, "Sale", false, false, false, "DNA-AC-002"],
  ["p34", "burnished-leather-belt", "Burnished Leather Belt", "Accessories", "accessories", "A leather belt with a burnished finish and a simple buckle. Cut for trousers, not a costume.", ["Full-grain look leather", "Simple metal buckle", "Adjustable holes", "Dress or casual"], { Material: "Leather", Width: "1.25 in", Color: "Cognac", Buckle: "Brushed metal" }, 42, null, 4.6, 88, 36, null, false, false, false, "DNA-AC-003"],
  ["p35", "merino-wool-scarf", "Merino Wool Scarf", "Accessories", "accessories", "A lightweight wool scarf for cool evenings and travel days. Soft, breathable, and long enough to wrap once.", ["Lightweight wool", "Fringe finish", "Year-round layering", "Packs flat"], { Material: "Wool blend", Size: "70 × 12 in", Color: "Camel", Care: "Hand wash" }, 38, null, 4.7, 79, 28, null, false, false, true, "DNA-AC-004"],
  ["p36", "field-wristwatch", "Field Wristwatch", "Accessories", "accessories", "A clean field watch with a leather strap and an easy-to-read dial. Practical, not flashy.", ["Analog field dial", "Leather strap", "Readable numerals", "Everyday wear"], { Case: "40 mm", Strap: "Leather", Style: "Field", Color: "Tan / cream" }, 96, null, 4.6, 67, 18, null, true, false, true, "DNA-AC-005"],
  ["p37", "hotel-cotton-bath-towels", "Hotel Cotton Bath Towels", "Personal Essentials", "personal-essentials", "A cotton bath towel set with a dense, absorbent pile. Neutral color that belongs in a calm bathroom.", ["Cotton terry pile", "Bath + hand towels", "Quick-drying weave", "Machine washable"], { Material: "Cotton", Pieces: "Bath + hand set", Color: "Warm white", Weight: "Hotel terry" }, 64, 54, 4.8, 248, 46, "Sale", true, true, false, "DNA-PE-001"],
  ["p38", "botanical-soap-trio", "Botanical Soap Trio", "Personal Essentials", "personal-essentials", "A trio of botanical soap bars for the sink or shower. Clean scent, simple wrapping, easy to gift.", ["Three soap bars", "Botanical scent", "Everyday use", "Gift-ready wrap"], { Pieces: "3 bars", Scent: "Botanical", Use: "Hands / body", Wrap: "Paper" }, 22, null, 4.6, 93, 60, null, false, false, false, "DNA-PE-002"],
  ["p39", "travel-grooming-kit", "Travel Grooming Kit", "Personal Essentials", "personal-essentials", "A compact grooming kit for weekends and work trips. The essentials, organized, without extra bulk.", ["Travel grooming set", "Compact case", "Daily essentials", "Fits in a weekender"], { Includes: "Grooming tools", Case: "Zip pouch", Use: "Travel", Color: "Neutral" }, 34, null, 4.5, 81, 32, null, false, false, true, "DNA-PE-003"],
  ["p40", "reed-home-diffuser", "Reed Home Diffuser", "Personal Essentials", "personal-essentials", "A reed diffuser with a quiet, lasting scent for entryways, baths, and living rooms. No flame, no fuss.", ["Reed diffuser", "Lasting home scent", "Decorative vessel", "Flame-free"], { Volume: "4 oz", Includes: "Reeds + vessel", Scent: "Warm woods", Use: "Indoor" }, 32, null, 4.6, 117, 40, null, true, false, false, "DNA-PE-004"],
  ["p41", "studio-yoga-mat", "Studio Yoga Mat", "Fitness & Wellness", "fitness-wellness", "A cushioned yoga mat with a reliable grip for home practice. Rolls tight and includes a carry strap.", ["Cushioned surface", "Non-slip texture", "Carry strap included", "Home studio use"], { Thickness: "6 mm", Size: "72 × 24 in", Material: "TPE", Color: "Warm clay" }, 38, null, 4.7, 274, 50, null, true, true, false, "DNA-FW-001"],
  ["p42", "recovery-foam-roller", "Recovery Foam Roller", "Fitness & Wellness", "fitness-wellness", "A firm foam roller for after-walk tightness and desk-day shoulders. Simple, dense, and built to last.", ["High-density foam", "Full-length roll", "Smooth surface", "Home recovery use"], { Length: "18 in", Diameter: "6 in", Material: "EVA foam", Color: "Charcoal" }, 24, null, 4.6, 166, 44, null, false, false, false, "DNA-FW-002"],
  ["p43", "cork-yoga-block", "Cork Yoga Block", "Fitness & Wellness", "fitness-wellness", "A cork yoga block for supported stretches and stable alignment. Natural feel, solid weight.", ["Natural cork", "Beveled edges", "Supportive density", "Studio or home"], { Material: "Cork", Size: "9 × 6 × 4 in", Color: "Natural cork", Use: "Yoga" }, 18, null, 4.7, 72, 38, null, false, false, true, "DNA-FW-003"],
  ["p44", "insulated-sport-bottle", "Insulated Sport Bottle", "Fitness & Wellness", "fitness-wellness", "A double-wall bottle that keeps water cold through a walk, a class, or an afternoon outside.", ["Double-wall insulation", "Leak-resistant lid", "Everyday carry size", "Fits most cup holders"], { Capacity: "24 oz", Material: "Stainless steel", Color: "Brushed metal", Lid: "Sport lid" }, 28, null, 4.6, 141, 52, null, false, false, false, "DNA-FW-004"],
  ["p45", "porch-bluetooth-speaker", "Porch Bluetooth Speaker", "Tech & Everyday Gadgets", "tech-gadgets", "A compact speaker with warm, room-filling sound for the kitchen, porch, or desk. Simple pairing, all-day battery.", ["Wireless Bluetooth", "Portable size", "Built-in microphone", "Indoor and porch use"], { Connectivity: "Bluetooth", Battery: "Up to 12 hrs", Color: "Graphite", Use: "Portable" }, 54, 44, 4.7, 193, 30, "Sale", true, true, false, "DNA-TG-001"],
  ["p46", "bedside-alarm-clock", "Bedside Alarm Clock", "Tech & Everyday Gadgets", "tech-gadgets", "A readable bedside clock with a dimmable display. Quiet, simple, and easy to live with at night.", ["Dimmable display", "Alarm with snooze", "Bedside footprint", "Easy-read numerals"], { Display: "LED", Power: "Plug-in", Color: "White", Use: "Bedroom" }, 32, null, 4.5, 108, 36, null, false, false, false, "DNA-TG-002"],
  ["p47", "quiet-e-reader", "Quiet E-Reader", "Tech & Everyday Gadgets", "tech-gadgets", "A glare-free e-reader for evenings on the porch or travel days. Light in the hand, easy on the eyes.", ["E-ink display", "Adjustable front light", "Weeks of battery", "Holds a full library"], { Display: "E-ink", Storage: "8 GB", Color: "Graphite", Use: "Reading" }, 119, null, 4.8, 86, 20, null, false, false, true, "DNA-TG-003"],
  ["p48", "ceramic-table-lamp", "Ceramic Table Lamp", "Lighting", "lighting", "A ceramic table lamp with a fabric shade. Warm light for a side table, desk, or guest room.", ["Ceramic base", "Fabric drum shade", "Warm ambient light", "Inline switch"], { Height: "18 in", Base: "Ceramic", Shade: "Linen-look fabric", Bulb: "E26, not included" }, 79, null, 4.7, 124, 18, null, true, false, false, "DNA-LT-001"],
  ["p49", "arc-floor-lamp", "Arc Floor Lamp", "Lighting", "lighting", "A standing floor lamp that arcs over a reading chair or sofa. Quiet silhouette, practical light.", ["Standing floor lamp", "Adjustable shade", "Weighted base", "Living room scale"], { Height: "60 in", Finish: "Warm metal", Shade: "Fabric", Use: "Floor" }, 149, 129, 4.6, 69, 10, "Sale", true, false, true, "DNA-LT-002"],
  ["p50", "stoneware-floor-vase", "Stoneware Floor Vase", "Decor", "decor", "A ceramic vase with a sculptural profile. Works with branches, dried stems, or empty as a quiet object.", ["Ceramic vase", "Sculptural form", "Indoor use", "Stable weighted base"], { Material: "Ceramic", Height: "12 in", Color: "Stone glaze", Use: "Table or shelf" }, 46, null, 4.7, 101, 24, null, true, false, false, "DNA-DC-001"],
  ["p51", "gallery-art-print", "Gallery Art Print", "Decor", "decor", "An unframed art print for a hallway, office, or living room. Editorial composition, ready for your own frame.", ["Archival paper print", "Unframed", "Editorial composition", "Standard frame sizes"], { Size: "18 × 24 in", Medium: "Paper print", Frame: "Not included", Color: "Warm neutrals" }, 42, null, 4.5, 77, 30, null, false, false, false, "DNA-DC-002"],
  ["p52", "round-wall-mirror", "Round Wall Mirror", "Decor", "decor", "A round wall mirror that brightens an entry or bath. Clean metal rim, easy to hang.", ["Round wall mirror", "Slim metal rim", "Hanging hardware", "Entry or bath scale"], { Diameter: "24 in", Frame: "Metal", Color: "Warm brass tone", Mount: "Wall" }, 89, null, 4.8, 92, 14, null, true, false, false, "DNA-DC-003"],
  ["p53", "ceramic-planter", "Ceramic Planter", "Decor", "decor", "A ceramic planter for herbs, trailing plants, or a single statement stem. Drainage-ready and handsome empty.", ["Ceramic planter", "Indoor plant use", "Glazed finish", "Pairs with saucer"], { Material: "Ceramic", Diameter: "6 in", Color: "Warm white", Use: "Indoor plants" }, 26, null, 4.6, 115, 42, null, false, false, false, "DNA-DC-004"],
  ["p54", "seagrass-storage-basket", "Seagrass Storage Basket", "Organization", "organization", "A woven storage basket for throws, towels, or entry clutter. Natural texture, practical size.", ["Woven seagrass", "Open storage", "Handles for carrying", "Living room or bath"], { Material: "Seagrass", Size: "Medium", Color: "Natural", Use: "Storage" }, 36, null, 4.7, 148, 34, null, true, true, false, "DNA-OG-001"],
  ["p55", "canvas-storage-box", "Canvas Storage Box", "Organization", "organization", "A lidded storage box for shelves, closets, and under-bench space. Keeps the visual noise down.", ["Lidded box", "Shelf-friendly size", "Canvas exterior", "Collapsible when empty"], { Material: "Canvas / board", Size: "13 × 13 × 10 in", Color: "Warm gray", Use: "Closet / shelf" }, 28, null, 4.5, 83, 40, null, false, false, false, "DNA-OG-002"],
  ["p56", "entryway-coat-hooks", "Entryway Coat Hooks", "Organization", "organization", "A row of wall hooks for coats, bags, and keys. Solid, simple hardware for the door you use most.", ["Wall-mounted hooks", "Multiple hanging points", "Indoor use", "Hardware included"], { Material: "Metal / wood", Hooks: "Multi-hook rail", Color: "Warm metal", Mount: "Wall" }, 32, null, 4.6, 96, 28, null, false, false, false, "DNA-OG-003"],
  ["p57", "hostess-gift-box", "Hostess Gift Box", "Gifts", "gifts", "A ready-to-give gift box with a refined wrap. Thoughtful for dinners, housewarmings, and thank-yous.", ["Gift-ready presentation", "Curated contents", "Ribbon wrap", "Easy to send"], { Style: "Gift box", Occasion: "Host / thank you", Wrap: "Included", Color: "Warm neutrals" }, 42, null, 4.7, 74, 20, null, true, false, true, "DNA-GF-001"],
  ["p58", "beeswax-scented-candle", "Beeswax Scented Candle", "Gifts", "gifts", "A scented candle in a simple vessel. Warm, understated fragrance for evening rooms.", ["Scented candle", "Cotton wick", "Reusable vessel", "Even burn"], { Burn: "Approx. 40 hrs", Vessel: "Glass", Scent: "Warm amber", Use: "Indoor" }, 26, null, 4.8, 189, 48, null, true, true, false, "DNA-GF-002"],
  ["p59", "afternoon-tea-set", "Afternoon Tea Gift Set", "Gifts", "gifts", "A tea gift set for slow afternoons. Loose-leaf tea presented for gifting or keeping on the pantry shelf.", ["Tea gift presentation", "Loose-leaf tea", "Ready to give", "Pantry-friendly tins"], { Contents: "Tea gift set", Type: "Loose-leaf", Occasion: "Gift", Use: "Brewing" }, 34, null, 4.6, 68, 26, null, false, false, true, "DNA-GF-003"],
  ["p60", "woven-entry-doormat", "Woven Entry Doormat", "Everyday Utility", "everyday-utility", "A woven doormat that catches grit at the door. Low profile, natural look, easy to shake out.", ["Woven outdoor mat", "Low-profile weave", "Indoor / covered entry", "Shake or vacuum clean"], { Size: "18 × 30 in", Material: "Coir / fiber", Color: "Natural", Use: "Entry" }, 24, null, 4.5, 132, 40, null, false, false, false, "DNA-UT-001"],
  ["p61", "compact-rain-umbrella", "Compact Rain Umbrella", "Everyday Utility", "everyday-utility", "A compact umbrella that lives in a bag or the car. Wind-aware canopy, comfortable handle, no extra drama.", ["Compact fold", "Wind-resistant canopy", "Comfort grip", "Auto open"], { Size: "Compact", Canopy: "42 in", Color: "Charcoal", Carry: "Wrist strap" }, 22, null, 4.4, 99, 50, null, false, false, false, "DNA-UT-002"],
  ["p62", "insulated-travel-tumbler", "Insulated Travel Tumbler", "Everyday Utility", "everyday-utility", "A travel tumbler that keeps coffee hot and water cold. Fits a cup holder and a morning commute.", ["Double-wall insulation", "Slide lid", "Cup-holder friendly", "Everyday commute size"], { Capacity: "16 oz", Material: "Stainless steel", Color: "Matte stone", Lid: "Slide lid" }, 28, 22, 4.7, 176, 58, "Sale", true, false, false, "DNA-UT-003"],
];

const products = records.map((r) => {
  const [id, slug, name, category, categorySlug, description, features, specifications, price, salePrice, rating, reviews, stock, badge, featured, bestseller, newArrival, sku] = r;
  const imgs = images(slug);
  if (!imgs.length) throw new Error(`No images for ${slug}`);
  return { id, slug, name, category, categorySlug, images: imgs, description, features, specifications, price, salePrice, rating, reviews, stock, badge, featured, bestseller, newArrival, sku };
});

const body = `import { Product } from "@/types";

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.features.some((f) => f.toLowerCase().includes(q))
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
`;

writeFileSync(join(ROOT, "data", "products.ts"), body.replace(/: null/g, ": undefined").replace(/"badge": undefined,\n      /g, ""));
console.log("wrote", products.length, "products");
for (const p of products) console.log(p.slug, p.images.join(", "));
