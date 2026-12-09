// lib/productSeo.ts
// Product tags (20 per product): product-name tags (incl. for sale / buy / price) plus Commercial-intent keywords and product Q&A (8+ per product).
// Allocation rule: Transactional + Commercial Semrush keywords -> product tags and product Q&A.
// Every fact in an answer comes from the product's own data (price, specs) or from site policy
// (12-month warranty, free freight over $500, 10% crypto/PayID discount, Mittagong NSW dispatch). Nothing is invented.
// Tag keyword pools below are all taken from the Semrush AU export (25 Sep 2026); volumes are in comments.

import { SHOP } from '@/src/config/site';
import { C_TAG_POOL } from './productTagPool';
import PRODUCT_KEYWORDS from '@/src/config/product-keywords.json';

interface Curated { h1: string; title: string; meta: string; faqs: { question: string; answer: string; href: string; label: string }[]; }
interface KwEntry { primary: { keyword: string; source: string }; secondary: { keyword: string; source: string }[]; faq: { keyword: string; source: string }[]; curated?: Curated; }
const PK = PRODUCT_KEYWORDS as unknown as Record<string, KwEntry>;
/** The product's own primary keyword from src/config/product-keywords.json (bank keyword when one names the model, otherwise the product name). */
export function productPrimary(p: { slug: string; name: string }): string {
  const e = PK[p.slug]?.primary;
  if (!e) return shortName(p.name);
  return e.source === 'bank' ? e.keyword.replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\b(Rtr|Ss|Sr|Mxr|Etm|Ktm)\b/g, (m) => m.toUpperCase()).replace(/\bSurron\b/, 'Sur-Ron') : e.keyword;
}

/** H1 for products with a hand-checked keyword map; other products use their name. */
export function productH1(p: { slug: string; name: string }): string {
  return PK[p.slug]?.curated?.h1 ?? p.name;
}

export interface ProductFaq { question: string; answer: string; href?: string; label?: string; }
export interface ProductTag { label: string; href?: string; }

interface P {
  slug: string; name: string; brand: string; category: string; price: number; compareAtPrice?: number;
  specs?: Record<string, string>; shortDescription?: string; description?: string;
  // Set on products supplied by Ampd Bros (see src/config/products-ampd.ts): their own warranty, shipping and legality wording is used.
  source?: string; warranty?: string; shipping?: string; legalNote?: string;
}

export type ProductKind = 'pit' | 'balance' | 'offroad' | 'motocross' | 'kids' | 'ebike' | 'emoto' | 'moped' | 'battery' | 'charger' | 'part' | 'fattyre' | 'cruiser' | 'mini' | 'helmet';

export function productKind(p: P): ProductKind {
  if (p.category === 'helmets') return 'helmet';
  if (p.category === 'pit-bikes') return 'pit';
  if (p.category === 'balance-bikes') return 'balance';
  if (p.source === 'old-site' && p.category === 'kids-ebikes') return 'kids';
  if (p.source === 'old-site' && p.category === 'fat-tyre-ebikes') return 'fattyre';
  if (/razor|ktm-|husqvarna|oset|edba-moto|torrot|x160|evo-racing|lil-rippa|rfn-warrior(?!-pro)/.test(p.slug)) return 'kids';
  if (/^(chubbie|riptide)/.test(p.slug)) return 'cruiser';
  if (/mini/.test(p.slug) && /^ace-/.test(p.slug)) return 'mini';
  if (/^(ace-|the-original-stubbie|stubbie|taipan)/.test(p.slug)) return 'fattyre';
  if (/^rtr-/.test(p.slug)) return 'ebike';
  if (/super73/.test(p.slug)) return 'emoto';
  if (/niu|soco/.test(p.slug)) return 'moped';
  if (p.category === 'motocross') return 'motocross';
  if (p.category === 'accessories') return /battery|pack/.test(p.slug) ? 'battery' : 'charger';
  if (p.category === 'parts-upgrades') return 'part';
  return 'offroad';
}

