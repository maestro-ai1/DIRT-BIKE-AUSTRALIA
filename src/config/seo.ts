// src/config/seo.ts
// Keyword-led on-page SEO copy, allocated from the Semrush AU export (25 Sep 2026).
// Allocation rule: Transactional + Commercial -> categories, sub-categories, products, product tags.
//                  Informational -> blog posts and tags. Navigational -> FAQ.
// Each page has one MAIN keyword (transactional) and PRIMARY keywords (commercial).
// URLs, slugs and canonicals are NOT defined here and must never change (sitemaps are already submitted).
// Volumes are monthly AU searches from the export; "(inferred)" means the keyword had no Semrush intent label.

export interface PageSeo {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  h1?: string;
  keywords: string;
  main: string; // transactional keyword
  primary: string[]; // commercial keywords
}

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'Electric Dirt Bike for Sale Australia | Sur-Ron & More',
    description: 'Electric dirt bike for sale in Australia: Sur-Ron, Talaria, Stark Varg and kids bikes. Free freight over $500 and a 12-month warranty.',
    ogTitle: 'Electric Dirt Bike for Sale Australia | Sur-Ron & More',
    ogDescription: 'Electric dirt bike for sale in Australia: Sur-Ron, Talaria, Stark Varg and kids bikes. Free freight over $500 and a 12-month warranty.',
    h1: 'Electric Dirt Bike for Sale in Australia',
    keywords: 'electric dirt bike for sale, electric dirt bike australia, electric dirtbike australia, electric dirt bike motorcycles, e dirt bikes, best electric dirt bikes',
    main: 'electric dirt bike for sale',
    primary: ['electric dirt bike australia', 'electric dirtbike australia', 'electric dirt bike motorcycles', 'e dirt bikes', 'best electric dirt bikes'],
  },
  '/shop/': {
    title: 'Dirt Motorcycles for Sale | Shop Electric Models Australia',
    description: 'Dirt motorcycles for sale, all electric: Sur-Ron, Talaria and Stark Varg, plus kids bikes, batteries and parts. Free freight over $500. Shop now.',
    ogTitle: 'Dirt Motorcycles for Sale | Shop Electric Models Australia',
    ogDescription: 'Dirt motorcycles for sale, all electric: Sur-Ron, Talaria and Stark Varg, plus kids bikes, batteries and parts. Free freight over $500. Shop now.',
    h1: 'Dirt Motorcycles for Sale: Shop All Electric Models',
    keywords: 'dirt motorcycles for sale, dirt bike for sale, motorcycle dirt bikes for sale, motorcycle dirt bikes, dirtbike sales, buy electric motorbike',
    main: 'dirt motorcycles for sale',
    primary: ['dirt bike for sale', 'motorcycle dirt bikes for sale', 'motorcycle dirt bikes', 'dirtbike sales', 'buy electric motorbike'],
  },
  '/electric-dirt-bikes/': {
    title: 'Electric Dirt Bikes for Sale Australia | Adult & Off-Road',
    description: 'Shop electric dirt bikes for sale in Australia: adult, off-road and trail bikes from Sur-Ron, Talaria and E-Ride Pro. Free freight over $500.',
    ogTitle: 'Electric Dirt Bikes for Sale Australia | Adult & Off-Road',
    ogDescription: 'Shop electric dirt bikes for sale in Australia: adult, off-road and trail bikes from Sur-Ron, Talaria and E-Ride Pro. Free freight over $500.',
    h1: 'Electric Dirt Bikes for Sale in Australia',
    keywords: 'electric dirt bikes for sale, electric dirt bike, electric dirt bikes, electric dirtbike, e dirt bike, electric dirt bike for adults, electric off road bike, dirt motorcycles for sale',
    main: 'electric dirt bikes for sale',
    primary: ['electric dirt bike', 'electric dirt bikes', 'electric dirtbike', 'e dirt bike', 'electric dirt bike for adults', 'electric off road bike'],
  },
  '/electric-dirt-bikes/cheap/': {
    title: 'Low Cost Dirt Bike | Cheap Electric Dirt Bikes From $899',
    description: 'Find a low cost dirt bike: cheap electric dirt bikes from $899, youth and adult models, free freight over $500 and a 12-month warranty. Shop now.',
    ogTitle: 'Low Cost Dirt Bike | Cheap Electric Dirt Bikes From $899',
    ogDescription: 'Find a low cost dirt bike: cheap electric dirt bikes from $899, youth and adult models, free freight over $500 and a 12-month warranty. Shop now.',
    h1: 'Low Cost Dirt Bike Range: Cheap Electric Dirt Bikes for Sale',
    keywords: 'low cost dirt bike, affordable dirt bikes for sale, cheap electric dirt bike, cheap e dirt bike, electric dirt bike cheap, affordable electric dirt bike',
    main: 'low cost dirt bike',
    primary: ['affordable dirt bikes for sale', 'cheap electric dirt bike', 'cheap e dirt bike', 'electric dirt bike cheap', 'affordable electric dirt bike'],
  },
  '/electric-dirt-bikes/kids/': {
    title: 'Electric Dirt Bike for Kids Australia | Youth Bikes $899+',
    description: 'Electric dirt bike for kids in Australia: youth bikes by age and size from $899. 12-month warranty and free freight over $500.',
    ogTitle: 'Electric Dirt Bike for Kids Australia | Youth Bikes $899+',
    ogDescription: 'Electric dirt bike for kids in Australia: youth bikes by age and size from $899. 12-month warranty and free freight over $500.',
    h1: 'Electric Dirt Bikes for Kids: Youth Bikes for Sale in Australia',
    keywords: 'electric dirt bike for kids, electric dirt bike kids, electric kids dirt bike, electric dirt bikes for kids, kids electric dirtbike, childrens electric dirt bike, kids electric dirt bike, dirt bike for kids, childs dirt bike',
    main: 'electric dirt bike for kids',
    primary: ['electric dirt bike kids', 'electric kids dirt bike', 'electric dirt bikes for kids', 'kids electric dirtbike', 'childrens electric dirt bike', 'kids electric dirt bike', 'dirt bike for kids'],
  },
  '/electric-dirt-bikes/sur-ron/': {
    title: 'Surron for Sale Australia | Sur-Ron Electric Bike Prices',
    description: 'Surron for sale in Australia: Light Bee X, Ultra Bee and more with Sur-Ron electric bike prices, free freight over $500 and warranty.',
    ogTitle: 'Surron for Sale Australia | Sur-Ron Electric Bike Prices',
    ogDescription: 'Surron for sale in Australia: Light Bee X, Ultra Bee and more with Sur-Ron electric bike prices, free freight over $500 and warranty.',
    h1: 'Surron for Sale in Australia: Sur-Ron Electric Bike Prices',
    keywords: 'surron for sale, sur ron ebike for sale, surron electric bike for sale, surrons for sale, sur ron electric bike price',
    main: 'surron for sale',
    primary: ['sur ron ebike for sale', 'surron electric bike for sale', 'surrons for sale', 'sur ron electric bike price'],
  },
  '/electric-bikes/': {
    title: 'E-Bikes for Sale Australia | Electric Bikes & E-Motos',
    description: 'E-bikes for sale in Australia: electric bikes, e-motos and mopeds with prices and specs, free insured freight over $500 and a 12-month warranty.',
    ogTitle: 'E-Bikes for Sale Australia | Electric Bikes & E-Motos',
    ogDescription: 'E-bikes for sale in Australia: electric bikes, e-motos and mopeds with prices and specs, free insured freight over $500 and a 12-month warranty.',
    h1: 'E-Bikes for Sale in Australia: Electric Bikes and E-Motos',
    keywords: 'e-bikes for sale, electric bikes australia, electric bikes for sale australia, electric bikes on sale, e bike price, e bike price in australia, australian e bikes',
    main: 'e-bikes for sale',
    primary: ['electric bikes australia', 'electric bikes for sale australia', 'electric bikes on sale', 'e bike price', 'e bike price in australia', 'australian e bikes'],
  },
  '/electric-bikes/cheap/': {
    title: 'Cheap Electric Bikes for Sale Australia | Low Cost E-Bikes',
    description: 'Cheap electric bikes for sale in Australia: low cost e-bikes and kids bikes with free freight over $500 and a 12-month warranty.',
    ogTitle: 'Cheap Electric Bikes for Sale Australia | Low Cost E-Bikes',
    ogDescription: 'Cheap electric bikes for sale in Australia: low cost e-bikes and kids bikes with free freight over $500 and a 12-month warranty.',
    h1: 'Cheap Electric Bikes for Sale in Australia',
    keywords: 'cheap electric bikes for sale, cheap electric bikes, cheap electric bikes australia, electric bike cheap, cheapest electric bike australia, cheap e bikes australia, low cost electric bike',
    main: 'cheap electric bikes for sale',
    primary: ['cheap electric bikes', 'cheap electric bikes australia', 'electric bike cheap', 'cheapest electric bike australia', 'cheap e bikes australia', 'low cost electric bike'],
  },
  '/electric-motor-bikes/': {
    title: 'Electric Motorbikes for Sale Australia | Road & Off-Road',
    description: 'Electric motorbikes for sale in Australia: road-legal mopeds, off-road bikes and kids models. Free freight over $500 from NSW.',
    ogTitle: 'Electric Motorbikes for Sale Australia | Road & Off-Road',
    ogDescription: 'Electric motorbikes for sale in Australia: road-legal mopeds, off-road bikes and kids models. Free freight over $500 from NSW.',
    h1: 'Electric Motorbikes for Sale in Australia',
    keywords: 'electric motorbikes for sale, electric motorbikes australia, electric motorbike, electric motorbike australia, electric motor bike, electric motor bikes, e motorbike',
    main: 'electric motorbikes for sale',
    primary: ['electric motorbikes australia', 'electric motorbike', 'electric motorbike australia', 'electric motor bike', 'electric motor bikes', 'e motorbike'],
  },
  '/electric-motorcycles/': {
    title: 'Electric Motorcycle for Sale Australia | Road & Off-Road',
    description: 'Electric motorcycle for sale in Australia: road-legal and off-road models with free freight over $500 and a 12-month warranty.',
    ogTitle: 'Electric Motorcycle for Sale Australia | Road & Off-Road',
    ogDescription: 'Electric motorcycle for sale in Australia: road-legal and off-road models with free freight over $500 and a 12-month warranty.',
    h1: 'Electric Motorcycles for Sale in Australia',
    keywords: 'electric motorcycle for sale, electric motorcycle, electric motorcycle australia, electric motorcycles for sale, electric motorcycles, e motorcycle',
    main: 'electric motorcycle for sale',
    primary: ['electric motorcycle', 'electric motorcycle australia', 'electric motorcycles for sale', 'electric motorcycles', 'e motorcycle'],
  },
  '/electric-motor-bikes/commuter-mopeds/': {
    title: 'Electric Moped Australia | Road-Legal Moped Prices & Stock',
    description: 'Electric moped Australia: road-legal LAMS mopeds with moped prices, free freight over $500 and a 12-month warranty.',
    ogTitle: 'Electric Moped Australia | Road-Legal Moped Prices & Stock',
    ogDescription: 'Electric moped Australia: road-legal LAMS mopeds with moped prices, free freight over $500 and a 12-month warranty.',
    h1: 'Electric Moped Australia: Mopeds & Commuter E-Bikes for Sale',
    keywords: 'moped prices, electric motorcycle moped, electric moped bike, best electric moped australia, road registered electric bike, electric mopeds cheap',
    main: 'moped prices',
    primary: ['electric motorcycle moped', 'electric moped bike', 'best electric moped australia', 'road registered electric bike', 'electric mopeds cheap'],
  },
  '/electric-motor-bikes/best-electric-bikes-australia/': {
    title: 'Best Electric Bike Australia 2026 | Top 10 Ranked',
    description: 'Best electric bike Australia 2026: the top 10 ranked by price, range and rider type, with where to buy and what each costs.',
    ogTitle: 'Best Electric Bike Australia 2026 | Top 10 Ranked',
    ogDescription: 'Best electric bike Australia 2026: the top 10 ranked by price, range and rider type, with where to buy and what each costs.',
    h1: 'Best Electric Bike Australia 2026: Expert Buyer\'s Guide',
    keywords: 'best electric bike australia, best electric bikes australia, best e bikes australia, best ebike australia',
    main: 'best electric bike australia',
    primary: ['best electric bikes australia', 'best e bikes australia', 'best ebike australia'],
  },
  '/electric-motor-bikes/e-bike-laws-australia/': {
    title: 'Electric Motorcycle Road Legal? E-Bike Laws Australia 2026',
    description: 'Is an electric motorcycle road legal in Australia? E-bike, moped and electric motorbike rules for NSW, VIC, QLD and WA in 2026. Read before buying.',
    ogTitle: 'Electric Motorcycle Road Legal? E-Bike Laws Australia 2026',
    ogDescription: 'Is an electric motorcycle road legal in Australia? E-bike, moped and electric motorbike rules for NSW, VIC, QLD and WA in 2026. Read before buying.',
    h1: 'Electric Motorcycle Road Legal Rules: Electric Bike Laws Australia 2026',
    keywords: 'electric motorcycle road legal, road legal electric motorcycle, electric motorbike road legal, street legal electric bike, nsw e-bike number plates, road registerable dirt bikes',
    main: 'electric motorcycle road legal',
    primary: ['road legal electric motorcycle', 'electric motorbike road legal', 'street legal electric bike', 'nsw e-bike number plates', 'road registerable dirt bikes'],
  },
  '/electric-motor-bikes/kids/': {
    title: 'Kids Electric Bike for Sale Australia | Motorbikes Ages 3-16',
    description: 'Kids electric bike and motorbike range for ages 3 to 16: childs electric motorcycles with safety limits. Free freight over $500.',
    ogTitle: 'Kids Electric Bike for Sale Australia | Motorbikes Ages 3-16',
    ogDescription: 'Kids electric bike and motorbike range for ages 3 to 16: childs electric motorcycles with safety limits. Free freight over $500.',
    h1: 'Kids Electric Bikes & Motorbikes for Sale in Australia',
    keywords: 'kids electric bike, childs electric motorcycle, kids electric motorbike, childrens electric motorbike, children electric bike, electric motorbike kids, electric bike kids',
    main: 'kids electric bike',
    primary: ['childs electric motorcycle', 'kids electric motorbike', 'childrens electric motorbike', 'children electric bike', 'electric motorbike kids', 'electric bike kids'],
  },
  '/electric-motor-bikes/rtr-ebike/': {
    title: 'RTR eBike for Sale Australia | Buy RTR E Bike Online',
    description: 'RTR eBike for sale in Australia: RTR electric bikes for off-road riding with prices shown. Free freight over $500 and Australian support.',
    ogTitle: 'RTR eBike for Sale Australia | Buy RTR E Bike Online',
    ogDescription: 'RTR eBike for sale in Australia: RTR electric bikes for off-road riding with prices shown. Free freight over $500 and Australian support.',
    h1: 'RTR eBike for Sale in Australia: Off-Road Electric Bikes',
    keywords: 'rtr e bike, rtr ebike, rtr electric bike, rtr bike, rtr electric bikes, rtr bikes',
    main: 'rtr e bike',
    primary: ['rtr ebike', 'rtr electric bike', 'rtr bike', 'rtr electric bikes', 'rtr bikes'],
  },
  '/electric-motor-bikes/sydney/': {
    title: 'E Bikes for Sale Sydney | Electric Bikes Sydney Delivery',
    description: 'E bikes for sale in Sydney: electric bikes, e-motos and mopeds delivered from Mittagong NSW. Free freight over $500.',
    ogTitle: 'E Bikes for Sale Sydney | Electric Bikes Sydney Delivery',
    ogDescription: 'E bikes for sale in Sydney: electric bikes, e-motos and mopeds delivered from Mittagong NSW. Free freight over $500.',
    h1: 'E Bikes for Sale in Sydney: Electric Bikes with NSW Delivery',
    keywords: 'e bikes for sale sydney, ebike sydney, electric bike sydney, electric bike for sale sydney, electric bikes for sale sydney',
    main: 'e bikes for sale sydney',
    primary: ['ebike sydney', 'electric bike sydney', 'electric bike for sale sydney', 'electric bikes for sale sydney'],
  },
  '/electric-motor-bikes/melbourne/': {
    title: 'Electric Bikes for Sale Melbourne | E Bikes Melbourne VIC',
    description: 'Electric bikes for sale in Melbourne: e bikes, mopeds and e-motos with VIC delivery. Free freight over $500, 12-month warranty.',
    ogTitle: 'Electric Bikes for Sale Melbourne | E Bikes Melbourne VIC',
    ogDescription: 'Electric bikes for sale in Melbourne: e bikes, mopeds and e-motos with VIC delivery. Free freight over $500, 12-month warranty.',
    h1: 'Electric Bikes for Sale in Melbourne: Delivery to VIC',
    keywords: 'electric bikes for sale melbourne, electric bikes melbourne, e bikes melbourne, melbourne ebikes, electric bicycle melbourne, electric moped melbourne, electric bike for sale melbourne',
    main: 'electric bikes for sale melbourne',
    primary: ['electric bikes melbourne', 'e bikes melbourne', 'melbourne ebikes', 'electric bicycle melbourne', 'electric moped melbourne', 'electric bike for sale melbourne'],
  },
  '/electric-motor-bikes/perth/': {
    title: 'Electric Bikes for Sale Perth | E Bikes Perth WA Delivery',
    description: 'Electric bikes for sale in Perth: e bikes, mopeds and e-motos delivered to WA. Free freight over $500 and 12-month warranty.',
    ogTitle: 'Electric Bikes for Sale Perth | E Bikes Perth WA Delivery',
    ogDescription: 'Electric bikes for sale in Perth: e bikes, mopeds and e-motos delivered to WA. Free freight over $500 and 12-month warranty.',
    h1: 'Electric Bikes for Sale in Perth: Delivery to WA',
    keywords: 'electric bikes for sale perth, electric bikes perth, e bikes perth, electric bikes perth australia, e bike perth, electric bicycle perth wa, electric moped perth',
    main: 'electric bikes for sale perth',
    primary: ['electric bikes perth', 'e bikes perth', 'electric bikes perth australia', 'e bike perth', 'electric bicycle perth wa', 'electric moped perth'],
  },
  '/electric-motor-bikes/brisbane/': {
    title: 'Electric Bikes for Sale Brisbane | E Bikes Brisbane QLD',
    description: 'Electric bikes for sale in Brisbane: e bikes and e-motos with QLD delivery. Free freight over $500 and a 12-month warranty.',
    ogTitle: 'Electric Bikes for Sale Brisbane | E Bikes Brisbane QLD',
    ogDescription: 'Electric bikes for sale in Brisbane: e bikes and e-motos with QLD delivery. Free freight over $500 and a 12-month warranty.',
    h1: 'Electric Bikes for Sale in Brisbane: Delivery to QLD',
    keywords: 'electric bikes for sale brisbane, electric motorbike brisbane, used electric bikes brisbane, electric bike for sale brisbane, e bikes for sale brisbane',
    main: 'electric bikes for sale brisbane',
    primary: ['electric motorbike brisbane', 'used electric bikes brisbane', 'electric bike for sale brisbane', 'e bikes for sale brisbane'],
  },
  '/electric-bike-batteries/': {
    title: 'Electric Bike Batteries Australia | 60V-84V Lithium Packs',
    description: 'Electric bike batteries in Australia: 60V to 84V lithium packs and chargers for e bikes and dirt bikes. Free freight over $500.',
    ogTitle: 'Electric Bike Batteries Australia | 60V-84V Lithium Packs',
    ogDescription: 'Electric bike batteries in Australia: 60V to 84V lithium packs and chargers for e bikes and dirt bikes. Free freight over $500.',
    h1: 'Electric Bike Batteries Australia: Lithium Packs & Chargers',
    keywords: 'electric bike batteries australia, ebike batteries australia, e bike battery, e bike batteries, battery electric bicycle, batteries for electric bicycles, e cycle battery',
    main: 'electric bike batteries australia',
    primary: ['ebike batteries australia', 'e bike battery', 'e bike batteries', 'battery electric bicycle', 'batteries for electric bicycles', 'e cycle battery'],
  },
  '/accessories/': {
    title: 'E Bike Parts Australia | Chargers, 72V Batteries & More',
    description: 'E bike parts in Australia: chargers, 72V batteries, controllers and accessories for electric dirt bikes. Free freight over $500.',
    ogTitle: 'E Bike Parts Australia | Chargers, 72V Batteries & More',
    ogDescription: 'E bike parts in Australia: chargers, 72V batteries, controllers and accessories for electric dirt bikes. Free freight over $500.',
    h1: 'E Bike Parts Australia: Chargers, 72V Batteries & Accessories',
    keywords: 'e bike parts australia, electric bike parts australia, charger for e bike, e bike chargers, charger for ebike',
    main: 'e bike parts australia',
    primary: ['electric bike parts australia', 'charger for e bike', 'e bike chargers', 'charger for ebike'],
  },
  '/electric-fat-tyre-bikes/': {
    title: 'Electric Fat Bikes for Sale Australia | Fat Tyre E-Bikes',
    description: 'Electric fat bikes for sale in Australia: fat tyre e-bikes and beach cruisers with free freight over $500 and 12-month warranty.',
    ogTitle: 'Electric Fat Bikes for Sale Australia | Fat Tyre E-Bikes',
    ogDescription: 'Electric fat bikes for sale in Australia: fat tyre e-bikes and beach cruisers with free freight over $500 and 12-month warranty.',
    h1: 'Electric Fat Bikes & Beach Cruisers for Sale in Australia',
    keywords: 'beach cruiser for sale, fat tyre electric bike, electric fat bike, e bike cruiser, best fat tyre electric bike australia, fat bike australia, cruiser electric bike australia',
    main: 'beach cruiser for sale',
    primary: ['fat tyre electric bike', 'electric fat bike', 'e bike cruiser', 'best fat tyre electric bike australia', 'fat bike australia', 'cruiser electric bike australia'],
  },
  '/electric-mini-bikes/': {
    title: 'Mini Electric Bikes for Sale Australia | Mini E-Bikes',
    description: 'Mini electric bikes for sale in Australia: mini e-bikes and fat-tyre minis for kids and teens. Free freight over $500.',
    ogTitle: 'Mini Electric Bikes for Sale Australia | Mini E-Bikes',
    ogDescription: 'Mini electric bikes for sale in Australia: mini e-bikes and fat-tyre minis for kids and teens. Free freight over $500.',
    h1: 'Mini Electric Bikes for Sale in Australia',
    keywords: 'mini e bikes, mini e bike, electric mini bike, mini electric bike, mini ebike, mini ebikes, mini electric bikes, electric mini bike motorcycle',
    main: 'mini e bikes',
    primary: ['mini e bike', 'electric mini bike', 'mini electric bike', 'mini ebike', 'mini ebikes', 'mini electric bikes', 'electric mini bike motorcycle'],
  },
  '/electric-motocross-bikes/': {
    title: 'Electric Motocross Bikes for Sale Australia | MX & Enduro',
    description: 'Electric motocross bikes for sale in Australia: Stark Varg, Sur-Ron and KTM SX-E. Free freight over $500, 12-month warranty.',
    ogTitle: 'Electric Motocross Bikes for Sale Australia | MX & Enduro',
    ogDescription: 'Electric motocross bikes for sale in Australia: Stark Varg, Sur-Ron and KTM SX-E. Free freight over $500, 12-month warranty.',
    h1: 'Electric Motocross Bikes for Sale in Australia',
    keywords: 'electric motocross bike, electric motocross motorcycle, e motocross bike, electric mx bike, electric motocross bikes',
    main: 'electric motocross bike',
    primary: ['electric motocross motorcycle', 'e motocross bike', 'electric mx bike', 'electric motocross bikes'],
  },
  '/helmets/': {
    title: "Dirt Bike Helmet Range Australia | O’Neal From $129",
    description: "Dirt bike helmet range from O'Neal: adult and youth motocross helmets from $129, sizes youth M to adult 2XL, delivered Australia-wide. Shop now.",
    ogTitle: "Dirt Bike Helmet Range Australia | O’Neal From $129",
    ogDescription: "Dirt bike helmet range from O'Neal: adult and youth motocross helmets from $129, sizes youth M to adult 2XL, delivered Australia-wide. Shop now.",
    h1: 'Dirt Bike Helmet Range: Motocross Helmets for Adults and Youth',
    keywords: 'dirt bike helmet',
    main: 'dirt bike helmet',
    primary: [],
  },
  '/electric-pit-bikes/': {
    title: 'Electric Pit Bike for Sale Australia | Pit Bikes AU',
    description: 'Electric pit bike for sale in Australia: fast electric pit bikes and e pit bikes with free freight over $500 and warranty.',
    ogTitle: 'Electric Pit Bike for Sale Australia | Pit Bikes AU',
    ogDescription: 'Electric pit bike for sale in Australia: fast electric pit bikes and e pit bikes with free freight over $500 and warranty.',
    h1: 'Electric Pit Bikes for Sale in Australia',
    keywords: 'electric pit bike, pit bike, pit bikes, pit bikes australia, electric pit bikes, e pit bike, fast electric pit bike',
    main: 'electric pit bike',
    primary: ['pit bike', 'pit bikes', 'pit bikes australia', 'electric pit bikes', 'e pit bike', 'fast electric pit bike'],
  },
  '/electric-balance-bikes/': {
    title: 'Electric Balance Bike for Sale Australia | Kids From $699',
    description: 'Electric balance bike for sale in Australia: kids e-balance bikes from $699 with free freight over $500 and warranty.',
    ogTitle: 'Electric Balance Bike for Sale Australia | Kids From $699',
    ogDescription: 'Electric balance bike for sale in Australia: kids e-balance bikes from $699 with free freight over $500 and warranty.',
    h1: 'Electric Balance Bikes for Kids: For Sale in Australia',
    keywords: 'electric balance bike, electric balance bikes, electric balance bike for kids, balance bike electric, electric balance bike australia',
    main: 'electric balance bike',
    primary: ['electric balance bikes', 'electric balance bike for kids', 'balance bike electric', 'electric balance bike australia'],
  },
  '/brands/': {
    title: 'Electric Bike Brands Australia | Sur-Ron, Talaria & More',
    description: 'Electric bike brands in Australia: Sur-Ron, Talaria, Stark Varg and E-Ride Pro compared with models and prices.',
    ogTitle: 'Electric Bike Brands Australia | Sur-Ron, Talaria & More',
    ogDescription: 'Electric bike brands in Australia: Sur-Ron, Talaria, Stark Varg and E-Ride Pro compared with models and prices.',
    h1: 'Electric Bike Brands in Australia: Sur-Ron, Talaria, Stark Varg & More',
    keywords: 'electric bike brands australia, dirt bike brand, popular e bikes, top e bikes',
    main: 'electric bike brands australia',
    primary: ['dirt bike brand', 'popular e bikes', 'top e bikes'],
  },
  '/faq/': {
    title: 'Ebikes Cost, Delivery & Laws | Electric Dirt Bike FAQ',
    description: 'What do ebikes cost in Australia? Answers on prices, delivery to every state, warranty, road laws and paying with crypto or PayID. Read the FAQ.',
    ogTitle: 'Ebikes Cost, Delivery & Laws | Electric Dirt Bike FAQ',
    ogDescription: 'What do ebikes cost in Australia? Answers on prices, delivery to every state, warranty, road laws and paying with crypto or PayID. Read the FAQ.',
    h1: 'Ebikes Cost, Delivery and Laws: Electric Dirt Bike FAQ',
    keywords: 'ebikes cost',
    main: 'ebikes cost',
    primary: [],
  },
  '/blog/': {
    title: 'Electric Bicycle Reviews Australia & Guides | EDBA Blog',
    description: 'Electric bicycle reviews Australia riders can use: buying guides, dirt bike reviews, laws, battery tips and advice from our NSW team. Read the blog.',
    ogTitle: 'Electric Bicycle Reviews Australia & Guides | EDBA Blog',
    ogDescription: 'Electric bicycle reviews Australia riders can use: buying guides, dirt bike reviews, laws, battery tips and advice from our NSW team. Read the blog.',
    h1: 'Electric Bicycle Reviews Australia: Guides and Riding Tips',
    keywords: 'electric bicycle reviews australia',
    main: 'electric bicycle reviews australia',
    primary: [],
  },
  '/electric-motor-bikes/gold-coast/': {
    title: 'Electric Bicycle Gold Coast | E Bikes for Sale QLD Delivery',
    description: 'Electric bicycle Gold Coast: e bikes, mopeds and e-motos delivered to QLD. Free freight over $500 and a 12-month warranty.',
    ogTitle: 'Electric Bicycle Gold Coast | E Bikes for Sale QLD Delivery',
    ogDescription: 'Electric bicycle Gold Coast: e bikes, mopeds and e-motos delivered to QLD. Free freight over $500 and a 12-month warranty.',
    h1: 'Electric Bicycle Gold Coast: E Bikes for Sale with QLD Delivery',
    keywords: 'electric bicycle gold coast, electric bike gold coast',
    main: 'electric bicycle gold coast',
    primary: ['electric bike gold coast'],
  },
  '/electric-motor-bikes/townsville/': {
    title: 'Electric Bikes Townsville | E Bikes for Sale QLD Delivery',
    description: 'Electric bikes Townsville: e bikes, mopeds and e-motos delivered to North QLD. Free freight over $500, 12-month warranty.',
    ogTitle: 'Electric Bikes Townsville | E Bikes for Sale QLD Delivery',
    ogDescription: 'Electric bikes Townsville: e bikes, mopeds and e-motos delivered to North QLD. Free freight over $500, 12-month warranty.',
    h1: 'Electric Bikes Townsville: E Bikes for Sale with QLD Delivery',
    keywords: 'electric bikes townsville, e bikes townsville, electric bike townsville',
    main: 'electric bikes townsville',
    primary: ['e bikes townsville', 'electric bike townsville'],
  },
};

