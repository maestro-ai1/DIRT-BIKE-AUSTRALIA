// src/config/products-helmets.ts
// O'Neal motocross helmets (added 2026-12-03). Specifications and certification wording are taken from the O'Neal Australia
// listings (see docs/helmet-image-sources.json). Do not add a claim that is not on the maker's listing.
import type { ProductItem } from './site';

export interface HelmetProduct extends ProductItem {
  source: 'helmet';
  sizes: string[];
  warranty: string;
  shipping: string;
  legalNote: string;
  supplierUrl: string;
}

const ADULT = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const YOUTH = ['M', 'L', 'XL'];

const SHIPPING = 'We ship Australia-wide. Freight is free on orders over $500 AUD and a flat $200 AUD applies below that.';
const WARRANTY = 'manufacturer warranty, with terms confirmed with your order';
const NOTE = 'Check the certification label inside the helmet and the helmet rules of your state before you ride on a public road, track or riding park. A helmet that has taken a hard hit should be replaced.';

const images = (slug: string) => [1, 2, 3].map((n) => `/images/helmets/${slug}/v1-${n}.webp`);

function helmet(h: {
  slug: string; name: string; price: number; short: string; description: string; url: string;
  certification: string; shell: string; weight?: string; liner: string; visor: string; ventilation: string; colour: string; youth?: boolean; featured?: boolean;
}): HelmetProduct {
  const sizes = h.youth ? YOUTH : ADULT;
  return {
    slug: h.slug,
    name: h.name,
    brand: "O'Neal",
    price: h.price,
    category: 'helmets',
    badge: h.youth ? 'Youth' : 'Adult',
    featured: !!h.featured,
    shortDescription: h.short,
    description: h.description,
    specs: {
      certification: h.certification,
      shell: h.shell,
      ...(h.weight ? { weight: h.weight } : {}),
      liner: h.liner,
      visor: h.visor,
      ventilation: h.ventilation,
      colour: h.colour,
      sizes: sizes.join(', '),
      rider: h.youth ? 'Youth' : 'Adult',
    },
    images: images(h.slug),
    inStock: true,
    source: 'helmet',
    sizes,
    warranty: WARRANTY,
    shipping: SHIPPING,
    legalNote: NOTE,
    supplierUrl: h.url,
  };
}

