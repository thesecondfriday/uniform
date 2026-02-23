#!/usr/bin/env node

/**
 * Impact Feed Ingestion Script
 *
 * Fetches product data from Impact's API (prices, variants, affiliate URLs)
 * and writes it to a local JSON file that Astro can consume at build time.
 *
 * Impact feed data:
 * - Supplies price, variants, URLs
 * - NEVER overwrites editorial copy or content structure
 * - Editorial always wins
 *
 * Usage:
 *   IMPACT_ACCOUNT_SID=xxx IMPACT_AUTH_TOKEN=xxx node scripts/ingest-impact-feed.mjs
 *
 * The output is written to src/data/impact-feed.json
 */

import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = join(__dirname, '..', 'src', 'data', 'impact-feed.json');

const IMPACT_ACCOUNT_SID = process.env.IMPACT_ACCOUNT_SID;
const IMPACT_AUTH_TOKEN = process.env.IMPACT_AUTH_TOKEN;
const IMPACT_CAMPAIGN_ID = process.env.IMPACT_CAMPAIGN_ID;

/**
 * Fetches the product catalog from Impact's API.
 * Docs: https://integrations.impact.com/impact-brand/reference/catalog-items
 */
async function fetchImpactCatalog() {
  if (!IMPACT_ACCOUNT_SID || !IMPACT_AUTH_TOKEN) {
    console.log('No Impact credentials found. Generating sample feed data.');
    return generateSampleData();
  }

  const baseUrl = `https://api.impact.com/Mediapartners/${IMPACT_ACCOUNT_SID}`;
  const catalogUrl = `${baseUrl}/Catalogs/Items`;

  const params = new URLSearchParams({
    PageSize: '100',
  });
  if (IMPACT_CAMPAIGN_ID) {
    params.set('CampaignId', IMPACT_CAMPAIGN_ID);
  }

  const auth = Buffer.from(`${IMPACT_ACCOUNT_SID}:${IMPACT_AUTH_TOKEN}`).toString('base64');

  try {
    const response = await fetch(`${catalogUrl}?${params}`, {
      headers: {
        Authorization: `Basic ${auth}`,
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Impact API returned ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return transformImpactData(data);
  } catch (error) {
    console.error('Failed to fetch from Impact API:', error.message);
    console.log('Falling back to sample data.');
    return generateSampleData();
  }
}

/**
 * Transforms raw Impact API response into our normalized format.
 * Only extracts commerce-relevant fields — never editorial.
 */
function transformImpactData(rawData) {
  const items = rawData.Items || rawData.items || [];

  return items.map((item) => ({
    impactId: item.CatalogItemId || item.Id,
    name: item.Name,
    brand: item.Manufacturer || item.Brand,
    price: parseFloat(item.CurrentPrice || item.OriginalPrice || '0'),
    currency: item.Currency || 'USD',
    affiliateUrl: item.TrackingLink || item.Url,
    imageUrl: item.ImageUrl,
    variants: extractVariants(item),
    lastUpdated: new Date().toISOString(),
  }));
}

/**
 * Extracts size variants from Impact item data.
 * Impact doesn't have a standard variant model, so this is
 * adapter code that will vary by advertiser.
 */
function extractVariants(item) {
  // Impact catalog items may include size info in Labels or custom fields
  const sizes = item.Labels?.filter((l) => l.Type === 'Size') || [];

  if (sizes.length === 0) {
    // No variant data — return single variant with the main URL
    return [
      {
        size: 'One Size',
        affiliateUrl: item.TrackingLink || item.Url,
        available: true,
      },
    ];
  }

  return sizes.map((size) => ({
    size: size.Value,
    affiliateUrl: size.TrackingLink || item.TrackingLink || item.Url,
    available: true,
  }));
}

/**
 * Generates sample feed data for development without API credentials.
 */
function generateSampleData() {
  return [
    {
      impactId: 'imp-futureworks',
      name: 'Futureworks',
      brand: 'Outlier',
      price: 198,
      currency: 'USD',
      affiliateUrl: 'https://outlier.nyc/products/futureworks',
      imageUrl: '/images/futureworks-1.jpg',
      variants: [
        { size: '29', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=29', available: true },
        { size: '30', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=30', available: true },
        { size: '31', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=31', available: true },
        { size: '32', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=32', available: true },
        { size: '33', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=33', available: true },
        { size: '34', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=34', available: true },
        { size: '36', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=36', available: true },
      ],
      lastUpdated: new Date().toISOString(),
    },
    {
      impactId: 'imp-rc-hoodie',
      name: 'Midweight Terry Hoodie',
      brand: 'Reigning Champ',
      price: 150,
      currency: 'USD',
      affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie',
      imageUrl: '/images/rc-hoodie-1.jpg',
      variants: [
        { size: 'S', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=s', available: true },
        { size: 'M', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=m', available: true },
        { size: 'L', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=l', available: true },
        { size: 'XL', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=xl', available: true },
      ],
      lastUpdated: new Date().toISOString(),
    },
    {
      impactId: 'imp-lwc-tee',
      name: 'Lite Jersey T-Shirt',
      brand: 'Lady White Co.',
      price: 90,
      currency: 'USD',
      affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee',
      imageUrl: '/images/lwc-tee-1.jpg',
      variants: [
        { size: 'S', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=s', available: true },
        { size: 'M', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=m', available: true },
        { size: 'L', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=l', available: true },
        { size: 'XL', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=xl', available: true },
      ],
      lastUpdated: new Date().toISOString(),
    },
    {
      impactId: 'imp-cp-achilles',
      name: 'Original Achilles Low',
      brand: 'Common Projects',
      price: 450,
      currency: 'USD',
      affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low',
      imageUrl: '/images/cp-achilles-1.jpg',
      variants: [
        { size: '40', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=40', available: true },
        { size: '41', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=41', available: true },
        { size: '42', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=42', available: true },
        { size: '43', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=43', available: true },
        { size: '44', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=44', available: true },
        { size: '45', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=45', available: true },
      ],
      lastUpdated: new Date().toISOString(),
    },
    {
      impactId: 'imp-beta-sv',
      name: 'Beta SV Jacket',
      brand: "Arc'teryx",
      price: 700,
      currency: 'USD',
      affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket',
      imageUrl: '/images/beta-sv-1.jpg',
      variants: [
        { size: 'S', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=s', available: true },
        { size: 'M', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=m', available: true },
        { size: 'L', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=l', available: true },
        { size: 'XL', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=xl', available: true },
      ],
      lastUpdated: new Date().toISOString(),
    },
    {
      impactId: 'imp-drakes-jacket',
      name: 'Tobacco Linen Sport Coat',
      brand: "Drake's",
      price: 875,
      currency: 'USD',
      affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat',
      imageUrl: '/images/drakes-jacket-1.jpg',
      variants: [
        { size: '36', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=36', available: true },
        { size: '38', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=38', available: true },
        { size: '40', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=40', available: true },
        { size: '42', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=42', available: true },
        { size: '44', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=44', available: true },
      ],
      lastUpdated: new Date().toISOString(),
    },
  ];
}

// ── Main ──────────────────────────────────────────────────

async function main() {
  console.log('Ingesting Impact product feed...');

  const feedData = await fetchImpactCatalog();

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JSON.stringify(feedData, null, 2));

  console.log(`Written ${feedData.length} products to ${OUTPUT_PATH}`);
  console.log('Feed ingestion complete.');
  console.log('');
  console.log('Note: This updates commerce data (prices, URLs, variants) only.');
  console.log('Editorial content in Sanity is never overwritten by feed data.');
}

main().catch((err) => {
  console.error('Feed ingestion failed:', err);
  process.exit(1);
});
