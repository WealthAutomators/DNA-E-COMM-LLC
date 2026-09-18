import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const files = [
  { dest: "public/hero/hero-1.jpg", id: "1618221195710-dd6b41faaea6", w: 2400 },
  { dest: "public/banners/lifestyle-home.jpg", id: "1600210492486-724fe5c67fb0", w: 1800 },
  { dest: "public/banners/lifestyle-kitchen.jpg", id: "1556912173-46c336c7fd55", w: 1800 },
  { dest: "public/banners/editorial-kitchen.jpg", id: "1600566753190-17f0baa2a6c3", w: 1800 },
  { dest: "public/banners/home-living.jpg", id: "1631679706909-1844bbd07221", w: 1800 },
  { dest: "public/banners/seasonal.jpg", id: "1600585154340-be6161a56a0c", w: 1800 },
  { dest: "public/banners/about.jpg", id: "1600607687939-ce8a6c25118c", w: 1800 },
  { dest: "public/banners/featured.jpg", id: "1616486338812-3dadae4b4ace", w: 1800 },
  { dest: "public/banners/promo.jpg", id: "1600585154526-990dced4db0d", w: 1800 },
];

async function download(id, w) {
  const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
  const res = await fetch(url, { headers: { "User-Agent": "DNA-ECOMM-storefront/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 20000) throw new Error(`too small ${url} ${buf.length}`);
  return buf;
}

for (const file of files) {
  mkdirSync(join(ROOT, dirname(file.dest)), { recursive: true });
  const buf = await download(file.id, file.w);
  writeFileSync(join(ROOT, file.dest), buf);
  console.log(file.dest, buf.length);
}