// ---- Keyword pools (Semrush AU). T = Transactional label, C = Commercial label, * = no label (10-49/mo, inferred) ----
const GENERIC_EBIKE_T = ['electric bikes for sale', 'e-bikes for sale', 'electric bike price', 'buy electric bike australia']; // Transactional: 1,600 / 320 / 480 / 90
const POOL: Record<ProductKind, string[]> = {
  helmet: [],
  pit: ['electric pit bike', 'electric pit bikes', 'e pit bike', 'fast electric pit bike', 'electric pitbike'],
  balance: ['electric balance bike australia'],
  fattyre: [
    'electric fat bike', // C 720
    'best fat tyre electric bike australia', // C 320
    'fat bike australia', // C 210
    'electric fat tyre bike', // C 210
    'fat tyre electric bike australia', // C 140
    'fat tyre ebike australia', // C 140
    'fat bikes australia', // C 110
    'fat tyre bikes australia', // C 110
    'electric fat bike australia', // C 90
    'fat tyre e bikes australia', // C 90
    ...GENERIC_EBIKE_T,
    'electric bike australia', // C 1,900
    'e bike australia', // C 1,900
    'e bike off road', // C 320
    'off road ebikes', // C 320
    'best ebike australia', // C 720
  ],
  cruiser: [
    'e bike cruiser', // C 390
    'cruiser electric bicycle', // C 110
    'ebikes cruiser', // C 110
    'electric cruiser bike australia', // C 90
    'cruiser e-bike', // C 90
    'e-bike cruiser', // C 90
    'cruiser ebikes', // C 90
    'cruiser electric bikes', // C 90
    'cruiser e bikes australia', // C 70
    'beach cruiser for sale', // T 50
    ...GENERIC_EBIKE_T,
    'electric bike australia', // C 1,900
    'electric fat bike', // C 720
    'step through electric bike australia', // C 70
  ],
  mini: [
    'mini e bike', // C 1,000
    'electric mini bike', // C 590
    'mini electric bike', // C 590
    'mini ebike', // C 590
    'mini e bikes', // C 210
    'mini ebikes', // C 140
    'electric mini bikes', // C 110
    ...GENERIC_EBIKE_T,
    'electric bike australia', // C 1,900
    'e bike australia', // C 1,900
    'electric fat bike', // C 720
    'fat tyre electric bike australia', // C 140
  ],
  offroad: [
    'electric dirt bike', // C 6,600
    'electric dirt bike australia', // C 1,300
    'electric dirt bikes for sale', // T 110
    'electric dirt bike for sale', // T 170
    'buy electric dirt bike', // T 40
    'electric dirt bike for adults', // C 320
    'off road electric bike', // C 210
    'electric off road bike', // C 590
    'electric trail bike', // C 260
    'e dirt bike', // C 1,000
    'electric dirtbike', // C 1,000
    'electric dirt bike motorcycle', // C 1,300
    'best electric dirt bike australia', // C 110
    'fast electric dirt bike', // C 90
    'electric enduro dirt bike', // * 30
    'electric motorbike', // C 6,600
  ],
  motocross: [
    'electric motocross bike', // C 720
    'electric motocross motorcycle', // C 880
    'e motocross bike', // C 260
    'electric mx bike', // C 90
    'electric motocross dirt bikes', // C 50
    'electric dirt bike', // C 6,600
    'electric dirt bikes for sale', // T 110
    'electric dirt bike for sale', // T 170
    'electric dirt bike australia', // C 1,300
    'buy electric dirt bike', // T 40
    'fast electric dirt bike', // C 90
    'best electric dirt bike', // C 170
    'electric motorbike', // C 6,600
    'electric motorcycle', // C 1,900
    'electric motorcycle australia', // C 1,900
    'electric motocross bike for sale', // * 20
  ],
  kids: [
    'kids electric bike', // C 4,400
    'childs electric motorcycle', // C 2,400
    'kids electric dirt bike', // C 590
    'childrens electric dirt bike', // C 1,300
    'kids electric motorbike', // C 1,300
    'childrens electric motorbike', // C 1,300
    'children electric bike', // C 1,000
    'electric dirt bike for kids', // C 320
    'electric motorbike kids', // C 590
    'electric bike kids', // C 590
    'kids ebike', // C 650
    'youth electric dirt bike', // C 40
    'youth electric bike', // C 70
    'childrens electric bikes', // I 480
    'kids dirt bike for sale', // * 20
    'buy kids dirt bike', // * 30
  ],
  ebike: [
    'rtr ebike', // C 880
    'rtr e bike', // C 1,600
    'rtr electric bike', // C 320
    'rtr bike', // C 320
    'electric bikes for sale', // T 1,600
    'e-bikes for sale', // T 320
    'electric bike price', // T 480
    'buy electric bike australia', // T 90
    'electric bike australia', // C 1,900
    'e bike australia', // C 1,900
    'best ebike australia', // C 720
    'best electric bike australia', // C 1,300
    'road legal electric bike', // C 110
    'street legal electric bike', // C 170
    'electric bike', // C 27,100
    'e bike', // C 22,200
  ],
  emoto: [
    'electric bike australia', // C 1,900
    'electric bikes for sale', // T 1,600
    'electric bike price', // T 480
    'buy electric bike australia', // T 90
    'electric trail bike', // C 260
    'off road electric bikes', // C 480
    'e bike off road', // C 320
    'electric off road bike', // C 590
    'electric dirt bike', // C 6,600
    'electric motorbike', // C 6,600
    'electric motorbike australia', // C 1,300
    'electric bike', // C 27,100
    'e bike', // C 22,200
    'electric bikes australia', // C 1,900
    'fat tyre electric bike australia', // C 140
    'best electric bike australia', // C 1,300
  ],
  moped: [
    'electric moped australia', // C 1,000
    'electric mopeds australia', // C 110
    'electric motorcycle moped', // C 1,000
    'electric moped bike', // C 390
    'moped prices', // T 70
    'electric motorbike', // C 6,600
    'electric motorbike australia', // C 1,300
    'electric motorcycle', // C 1,900
    'electric motorcycle australia', // C 1,900
    'electric motorcycle for sale', // T 260
    'electric motorbikes for sale', // T 210
    'electric motorbike for sale', // T 140
    'buy electric motorbike', // T 50
    'road legal electric motorbike', // C 110
    'road legal electric motorcycle', // C 90
    'electric motor bike', // C 1,000
  ],
  battery: [
    'electric dirt bike battery', // * 20
    'ebike battery australia', // * 40
    'e bike parts australia', // T 90
    'electric bike parts australia', // C 110
    'electric dirt bike parts', // * 20
    'electric dirt bike upgrades', // * 10
    'electric dirt bike', // C 6,600
    'electric dirt bike australia', // C 1,300
    'electric dirt bikes for sale', // T 110
    'electric dirt bike for sale', // T 170
    'electric motorbike', // C 6,600
    'off road electric bike', // C 210
  ],
  charger: [
    'e bike parts australia', // T 90
    'electric bike parts australia', // C 110
    'electric dirt bike parts', // * 20
    'ebike battery australia', // * 40
    'electric dirt bike battery', // * 20
    'electric dirt bike', // C 6,600
    'electric dirt bike australia', // C 1,300
    'electric dirt bikes for sale', // T 110
    'electric dirt bike for sale', // T 170
    'electric motorbike', // C 6,600
    'off road electric bike', // C 210
    'electric dirt bike upgrades', // * 10
  ],
  part: [
    'e bike parts australia', // T 90
    'electric bike parts australia', // C 110
    'electric dirt bike parts', // * 20
    'electric dirt bike upgrades', // * 10
    'ebike battery australia', // * 40
    'electric dirt bike', // C 6,600
    'electric dirt bike australia', // C 1,300
    'electric dirt bikes for sale', // T 110
    'electric dirt bike for sale', // T 170
    'electric motorbike', // C 6,600
    'off road electric bike', // C 210
    'electric off road bike', // C 590
  ],
};
export const TAG_POOLS = POOL;

