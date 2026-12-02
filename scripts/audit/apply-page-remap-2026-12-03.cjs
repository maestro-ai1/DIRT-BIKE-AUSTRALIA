// One-off: page keyword remap 2026-12-03 (replaces KD>28, low-volume and non-T/C picks with Semrush AU bank keywords).
// Edits src/config/seo.ts PAGE_SEO in place. Re-running is safe.
const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '../../');
const file = path.join(R, 'src/config/seo.ts');
let t = fs.readFileSync(file, 'utf8');

const C = {
  '/': { sec: ['electric dirt bike australia', 'electric dirtbike australia', 'electric dirt bike motorcycles', 'e dirt bikes', 'best electric dirt bikes'] },
  '/shop/': {
    main: 'dirt motorcycles for sale',
    sec: ['dirt bike for sale', 'motorcycle dirt bikes for sale', 'motorcycle dirt bikes', 'dirtbike sales', 'buy electric motorbike'],
    title: 'Dirt Motorcycles for Sale | Shop Electric Models Australia',
    h1: 'Dirt Motorcycles for Sale: Shop All Electric Models',
    description: 'Dirt motorcycles for sale, all electric: Sur-Ron, Talaria and Stark Varg, plus kids bikes, batteries and parts. Free freight over $500. Shop now.',
  },
  '/electric-dirt-bikes/cheap/': {
    main: 'low cost dirt bike',
    sec: ['affordable dirt bikes for sale', 'cheap electric dirt bike', 'cheap e dirt bike', 'electric dirt bike cheap', 'affordable electric dirt bike'],
    title: 'Low Cost Dirt Bike | Cheap Electric Dirt Bikes From $899',
    h1: 'Low Cost Dirt Bike Range: Cheap Electric Dirt Bikes for Sale',
    description: 'Find a low cost dirt bike: cheap electric dirt bikes from $899, youth and adult models, free freight over $500 and a 12-month warranty. Shop now.',
  },
  '/electric-bikes/': {
    main: 'e-bikes for sale',
    sec: ['electric bikes australia', 'electric bikes for sale australia', 'electric bikes on sale', 'e bike price', 'e bike price in australia', 'australian e bikes'],
    title: 'E-Bikes for Sale Australia | Electric Bikes & E-Motos',
    h1: 'E-Bikes for Sale in Australia: Electric Bikes and E-Motos',
    description: 'E-bikes for sale in Australia: electric bikes, e-motos and mopeds with prices and specs, free insured freight over $500 and a 12-month warranty.',
  },
  '/electric-motor-bikes/': { sec: ['electric motorbikes australia', 'electric motorbike', 'electric motorbike australia', 'electric motor bike', 'electric motor bikes', 'e motorbike'] },
  '/electric-motorcycles/': { sec: ['electric motorcycle', 'electric motorcycle australia', 'electric motorcycles for sale', 'electric motorcycles', 'e motorcycle'] },
  '/electric-motor-bikes/commuter-mopeds/': { sec: ['electric motorcycle moped', 'electric moped bike', 'best electric moped australia', 'road registered electric bike', 'electric mopeds cheap'] },
  '/electric-motor-bikes/e-bike-laws-australia/': {
    main: 'electric motorcycle road legal',
    sec: ['road legal electric motorcycle', 'electric motorbike road legal', 'street legal electric bike', 'nsw e-bike number plates', 'road registerable dirt bikes'],
    title: 'Electric Motorcycle Road Legal? E-Bike Laws Australia 2026',
    h1: 'Electric Motorcycle Road Legal Rules: Electric Bike Laws Australia 2026',
    description: 'Is an electric motorcycle road legal in Australia? E-bike, moped and electric motorbike rules for NSW, VIC, QLD and WA in 2026. Read before buying.',
  },
  // ranked page: title and H1 stay
  '/electric-motor-bikes/rtr-ebike/': { main: 'rtr e bike', sec: ['rtr ebike', 'rtr electric bike', 'rtr bike', 'rtr electric bikes', 'rtr bikes'] },
  '/electric-motor-bikes/sydney/': { sec: ['ebike sydney', 'electric bike sydney', 'electric bike for sale sydney', 'electric bikes for sale sydney'] },
  '/electric-motor-bikes/melbourne/': { sec: ['electric bikes melbourne', 'e bikes melbourne', 'melbourne ebikes', 'electric bicycle melbourne', 'electric moped melbourne', 'electric bike for sale melbourne'] },
  '/electric-motor-bikes/perth/': { sec: ['electric bikes perth', 'e bikes perth', 'electric bikes perth australia', 'e bike perth', 'electric bicycle perth wa', 'electric moped perth'] },
  '/electric-motor-bikes/brisbane/': { sec: ['electric motorbike brisbane', 'used electric bikes brisbane', 'electric bike for sale brisbane', 'e bikes for sale brisbane'] },
  '/electric-mini-bikes/': { main: 'mini e bikes', sec: ['mini e bike', 'electric mini bike', 'mini electric bike', 'mini ebike', 'mini ebikes', 'mini electric bikes', 'electric mini bike motorcycle'] },
  '/electric-motocross-bikes/': { main: 'electric motocross bike', sec: ['electric motocross motorcycle', 'e motocross bike', 'electric mx bike', 'electric motocross bikes'] },
  '/electric-pit-bikes/': { main: 'electric pit bike', sec: ['pit bike', 'pit bikes', 'pit bikes australia', 'electric pit bikes', 'e pit bike', 'fast electric pit bike'] },
  '/electric-balance-bikes/': { main: 'electric balance bike', sec: ['electric balance bikes', 'electric balance bike for kids', 'balance bike electric', 'electric balance bike australia'] },
  '/brands/': { sec: ['dirt bike brand', 'popular e bikes', 'top e bikes'] },
  '/faq/': {
    main: 'ebikes cost',
    sec: [],
    title: 'Ebikes Cost, Delivery & Laws | Electric Dirt Bike FAQ',
    h1: 'Ebikes Cost, Delivery and Laws: Electric Dirt Bike FAQ',
    description: 'What do ebikes cost in Australia? Answers on prices, delivery to every state, warranty, road laws and paying with crypto or PayID. Read the FAQ.',
  },
  '/blog/': {
    main: 'electric bicycle reviews australia',
    sec: [],
    title: 'Electric Bicycle Reviews Australia & Guides | EDBA Blog',
    h1: 'Electric Bicycle Reviews Australia: Guides and Riding Tips',
    description: 'Electric bicycle reviews Australia riders can use: buying guides, dirt bike reviews, laws, battery tips and advice from our NSW team. Read the blog.',
  },
};

const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
for (const [p, c] of Object.entries(C)) {
  const start = t.indexOf("\n  '" + p + "': {");
  if (start < 0) throw new Error('no entry ' + p);
  const end = t.indexOf('\n  },', start);
  let b = t.slice(start, end);
  const set = (key, val) => {
    const re = new RegExp('(\\n    ' + key + ': )[^\\n]*');
    if (!re.test(b)) throw new Error(p + ' missing ' + key);
    b = b.replace(re, (_, a) => a + val + ',');
  };
  if (c.title) { set('title', q(c.title)); set('ogTitle', q(c.title)); }
  if (c.description) { set('description', q(c.description)); set('ogDescription', q(c.description)); }
  if (c.h1) set('h1', q(c.h1));
  if (c.main) set('main', q(c.main));
  const main = c.main || (b.match(/\n    main: '((?:[^'\\]|\\.)*)'/) || [])[1];
  set('primary', '[' + c.sec.map(q).join(', ') + ']');
  set('keywords', q([main, ...c.sec].join(', ')));
  t = t.slice(0, start) + b + t.slice(end);
  if (c.title) console.log(p, 'title', c.title.length, 'meta', c.description.length);
}
fs.writeFileSync(file, t);
console.log('pages remapped:', Object.keys(C).length);
