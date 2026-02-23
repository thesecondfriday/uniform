/**
 * Affiliate link utilities.
 * All outbound commerce links pass through Impact tracking.
 */

/**
 * Builds an affiliate URL for a product.
 * In production this would include Impact tracking params.
 */
export function buildAffiliateUrl(baseUrl: string, params?: Record<string, string>): string {
  const url = new URL(baseUrl);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

/**
 * Builds a size-specific affiliate URL.
 * When the brand supports deep-linking to a specific size,
 * the variant URL is used directly. Otherwise, falls back to the generic PDP.
 */
export function buildSizeUrl(variantUrl: string | undefined, fallbackUrl: string): string {
  return variantUrl || fallbackUrl;
}

/**
 * Formats a price for display.
 */
export function formatPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