const HREF: Record<ProductKind, string> = { helmet: '/helmets/',
  pit: '/electric-pit-bikes/', balance: '/electric-balance-bikes/',
  fattyre: '/electric-fat-tyre-bikes/', cruiser: '/electric-fat-tyre-bikes/', mini: '/electric-mini-bikes/',
  offroad: '/electric-dirt-bikes/', motocross: '/electric-dirt-bikes/', kids: '/electric-motor-bikes/kids/', ebike: '/electric-bikes/',
  emoto: '/electric-bikes/', moped: '/electric-motor-bikes/commuter-mopeds/', battery: '/accessories/', charger: '/accessories/', part: '/accessories/',
};
const SPECIAL_HREF: Array<[RegExp, string]> = [
  [/mini/, '/electric-mini-bikes/'],
  [/fat |fat$|cruiser/, '/electric-fat-tyre-bikes/'],
  [/^electric bikes for sale$|^e-bikes for sale$|^electric bike price$|^buy electric bike/, '/electric-bikes/'],
  [/^rtr /, '/electric-motor-bikes/rtr-ebike/'],
  [/moped/, '/electric-motor-bikes/commuter-mopeds/'],
  [/motorbike|motorcycle|motor bike/, '/electric-motor-bikes/'],
  [/for sale|buy electric dirt bike|electric dirt bikes? (for|australia)/, '/shop/'],
];

export function shortName(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}
function hash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
const spec = (p: P, k: string): string | undefined => (p.specs as Record<string, string> | undefined)?.[k];

// Noun tags describing what a part/accessory is, matched on slug.
const NOUNS: Array<[RegExp, string[]]> = [
  [/controller/, ['electric dirt bike controller', 'ebike controller upgrade', 'plug and play controller']],
  [/fork/, ['electric dirt bike fork', 'inverted fork upgrade', 'electric bike suspension']],
  [/brake|rotor/, ['electric dirt bike brakes', 'brake upgrade', 'hydraulic brake kit']],
  [/wheel/, ['electric dirt bike wheels', 'wheel conversion kit', 'wheelset upgrade']],
  [/chain|sprocket/, ['electric dirt bike chain', 'rear sprocket', 'drivetrain upgrade']],
  [/skid|footpeg|riser|handguard|grips/, ['bike protection', 'electric dirt bike accessories', 'handlebar and controls']],
  [/headlight|light/, ['electric dirt bike headlight', 'LED light kit', 'night riding lights']],
  [/tyre|tire/, ['electric dirt bike tyres', 'off-road tyre combo', 'dirt bike tyres']],
  [/ramp/, ['loading ramp', 'transport ramp', 'electric dirt bike transport']],
  [/battery|pack/, ['lithium battery pack', 'battery upgrade', 'battery replacement']],
  [/charger/, ['fast charger', 'electric dirt bike charger', 'smart charger']],
  [/adapter|connector|anderson|qs8/, ['battery connector', 'Anderson to QS8', 'high-current cable']],
  [/backpack|harness/, ['battery carry bag', 'battery backpack', 'battery transport']],
];

// Transactional keywords (SEMrush AU, full bank) used as tags; 2 to 3 per product type so turnover phrases appear on every product page.
const T_TAGS: Record<string, string[]> = {
  offroad: ['electric dirt bike for sale', 'electric dirt bikes for sale', 'electric bikes for sale'],
  motocross: ['electric dirt bike for sale', 'electric dirt bikes for sale'],
  pit: ['electric pit bike for sale', 'electric dirt bike for sale', 'electric bikes for sale'],
  balance: ['electric balance bike for sale', 'electric bikes for sale'],
  kids: ['electric dirt bike for sale', 'electric bikes for sale'],
  ebike: ['electric bikes for sale', 'e-bikes for sale', 'electric bike price'],
  emoto: ['electric bikes for sale', 'electric bike price'],
  moped: ['electric motorcycle for sale', 'electric motorbikes for sale', 'moped prices'],
  fattyre: ['electric bikes for sale', 'e bike price', 'cheap electric bikes for sale'],
  cruiser: ['electric bikes for sale', 'e bike price'],
  mini: ['electric bikes for sale', 'e bike price'],
  battery: ['e bike parts australia', 'electric bike parts australia'],
  charger: ['e bike parts australia', 'electric bike parts australia'],
  part: ['e bike parts australia', 'electric bike parts australia'],
  helmet: [],
};

// Five secondary keywords per product (Master Product Optimization Rule). They are built from the product's own name so every product has
// different ones: shared bank keywords belong to the category, brand and blog pages that own them, and are never repeated on product pages.
export function productSecondaries(p: P): string[] {
  const e = PK[p.slug];
  if (e) return e.secondary.map((k) => k.keyword);
  const short = shortName(p.name);
  return [`${short} price`, `buy ${short}`, `${short} for sale`, `${short} specs`, `${short} warranty`];
}

