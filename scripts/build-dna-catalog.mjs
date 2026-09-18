/**
 * Picks semantically matching images from the shared product library
 * and copies them into public/products and public/categories.
 * Does not modify the library.
 */
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  pick,
  pickMany,
  absolutePath,
} from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PRODUCTS_DIR = join(ROOT, "public", "products");
const CATEGORIES_DIR = join(ROOT, "public", "categories");

mkdirSync(PRODUCTS_DIR, { recursive: true });
mkdirSync(CATEGORIES_DIR, { recursive: true });

const CONCEPTS = [
  { slug: "highland-linen-duvet", query: "linen bedding set", styles: ["editorial", "lifestyle", "neutral"] },
  { slug: "hearth-knit-throw", query: "knit throw blanket", styles: ["lifestyle", "editorial", "neutral"] },
  { slug: "porchlight-linen-cushion", query: "linen cushion", styles: ["lifestyle", "editorial", "neutral"] },
  { slug: "mill-creek-woven-rug", query: "woven area rug", styles: ["lifestyle", "neutral", "modern"] },
  { slug: "cedar-lane-side-table", query: "wooden side table", styles: ["lifestyle", "editorial", "modern"] },
  { slug: "river-stone-dinner-plates", query: "stoneware dinner plate", styles: ["editorial", "lifestyle", "studio"] },
  { slug: "grove-cutting-board", query: "wooden cutting board", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "morning-stovetop-kettle", query: "tea kettle", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "homestead-ceramic-mug", query: "ceramic mug", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "cellar-wine-glass", query: "wine glass", styles: ["editorial", "premium", "studio"] },
  { slug: "gathering-serving-bowl", query: "serving bowl", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "burr-coffee-mill", query: "coffee grinder", styles: ["lifestyle", "studio", "modern"] },
  { slug: "afternoon-picnic-blanket", query: "picnic blanket", styles: ["lifestyle", "outdoor", "editorial"] },
  { slug: "shade-garden-hammock", query: "hammock", styles: ["lifestyle", "outdoor", "editorial"] },
  { slug: "copper-watering-can", query: "watering can", styles: ["lifestyle", "outdoor", "studio"] },
  { slug: "songbird-patio-feeder", query: "bird feeder", styles: ["lifestyle", "outdoor", "studio"] },
  { slug: "patio-garden-tool-set", query: "garden tools", styles: ["lifestyle", "outdoor", "studio"] },
  { slug: "overnight-canvas-weekender", query: "canvas weekender bag", styles: ["lifestyle", "editorial", "neutral"] },
  { slug: "commuter-daypack", query: "daypack", styles: ["lifestyle", "modern", "neutral"] },
  { slug: "travel-document-sleeve", query: "passport holder", styles: ["studio", "editorial", "premium"] },
  { slug: "leather-luggage-tag", query: "luggage tag", styles: ["studio", "editorial", "premium"] },
  { slug: "rolling-carry-suitcase", query: "rolling suitcase", styles: ["lifestyle", "studio", "modern"] },
  { slug: "linen-hardcover-journal", query: "hardcover notebook", styles: ["editorial", "studio", "premium"] },
  { slug: "brass-fountain-pen", query: "fountain pen", styles: ["editorial", "studio", "premium"] },
  { slug: "oak-laptop-stand", query: "laptop stand", styles: ["studio", "modern", "minimal"] },
  { slug: "weekly-desk-planner", query: "weekly planner", styles: ["editorial", "studio", "lifestyle"] },
  { slug: "ceramic-pen-cup", query: "pen holder", styles: ["studio", "editorial", "minimal"] },
  { slug: "everyday-cotton-tee", query: "cotton tshirt", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "merino-crew-sweater", query: "knit sweater", styles: ["lifestyle", "editorial", "neutral"] },
  { slug: "tailored-chino-trouser", query: "chino trousers", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "utility-overshirt", query: "casual overshirt", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "slim-leather-bifold", query: "leather wallet", styles: ["studio", "editorial", "premium"] },
  { slug: "polarized-everyday-sun", query: "sunglasses", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "burnished-leather-belt", query: "leather belt", styles: ["studio", "editorial", "lifestyle"] },
  { slug: "merino-wool-scarf", query: "wool scarf", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "field-wristwatch", query: "wristwatch", styles: ["editorial", "studio", "premium"] },
  { slug: "hotel-cotton-bath-towels", query: "bath towel", styles: ["lifestyle", "editorial", "neutral"] },
  { slug: "botanical-soap-trio", query: "soap bar", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "travel-grooming-kit", query: "grooming kit", styles: ["studio", "editorial", "lifestyle"] },
  { slug: "reed-home-diffuser", query: "reed diffuser", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "studio-yoga-mat", query: "yoga mat", styles: ["lifestyle", "studio", "modern"] },
  { slug: "recovery-foam-roller", query: "foam roller", styles: ["studio", "lifestyle", "modern"] },
  { slug: "cork-yoga-block", query: "yoga block", styles: ["studio", "lifestyle", "neutral"] },
  { slug: "insulated-sport-bottle", query: "sports bottle", styles: ["studio", "lifestyle", "modern"] },
  { slug: "porch-bluetooth-speaker", query: "bluetooth speaker", styles: ["lifestyle", "studio", "modern"] },
  { slug: "bedside-alarm-clock", query: "alarm clock", styles: ["studio", "lifestyle", "modern"] },
  { slug: "quiet-e-reader", query: "e-reader", styles: ["lifestyle", "studio", "editorial"] },
  { slug: "ceramic-table-lamp", query: "table lamp", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "arc-floor-lamp", query: "floor lamp", styles: ["lifestyle", "editorial", "modern"] },
  { slug: "stoneware-floor-vase", query: "ceramic vase", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "gallery-art-print", query: "wall art print", styles: ["editorial", "lifestyle", "studio"] },
  { slug: "round-wall-mirror", query: "wall mirror", styles: ["lifestyle", "editorial", "modern"] },
  { slug: "ceramic-planter", query: "plant pot", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "seagrass-storage-basket", query: "storage basket", styles: ["lifestyle", "editorial", "neutral"] },
  { slug: "canvas-storage-box", query: "storage box", styles: ["lifestyle", "studio", "neutral"] },
  { slug: "entryway-coat-hooks", query: "coat hooks", styles: ["lifestyle", "studio", "modern"] },
  { slug: "hostess-gift-box", query: "gift box", styles: ["editorial", "lifestyle", "studio"] },
  { slug: "beeswax-scented-candle", query: "scented candle", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "afternoon-tea-set", query: "tea set", styles: ["lifestyle", "editorial", "studio"] },
  { slug: "woven-entry-doormat", query: "doormat", styles: ["lifestyle", "studio", "neutral"] },
  { slug: "compact-rain-umbrella", query: "umbrella", styles: ["lifestyle", "studio", "editorial"] },
  { slug: "insulated-travel-tumbler", query: "travel tumbler", styles: ["lifestyle", "studio", "modern"] },
];

