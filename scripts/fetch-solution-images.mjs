#!/usr/bin/env node
// One-shot download of the preview images used on the old idempiere.org/solutions
// page into src/assets/solutions, where src/data/solutions.ts imports them.
//
// Each entry maps the file name used here to the original upload on the old
// site (the full-size original, not a WordPress crop: astro:assets resizes it).
// The mapping was made by matching each card's title on the old page to the
// entries in solutions.ts. Already-downloaded files are skipped; pass --force
// to download again.
//
//   node scripts/fetch-solution-images.mjs [--force]

import { mkdir, writeFile, access } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/assets/solutions');
const BASE = 'https://idempiere.org/wp-content/uploads/';

const IMAGES = {
  // Logilite
  'subscription-billing': '2025/09/Subscription-Management.png',
  'medical-billing': '2025/09/Medical-Billing1.jpg',
  'grocery-wholesaler': '2025/09/GroceryTiny.jpg',
  'b2b-ecommerce': '2025/09/A-modern-B2B-e-comme-1.png',
  'picking-packaging': '2025/09/Packaging-Algorithm.jpg',
  'ecommerce-integrations': '2025/09/e-Commerce-Integration-1.jpg',
  'manufacturing-digitization': '2025/09/LL10.jpg',
  'real-estate': '2025/09/Real-Estate-Broker1-1.jpg',
  // S-Piere
  'healthcare-erp': '2025/10/healthcare.png',
  'process-manufacturing': '2025/10/manufacturingprocess.png',
  'molding-manufacturing': '2025/10/moldingmnfgusingidempiere.png',
  'retail-distribution': '2025/10/Spiere-RetailDistribution.png',
  '3cx-bridge': '2025/10/iDempiere3CX.png',
  'analytics-hub': '2025/10/Spiere-DataAnalytics.png',
  // dev&Co
  'rebar-erp': '2025/09/devcutandbend.jpeg',
  'omnichannel-retail': '2025/09/devretail.jpeg',
  'logistics-dashboard': '2025/09/devlog.jpeg',
  // TGI
  'claims-management': '2025/10/claims.jpg',
  'french-accounting': '2025/10/FrenchAccounting-e1761912809831.png',
  'multi-currency-projects': '2025/10/TGILocalization.jpg',
  // BX Service
  'beverage-dealers': '2025/09/JBTour.png',
  'industrial-packaging': '2025/09/packaging.jpeg',
  // Quality Systems and Solutions
  'trademark-patents': '2025/10/TrademarkCopyright.jpg',
  'publishing-orders': '2025/10/PublisherHouse.jpg',
  // Zuellig Industrial
  'importer-procurement': '2025/09/ZiLife.png',
  'ecommerce-platform-th': '2025/09/ZiTech.png',
};

const force = process.argv.includes('--force');
await mkdir(OUT, { recursive: true });

let failed = 0;
for (const [name, path] of Object.entries(IMAGES)) {
  const ext = extname(path).replace('.jpeg', '.jpg');
  const file = join(OUT, name + ext);
  if (!force) {
    try {
      await access(file);
      console.log(`skip  ${name}${ext}`);
      continue;
    } catch {}
  }
  const res = await fetch(BASE + path);
  if (!res.ok) {
    console.error(`FAIL  ${name}: ${res.status} ${BASE + path}`);
    failed++;
    continue;
  }
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log(`ok    ${name}${ext}`);
}

if (failed) process.exit(1);