// Exactly 10 tags per product, all unique to the product and all links (indexable): the five secondaries plus five more name-based phrases.
// Links go to relevant existing pages: the product's category, its brand page, the shop, warranty and delivery pages.
export function getProductTags(p: P): ProductTag[] {
  const kind = productKind(p);
  const short = shortName(p.name);
  const brandSlug = p.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const brandHref = /sur-?ron/i.test(p.brand) ? '/electric-dirt-bikes/sur-ron/' : /^e-ride pro$/i.test(p.brand) ? '/brands/e-ride-pro/' : `/shop/?brand=${encodeURIComponent(brandSlug)}`;
  const cat = HREF[kind];
  const [price, buy, sale, specs, warranty] = productSecondaries(p);
  return [
    { label: price, href: cat },
    { label: buy, href: cat },
    { label: sale, href: cat },
    { label: specs, href: cat },
    { label: warranty, href: '/warranty-and-service/' },
    { label: `${short} Australia`, href: cat },
    { label: `order ${short}`, href: brandHref },
    { label: `${short} delivery`, href: '/shipping-and-delivery/' },
    { label: `${short} online`, href: '/shop/' },
    { label: `${short} features`, href: cat },
  ];
}

// Image alt text: product name plus the Commercial keyword for the product type (not just the bare name).
const ALT_KEYWORD: Record<ProductKind, string> = {
  pit: 'electric pit bike', balance: 'electric balance bike',
  offroad: 'electric dirt bike', motocross: 'electric motocross bike', kids: 'kids electric bike', ebike: 'electric bike', emoto: 'electric off road bike',
  moped: 'electric moped', battery: 'electric bike battery', charger: 'e bike battery charger', part: 'electric dirt bike parts',
  fattyre: 'fat tyre electric bike', cruiser: 'e bike cruiser', mini: 'mini electric bike', helmet: 'motocross helmet',
};
export function productImageAlt(p: { slug: string; name: string; category: string }, view?: number): string {
  const own = PK[p.slug]?.curated?.h1;
  if (own) return view && view > 0 ? `${own} view ${view + 1}` : own;
  const kw = ALT_KEYWORD[productKind(p as P)];
  const nm = shortName(p.name);
  const base = nm.toLowerCase().includes(kw.toLowerCase()) ? nm : `${nm} ${kw}`;
  return view && view > 0 ? `${base} view ${view + 1}` : base;
}

// Short feature list (5 lines max) shown above the full description, in the style of a simple spec list.
const FEATURE_KEYS: [string, string][] = [['certification', 'Certification'], ['shell', 'Shell'], ['sizes', 'Sizes'], ['motorPeak', 'Motor'], ['motor', 'Motor'], ['battery', 'Battery'], ['voltage', 'Voltage'], ['capacity', 'Capacity'], ['topSpeed', 'Top speed'], ['range', 'Range'], ['weight', 'Weight'], ['chargeTime', 'Charge time'], ['riderAge', 'Rider age'], ['compatibility', 'Fits']];
export function getKeyFeatures(p: P): { label: string; value: string }[] {
  const out: { label: string; value: string }[] = [];
  const seen = new Set<string>();
  for (const [k, label] of FEATURE_KEYS) {
    const v = p.specs?.[k];
    if (v && !seen.has(label) && out.length < 5) { seen.add(label); out.push({ label, value: v }); }
  }
  return out;
}

// ---------------- Q&A ----------------
const money = (n: number) => `$${n.toLocaleString('en-AU')}`;

