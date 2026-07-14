/**
 * Fetches Unsplash imagery for GDC ECOM LLC new products, categories, and lifestyle.
 * Usage: UNSPLASH_ACCESS_KEY=xxxx node scripts/fetch-gdc-images.mjs
 * Key is loaded from .env.local if present. Never commit the key.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function loadEnvLocal() {
  if (process.env.UNSPLASH_ACCESS_KEY) return;
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^UNSPLASH_ACCESS_KEY=(.+)$/);
    if (match) process.env.UNSPLASH_ACCESS_KEY = match[1].trim();
  }
}

loadEnvLocal();
const ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || process.argv[2];
if (!ACCESS_KEY) {
  console.error("Missing Unsplash access key.");
  process.exit(1);
}

const MAX_API_CALLS = 48;
let apiCalls = 0;

/** New ~40% products + hero/lifestyle + new category images */
const PRODUCT_QUERIES = {
  "wireless-charger-stand": "wireless phone charger stand minimal",
  "matte-phone-stand": "aluminum phone stand desk minimal",
  "ceramic-dinner-plates": "stoneware dinner plates ceramic set",
  "oak-cutlery-set": "oak wood cutlery flatware set",
  "portable-blender": "portable smoothie blender cup",
  "linen-duvet-cover": "linen bedding duvet cover bedroom",
  "stoneware-planter": "ceramic plant pot minimal white",
  "ceramic-mug-set": "speckled ceramic coffee mug",
  "bamboo-bath-mat": "bamboo bath mat bathroom",
  "silk-pillowcase-set": "silk pillowcase ivory bedding",
  "brass-desk-organizer": "brass desk tray organizer minimal",
  "cashmere-scarf": "cashmere scarf camel fashion",
  "silicone-baby-bibs": "silicone baby bib neutral",
  "hiking-daypack": "hiking backpack daypack outdoor",
};

const CATEGORY_QUERIES = {
  kitchen: "modern minimal kitchen interior",
  home: "modern living room minimal interior",
  office: "minimal home office desk workspace",
  fashion: "fashion accessories flat lay minimal",
  baby: "baby nursery products minimal",
  sports: "fitness yoga lifestyle outdoor",
  pet: "dog pet supplies cozy home",
  health: "wellness spa aromatherapy minimal",
};

const LIFESTYLE = [
  { file: "hero/hero-1.jpg", query: "minimal modern living room lifestyle photography bright", width: 2000 },
  { file: "banners/featured.jpg", query: "modern home lifestyle interior large window natural light", width: 1800 },
  { file: "banners/about.jpg", query: "calm minimal apartment interior lifestyle", width: 1600 },
];

const usedPhotoIds = new Set();
const usedHashes = new Set();

async function searchPhotos(query, { orientation = "squarish", perPage = 8 } = {}) {
  if (apiCalls >= MAX_API_CALLS) throw new Error(`API budget (${MAX_API_CALLS}) reached`);
  apiCalls++;
  const url =
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}` +
    `&per_page=${perPage}&orientation=${orientation}&content_filter=high`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${ACCESS_KEY}`, "Accept-Version": "v1" },
  });
  const remaining = res.headers.get("x-ratelimit-remaining");
  if (!res.ok) throw new Error(`Unsplash API ${res.status}: ${(await res.text()).slice(0, 160)}`);
  const data = await res.json();
  return { results: data.results || [], remaining };
}

async function downloadImage(photo, width) {
  const url = `${photo.urls.raw}&fm=jpg&q=85&w=${width}&fit=crop`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`CDN HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("file too small");
  return buf;
}

async function saveTarget(file, photo, width) {
  const buf = await downloadImage(photo, width);
  const hash = crypto.createHash("sha256").update(buf).digest("hex");
  if (usedHashes.has(hash)) return false;
  const dest = path.join(PUBLIC, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  usedPhotoIds.add(photo.id);
  usedHashes.add(hash);
  return true;
}

function pickUnused(results) {
  return results.filter((p) => !usedPhotoIds.has(p.id));
}

async function saveFromResults(file, results, width) {
  const candidates = pickUnused(results);
  let i = 0;
  while (i < candidates.length) {
    try {
      if (await saveTarget(file, candidates[i], width)) return true;
    } catch (err) {
      console.warn(`  retry ${file}: ${err.message}`);
    }
    i++;
  }
  return false;
}

async function main() {
  let success = 0;
  let failed = 0;
  console.log(`GDC ECOM Unsplash fetch — budget ${MAX_API_CALLS}\n`);

  for (const [slug, query] of Object.entries(PRODUCT_QUERIES)) {
    try {
      const { results, remaining } = await searchPhotos(query, { orientation: "squarish", perPage: 8 });
      for (const n of [1, 2]) {
        const file = `products/${slug}-${n}.jpg`;
        if (await saveFromResults(file, results, 900)) {
          success++;
          console.log(`✓ ${file} ← "${query}" (left: ${remaining})`);
        } else {
          failed++;
          console.error(`✗ ${file}`);
        }
      }
    } catch (err) {
      console.error(`✗ product ${slug}: ${err.message}`);
      if (err.message.includes("budget")) break;
      failed += 2;
    }
  }

  for (const [slug, query] of Object.entries(CATEGORY_QUERIES)) {
    try {
      const { results, remaining } = await searchPhotos(query, { orientation: "portrait", perPage: 6 });
      const file = `categories/${slug}.jpg`;
      if (await saveFromResults(file, results, 1000)) {
        success++;
        console.log(`✓ ${file} ← "${query}" (left: ${remaining})`);
      } else failed++;
    } catch (err) {
      console.error(`✗ category ${slug}: ${err.message}`);
      if (err.message.includes("budget")) break;
      failed++;
    }
  }

  for (const t of LIFESTYLE) {
    try {
      const { results, remaining } = await searchPhotos(t.query, { orientation: "landscape", perPage: 6 });
      if (await saveFromResults(t.file, results, t.width)) {
        success++;
        console.log(`✓ ${t.file} ← "${t.query}" (left: ${remaining})`);
      } else failed++;
    } catch (err) {
      console.error(`✗ ${t.file}: ${err.message}`);
      if (err.message.includes("budget")) break;
      failed++;
    }
  }

  console.log(
    `\nDone: ${success} saved, ${failed} failed, ${usedPhotoIds.size} unique photos, ${apiCalls} API calls.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
