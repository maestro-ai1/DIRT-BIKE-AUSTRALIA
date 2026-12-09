import React from 'react';
import { SITE } from '@/src/config/site';
import { Metadata } from 'next';
import { seoFor } from '@/src/config/seo';
import { CategoryLanding } from '@/components/CategoryLanding';

import { DEFAULT_OG_IMAGES } from '@/lib/ogDefaults';
// Semrush AU (bank): dirt bike helmet 1,300 C KD 15.
const seo = seoFor('/helmets/');
export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  alternates: { canonical: `https://${SITE.domain}/helmets/` },
  openGraph: { title: seo.ogTitle, description: seo.ogDescription, url: `https://${SITE.domain}/helmets/`, siteName: 'Electric Dirt Bike Australia', locale: 'en_AU', type: 'website', images: DEFAULT_OG_IMAGES },
};

export default function HelmetsPage() {
  return (
    <CategoryLanding
      path="/helmets/"
      crumbs={[{ name: 'Helmets' }]}
      eyebrow="Riding Gear · O'Neal"
      h1={seo.h1 as string}
      intro="Choose a dirt bike helmet for an adult or a young rider from our O'Neal range. Prices start at $129 AUD, adult sizes run from XS to 2XL and youth sizes from M to XL. These are off-road motocross helmets with an adjustable visor. Pick your size on the product page before you add one to the cart."
      chips={['Adult and Youth Sizes', 'Certification Listed Per Model', 'Delivered Australia-Wide', '10% Crypto & PayID Discount']}
      groups={[
        { id: 'adult', heading: 'Adult Motocross Helmets', blurb: 'Four O\'Neal models, from the polycarbonate and ABS 1SRS to the carbon fibre 10SRS.', slugs: ['oneal-1srs-black-motocross-helmet', 'oneal-3srs-solid-black-helmet', 'oneal-5srs-paint-black-white-helmet', 'oneal-10srs-carbon-prodigy-helmet'] },
        { id: 'youth', heading: 'Youth Motocross Helmets', blurb: 'Youth sizes M, L and XL for riders on balance bikes, pit bikes and kids dirt bikes.', slugs: ['oneal-1srs-youth-black-helmet', 'oneal-3srs-youth-black-helmet'] },
      ]}
      links={[
        { href: '/electric-dirt-bikes/', label: 'Electric dirt bikes for sale' },
        { href: '/electric-dirt-bikes/kids/', label: 'Kids electric dirt bikes' },
        { href: '/electric-motocross-bikes/', label: 'Electric motocross bikes' },
        { href: '/accessories/', label: 'Batteries, chargers and parts' },
        { href: '/shipping-and-delivery/', label: 'Shipping and delivery', note: 'freight costs' },
      ]}
      faqs={[
        { q: 'Which dirt bike helmet should I choose?', a: "Start with fit, then certification, then weight. The 1SRS is the lowest priced adult model at $139, the 3SRS and 5SRS sit in the middle, and the carbon 10SRS has the lowest listed weight at about 1080 g." },
        { q: 'How do I find my helmet size?', a: 'Measure around your head about two centimetres above the eyebrows and match it to the maker size chart. The helmet should sit level and not rotate with the strap done up. Message us if you are between sizes.' },
        { q: 'What certification do these helmets have?', a: "O'Neal states ECE 22.06 or ECE 22-06 for each model on this page, and DOT as well for the 1SRS, 5SRS and Youth 1SRS. Each product page shows the wording for that model. Check the label inside the helmet and your state rules before riding." },
        { q: 'Are these bicycle or e-bike helmets?', a: 'No. They are off-road motocross helmets. We do not list them as certified bicycle helmets, so do not buy one expecting AS/NZS 2063 bicycle certification.' },
        { q: 'How much is freight on a helmet order?', a: 'Freight is free on orders over $500 AUD and a flat $200 AUD applies below that, so a helmet costs least when added to a bike order. The minimum order is $250 AUD.' },
      ]}
      collectionName="Dirt Bike Helmets"
    />
  );
}