const CATEGORY_QUERIES = [
  { slug: "home", query: "linen bedding set", styles: ["lifestyle", "editorial"] },
  { slug: "kitchen-dining", query: "stoneware dinner plate", styles: ["lifestyle", "editorial"] },
  { slug: "outdoor-patio", query: "picnic blanket", styles: ["lifestyle", "outdoor"] },
  { slug: "travel", query: "canvas weekender bag", styles: ["lifestyle", "editorial"] },
  { slug: "workspace", query: "hardcover notebook", styles: ["editorial", "studio"] },
  { slug: "apparel", query: "knit sweater", styles: ["lifestyle", "editorial"] },
  { slug: "accessories", query: "leather wallet", styles: ["studio", "editorial"] },
  { slug: "personal-essentials", query: "bath towel", styles: ["lifestyle", "editorial"] },
  { slug: "fitness-wellness", query: "yoga mat", styles: ["lifestyle", "studio"] },
  { slug: "tech-gadgets", query: "alarm clock", styles: ["lifestyle", "studio"] },
  { slug: "lighting", query: "table lamp", styles: ["lifestyle", "editorial"] },
  { slug: "decor", query: "ceramic vase", styles: ["lifestyle", "editorial"] },
  { slug: "organization", query: "storage basket", styles: ["lifestyle", "editorial"] },
  { slug: "gifts", query: "gift box", styles: ["editorial", "lifestyle"] },
  { slug: "everyday-utility", query: "doormat", styles: ["lifestyle", "studio"] },
];

function pickBest(query, styles = [], avoid = [], seed = 17) {
  for (const style of [...styles, undefined]) {
    const asset = pick(query, { style, avoid, seed });
    if (asset) return asset;
  }
  return pick(query, { avoid, seed });
}

const usedIds = [];
const assignments = [];
const failures = [];

for (const [index, concept] of CONCEPTS.entries()) {
  const primary = pickBest(concept.query, concept.styles, usedIds, 40 + index);
  if (!primary) {
    failures.push(concept);
    continue;
  }
  usedIds.push(primary.id);

  const dest1 = join(PRODUCTS_DIR, `${concept.slug}-1.jpg`);
  copyFileSync(absolutePath(primary), dest1);

  let second = null;
  const extras = pickMany(concept.query, 2, {
    avoid: usedIds,
    seed: 140 + index,
  }).filter((a) => a.id !== primary.id);
  if (extras[0]) {
    second = extras[0];
    usedIds.push(second.id);
    copyFileSync(absolutePath(second), join(PRODUCTS_DIR, `${concept.slug}-2.jpg`));
  }

  assignments.push({
    slug: concept.slug,
    query: concept.query,
    primary: {
      id: primary.id,
      name: primary.name,
      productType: primary.productType,
      category: primary.category,
      path: primary.path,
      filename: primary.filename,
    },
    secondary: second
      ? {
          id: second.id,
          name: second.name,
          productType: second.productType,
          path: second.path,
        }
      : null,
    dest: [`/products/${concept.slug}-1.jpg`, second ? `/products/${concept.slug}-2.jpg` : null].filter(Boolean),
  });
}

const categoryAssignments = [];
for (const [index, cat] of CATEGORY_QUERIES.entries()) {
  const asset = pickBest(cat.query, cat.styles, [], 220 + index);
  if (!asset) continue;
  const dest = join(CATEGORIES_DIR, `${cat.slug}.jpg`);
  copyFileSync(absolutePath(asset), dest);
  categoryAssignments.push({
    slug: cat.slug,
    id: asset.id,
    name: asset.name,
    productType: asset.productType,
    dest: `/categories/${cat.slug}.jpg`,
  });
}

writeFileSync(
  join(ROOT, "data", "catalog-image-map.json"),
  JSON.stringify({ assignments, categoryAssignments, failures }, null, 2)
);

console.log(`Copied ${assignments.length} products, ${categoryAssignments.length} categories.`);
if (failures.length) {
  console.error("FAILED:", failures.map((f) => f.slug).join(", "));
  process.exit(1);
}

for (const a of assignments) {
  if (!existsSync(join(PRODUCTS_DIR, `${a.slug}-1.jpg`))) {
    console.error("Missing file", a.slug);
    process.exit(1);
  }
  console.log(`${a.slug.padEnd(32)} ${a.primary.productType.padEnd(22)} ${a.primary.filename}`);
}