export function getProductFaqs(p: P): ProductFaq[] {
  const kind = productKind(p);
  const short = shortName(p.name);
  const price = money(p.price);
  const crypto = money(Math.round(p.price * (1 - SHOP.cryptoDiscount / 100)));
  const free = p.price >= SHOP.freeShippingThreshold;
  const was = p.compareAtPrice && p.compareAtPrice > p.price ? ` (was ${money(p.compareAtPrice)}, a saving of ${money(p.compareAtPrice - p.price)})` : '';
  const topSpeed = spec(p, 'topSpeed'), range = spec(p, 'range'), battery = spec(p, 'battery'), power = spec(p, 'motorPeak'), weight = spec(p, 'weight');
  const charge = spec(p, 'chargeTime'), torque = spec(p, 'torque'), age = spec(p, 'riderAge'), legal = spec(p, 'legal'), safety = spec(p, 'safety');
  const label: Record<ProductKind, string> = {
    pit: 'electric pit bike', balance: 'kids electric balance bike',
    offroad: 'electric dirt bike', motocross: 'electric motocross bike', kids: 'kids electric bike', ebike: 'electric bike', emoto: 'electric bike',
    moped: 'electric moped', battery: 'electric dirt bike battery', charger: 'electric dirt bike charger', part: 'electric dirt bike part',
    fattyre: 'fat tyre electric bike', cruiser: 'electric beach cruiser', mini: 'mini electric bike', helmet: 'motocross helmet',
  };
  const out: ProductFaq[] = [];
  const q = (question: string, answer: string) => out.push({ question, answer });

  // Helmets: their own five questions; none of the bike warranty or workshop wording applies.
  if (kind === 'helmet') {
    const delivery = p.shipping ?? '';
    const curated = PK[p.slug]?.curated;
    if (curated) {
      const fill = (t: string) => t.replace(/{price}/g, price).replace(/{crypto}/g, crypto).replace(/{delivery}/g, delivery);
      return curated.faqs.slice(0, 5).map((f) => ({ question: f.question, answer: fill(f.answer).replace(/\s+/g, ' ').trim(), href: f.href, label: f.label }));
    }
    return [
      { question: `Where can I buy the ${short} in Australia?`, answer: `Order it on this page for ${price} AUD. ${delivery}`, href: '/helmets/', label: 'See all helmets' },
      { question: `What sizes does the ${short} come in?`, answer: `Listed sizes are ${spec(p, 'sizes')}. Measure around your head just above the eyebrows and ask us if you are between sizes.`, href: '/contact/', label: 'Ask about sizing' },
      { question: `What certification does the ${short} have?`, answer: `${spec(p, 'certification')}. Check the label inside the helmet when it arrives.`, href: '/helmets/', label: 'Compare helmet certifications' },
      { question: `What is the shell and liner of the ${short}?`, answer: `Shell: ${spec(p, 'shell')}. Liner: ${spec(p, 'liner')}. Visor: ${spec(p, 'visor')}.`, href: '/helmets/', label: 'Compare helmet shells' },
      { question: `Can I return the ${short} if it does not fit?`, answer: 'Read the returns policy for the conditions and time limits before you order, and ask us about sizing first.', href: '/returns-policy/', label: 'Returns policy' },
    ];
  }

  // Where to buy (transactional)
  const where: Record<ProductKind, string> = {
    pit: `Where can I buy the ${short} electric pit bike for sale in Australia?`,
    balance: `Where can I buy the ${short} electric balance bike in Australia?`,
    offroad: `Where can I buy the ${short} electric dirt bike for sale in Australia?`,
    motocross: `Where can I buy the ${short} electric motocross bike in Australia?`,
    kids: `Where can I buy the ${short} kids electric bike in Australia?`,
    ebike: `Where can I buy the ${short} electric bike in Australia?`,
    emoto: `Where can I buy the ${short} electric bike for sale in Australia?`,
    moped: `Where can I buy the ${short} electric moped in Australia?`,
    battery: `Where can I buy the ${short} electric dirt bike battery in Australia?`,
    charger: `Where can I buy the ${short} electric bike charger in Australia?`,
    part: `Where can I buy the ${short} electric dirt bike part in Australia?`,
    fattyre: `Where can I buy the ${short} fat tyre electric bike in Australia?`,
    cruiser: `Where can I buy the ${short} electric beach cruiser in Australia?`,
    mini: `Where can I buy the ${short} mini electric bike in Australia?`,
    helmet: `Where can I buy the ${short} in Australia?`,
  };
  const ampd = p.source === 'ampd-bros';
  const old = p.source === 'old-site';
  const amp = ampd || old;
  if (old) q(where[kind], `The ${short} is for sale at Electric Dirt Bike Australia for ${price} AUD${was}. ${p.shipping} Add it to your cart on this page and complete checkout, or message us on WhatsApp with questions first.`);
  else if (ampd) q(where[kind], `The ${short} is for sale at Electric Dirt Bike Australia for ${price} AUD${was}. It is supplied and shipped by Ampd Bros from the Gold Coast, QLD, with delivery Australia-wide. Add it to your cart on this page and put your frame, colour and road-compliant or off-road choice in the order note at checkout.`);
  else q(where[kind], `The ${short} is for sale at Electric Dirt Bike Australia for ${price} AUD${was}. We dispatch Australia-wide from our Mittagong NSW 2575 workshop${free ? ', and freight is free because the order is over $500 AUD' : ' (free freight applies to orders over $500 AUD)'}. Add it to your cart on this page, or message us on WhatsApp to check stock and delivery to your postcode.`);

  // Price
  q(`How much is the ${short} in Australia?`, `The ${short} costs ${price} AUD including GST${was}. Pay with crypto or PayID and you save ${SHOP.cryptoDiscount}%, which brings the price to ${crypto} AUD. A full tax invoice is issued with every order.`);

  // Type-specific
  if (kind === 'offroad' || kind === 'motocross' || kind === 'pit') {
    q(`Is the ${short} a good electric dirt bike for adults?`, `${[power && `The ${short} has ${power}`, battery && `a ${battery} battery`, weight && `and weighs ${weight}`].filter(Boolean).join(', ').replace(', and', ' and')}${power || battery || weight ? '. ' : ''}Check the full specifications on this page against your riding experience and weight. Our workshop team can help you choose between models on WhatsApp.`);
    if (topSpeed) q(`How fast is the ${short}?`, `The ${short} has a listed top speed of ${topSpeed}. Real speed depends on rider weight, terrain, battery charge and the power mode selected.`);
    if (range || battery) q(`How far does the ${short} go on one charge, and how long does it take to charge?`, `${range ? `Listed range is ${range}. ` : ''}${battery ? `The battery is ${battery}. ` : ''}${charge ? `Charge time is ${charge}. ` : ''}Range varies with terrain, rider weight and riding style.`);
    q(`How much power does the ${short} produce?`, `${power ? `The listed motor output is ${power}.` : 'See the specification list on this page for the motor output.'}${torque ? ` Torque is ${torque}.` : ''}${spec(p, 'suspension') ? ` Suspension: ${spec(p, 'suspension')}.` : ''}${spec(p, 'modes') ? ` Modes: ${spec(p, 'modes')}.` : ''}`);
    q(`Is the ${short} road legal in Australia?`, amp && p.legalNote ? p.legalNote : `The ${short} is supplied as an off-road recreational electric bike for private property and designated off-road parks. Whether any bike can be registered for road use depends on your state's rules, so check with your state transport authority (for example TfNSW, VicRoads or Queensland TMR) before riding on public roads.`);
  } else if (kind === 'kids' || kind === 'balance') {
    q(`What age is the ${short} suitable for?`, `${age ? `The listed rider range is ${age}.` : `See the specifications on this page for the recommended rider age and weight.`} Always supervise young riders and check the rider limits before you order. Our team can help you match a kids electric bike to your child's age and size on WhatsApp.`);
    if (topSpeed) q(`How fast does the ${short} go?`, `The ${short} has a listed top speed of ${topSpeed}${spec(p, 'modes') ? ` and ${spec(p, 'modes')}` : ''}.`);
    if (safety) q(`What safety features does the ${short} have?`, `Listed safety features: ${safety}. Always supervise children and use proper protective gear.`);
    if (range || battery) q(`How long does the ${short} run on a charge?`, `${range ? `Listed run time is ${range}. ` : ''}${battery ? `The battery is ${battery}. ` : ''}${weight ? `The bike weighs ${weight}. ` : ''}`.trim());
    q(`Can kids ride the ${short} on the road?`, amp && p.legalNote ? `${p.legalNote} Always supervise children.` : `The ${short} is intended for private property and off-road use under adult supervision. Check your state rules before riding anywhere else.`);
    if (amp && spec(p, 'maxLoading')) q(`What is the maximum rider weight for the ${short}?`, `The listed maximum load is ${spec(p, 'maxLoading')}.${spec(p, 'seatHeight') ? ` Seat height is ${spec(p, 'seatHeight')}.` : ''}`);
  } else if (kind === 'ebike' || kind === 'fattyre' || kind === 'cruiser' || kind === 'mini') {
    q(`Do I need a licence or registration to ride the ${short}?`, `${amp && p.legalNote ? p.legalNote : legal ? `${legal}.` : 'See the specifications on this page.'} Rules can vary by state, so check with your state transport authority and read our electric bike laws guide.`);
    if (range || battery) q(`How far can the ${short} go on a charge?`, `${range ? `Listed range is ${range}. ` : ''}${battery ? `The battery is ${battery}. ` : ''}Real-world range depends on assist level, rider weight and terrain.`);
    q(`What are the key specifications of the ${short} e bike?`, `${[power && `Motor: ${power}`, topSpeed && `Speed: ${topSpeed}`, spec(p, 'gears') && `Gears: ${spec(p, 'gears')}`, weight && `Weight: ${weight}`].filter(Boolean).join('. ')}.`);
    q(`Can I buy the ${short} in Sydney, Melbourne, Brisbane or Perth?`, amp ? old ? `Yes. We deliver to every state, including Sydney, Melbourne, Brisbane, Perth and Adelaide. ${p.shipping}` : `Yes. We deliver to every state, including Sydney, Melbourne, Brisbane, Perth and Adelaide. Supplier delivery estimates for bikes run from 2-6 days (QLD) to up to 16 days (WA/TAS).` : `Yes. We deliver electric bikes to every state from Mittagong NSW, including Sydney, Melbourne, Brisbane, Perth and Adelaide. ${free ? 'Freight is free on this order.' : 'Free freight applies to orders over $500 AUD.'}`);
    if (amp && spec(p, 'options')) q(`What frame and colour options does the ${short} come in?`, `${spec(p, 'options')} Add your choice in the order note at checkout.`);
    if (amp && spec(p, 'maxLoading')) q(`What is the maximum rider weight for the ${short}?`, `The listed maximum load is ${spec(p, 'maxLoading')}.${spec(p, 'seatHeight') ? ` Seat height is ${spec(p, 'seatHeight')}.` : ''}`);
  } else if (kind === 'moped') {
    q(`Is the ${short} road legal in Australia?`, `${legal ? `${legal}.` : 'See the specifications on this page.'} Registration and licence rules vary by state, so check with your state transport authority before you ride.`);
    if (range || battery) q(`What is the range of the ${short}?`, `${range ? `Listed range is ${range}. ` : ''}${battery ? `The battery is ${battery}. ` : ''}Range varies with speed, load and conditions.`);
    q(`What are the specifications of the ${short} electric moped?`, `${[power && `Motor: ${power}`, topSpeed && `Top speed: ${topSpeed}`, weight && `Weight: ${weight}`, spec(p, 'connectivity') && `Connectivity: ${spec(p, 'connectivity')}`].filter(Boolean).join('. ')}.`);
    q(`Do you deliver the ${short} electric motorbike to Sydney, Melbourne, Brisbane and Perth?`, `Yes. We deliver to every state from Mittagong NSW. ${free ? 'Freight is free on this order.' : 'Free freight applies to orders over $500 AUD.'}`);
  } else if (kind === 'emoto') {
    q(`Is the ${short} an electric dirt bike or an e bike?`, `The ${short} is a moto-style electric bike${power ? ` with ${power}` : ''}${battery ? ` and a ${battery} battery` : ''}. See the specifications on this page. Rules on where each electric bike can be ridden vary by state, so check with your state transport authority before you ride.`);
    if (range) q(`How far does the ${short} go?`, `Listed range is ${range}. Real range depends on assist mode, terrain and rider weight.`);
    q(`What are the key specs of the ${short} electric bike?`, `${[power && `Motor: ${power}`, battery && `Battery: ${battery}`, topSpeed && `Speed: ${topSpeed}`, spec(p, 'brakes') && `Brakes: ${spec(p, 'brakes')}`].filter(Boolean).join('. ')}.`);
  } else {
    // battery, charger, part: spec-driven
    if (p.shortDescription) q(`What is the ${short} and what does it do?`, p.shortDescription);
    const entries = Object.entries(p.specs || {}).slice(0, 6).map(([k, val]) => `${k.replace(/([A-Z])/g, ' $1').toLowerCase()}: ${val}`);
    q(`What are the specifications of the ${short}?`, entries.length ? `${entries.join('; ')}.` : 'See the specification list on this page.');
    const compat = spec(p, 'compatibility') || spec(p, 'fitment') || spec(p, 'axleFitment');
    q(`Will the ${short} fit my electric dirt bike?`, `${compat ? `Listed compatibility: ${compat}. ` : ''}Compatibility depends on your exact model and year, so message us your bike on WhatsApp and we will confirm fitment before you order.`);
    if (kind === 'battery') q(`How long is the warranty on the ${short}?`, `${spec(p, 'warranty') ? `This battery is listed with a ${spec(p, 'warranty')}. ` : ''}Bikes and battery packs from Electric Dirt Bike Australia also carry our 12-month Australian warranty cover (see the Warranty & Service page).`);
    if (spec(p, 'installation')) q(`How hard is it to install the ${short}?`, `${spec(p, 'installation')}. Our team can help with installation questions on WhatsApp.`);
  }

  const typeEnd = out.length; // everything before this index is where-to-buy, price and the product-specific questions

  // Common closing set (payment, delivery, warranty, returns)
  q(`Can I pay for the ${short} with crypto or PayID?`, `Yes. Choose crypto or PayID at checkout and ${SHOP.cryptoDiscount}% comes off the price, so the ${short} is ${crypto} AUD instead of ${price} AUD.`);
  if (amp) q(`Do you deliver the ${short} Australia-wide?`, `Yes. ${p.shipping}`);
  else q(`Do you deliver the ${short} Australia-wide?`, `Yes. We ship from Mittagong NSW 2575 to every state, including Sydney, Melbourne, Brisbane, Perth and Adelaide. ${free ? 'This order qualifies for free freight (orders over $500 AUD).' : 'Free freight applies to orders over $500 AUD. See Shipping & Delivery for freight on smaller orders.'}`);
  if (kind === 'battery' || kind === 'charger' || kind === 'part') {
    q(`What are the returns and warranty terms for the ${short}?`, `Our returns policy offers 7-day returns under Australian Consumer Law. Warranty details are on the Warranty & Service page.`);
  } else {
    if (old) q(`What warranty comes with the ${short}?`, `The ${short} is covered by the ${p.warranty}. Terms apply to the original purchaser; see the warranty and service page for details.`);
    else if (amp) q(`What warranty comes with the ${short}?`, `The ${short} is covered by the ${p.warranty}. The supplier warranty covers manufacturer faults and defects for the original purchaser with a receipt, and excludes wear items such as tyres, tubes, brake pads and seats.`);
    else q(`What warranty comes with the ${short}?`, `Your purchase includes a 12-Month Comprehensive Australian Factory Warranty covering the frame, motor, controller, battery and electrical harness against manufacturer defects. Genuine replacement parts are stocked at our Mittagong NSW workshop.`);
  }
  // Every product page shows five questions: where to buy, price, two product-specific questions (the first one, plus the legal/licence/age one when present),
  // then delivery. Warranty and payment are covered on the page itself and in the price answer, so they only fill any gap.
  const MAX_FAQS = 5;
  const curated = PK[p.slug]?.curated;
  if (curated) {
    // Keyword-carrying questions first, then generated questions on other topics until there are five.
    const delivery_ = amp ? p.shipping ?? '' : free ? 'We ship Australia-wide from Mittagong NSW 2575, and freight is free on this order.' : 'We ship Australia-wide from Mittagong NSW 2575. Free freight applies to orders over $500 AUD.';
    const warranty = amp ? `It is covered by the ${p.warranty}.` : kind === 'battery' || kind === 'charger' || kind === 'part' ? 'Warranty details are on the Warranty & Service page.' : 'It carries our 12-month Australian warranty; see the Warranty & Service page for terms.';
    const fill = (t: string) => t.replace(/{price}/g, price).replace(/{crypto}/g, crypto).replace(/{delivery}/g, delivery_).replace(/{warranty}/g, warranty);
    const own: ProductFaq[] = curated.faqs.slice(0, MAX_FAQS).map((f) => ({ question: f.question, answer: fill(f.answer).replace(/\s+/g, ' ').trim(), href: f.href, label: f.label }));
    const text = own.map((f) => f.question + ' ' + f.answer).join(' ');
    const topics: RegExp[] = [/road legal|licence|registration|on the road/i, /what age/i, /fit my|compatib/i, /deliver/i, /warranty/i, /crypto|payid/i, /how much|price/i, /specifications|specs/i, /far|range|charge/i, /fast|speed/i];
    const extra = out.filter((f) => !/where can i buy/i.test(f.question) && !topics.some((t) => t.test(f.question) && t.test(text)));
    const pool = [...extra, ...out.filter((f) => !extra.includes(f))];
    for (const f of pool) { if (own.length >= MAX_FAQS) break; own.push({ question: f.question, answer: f.answer.replace(/\s+/g, ' ').replace(/ \./g, '.').replace(/\.\./g, '.').trim() }); }
    return own;
  }
  const specific = out.slice(2, typeEnd);
  const closing = out.slice(typeEnd);
  const pickSpecific: ProductFaq[] = [];
  if (specific[0]) pickSpecific.push(specific[0]);
  const legalQ = specific.slice(1).find((f) => /road legal|licence|registration|age|ride the .* on the road/i.test(f.question));
  const second = legalQ ?? specific[1];
  if (second && !pickSpecific.includes(second)) pickSpecific.push(second);
  const delivery = closing.find((f) => /deliver/i.test(f.question));
  const rest = closing.filter((f) => f !== delivery);
  const chosen = [...out.slice(0, 2), ...pickSpecific, ...(delivery ? [delivery] : []), ...rest, ...specific.filter((f) => !pickSpecific.includes(f))];
  const unique = chosen.filter((f, i) => chosen.indexOf(f) === i).slice(0, MAX_FAQS);
  // Keep copy tidy
  return unique.map((f) => ({ question: f.question, answer: f.answer.replace(/\s+/g, ' ').replace(/ \./g, '.').replace(/\.\./g, '.').trim() }));
}

