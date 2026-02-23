/**
 * SEO utilities for structured data and meta tags.
 */

import type { Product } from './types';

export interface MetaTags {
  title: string;
  description: string;
  canonical: string;
  ogType?: string;
  ogImage?: string;
}

export function buildMetaTags(overrides: Partial<MetaTags> & { title: string; description: string; canonical: string }): MetaTags {
  return {
    ogType: 'website',
    ...overrides,
  };
}

/**
 * Generates JSON-LD Product structured data.
 */
export function productJsonLd(product: Product, canonicalUrl: string): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.overview,
    image: product.images.map((img) => img.url),
    brand: {
      '@type': 'Brand',
      name: product.brand.name,
    },
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      priceCurrency: product.currency || 'USD',
      price: product.price,
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: product.brand.name,
      },
    },
  };
  return JSON.stringify(data);
}

/**
 * Generates JSON-LD BreadcrumbList structured data.
 */
export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return JSON.stringify(data);
}