export const HELMET_PRODUCTS: HelmetProduct[] = [
  helmet({
    slug: 'oneal-1srs-black-motocross-helmet',
    name: "O'Neal 1SRS Black Motocross Helmet",
    price: 139,
    featured: true,
    short: 'Adult motocross helmet with a polycarbonate and ABS shell, adjustable visor and removable washable liner.',
    description: "The O'Neal 1SRS is the entry model in the maker's off-road range and a sensible first helmet for an adult electric dirt bike rider. The shell is a polycarbonate and ABS blend, made in two outer shell sizes with two EPS liner sizes, so smaller and larger sizes are not simply padded out from one mould. O'Neal lists a shell weight of 1450 grams, plus or minus 50 grams, in size L. The comfort liner comes out for washing, the visor adjusts, there are intake and exhaust vents, and replacement parts are available. The maker states that this helmet meets DOT and ECE 22-06.",
    url: 'https://www.oneal.com.au/shop/Oneal-1-SRS-Helmet-Black',
    certification: 'DOT and ECE 22-06 (as stated by O\'Neal)',
    shell: 'Polycarbonate and ABS, 2 shell sizes and 2 EPS sizes',
    weight: '1450 g plus or minus 50 g (size L)',
    liner: 'Removable and washable',
    visor: 'Adjustable',
    ventilation: 'Intake and exhaust vents',
    colour: 'Black',
  }),
  helmet({
    slug: 'oneal-3srs-solid-black-helmet',
    name: "O'Neal 3SRS Solid Black Motocross Helmet",
    price: 179,
    short: 'Plain black adult motocross helmet that O\'Neal lists as meeting ECE 22.06, with a washable liner and vents.',
    description: "The O'Neal 3SRS Solid is a plain black off-road helmet for riders who want a clean look that matches any bike or kit. The shell is a polycarbonate and ABS blend and O'Neal lists a weight of 1500 grams, plus or minus 50 grams. The liner is removable and washable, which matters after a dusty or muddy day, and the visor adjusts to suit your riding position and the angle of the sun. Venting moves air through the helmet and replacement parts are available if a visor or fitting breaks. The maker states that it meets the ECE 22.06 safety standard.",
    url: 'https://www.oneal.com.au/shop/Oneal-3-SRS-Solid-Helmet-Black',
    certification: 'ECE 22.06 (as stated by O\'Neal)',
    shell: 'Polycarbonate and ABS',
    weight: '1500 g plus or minus 50 g',
    liner: 'Removable and washable',
    visor: 'Adjustable',
    ventilation: 'Vented shell',
    colour: 'Solid black',
  }),
  helmet({
    slug: 'oneal-5srs-paint-black-white-helmet',
    name: "O'Neal 5SRS Paint Black and White Motocross Helmet",
    price: 209,
    short: 'Adult motocross helmet in black and white paint graphics with a Coolmax liner and multiple vents.',
    description: "The O'Neal 5SRS Paint steps up from the 3SRS with a lighter listed weight of 1380 grams, plus or minus 50 grams, and a Coolmax liner that is made to move sweat away from your head on warm days. The shell is a polycarbonate and ABS blend finished in a black and white paint graphic. It has multiple vents, an adjustable visor and replacement parts, so a damaged visor does not mean a new helmet. The maker states that this model meets DOT and ECE 22-06. It suits adults who ride often and want more airflow than an entry helmet gives.",
    url: 'https://www.oneal.com.au/shop/Oneal-2027-5SRS-Paint-Helmet-Black-White',
    certification: 'DOT and ECE 22-06 (as stated by O\'Neal)',
    shell: 'Polycarbonate and ABS',
    weight: '1380 g plus or minus 50 g',
    liner: 'Coolmax',
    visor: 'Adjustable',
    ventilation: 'Multiple vents',
    colour: 'Black and white',
  }),
  helmet({
    slug: 'oneal-10srs-carbon-prodigy-helmet',
    name: "O'Neal 10SRS Carbon Prodigy Black Helmet",
    price: 425,
    featured: true,
    short: 'Carbon fibre adult motocross helmet with a listed weight of 1080 g, oversized vents and a Coolmax liner.',
    description: "The O'Neal 10SRS Carbon Prodigy is the premium helmet in this group. Its shell is carbon fibre and O'Neal lists a weight of 1080 grams, plus or minus 50 grams, which is several hundred grams lighter than the polycarbonate and ABS models and easier on your neck over a long motocross session. Oversized vents work with channels in the EPS liner to carry air through the helmet, the liner is Coolmax, the visor adjusts and a rubber nose guard helps block roost thrown up by the bike in front. The maker states that it meets ECE 22-06.",
    url: 'https://www.oneal.com.au/shop/Oneal-2027-10SRS-Carbon-Prodigy-Helmet-Black',
    certification: 'ECE 22-06 (as stated by O\'Neal)',
    shell: 'Carbon fibre',
    weight: '1080 g plus or minus 50 g',
    liner: 'Coolmax',
    visor: 'Adjustable',
    ventilation: 'Oversized vents with EPS air channels',
    colour: 'Carbon black',
  }),
  helmet({
    slug: 'oneal-1srs-youth-black-helmet',
    name: "O'Neal Youth 1SRS Black Kids Helmet",
    price: 129,
    youth: true,
    featured: true,
    short: 'Youth motocross helmet in black, sizes M to XL, with an adjustable visor and removable washable liner.',
    description: "The O'Neal Youth 1SRS brings the layout of the adult 1SRS to young riders on electric balance bikes, pit bikes and kids dirt bikes. It is offered in youth sizes M, L and XL. The shell is a polycarbonate and ABS blend, the comfort liner is removable and washable, the visor adjusts and intake and exhaust vents keep air moving. Replacement parts are available. The maker states that it meets DOT and ECE 22-06. Youth sizes are not the same as adult sizes, so measure your child's head before you choose rather than buying a size to grow into.",
    url: 'https://www.oneal.com.au/shop/Oneal-Youth-1-SRS-Helmet-Black',
    certification: 'DOT and ECE 22-06 (as stated by O\'Neal)',
    shell: 'Polycarbonate and ABS',
    liner: 'Removable and washable',
    visor: 'Adjustable',
    ventilation: 'Intake and exhaust vents',
    colour: 'Black',
  }),
  helmet({
    slug: 'oneal-3srs-youth-black-helmet',
    name: "O'Neal Youth 3SRS Black Motocross Helmet",
    price: 149,
    youth: true,
    short: 'Youth motocross helmet that O\'Neal lists as meeting ECE 22.06, sizes M to XL, with a washable liner.',
    description: "The O'Neal Youth 3SRS is the step up for a young rider who has moved from the first bike to regular riding days. It comes in youth sizes M, L and XL, in black. The shell is a polycarbonate and ABS blend with venting, the visor adjusts, the liner is removable and washable and replacement parts are available. The maker states that it meets the ECE 22.06 safety standard. A helmet only protects when it fits: it should sit level, press evenly on the cheeks and not rotate when you move it with the chin strap done up.",
    url: 'https://www.oneal.com.au/shop/Oneal-Youth-3-SRS-Helmet-Black',
    certification: 'ECE 22.06 (as stated by O\'Neal)',
    shell: 'Polycarbonate and ABS',
    liner: 'Removable and washable',
    visor: 'Adjustable',
    ventilation: 'Vented shell',
    colour: 'Black',
  }),
];

export const HELMET_CATEGORIES = [
  {
    slug: 'helmets',
    name: 'Helmets',
    title: 'Dirt Bike Helmets Australia',
    description: "O'Neal motocross helmets for adults and youth riders, in sizes from youth M to adult 2XL.",
    image: '/images/helmets/oneal-10srs-carbon-prodigy-helmet/v1-1.webp',
  },
];