// ---------------- Secondary keywords for title / meta description ----------------
// One buyer-intent (T) and one commercial (C) keyword per product, all from the Semrush AU bank (volumes checked 2026-10-08).
// T goes first in the title and meta description; C is the fallback. Sur-Ron, E-Ride Pro and KTM get their brand-name buyer phrases.
export interface ProductSecondary { t: string; c: string; }
const SURRON_T = ['Sur Ron Electric Bike Price', 'Sur Ron Ebike for Sale', 'Surrons for Sale', 'Surron Ebike Price']; // T 140 / 140 / 110 / 70 (surron for sale 260 belongs to the Sur-Ron category page)
const BY_KIND: Record<ProductKind, ProductSecondary> = {
  offroad: { t: 'Electric Dirt Bike for Sale', c: 'Electric Dirt Bike Australia' }, // T 170 / C 1,300
  motocross: { t: 'Electric Motorcycle for Sale', c: 'Electric Motocross Bike' }, // T 260 / C 720
  kids: { t: 'Kids Electric Dirt Bike', c: 'Kids Electric Bike' }, // C 590 / C 4,400
  ebike: { t: 'Electric Bikes for Sale', c: 'RTR E Bike' }, // T 1,600 / C 1,600
  emoto: { t: 'Electric Bike Price', c: 'Electric Off Road Bike' }, // T 480 / C 590
  moped: { t: 'Electric Motorcycle for Sale', c: 'Electric Moped Australia' }, // T 260 / C 1,000
  fattyre: { t: 'E Bike Price', c: 'Fat Tyre Electric Bike Australia' }, // T 320 / C 140
  cruiser: { t: 'Beach Cruiser for Sale', c: 'E Bike Cruiser' }, // T 50 / C 390
  mini: { t: 'Mini E Bike', c: 'Electric Mini Bike' }, // C 1,000 / C 590
  pit: { t: 'Electric Pit Bike for Sale', c: 'Electric Pit Bike' }, // C 720 (for-sale form is 20/mo)
  balance: { t: 'Electric Balance Bike Australia', c: 'Electric Balance Bike' }, // C 70
  battery: { t: 'E Bike Battery', c: 'E Bike Batteries' }, // C 1,000 / C 480
  charger: { t: 'E Bike Battery Charger', c: 'Charger for E Bike' }, // C 210 / C 210
  part: { t: 'E Bike Parts Australia', c: 'Electric Bike Parts Australia' }, // T 90 / C 110
  helmet: { t: 'Dirt Bike Helmet', c: 'Kids Dirt Bike Helmet' }, // C 1,300 / C 320
};
export function productSecondary(p: P): ProductSecondary {
  const kind = productKind(p);
  const brand = p.brand.toLowerCase();
  const vehicle = !['battery', 'charger', 'part', 'helmet'].includes(kind);
  if (vehicle && /sur-?ron/.test(brand)) return { t: SURRON_T[hash(p.slug) % SURRON_T.length], c: 'Surron Electric Bike for Sale' };
  if (vehicle && brand === 'e-ride pro') return { t: 'E Ride Pro Australia', c: 'E Ride Pro SS' }; // C 170 / C 110
  if (vehicle && brand === 'ktm') return { t: 'KTM Electric Dirt Bike Australia Price', c: 'KTM Electric Dirt Bike' }; // T 90 / I 210
  return BY_KIND[kind];
}

