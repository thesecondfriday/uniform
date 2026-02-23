/**
 * Sanity CMS client configuration.
 * In production, this fetches from Sanity's CDN.
 * In development without credentials, falls back to mock data.
 */

import type { Product, UniformSlot, Uniform, Brand } from './types';

const SANITY_PROJECT_ID = import.meta.env.SANITY_PROJECT_ID;
const SANITY_DATASET = import.meta.env.SANITY_DATASET || 'production';
const SANITY_API_VERSION = import.meta.env.SANITY_API_VERSION || '2024-01-01';

const useMock = !SANITY_PROJECT_ID;

/**
 * Fetches from Sanity GROQ API.
 * Falls through to mock data when no project ID is configured.
 */
async function sanityFetch<T>(query: string, params?: Record<string, unknown>): Promise<T> {
  if (useMock) {
    throw new Error('No Sanity project configured — use mock data functions instead');
  }

  const url = new URL(`https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`);
  url.searchParams.set('query', query);
  if (params) {
    url.searchParams.set('$params', JSON.stringify(params));
  }

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Sanity fetch failed: ${res.status}`);
  const json = await res.json();
  return json.result as T;
}

/** GROQ queries */
const QUERIES = {
  allProducts: `*[_type == "product"]{
    "slug": slug.current,
    name,
    "brand": brand->{slug, name, url, logo},
    slotType,
    price,
    currency,
    affiliateUrl,
    images[]{url, alt, width, height},
    variants[]{size, affiliateUrl, available},
    overview,
    whyDefault,
    pros[]{text},
    cons[]{text},
    whoItsFor,
    whoItsNotFor,
    tradeoffs,
    replacementGuidance,
    fitNotes,
    isDefault,
    isAlternate,
    alternateReason,
    metaTitle,
    metaDescription
  }`,

  productBySlug: `*[_type == "product" && slug.current == $slug][0]{
    "slug": slug.current,
    name,
    "brand": brand->{slug, name, url, logo},
    slotType,
    price,
    currency,
    affiliateUrl,
    images[]{url, alt, width, height},
    variants[]{size, affiliateUrl, available},
    overview,
    whyDefault,
    pros[]{text},
    cons[]{text},
    whoItsFor,
    whoItsNotFor,
    tradeoffs,
    replacementGuidance,
    fitNotes,
    isDefault,
    isAlternate,
    alternateReason,
    metaTitle,
    metaDescription
  }`,

  uniform: `*[_type == "uniform"][0]{
    name,
    description,
    philosophy,
    "slots": slots[]->{
      "slug": slug.current,
      type,
      name,
      description,
      rationale,
      "defaultProduct": defaultProduct->{
        "slug": slug.current,
        name,
        "brand": brand->{slug, name, url},
        price,
        currency,
        affiliateUrl,
        images[0]{url, alt, width, height}
      },
      "alternateProduct": alternateProduct->{
        "slug": slug.current,
        name,
        "brand": brand->{slug, name, url},
        price,
        currency,
        affiliateUrl,
        images[0]{url, alt, width, height}
      },
      constraints
    }
  }`,

  allSlots: `*[_type == "uniformSlot"]{
    "slug": slug.current,
    type,
    name,
    description,
    rationale,
    constraints,
    "defaultProduct": defaultProduct->{
      "slug": slug.current,
      name,
      "brand": brand->{slug, name, url},
      price,
      currency,
      affiliateUrl,
      images[]{url, alt, width, height}
    },
    "alternateProduct": alternateProduct->{
      "slug": slug.current,
      name,
      "brand": brand->{slug, name, url},
      price,
      currency,
      affiliateUrl,
      images[]{url, alt, width, height}
    }
  }`,

  slotBySlug: `*[_type == "uniformSlot" && slug.current == $slug][0]{
    "slug": slug.current,
    type,
    name,
    description,
    rationale,
    constraints,
    "defaultProduct": defaultProduct->{
      "slug": slug.current,
      name,
      "brand": brand->{slug, name, url},
      slotType,
      price,
      currency,
      affiliateUrl,
      images[]{url, alt, width, height},
      variants[]{size, affiliateUrl, available},
      overview,
      pros[]{text},
      cons[]{text},
      fitNotes,
      isDefault,
      metaTitle,
      metaDescription
    },
    "alternateProduct": alternateProduct->{
      "slug": slug.current,
      name,
      "brand": brand->{slug, name, url},
      slotType,
      price,
      currency,
      affiliateUrl,
      images[]{url, alt, width, height},
      variants[]{size, affiliateUrl, available},
      overview,
      pros[]{text},
      cons[]{text},
      fitNotes,
      isAlternate,
      alternateReason,
      metaTitle,
      metaDescription
    }
  }`,
};

// ── Public API ──────────────────────────────────────────────

export async function getAllProducts(): Promise<Product[]> {
  if (useMock) {
    const { mockProducts } = await import('../data/mock');
    return mockProducts;
  }
  return sanityFetch<Product[]>(QUERIES.allProducts);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (useMock) {
    const { mockProducts } = await import('../data/mock');
    return mockProducts.find((p) => p.slug === slug) ?? null;
  }
  return sanityFetch<Product | null>(QUERIES.productBySlug, { slug });
}

export async function getUniform(): Promise<Uniform> {
  if (useMock) {
    const { mockUniform } = await import('../data/mock');
    return mockUniform;
  }
  return sanityFetch<Uniform>(QUERIES.uniform);
}

export async function getAllSlots(): Promise<UniformSlot[]> {
  if (useMock) {
    const { mockSlots } = await import('../data/mock');
    return mockSlots;
  }
  return sanityFetch<UniformSlot[]>(QUERIES.allSlots);
}

export async function getSlotBySlug(slug: string): Promise<UniformSlot | null> {
  if (useMock) {
    const { mockSlots } = await import('../data/mock');
    return mockSlots.find((s) => s.slug === slug) ?? null;
  }
  return sanityFetch<UniformSlot | null>(QUERIES.slotBySlug, { slug });
}
