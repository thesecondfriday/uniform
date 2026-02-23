/** Core domain types for Uniform */

export interface Brand {
  slug: string;
  name: string;
  url: string;
  logo?: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  size: string;
  affiliateUrl: string;
  available: boolean;
}

export interface ProCon {
  text: string;
}

export interface Product {
  slug: string;
  name: string;
  brand: Brand;
  slotType: SlotType;
  price: number;
  currency: string;
  affiliateUrl: string;
  images: ProductImage[];
  variants: ProductVariant[];
  /** Uniform editorial content */
  overview: string;
  whyDefault: string;
  pros: ProCon[];
  cons: ProCon[];
  whoItsFor: string;
  whoItsNotFor: string;
  tradeoffs: string;
  replacementGuidance: string;
  fitNotes: string;
  isDefault: boolean;
  isAlternate: boolean;
  alternateReason?: 'budget' | 'climate';
  metaTitle: string;
  metaDescription: string;
}

export type SlotType = 'pant' | 'jacket' | 'knit' | 'tee' | 'shoe' | 'outer' | 'accessory';

export interface UniformSlot {
  slug: string;
  type: SlotType;
  name: string;
  description: string;
  rationale: string;
  defaultProduct: Product;
  alternateProduct?: Product;
  constraints: string;
}

export interface Uniform {
  name: string;
  description: string;
  philosophy: string;
  slots: UniformSlot[];
}