// Search-result title: starts with the product's primary keyword, 60 characters or fewer.
export function productSeoTitle(p: P): string {
  const MAX = 60;
  const curatedTitle = PK[p.slug]?.curated?.title;
  if (curatedTitle) return curatedTitle;
  const price = `$${p.price.toLocaleString('en-AU')}`;
  const primary = productPrimary(p).replace(/\s+/g, ' ').trim();
  const tries =[`${primary} for Sale | ${price}`, `${primary} | ${price}`, `${primary} for Sale`, primary];
  const fit = tries.find((s) => s.length <= MAX);
  if (fit) return fit;
  // Long name: keep the leading words of the primary (at least three) so the title still starts with the keyword.
  const words = primary.split(' ');
  for (let n = words.length - 1; n >= 3; n--) {
    const name = words.slice(0, n).join(' ').replace(/[,&|-]+$/, '').trim();
    for (const s of [`${name} | ${price}`, name]) if (s.length <= MAX) return s;
  }
  return primary.slice(0, MAX).replace(/\s+\S*$/, '');
}

// Meta description 110-158 characters: primary first, price, then the product blurb, then the offer line.
export function productSeoDescription(p: P, offer: string): string {
  const MAX = 156;
  const curatedMeta = PK[p.slug]?.curated?.meta;
  if (curatedMeta) return curatedMeta;
  const primary = productPrimary(p).replace(/\s+/g, ' ').trim();
  const head = `${primary} for sale in Australia, AUD $${p.price.toLocaleString('en-AU')}.`;
  const blurb = (p.shortDescription ?? '').replace(/\s+/g, ' ').trim();
  let out = `${head} ${blurb}`.trim();
  if (out.length > MAX) out = out.slice(0, MAX - 1).replace(/[\s,;:-]+\S*$/, '').replace(/[\s,;:.-]+$/, '') + '.';
  else if (out.length + offer.length + 1 <= MAX) out = `${out} ${offer}`;
  const pad = ' Free freight over $500, 12-month warranty.';
  if (out.length < 110 && out.length + pad.length <= MAX) out += pad;
  return out;
}