// Extra FAQ entries. Navigational keywords (brand / city) and transactional questions.
// Every fact below comes from product pages or site policy in src/config/site.ts.
export interface SeoFaq { question: string; answer: string; keywords: string[]; }

export const FAQ_SEO: SeoFaq[] = [
  {
    question: 'Where can I buy an electric dirt bike for sale in Australia?',
    answer: 'Electric Dirt Bike Australia sells electric dirt bikes online and ships Australia-wide from our Mittagong NSW 2575 workshop. Browse electric dirt bikes for sale in the shop, choose your model and check out with crypto, PayID or bank transfer (10% off with crypto or PayID). Orders over $500 AUD ship free and every bike carries a 12-month Australian warranty.',
    keywords: ['electric dirt bike for sale', 'buy electric dirt bike', 'electric dirt bikes for sale'],
  },
  {
    question: 'Do you sell electric motorbikes and electric motorcycles for sale in Australia?',
    answer: 'Yes. Our electric motorbike range includes off-road bikes, road-legal commuter mopeds (NIU NQi GT, Super Soco CPx, Vmoto Soco TC-Max) and RTR off-road electric bikes. Each product page lists power, battery, range and whether the model is road-legal, so you can compare electric motorbikes for sale before you buy.',
    keywords: ['electric motorbikes for sale', 'electric motorcycle for sale', 'electric motorbike australia'],
  },
  {
    question: 'Do you sell kids electric bikes and childs electric motorcycles?',
    answer: 'Yes. Our kids electric bike range runs from the EDBA Moto 50 for ages 3–6 ($1,290) and the Razor MX650 ($899) up to the OSET 20.0 Racing Junior for ages 6–14 ($4,290), the Torrot Motocross Two Junior ($3,690), and the KTM SX-E 5 and Husqvarna EE 5 youth electric motocross bikes for ages 4–10. See the kids page for every childs electric motorcycle and childrens electric dirt bike in stock.',
    keywords: ['kids electric bike', 'childs electric motorcycle', 'childrens electric dirt bike', 'kids electric motorbike'],
  },
  {
    question: 'Where can I buy an E-Ride Pro in Australia?',
    answer: 'We stock the E-Ride Pro-SS 2.0 (72V 40Ah, 12kW) at $8,690 and the E-Ride Pro-SR (72V 45Ah, 15kW peak) at $9,990. Both ship Australia-wide from Mittagong NSW with a 12-month Australian warranty. Open the E-Ride Pro product pages from the shop or the brands page for full specifications.',
    keywords: ['e ride pro', 'e ride pro australia', 'e-ride pro ss'],
  },
  {
    question: 'Do you deliver electric bikes to Brisbane, Sydney, Melbourne and Perth?',
    answer: 'Yes. We deliver electric bikes, electric motorbikes and electric dirt bikes to every state, including Brisbane, Sydney, Melbourne, Perth, Adelaide and regional areas, from our Mittagong NSW 2575 workshop. Free insured freight applies to orders over $500 AUD. See the Melbourne and Perth pages for local delivery details, or the Shipping & Delivery page for freight terms.',
    keywords: ['brisbane electric bikes', 'electric bikes in brisbane', 'electric bikes for sale melbourne', 'electric bikes for sale perth'],
  },
  {
    question: 'Do you sell RTR eBikes in Australia?',
    answer: 'Yes. We stock the RTR eBike Pro ($3,490) and the RTR eBike S Classic ($2,790). They are RTR (Ready To Rip) electric bikes sold for off-road riding on private property and designated off-road areas, not for public roads. See the RTR eBike page for the full RTR e bike range.',
    keywords: ['rtr ebike', 'rtr e bike', 'rtr electric bike'],
  },
  {
    question: 'Do you sell electric mopeds in Australia?',
    answer: 'Yes. Our road-legal electric mopeds are the NIU NQi GT ($5,990, 3,000W, 100km range with dual battery), the Super Soco CPx ($5,490, 3kW) and the Vmoto Soco TC-Max ($8,990, 5kW). The NIU NQi GT is LAMS approved for L and P-plate riders. See the electric mopeds page for specifications and prices.',
    keywords: ['electric moped australia', 'moped prices', 'electric motorcycle moped'],
  },
  {
    question: 'How much do electric bikes cost in Australia?',
    answer: 'Electric bike prices at Electric Dirt Bike Australia start at $2,190 for fat tyre e-bikes, with the RTR eBike S Classic from $2,790 and the RTR eBike Pro at $3,490. Electric mopeds run from $5,490, adult electric dirt bikes from $5,490 up to $18,990, and kids electric bikes from $899. All prices are in AUD and include GST. Pay with crypto or PayID for 10% off.',
    keywords: ['electric bike price', 'how much are electric bikes', 'electric bikes for sale'],
  },
  {
    question: 'Are electric bikes legal in NSW, Queensland and Victoria?',
    answer: 'Rules depend on the type of bike. Pedal-assist e-bikes that meet the Australian 250W, 25 km/h assist standard, like the road-compliant Ampd Bros e-bikes, are treated as bicycles and need no registration, and no licence outside Queensland. Higher-powered electric motorbikes are different: they are supplied for private property and off-road parks, or must be registered as motorcycles or mopeds. Rules differ by state, so check your state transport authority and read our electric bike laws guide.',
    keywords: ['electric bike laws australia', 'electric bike laws qld', 'electric bike regulations nsw'],
  },
  {
    question: 'What is the difference between an electric dirt bike and an electric motorbike?',
    answer: 'An electric dirt bike is built for off-road riding on private property, bush tracks and motocross parks, with long-travel suspension and knobby tyres. An electric motorbike or moped is typically built for roads, with lights, mirrors and registration, such as our LAMS-approved NIU NQi GT. We sell both, so you can buy the right electric bike for where you ride.',
    keywords: ['electric motorbike', 'electric dirt bike', 'electric motorcycle moped'],
  },
];

// Merges the base FAQ (src/config/site.ts, left untouched) with the keyword-led entries above.
// One base answer is corrected: it said kids bikes start at $3,690 but the catalogue starts at $899.
export interface FaqEntry { question: string; answer: string; }
export function buildFaq(base: FaqEntry[], extra: number = FAQ_SEO.length): FaqEntry[] {
  const fixed = base.map((f) =>
    f.question === 'How much does an electric dirt bike cost in Australia?'
      ? {
          question: f.question,
          answer: 'Kids electric dirt bikes start from $899 AUD (Razor MX650) and $1,290 (EDBA Moto 50, ages 3–6). Mid-range adult performance bikes like the Sur-Ron Light Bee X are $6,490 AUD and the Talaria Sting R MX4 is $7,290 AUD. High-performance motocross bikes like the Stark Varg EX 80HP are $18,990 AUD. All prices include GST, with free Australia-wide delivery on orders over $500.',
        }
      : f,
  );
  return [...fixed, ...FAQ_SEO.slice(0, extra).map(({ question, answer }) => ({ question, answer }))];
}

export function seoFor(path: string): PageSeo {
  const s = PAGE_SEO[path];
  if (!s) throw new Error(`No SEO entry for ${path}`);
  return s;
}
