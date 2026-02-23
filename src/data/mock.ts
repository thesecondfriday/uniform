/**
 * Mock data for local development without Sanity credentials.
 * This mirrors the exact shape of the Sanity CMS content model.
 */

import type { Product, UniformSlot, Uniform, Brand } from '../lib/types';

// ── Brands ─────────────────────────────────────────────────

const outlier: Brand = {
  slug: 'outlier',
  name: 'Outlier',
  url: 'https://outlier.nyc',
};

const reigning: Brand = {
  slug: 'reigning-champ',
  name: 'Reigning Champ',
  url: 'https://reigningchamp.com',
};

const lady: Brand = {
  slug: 'lady-white-co',
  name: 'Lady White Co.',
  url: 'https://ladywhiteco.com',
};

const commonProjects: Brand = {
  slug: 'common-projects',
  name: 'Common Projects',
  url: 'https://www.commonprojects.com',
};

const arcteryx: Brand = {
  slug: 'arcteryx',
  name: "Arc'teryx",
  url: 'https://arcteryx.com',
};

const drakes: Brand = {
  slug: 'drakes',
  name: 'Drake\'s',
  url: 'https://www.drakes.com',
};

// ── Products ───────────────────────────────────────────────

const futureworks: Product = {
  slug: 'outlier-futureworks',
  name: 'Futureworks',
  brand: outlier,
  slotType: 'pant',
  price: 198,
  currency: 'USD',
  affiliateUrl: 'https://outlier.nyc/products/futureworks',
  images: [
    { url: '/images/futureworks-1.jpg', alt: 'Outlier Futureworks front view', width: 800, height: 1000 },
    { url: '/images/futureworks-2.jpg', alt: 'Outlier Futureworks side view', width: 800, height: 1000 },
    { url: '/images/futureworks-3.jpg', alt: 'Outlier Futureworks fabric detail', width: 800, height: 1000 },
  ],
  variants: [
    { size: '29', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=29', available: true },
    { size: '30', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=30', available: true },
    { size: '31', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=31', available: true },
    { size: '32', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=32', available: true },
    { size: '33', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=33', available: true },
    { size: '34', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=34', available: true },
    { size: '36', affiliateUrl: 'https://outlier.nyc/products/futureworks?size=36', available: true },
  ],
  overview: 'The Futureworks are Outlier\'s most versatile pant. Cut in a clean, slim-straight silhouette from their proprietary F.Cloth — a lightweight, four-way stretch nylon canvas — they move between office and weekend without looking out of place in either. The fabric sheds water, dries fast, and resists wrinkles, making them the only pant most people need.',
  whyDefault: 'The Futureworks are the default pant because they require zero thought. They look like chinos, perform like technical pants, and age gracefully. The fabric is quiet enough for any context and durable enough for daily wear. No other pant covers this much range with this little compromise.',
  pros: [
    { text: 'Four-way stretch F.Cloth is comfortable all day' },
    { text: 'Clean silhouette reads as smart casual or dressed down' },
    { text: 'Water-resistant and quick-drying' },
    { text: 'Wrinkle-resistant — travels well' },
    { text: 'Outlier\'s quality control is excellent' },
  ],
  cons: [
    { text: 'Synthetic fabric may not appeal to natural-fiber purists' },
    { text: 'Limited color runs can make replacements hard to time' },
    { text: 'Price is high for pants that don\'t look technical' },
  ],
  whoItsFor: 'Anyone who wants one pant that works across contexts — commuting, travel, casual offices, weekends — without thinking about it.',
  whoItsNotFor: 'People who want heavy, structured trousers or who prefer natural fibers exclusively. Also not ideal if you need a true dress pant.',
  tradeoffs: 'You trade the drape and hand of wool or cotton for durability and performance. The Futureworks look good but don\'t feel like traditional tailoring. That\'s the point.',
  replacementGuidance: 'Futureworks last 2–3 years of heavy rotation. Replace when the fabric starts to pill or the knee bags out permanently. Outlier runs restocks periodically — check their site or sign up for notifications.',
  fitNotes: 'True to size. Slim-straight cut sits at the natural waist. If between sizes, size up. The stretch accommodates a range of builds.',
  isDefault: true,
  isAlternate: false,
  metaTitle: 'Outlier Futureworks — The Default Pant | Uniform',
  metaDescription: 'The Outlier Futureworks are the only pant you need. Lightweight, four-way stretch, wrinkle-resistant. Buy from Outlier.',
};

const midweight: Product = {
  slug: 'reigning-champ-midweight-terry-hoodie',
  name: 'Midweight Terry Hoodie',
  brand: reigning,
  slotType: 'knit',
  price: 150,
  currency: 'USD',
  affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie',
  images: [
    { url: '/images/rc-hoodie-1.jpg', alt: 'Reigning Champ Midweight Terry Hoodie front', width: 800, height: 1000 },
    { url: '/images/rc-hoodie-2.jpg', alt: 'Reigning Champ Midweight Terry Hoodie back', width: 800, height: 1000 },
  ],
  variants: [
    { size: 'S', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=s', available: true },
    { size: 'M', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=m', available: true },
    { size: 'L', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=l', available: true },
    { size: 'XL', affiliateUrl: 'https://reigningchamp.com/products/midweight-terry-hoodie?size=xl', available: true },
  ],
  overview: 'Reigning Champ\'s Midweight Terry Hoodie is the benchmark for what a hoodie should be. Cut from Canadian-milled cotton terry with a clean, athletic fit, it sits in the sweet spot between too heavy and too thin. No branding, no gimmicks — just a hoodie done right.',
  whyDefault: 'This is the default knit layer because it does the job without attracting attention. The weight is right for three seasons, the construction outlasts anything at this price, and it layers under a jacket without bulk. It\'s the hoodie you stop thinking about.',
  pros: [
    { text: 'Canadian-milled cotton terry — excellent hand feel' },
    { text: 'Midweight is wearable across three seasons' },
    { text: 'Minimal branding' },
    { text: 'Holds shape wash after wash' },
    { text: 'Clean athletic cut layers well' },
  ],
  cons: [
    { text: '100% cotton — won\'t dry quickly if soaked' },
    { text: 'Heather grey shows stains more than dark colors' },
    { text: 'Sizing runs slightly small — consider sizing up' },
  ],
  whoItsFor: 'Anyone who reaches for a hoodie 4+ days a week and wants one that holds up and looks clean.',
  whoItsNotFor: 'People who need a technical midlayer or who live in climates where a hoodie weight is rarely appropriate.',
  tradeoffs: 'Pure cotton means slower drying and more weight when wet versus synthetic fleece. But the feel, durability, and appearance are worth it for daily wear.',
  replacementGuidance: 'Expect 2–3 years of frequent wear. Replace when cuffs stretch permanently or the terry starts thinning. Reigning Champ produces this year-round — it\'s always available.',
  fitNotes: 'Slim athletic fit. If you prefer a relaxed look or plan to layer underneath, size up one.',
  isDefault: true,
  isAlternate: false,
  metaTitle: 'Reigning Champ Midweight Terry Hoodie — The Default Knit | Uniform',
  metaDescription: 'The Reigning Champ Midweight Terry Hoodie is the only knit layer you need. Canadian-milled cotton, minimal branding. Buy from Reigning Champ.',
};

const ladyWhiteTee: Product = {
  slug: 'lady-white-co-lite-jersey-tee',
  name: 'Lite Jersey T-Shirt',
  brand: lady,
  slotType: 'tee',
  price: 90,
  currency: 'USD',
  affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee',
  images: [
    { url: '/images/lwc-tee-1.jpg', alt: 'Lady White Co. Lite Jersey T-Shirt front', width: 800, height: 1000 },
    { url: '/images/lwc-tee-2.jpg', alt: 'Lady White Co. Lite Jersey T-Shirt detail', width: 800, height: 1000 },
  ],
  variants: [
    { size: 'S', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=s', available: true },
    { size: 'M', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=m', available: true },
    { size: 'L', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=l', available: true },
    { size: 'XL', affiliateUrl: 'https://ladywhiteco.com/products/lite-jersey-tee?size=xl', available: true },
  ],
  overview: 'The Lady White Co. Lite Jersey tee is a plain white t-shirt executed at the highest level. Made in Los Angeles from 2-pack cotton jersey, it has the weight and drape of a vintage tee without the transparency. The tubular knit means no side seams — it falls cleanly and ages beautifully.',
  whyDefault: 'The tee slot demands something that disappears. This tee sits flat under layers, holds its shape solo, and doesn\'t yellow or warp after washing. It\'s the foundation layer that everything else builds on.',
  pros: [
    { text: 'Made in LA from 2-pack cotton jersey' },
    { text: 'Tubular knit — no side seams' },
    { text: 'Opaque without being heavy' },
    { text: 'Ages gracefully — gets softer with each wash' },
    { text: 'Clean fit — not boxy, not slim' },
  ],
  cons: [
    { text: '$90 for a t-shirt requires conviction' },
    { text: 'Limited color options' },
    { text: 'White shows wear faster than dark colors' },
  ],
  whoItsFor: 'Anyone who has cycled through cheap tees and wants to stop replacing them. People who care about how a tee feels and drapes.',
  whoItsNotFor: 'People who buy tees in multi-packs and treat them as disposable. If you won\'t notice the difference, save the money.',
  tradeoffs: 'The price is real. You\'re paying for American manufacturing, quality cotton, and a cut that works. Whether that matters depends on how central the tee is to your daily wear.',
  replacementGuidance: 'With rotation, expect 18–24 months before the collar stretches or the fabric thins. Buy two up front if you wear a tee daily.',
  fitNotes: 'True to size with a modern straight cut. Not boxy, not slim. Works tucked or untucked.',
  isDefault: true,
  isAlternate: false,
  metaTitle: 'Lady White Co. Lite Jersey T-Shirt — The Default Tee | Uniform',
  metaDescription: 'The Lady White Co. Lite Jersey tee is the only t-shirt you need. Made in LA, tubular knit, no side seams. Buy from Lady White Co.',
};

const achilles: Product = {
  slug: 'common-projects-original-achilles-low',
  name: 'Original Achilles Low',
  brand: commonProjects,
  slotType: 'shoe',
  price: 450,
  currency: 'USD',
  affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low',
  images: [
    { url: '/images/cp-achilles-1.jpg', alt: 'Common Projects Original Achilles Low side view', width: 800, height: 1000 },
    { url: '/images/cp-achilles-2.jpg', alt: 'Common Projects Original Achilles Low top view', width: 800, height: 1000 },
  ],
  variants: [
    { size: '40', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=40', available: true },
    { size: '41', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=41', available: true },
    { size: '42', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=42', available: true },
    { size: '43', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=43', available: true },
    { size: '44', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=44', available: true },
    { size: '45', affiliateUrl: 'https://www.commonprojects.com/products/original-achilles-low?size=45', available: true },
  ],
  overview: 'The Common Projects Original Achilles Low is the definitive minimal leather sneaker. Made in Italy from Nappa leather with a Margom sole, its clean lines and gold serial number have made it a modern classic. It goes with everything because it defers to everything.',
  whyDefault: 'The shoe slot needs something that anchors the uniform without competing with it. The Achilles Low is the most quietly versatile shoe available — it works with the Futureworks, under a jacket, or with jeans. It looks better with age.',
  pros: [
    { text: 'Made in Italy — Nappa leather and Margom sole' },
    { text: 'Minimal design works across all contexts' },
    { text: 'Develops beautiful patina over time' },
    { text: 'Gold serial number is the only branding' },
    { text: 'Resoleable — extends lifespan significantly' },
  ],
  cons: [
    { text: '$450 is significant for sneakers' },
    { text: 'Break-in period is real — first two weeks are stiff' },
    { text: 'White leather shows scuffs (some consider this a feature)' },
    { text: 'Sizing runs large — most size down one full size' },
  ],
  whoItsFor: 'People who want one pair of sneakers that works everywhere and improves with wear. Those who value longevity and craft.',
  whoItsNotFor: 'Anyone who rotates sneakers frequently for variety, or who needs high-performance athletic shoes.',
  tradeoffs: 'The price is the main barrier. For the cost of 3-4 mid-range sneakers, you get one pair that lasts longer and looks better than all of them.',
  replacementGuidance: 'With rotation, 3-5 years before the sole needs replacement. Use shoe trees, clean regularly. When the sole wears down, have them resoled rather than replacing — the leather only gets better.',
  fitNotes: 'Runs one full size large. Size down from your usual. EU 42 fits a US 9, for example.',
  isDefault: true,
  isAlternate: false,
  metaTitle: 'Common Projects Original Achilles Low — The Default Shoe | Uniform',
  metaDescription: 'The Common Projects Achilles Low is the definitive minimal sneaker. Made in Italy, Nappa leather, Margom sole. Buy from Common Projects.',
};

const betaSv: Product = {
  slug: 'arcteryx-beta-sv-jacket',
  name: 'Beta SV Jacket',
  brand: arcteryx,
  slotType: 'outer',
  price: 700,
  currency: 'USD',
  affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket',
  images: [
    { url: '/images/beta-sv-1.jpg', alt: "Arc'teryx Beta SV Jacket front", width: 800, height: 1000 },
    { url: '/images/beta-sv-2.jpg', alt: "Arc'teryx Beta SV Jacket back", width: 800, height: 1000 },
  ],
  variants: [
    { size: 'S', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=s', available: true },
    { size: 'M', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=m', available: true },
    { size: 'L', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=l', available: true },
    { size: 'XL', affiliateUrl: 'https://arcteryx.com/products/beta-sv-jacket?size=xl', available: true },
  ],
  overview: 'The Arc\'teryx Beta SV is the outer layer that ends the conversation. GORE-TEX Pro, fully taped seams, helmet-compatible hood — it\'s built for severe weather but cut cleanly enough for daily wear. When it rains, you don\'t think. You grab this.',
  whyDefault: 'The outer layer slot exists for one reason: total weather protection without compromise. The Beta SV is the most reliable waterproof shell available. It layers over the hoodie without bulk and packs down when the weather clears.',
  pros: [
    { text: 'GORE-TEX Pro — the gold standard for waterproofing' },
    { text: 'Fully taped seams — no leak points' },
    { text: 'Clean urban silhouette despite technical specs' },
    { text: 'Layers easily over midweight knits' },
    { text: 'Arc\'teryx warranty is industry-leading' },
  ],
  cons: [
    { text: '$700 is a significant investment' },
    { text: 'Overkill for drizzle — this is a storm shell' },
    { text: 'GORE-TEX Pro is crinkly — not silent' },
    { text: 'Technical look may not suit formal contexts' },
  ],
  whoItsFor: 'Anyone who walks, commutes, or spends time outside in real weather and wants to stop thinking about rain.',
  whoItsNotFor: 'People in consistently mild or dry climates. If you rarely encounter serious rain, a lighter shell or no shell will do.',
  tradeoffs: 'You trade subtlety and silence for total protection. The Beta SV doesn\'t pretend to be a fashion piece — it\'s a tool that happens to look clean.',
  replacementGuidance: 'With proper care (wash with tech wash, reapply DWR annually), expect 5-10 years. Arc\'teryx will repair it. Replace only when the GORE-TEX membrane delaminates.',
  fitNotes: 'Regular fit with room for layering. True to size for most builds.',
  isDefault: true,
  isAlternate: false,
  metaTitle: "Arc'teryx Beta SV Jacket — The Default Outer Layer | Uniform",
  metaDescription: "The Arc'teryx Beta SV is the outer layer that ends the conversation. GORE-TEX Pro, fully taped seams. Buy from Arc'teryx.",
};

const drakesJacket: Product = {
  slug: 'drakes-tobacco-linen-jacket',
  name: 'Tobacco Linen Sport Coat',
  brand: drakes,
  slotType: 'jacket',
  price: 875,
  currency: 'USD',
  affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat',
  images: [
    { url: '/images/drakes-jacket-1.jpg', alt: 'Drake\'s Tobacco Linen Sport Coat front', width: 800, height: 1000 },
    { url: '/images/drakes-jacket-2.jpg', alt: 'Drake\'s Tobacco Linen Sport Coat detail', width: 800, height: 1000 },
  ],
  variants: [
    { size: '36', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=36', available: true },
    { size: '38', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=38', available: true },
    { size: '40', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=40', available: true },
    { size: '42', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=42', available: true },
    { size: '44', affiliateUrl: 'https://www.drakes.com/products/tobacco-linen-sport-coat?size=44', available: true },
  ],
  overview: 'The Drake\'s Tobacco Linen Sport Coat is the one jacket that bridges casual and dressed. Half-lined in a relaxed Neapolitan cut, the tobacco linen develops character with every wear. It goes over the tee, the hoodie, or nothing — and it never looks like you\'re trying.',
  whyDefault: 'The jacket slot needs something that elevates without formalizing. This sport coat does that. The tobacco color works with every neutral, the unstructured construction keeps it relaxed, and linen is forgiving in warm weather. It\'s the layer that makes the uniform feel intentional.',
  pros: [
    { text: 'Unstructured, half-lined — comfortable and relaxed' },
    { text: 'Tobacco linen is the most versatile jacket color' },
    { text: 'Neapolitan shoulder gives a natural, soft silhouette' },
    { text: 'Drake\'s construction and finishing are excellent' },
    { text: 'Gets better with wear — linen develops character' },
  ],
  cons: [
    { text: 'Linen wrinkles — by design, but not for everyone' },
    { text: '$875 is a serious commitment for one jacket' },
    { text: 'Not suitable for cold weather without layering underneath' },
    { text: 'Requires some understanding of sport coat fit' },
  ],
  whoItsFor: 'People who want one jacket that works across seasons and settings — dinners, casual offices, travel, weekends.',
  whoItsNotFor: 'Those who dislike wrinkled fabrics or need a true blazer for formal business contexts.',
  tradeoffs: 'Linen is seasonal in weight but year-round in style when layered. The wrinkles are a feature, not a bug — but you need to accept that.',
  replacementGuidance: 'A well-made linen jacket lasts years. Drake\'s produces this shape consistently. Replace if the lining tears or the shoulders lose structure — but that\'s 5+ years out with normal wear.',
  fitNotes: 'Size per chest measurement. The unstructured shoulder is forgiving. If between sizes, go up — it should drape, not pull.',
  isDefault: true,
  isAlternate: false,
  metaTitle: 'Drake\'s Tobacco Linen Sport Coat — The Default Jacket | Uniform',
  metaDescription: 'The Drake\'s Tobacco Linen Sport Coat is the jacket that bridges casual and dressed. Neapolitan cut, half-lined. Buy from Drake\'s.',
};

// ── Exports ────────────────────────────────────────────────

export const mockProducts: Product[] = [
  futureworks,
  midweight,
  ladyWhiteTee,
  achilles,
  betaSv,
  drakesJacket,
];

export const mockSlots: UniformSlot[] = [
  {
    slug: 'the-pant',
    type: 'pant',
    name: 'The Pant',
    description: 'The foundation. Every outfit starts here. The pant sets the register — casual, smart, in between — and everything else adjusts to it.',
    rationale: 'A single versatile pant eliminates the most common daily decision. The right pant works for commuting, working, and weekends without changing.',
    defaultProduct: futureworks,
    constraints: 'Must be wrinkle-resistant, stretch-capable, and suitable for business casual through weekend wear. No denim. No sweats.',
  },
  {
    slug: 'the-knit',
    type: 'knit',
    name: 'The Knit',
    description: 'The comfort layer. A midweight knit that works as outerwear in mild weather and as insulation under a jacket when it\'s cold.',
    rationale: 'One good hoodie replaces a drawer full of mediocre ones. The knit layer should be invisible — clean enough that nobody notices it, comfortable enough that you always reach for it.',
    defaultProduct: midweight,
    constraints: 'Must be midweight (not too heavy for indoor wear, not too light for outdoor). Minimal branding. Must layer under the jacket without bulk.',
  },
  {
    slug: 'the-tee',
    type: 'tee',
    name: 'The Tee',
    description: 'The base layer. Worn solo in warm weather, under everything else the rest of the year. This is the most frequently worn and replaced piece.',
    rationale: 'The tee is the highest-frequency item. Getting it right means never thinking about it. Getting it wrong means constant low-grade dissatisfaction.',
    defaultProduct: ladyWhiteTee,
    constraints: 'Must be opaque, well-cut, and durable enough for weekly washing. No graphics. No visible branding.',
  },
  {
    slug: 'the-shoe',
    type: 'shoe',
    name: 'The Shoe',
    description: 'The anchor. The shoe grounds the outfit and sets the tone. One minimal sneaker covers nearly every situation.',
    rationale: 'Shoes are the first thing people notice and the last thing you should think about. A single versatile shoe removes the daily decision while anchoring everything above it.',
    defaultProduct: achilles,
    constraints: 'Must be a low-profile leather sneaker. White or off-white. Minimal branding. Must pair with both the pant and casual alternatives.',
  },
  {
    slug: 'the-outer-layer',
    type: 'outer',
    name: 'The Outer Layer',
    description: 'The shield. A serious weather shell that earns its place by doing one thing perfectly: keeping you dry.',
    rationale: 'Weather is the only variable you can\'t plan around with clothing choices. The outer layer exists to neutralize it entirely.',
    defaultProduct: betaSv,
    constraints: 'Must be waterproof (not water-resistant). Must layer over the hoodie. Must not look aggressively technical.',
  },
  {
    slug: 'the-jacket',
    type: 'jacket',
    name: 'The Jacket',
    description: 'The elevator. An unstructured sport coat that takes the uniform from casual to smart without crossing into formal.',
    rationale: 'One good jacket covers dinners, casual offices, travel, and anything that needs a half step up. It should add structure without stiffness.',
    defaultProduct: drakesJacket,
    constraints: 'Must be unstructured or half-lined. Neutral color. Must work over both the tee and the hoodie. No suits.',
  },
];

export const mockUniform: Uniform = {
  name: 'The Uniform',
  description: 'One outfit. Every day. No decisions. The Uniform is a system of six essential pieces — each chosen for versatility, durability, and the ability to disappear into your day. Every piece works with every other piece. Nothing is seasonal. Nothing is trendy. This is what you wear.',
  philosophy: 'The best wardrobe is the one you don\'t think about. The Uniform exists to eliminate the daily question of what to wear by providing a single, complete answer. Each slot has one default product — chosen not because it\'s the best in isolation, but because it\'s the best in context. Together, they cover every situation from commuting to dinner without changing.',
  slots: mockSlots,
};
