// Hand-checked product keyword map (Semrush AU live reads, Nov 2026 and 2 Dec 2026). Run from anywhere: node scripts/curate-products.cjs
// Every keyword here must exist in the bank with T or C intent, KD <= 28 and volume >= 10, match the product, and have no other owner.
// The script stops if any of that fails. It writes the entries into src/config/product-keywords.json.
// FAQ answers use tokens filled at render time: {price} {crypto} {delivery} {warranty}.
const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
const KW = path.resolve(R, '../new keywords e bikes');
const cwd = process.cwd();
process.chdir(KW);
const { bank } = require(path.join(KW, 'fullbank.cjs'));
process.chdir(cwd);

const f = (q, a, href, label) => ({ question: q, answer: a, href, label });
const BUY = 'It is {price} AUD including GST, or {crypto} AUD when you pay with crypto or PayID. {delivery}';
const SUR = ['/electric-dirt-bikes/sur-ron/', 'Compare the Sur-Ron range'];
const DIRT = ['/electric-dirt-bikes/', 'See all electric dirt bikes'];
const PIT = ['/electric-pit-bikes/', 'Compare electric pit bikes'];
const ACC = ['/accessories/', 'See batteries, chargers and accessories'];
const FAT = ['/electric-fat-tyre-bikes/', 'Compare fat tyre electric bikes'];
const BAL = ['/electric-balance-bikes/', 'Compare electric balance bikes'];
const SHIP = ['/shipping-and-delivery/', 'Shipping and delivery details'];
const WAR = ['/warranty-and-service/', 'Warranty and service details'];

// [slug, primary, secondaries, h1, title, meta, faqs]
const M = [
  ['sur-ron-light-bee-x', 'surron light bee x', ['surron light bee', 'light bee surron', 'surron light bee x price', 'surron light bee x ebike', 'surron light bee x australia'],
    'Surron Light Bee X (60V 40Ah)', 'Surron Light Bee X for Sale in Australia | $6,490',
    'Surron Light Bee X for sale: 6kW peak, 60V 40Ah battery, listed 75 km/h off road and 50 kg. Order online with delivery Australia-wide.', [
      f('What is the Surron Light Bee X price in Australia?', BUY, ...SHIP),
      f('What power and battery does the Surron Light Bee have?', 'The listing shows a 6kW peak motor and a 60V 40Ah (2,400Wh) lithium-ion battery.', ...SUR),
      f('How fast and how far does the Light Bee Surron go?', 'Listed top speed is 75 km/h in off-road mode and range is up to 100 km in eco mode. Real results depend on rider weight, terrain and mode.', ...DIRT),
      f('How long does the Surron Light Bee X ebike take to charge?', 'The listed charge time is 3.5 hours with a standard fast charger.', '/shop/15a-fast-charger-60v-72v/', 'See the 15A smart fast charger'),
      f('Can I order the Surron Light Bee X in Australia with a warranty?', '{warranty} {delivery}', ...WAR)]],
  ['sur-ron-ultra-bee', 'surron ultra bee', ['ultra bee surron', 'surron ultra bee electric dirt bike', 'surron ultra bee top speed', 'surron ultra bee battery', 'surron electric dirt bike'],
    'Surron Ultra Bee (74V 55Ah / 12.5kW)', 'Surron Ultra Bee for Sale in Australia | $10,990',
    'Surron Ultra Bee for sale: 12.5kW peak, 74V 55Ah battery, listed 90 km/h and traction control. Order online with delivery Australia-wide.', [
      f('What is the Surron Ultra Bee top speed?', 'The listed top speed is 90 km/h. Real speed depends on rider weight, terrain, charge and riding mode.', ...DIRT),
      f('What is the Surron Ultra Bee battery size?', 'The listing shows a 74V 55Ah battery (4,070Wh), with a listed range of up to 140 km in eco mode.', ...ACC),
      f('Is the Surron Ultra Bee electric dirt bike full size?', 'It is a mid-weight enduro bike with 19-inch off-road wheels, 240mm adjustable suspension front and rear and a listed weight of 85 kg.', ...SUR),
      f('How much is the Ultra Bee Surron?', BUY, ...SHIP),
      f('What riding aids does this Surron electric dirt bike have?', 'The listing shows SRTC traction control, three riding modes and reverse.', ...SUR)]],
  ['sur-ron-storm-bee-enduro', 'surron storm bee price', ['surron storm bee top speed'],
    'Surron Storm Bee Price: Enduro 104V 55Ah', 'Surron Storm Bee Price: Enduro 104V | $15,490',
    'Surron Storm Bee price for the Enduro is $15,490 AUD: 22.5kW peak, 104V 55Ah battery and a listed 110 km/h. Delivered Australia-wide.', [
      f('What is the Surron Storm Bee price in Australia?', BUY, ...SHIP),
      f('What is the Surron Storm Bee top speed?', 'The listed top speed is 110 km/h, with Eco, Rain, Sport and Turbo modes plus reverse.', ...SUR)]],
  ['sur-ron-oem-60v-40ah-replacement', 'surron battery', ['surron lbx battery'],
    'Surron Battery: Genuine OEM 60V 40Ah Replacement', 'Surron Battery 60V 40Ah Genuine Replacement | $1,790',
    'Surron battery, genuine OEM 60V 40Ah replacement for the Light Bee X, listed at 11.5 kg in an aluminium case. Delivery Australia-wide.', [
      f('Which bike does this Surron battery fit?', 'It is listed as the replacement battery for the Sur-Ron Light Bee X. Message us your model and year to confirm fitment before ordering.', '/shop/sur-ron-light-bee-x/', 'See the Light Bee X'),
      f('What is the capacity of this Surron LBX battery?', 'It is 60V nominal and 40Ah (2,400Wh), with an aluminium extrusion case, rubber bumpers and a listed weight of 11.5 kg.', ...ACC)]],
  ['72v-42ah-lithium-battery-upgrade', '72v surron battery', [],
    '72V Surron Battery Upgrade: 42Ah Lithium Pack', '72V Surron Battery Upgrade 42Ah | $2,190',
    '72V Surron battery upgrade, 42Ah and 3,024Wh with a Bluetooth BMS, for Light Bee X and Talaria. Order online with delivery Australia-wide.', [
      f('What is in this 72V Surron battery upgrade?', 'A 72V nominal (84V full charge) 42Ah pack of 3,024Wh using Molicel 21700 cells, rated 250A continuous and 350A peak, with a Bluetooth BMS. It is listed for the Light Bee X and Talaria; confirm fitment with us first.', '/shop/torp-tc500-controller/', 'See the Torp TC500 controller')]],
  ['15a-fast-charger-60v-72v', 'surron charger', [],
    'Surron Charger: 15A Fast Charger, 60V and 72V', 'Surron Charger 15A Fast, 60V and 72V | $380',
    'Surron charger with 15A fast charging for 60V and 72V packs, adjustable 5A, 10A or 15A, digital readout and AU plug. Delivery Australia-wide.', [
      f('Which packs does this Surron charger suit?', 'It auto-detects 60V and 72V, runs from a 220V to 240V Australian wall plug and is adjustable to 5A, 10A or 15A. Send us your battery connector to confirm before ordering.', ...ACC)]],
  ['battery-carry-backpack-harness', 'e bike battery bag', [],
    'E Bike Battery Bag: Waterproof Carry Backpack and Harness', 'E Bike Battery Bag Backpack and Harness | $185',
    'E bike battery bag with harness in 1000D Cordura with a waterproof coating, listed for 60V and 72V batteries up to 16 kg. Order online.', [
      f('What fits in this e bike battery bag?', 'It is listed for 60V and 72V batteries up to 16 kg, with dual chest buckles and a padded waist belt. Measure your pack before ordering.', ...ACC)]],
  ['torp-tc500-controller', 'torp controller', ['surron controller'],
    'Torp Controller TC500: Plug-and-Play Tunable Controller', 'Torp Controller TC500 Plug and Play | $1,390',
    'Torp controller TC500, plug and play for Sur-Ron and Talaria with Bluetooth app tuning, 48V to 84V support and 500A phase current.', [
      f('What does the Torp controller change?', 'The TC500 is listed to lift output to 8.5kW on a stock battery and 17kW on 72V packs, with iOS and Android Bluetooth diagnostics. Modified bikes are for private property and closed courses.', '/shop/72v-42ah-lithium-battery-upgrade/', 'See the 72V battery upgrade'),
      f('Is this a plug and play Surron controller?', 'Yes, it is listed as plug and play with the stock wiring harness for Sur-Ron and Talaria, 48V to 84V. Confirm your model and year with us first.', ...SUR)]],
  ['ebmx-x-9000-controller', 'ebmx controller', [],
    'EBMX Controller X-9000 with Colour Display', 'EBMX Controller X-9000 and Display | $1,690',
    'EBMX controller X-9000 with colour waterproof dash, 40V to 100V support and up to 25kW peak with an upgraded battery. Order online.', [
      f('What comes with the EBMX controller?', 'The X-9000 is listed with a full colour waterproof handlebar display, supports 40V to 100V and reaches up to 25kW peak with an upgraded battery. Modified bikes are for private property and closed courses.', '/shop/84v-45ah-extreme-voltage-battery/', 'See the 84V race battery')]],
  ['talaria-xxx-black-edition', 'talaria x3', ['x3 talaria', 'talaria x3 price', 'talaria x3 australia', 'talaria 3x', 'talaria x3 top speed km h'],
    'Talaria X3 (XXX) Black Edition, 60V 40Ah', 'Talaria X3 for Sale: XXX Black Edition | $5,490',
    'Talaria X3 (XXX) Black Edition: 6.5kW peak, 60V 40Ah battery, belt drive and a listed 75 km/h at 50 kg. Delivery Australia-wide.', [
      f('What is the Talaria X3 price?', BUY, ...SHIP),
      f('What is the Talaria X3 top speed in km h?', 'The listed top speed of this XXX Black Edition is 75 km/h, with a range of up to 80 km.', ...DIRT),
      f('What battery and motor does the X3 Talaria have?', 'A 60V 40Ah (2,400Wh) battery and a 6.5kW peak motor with carbon reinforced belt drive.', ...ACC),
      f('Is the Talaria X3 Australia delivery available to my state?', '{delivery}', ...SHIP),
      f('Is the Talaria 3X the same bike as the XXX?', 'Riders write the name as X3, 3X or XXX. This listing is the Talaria XXX Black Edition with a 50 kg listed weight.', '/shop/talaria-sting-r-mx4/', 'Compare the Talaria Sting R MX4')]],
  ['talaria-sting-r-mx4', 'talaria sting', ['talaria sting mx4'],
    'Talaria Sting R MX4 (60V 45Ah / 8kW)', 'Talaria Sting R MX4 for Sale in Australia | $7,290',
    'Talaria Sting R MX4 for sale: 8kW peak, 60V 45Ah battery, sealed gearbox and a listed 85 km/h. Order online with delivery Australia-wide.', [
      f('What drive system does the Talaria Sting use?', 'A sealed oil-bath gearbox with a 420 chain, on a reinforced 6061 T6 aluminium frame.', ...DIRT),
      f('How fast is the Talaria Sting MX4?', 'Listed top speed is 85 km/h unrestricted, with 8kW peak power, a 60V 45Ah battery and up to 110 km range.', '/shop/talaria-oem-60v-45ah-replacement/', 'See the spare 60V 45Ah battery')]],
  ['e-ride-pro-ss-2-0', 'e ride pro ss 2.0', ['e ride pro 2.0'],
    'E Ride Pro SS 2.0 (72V 40Ah / 12kW)', 'E Ride Pro SS 2.0 for Sale in Australia | $8,690',
    'E Ride Pro SS 2.0 for sale: 72V 40Ah battery, 12kW peak, listed 95 km/h and up to 105 km range. Order online with delivery Australia-wide.', [
      f('What are the E Ride Pro SS 2.0 specs?', '12kW peak, 72V 40Ah (2,880Wh) battery, 95 km/h listed top speed, up to 105 km range, 64 kg and Fastace inverted forks.', '/brands/e-ride-pro/', 'Compare E Ride Pro models'),
      f('How much is the E Ride Pro 2.0?', BUY, ...SHIP)]],
  ['e-ride-pro-mini', 'mini e ride pro', ['e-ride pro mini', 'e ride pro mini australia'],
    'Mini E Ride Pro: E-Ride Pro Mini Electric Dirt Bike', 'Mini E Ride Pro Electric Dirt Bike | $4,990',
    'Mini E Ride Pro: 3kW motor, 60V 30Ah battery, listed 70 km/h and up to 48 km range. Order the E-Ride Pro Mini online, delivered Australia-wide.', [
      f('What are the specs of the Mini E Ride Pro?', '3kW motor, 60V 30Ah battery, listed top speed 70 km/h, range up to 48 km and 75 kg.', '/brands/e-ride-pro/', 'Compare E Ride Pro models'),
      f('How much is the E-Ride Pro Mini?', BUY, ...SHIP),
      f('Can I get the E Ride Pro Mini Australia wide?', '{delivery}', ...SHIP)]],
  ['stark-varg-ex-80hp', 'stark varg price', ['stark varg for sale', 'stark varg price aud', 'stark varg australia price'],
    'Stark Varg Price: EX 80HP Competition Motocross', 'Stark Varg Price: EX 80HP in Australia | $18,990',
    'Stark Varg price for the EX 80HP is $18,990 AUD: 938Nm rear wheel torque, 6.0 kWh battery and KYB suspension. Delivery Australia-wide.', [
      f('What is the Stark Varg price AUD for the EX 80HP?', BUY, ...SHIP),
      f('Is the Stark Varg for sale online?', 'Yes, the EX 80HP can be ordered on this page. {delivery}', '/shop/stark-varg-alpha-60hp/', 'Compare the Alpha 60HP'),
      f('What do you get for the Stark Varg Australia price?', '80HP, 938Nm at the rear wheel, a 6.0 kWh battery, KYB 310mm suspension front and rear and over 100 power curves, at 118 kg ready to ride.', '/blog/stark-varg-review-australia-2026/', 'Read the Stark Varg review')]],
  ['stark-varg-alpha-60hp', 'stark varg electric motocross bike', ['stark varg e bike', 'stark varg dirt bike'],
    'Stark Varg Electric Motocross Bike: Alpha 60HP', 'Stark Varg Electric Motocross Bike Alpha | $16,990',
    'Stark Varg electric motocross bike, Alpha 60HP: 820Nm rear wheel torque, 6.0 kWh battery, KYB suspension. Order online, delivered Australia-wide.', [
      f('What power does the Stark Varg electric motocross bike have?', 'The Alpha is listed at 60HP (45kW) with 820Nm at the rear wheel and a 6.0 kWh structural battery.', '/shop/stark-varg-ex-80hp/', 'Compare the EX 80HP'),
      f('What suspension is on the Stark Varg dirt bike?', 'KYB 48mm closed cartridge forks with 310mm travel, at a listed weight of 118 kg.', ...DIRT),
      f('How much is the Stark Varg e bike?', BUY, ...SHIP)]],
  ['fatboy-the-scrambler-v3-en15194-certified-ebike', 'fatboy ebike', ['fatboy ebike for sale', 'fatboy electric bike', 'fatboy e bike', 'fatboy bike price'],
    'Fatboy Ebike: The Scrambler V3 EN15194 Certified', 'Fatboy Ebike Scrambler V3 EN15194 | $3,580',
    'Fatboy ebike, The Scrambler V3 listed as EN15194 certified: 25 km/h top speed and up to 25 km listed range. Order online, delivered Australia-wide.', [
      f('Which Fatboy ebike is this?', 'It is The Scrambler V3, listed as EN15194 certified, with a 25 km/h top speed and up to 25 km range. Check your state e bike rules before road use.', ...FAT),
      f('Is this Fatboy ebike for sale with delivery?', BUY, ...SHIP),
      f('Is this Fatboy electric bike the Scrambler V3?', 'Yes. This listing is The Scrambler V3, listed as EN15194 certified.', ...FAT),
      f('What listed range does this Fatboy e bike have?', 'The listing states up to 25 km of range with a 25 km/h top speed.', ...FAT),
      f('What is the Fatboy bike price for this model?', BUY, ...SHIP)]],
  ['fatboy-the-scrambler-v3-ultra-electric-bike-52v-20ah', 'fatboy scrambler ebike', ['fatboy ebike scrambler'],
    'Fatboy Scrambler Ebike: V3 Ultra 52V 20Ah', 'Fatboy Scrambler Ebike V3 Ultra 52V | $3,980',
    'Fatboy Scrambler ebike V3 Ultra with a 500W motor, 52V 20Ah battery and a listed 25 km/h top speed. Order online, delivered Australia-wide.', [
      f('What motor and battery are on the Fatboy Scrambler ebike?', 'A 500W motor and a 52V 20Ah battery, with a listed top speed of 25 km/h.', ...FAT),
      f('How much is the Fatboy ebike Scrambler V3 Ultra?', BUY, ...SHIP)]],
  ['fatboy-the-harlem-v3-ultra-ebike-52v-20ah-battery', 'fatboy harlem ebike', [],
    'Fatboy Harlem Ebike: V3 Ultra 52V 20Ah', 'Fatboy Harlem Ebike V3 Ultra 52V | $3,780',
    'Fatboy Harlem ebike V3 Ultra with a 52V 20Ah battery and a listed 25 km/h top speed. Order online with delivery Australia-wide.', [
      f('How much is the Fatboy Harlem ebike?', BUY, ...FAT)]],
  ['fatboy-the-bagus-v3-ultra-e-bike', 'fatboy bagus ebike', [],
    'Fatboy Bagus Ebike: V3 Ultra 52V 25Ah', 'Fatboy Bagus Ebike V3 Ultra 52V | $4,340',
    'Fatboy Bagus ebike V3 Ultra with a 500W motor, 52V 25Ah battery and a listed 25 km/h top speed. Order online with delivery Australia-wide.', [
      f('What are the specs of the Fatboy Bagus ebike?', 'A 500W motor, a 52V 25Ah battery and a listed top speed of 25 km/h. It is {price} AUD.', ...FAT)]],
  ['flight-risk-fr555-fat-tyre-electric-bike', 'flight risk electric bike', ['flight risk e bikes', 'flight risk electric bikes', 'flight risk ebike'],
    'Flight Risk Electric Bike: FR555 Fat Tyre', 'Flight Risk Electric Bike FR555 Fat Tyre | $3,999',
    'Flight Risk electric bike, the FR555 fat tyre model with a full frame design and a 2-year manufacturer warranty. Order online, delivered Australia-wide.', [
      f('How much is the FR555 Flight Risk electric bike?', BUY, ...SHIP),
      f('What warranty do Flight Risk e bikes like the FR555 carry?', '{warranty}', ...WAR),
      f('Which Flight Risk electric bikes can I compare it with?', 'See the FR101 for ages 4 to 7, the FR666 and the FR777 in our range.', '/shop/flight-risk-fr777/', 'See the Flight Risk FR777'),
      f('Can I order a Flight Risk ebike online?', BUY, ...SHIP)]],
  ['dragster-60-electric-pit-bike-3300w-60v', 'ebox dragster for sale', ['ebox dragster price', 'dragster ebox'],
    'Ebox Dragster for Sale: Dragster 60 Pit Bike 60V', 'Ebox Dragster for Sale: Dragster 60 | $2,400',
    'Ebox Dragster for sale: the Dragster 60 electric pit bike, 3300W 60V, 55 kg listed weight, $2,400 AUD. Order online with delivery Australia-wide.', [
      f('What is the Ebox Dragster price for the 60?', BUY, ...SHIP),
      f('How big is the Dragster Ebox 60 pit bike?', 'It is listed at 55 kg and 120 x 33 x 72 cm.', ...PIT),
      f('Where can I compare an Ebox Dragster for sale?', 'Our range has the Dragster 60, 60R and EBX 72RS next to the Ebox V3 models.', '/blog/ebox-dragster-electric-pit-bike-australia/', 'Read the Ebox Dragster range guide')]],
  ['ebox-v3-60-electric-pit-bike-3300w-60v', 'ebox 3.0', ['ebox 3.0 australia', 'ebox ebike', 'ebox australia'],
    'Ebox 3.0 (V3) 60 Electric Pit Bike 60V', 'Ebox 3.0 Electric Pit Bike: V3 60 | $2,400',
    'Ebox 3.0 pit bike, the V3 60 with a 60V 18.2Ah battery and 65 kg listed weight, $2,400 AUD. Order online with delivery Australia-wide.', [
      f('Is the Ebox 3.0 the same as the Ebox V3?', 'V3 is the third generation Ebox. This listing is the V3 60 with a 60V 18.2Ah battery and a 65 kg listed weight.', ...PIT),
      f('Can I order the Ebox 3.0 Australia wide?', '{delivery}', ...SHIP),
      f('How much is this Ebox ebike pit bike?', BUY, ...PIT),
      f('What warranty applies to Ebox Australia orders of this bike?', '{warranty}', ...WAR)]],
  ['ebox-v3-60r-electric-pit-bike-4500w-60v', 'ebox v3 60r', ['ebox v3 60 r', 'ebox 3.0 top speed'],
    'Ebox V3 60R Electric Pit Bike 4500W 60V', 'Ebox V3 60R Electric Pit Bike | $2,800',
    'Ebox V3 60R electric pit bike, 60V with a listed 85 km/h top speed and up to 40 km range, $2,800 AUD. Order online, delivered Australia-wide.', [
      f('What is the Ebox 3.0 top speed in the 60R version?', 'This V3 60R is listed at 85 km/h with a range of up to 40 km. Real speed depends on rider weight, terrain and charge.', ...PIT),
      f('How much is the Ebox V3 60 R?', BUY, '/shop/ebox-v3-72rs-electric-pit-bike-5400w-72v/', 'Compare the V3 72RS')]],
  ['ebox-v3-72rs-electric-pit-bike-5400w-72v', 'ebox v3 72v', [],
    'Ebox V3 72V: 72RS Electric Pit Bike 5400W', 'Ebox V3 72V Pit Bike: 72RS | $3,200',
    'Ebox V3 72V pit bike, the 72RS with a 65 kg listed weight and 1-year manufacturer warranty, $3,200 AUD. Order online, delivered Australia-wide.', [
      f('Which model is the Ebox V3 72V?', 'It is the V3 72RS, listed at 65 kg and 110 x 34 x 70 cm, priced at {price} AUD.', '/shop/ebox-v3-60r-electric-pit-bike-4500w-60v/', 'Compare the V3 60R')]],
  ['dhz-7500e-7500w-electric-dirt-bike-19-front-16-rear-off-road', 'dhz electric bike', [],
    'DHZ Electric Bike 7500E Off Road, 84V', 'DHZ Electric Bike 7500E Off Road 84V | $3,999',
    'DHZ electric bike 7500E for off road: 7500W motor, 84V 30Ah battery, 19 inch front and 16 inch rear, listed 90 km/h. Delivered Australia-wide.', [
      f('What are the specs of this DHZ electric bike?', '7500W motor, 84V 30Ah battery, 19 inch front and 16 inch rear wheels, listed top speed 90 km/h and 98 kg.', '/shop/dhz-5000e-5000w-electric-dirt-bike/', 'Compare the DHZ 5000E')]],
  ['dhz-5000e-5000w-electric-dirt-bike', 'dhz electric dirt bike', [],
    'DHZ Electric Dirt Bike 5000E, 72V', 'DHZ Electric Dirt Bike 5000E 72V | $3,499',
    'DHZ electric dirt bike 5000E: 5000W motor, 72V 30Ah battery, listed 85 km/h and 90 kg, $3,499 AUD. Order online, delivered Australia-wide.', [
      f('How fast is the DHZ electric dirt bike 5000E?', 'It is listed at 85 km/h with a 5000W motor and a 72V 30Ah battery, weighing 90 kg.', '/shop/dhz-7500e-7500w-electric-dirt-bike-19-front-16-rear-off-road/', 'Compare the DHZ 7500E')]],
  ['bonnell-775-mx-electric-dirt-bike', 'bonnell 775 mx australia price', ['bonnell 775 mx price'],
    'Bonnell 775 MX Australia Price and Order', 'Bonnell 775 MX Australia Price | $8,695',
    'Bonnell 775 MX Australia price is $8,695 AUD for this electric dirt bike. Order online with delivery Australia-wide and 10% off by crypto or PayID.', [
      f('What is the Bonnell 775 MX Australia price?', BUY, ...SHIP),
      f('Can I save on the Bonnell 775 MX price?', 'Paying with crypto or PayID takes 10% off, making it {crypto} AUD instead of {price} AUD.', ...DIRT)]],
  ['arctic-leopard-e-xe-880', 'arctic leopard electric bike', ['arctic leopard e bike', 'arctic leopard e bikes'],
    'Arctic Leopard Electric Bike: E-XE 880 Enduro', 'Arctic Leopard Electric Bike E-XE 880 | $11,490',
    'Arctic Leopard electric bike E-XE 880: 15kW peak, 72V 43Ah battery, hydraulic clutch, listed 95 km/h and 68 kg. Delivered Australia-wide.', [
      f('What power does this Arctic Leopard electric bike make?', 'The E-XE 880 is listed at 15kW peak with a 72V 43Ah battery and a listed 95 km/h.', ...DIRT),
      f('Does the Arctic Leopard e bike have a clutch?', 'Yes, it is listed with a hydraulic multi-plate manual clutch and a 68 kg total weight.', ...DIRT),
      f('How much do Arctic Leopard e bikes like the E-XE 880 cost?', BUY, ...SHIP)]],
  ['crossfire-ecr6500-electric-dirt-bike', 'crossfire electric dirt bike', [],
    'Crossfire Electric Dirt Bike ECR6500, 72V', 'Crossfire Electric Dirt Bike ECR6500 | $3,699',
    'Crossfire electric dirt bike ECR6500: 6500W motor, 72V 30Ah battery, listed 45 km/h and up to 50 km range. Order online, delivered Australia-wide.', [
      f('What are the specs of the Crossfire electric dirt bike ECR6500?', '6500W motor, 72V 30Ah battery, listed top speed 45 km/h and range up to 50 km.', '/shop/crossfire-ecr-3000hpu-electric-dirt-bike/', 'Compare the ECR 3000HPU')]],
  ['apollo-rxf-evo-20-kids-electric-bike', 'apollo electric bike', ['electric bike apollo'],
    'Apollo Electric Bike for Kids: RXF EVO 20', 'Apollo Electric Bike for Kids RXF EVO 20 | $2,499',
    'Apollo electric bike for kids, the RXF EVO 20: 750W motor, 36V 7.5Ah removable battery, listed 15 km/h. Order online, delivered Australia-wide.', [
      f('What motor does this Apollo electric bike use?', 'A 36V 750W brushless motor with a 36V 7.5Ah removable lithium battery, listed at 15 km/h and 44 kg.', ...BAL),
      f('How much is the electric bike Apollo RXF EVO 20?', BUY, ...SHIP)]],
  ['super73-rx-mojave', 'super73 ebike', [],
    'Super73 Ebike: RX Mojave Scrambler', 'Super73 Ebike RX Mojave Scrambler | $5,490',
    'Super73 ebike RX Mojave: 960Wh removable battery, Magura 4-piston brakes and a listed 65 to 120 km range. Order online, delivered Australia-wide.', [
      f('How far does this Super73 ebike go?', 'Listed range is 65 to 120 km depending on assist mode, from a 960Wh removable battery. Check your state rules before using off-road mode.', '/shop/super73-s2-adventure/', 'Compare the Super73 S2')]],
  ['husqvarna-ee-5-youth-electric', 'husqvarna electric bike', ['husqvarna electric bicycle'],
    'Husqvarna Electric Bike for Kids: EE 5 Motocross', 'Husqvarna Electric Bike: EE 5 Youth MX | $7,490',
    'Husqvarna electric bike EE 5 for ages 4 to 10: 48V battery, WP XACT suspension and a listed 26 kg. Order online with delivery Australia-wide.', [
      f('What age is the Husqvarna electric bike EE 5 for?', 'It is listed for ages 4 to 10, with a 1,100W motor and a listed weight of 26 kg. Always supervise young riders.', '/electric-motor-bikes/kids/', 'See kids electric motor bikes'),
      f('Is this a pedal Husqvarna electric bicycle?', 'No. The EE 5 is a youth electric motocross bike for off-road use, with WP XACT suspension front and rear and an 80 minute listed charge time.', ...DIRT)]],
  ['chubbie-v3-electric-beach-cruiser', 'electric beach cruiser bicycle', ['electric beach cruiser bike', 'electric beach cruisers'],
    'Electric Beach Cruiser Bicycle: CHUBBIE 3', 'Electric Beach Cruiser Bicycle CHUBBIE 3 | $3,490',
    'Electric beach cruiser bicycle CHUBBIE 3: 48V 20Ah battery, 26 inch wheels, hydraulic brakes and up to 80 km listed range. Delivered Australia-wide.', [
      f('How far does this electric beach cruiser bicycle go?', 'Listed range is up to 80 km from a 48V 20Ah battery, with Shimano 7 speed gears and a 120 kg maximum load.', ...FAT),
      f('Is this electric beach cruiser bike road compliant?', 'It is sold either as a 250W road-compliant model with pedal assist to 25 km/h, or as an off-road model for private property. Choose at purchase.', '/shop/chubbie-s-v3-electric-beach-cruiser/', 'See the step-through CHUBBIE-S'),
      f('Which colours do your electric beach cruisers like this come in?', 'Matte Black, Slate and Army Green. Add your frame, colour and model choice in the order note.', ...FAT)]],
  ['apollo-rxf-sedna-12-inch-electric-balance-bike', '12 inch electric balance bike', [],
    'Apollo RXF Sedna 12 Inch Electric Balance Bike', '12 Inch Electric Balance Bike: Apollo Sedna | $699',
    '12 inch electric balance bike, the Apollo RXF Sedna: 100W motor and 14 kg listed weight for supervised young riders. Delivered Australia-wide.', [
      f('How heavy is this 12 inch electric balance bike?', 'It is listed at 14 kg with a 100W motor. Always supervise young riders on private property.', ...BAL)]],
  ['dhz-16-800w-electric-balance-bike', '16 inch electric balance bike', ['electric balance bike 16 inch'],
    'DHZ 16 Inch Electric Balance Bike 800W', '16 Inch Electric Balance Bike: DHZ 800W | $1,199',
    '16 inch electric balance bike from DHZ: 800W motor, 36V 5Ah battery, listed 15 km/h and 19 kg. Order online with delivery Australia-wide.', [
      f('How fast is this 16 inch electric balance bike?', 'It is listed at 15 km/h with an 800W motor and a 36V 5Ah battery. Always supervise young riders.', ...BAL),
      f('Who suits an electric balance bike 16 inch size?', 'Check your child\'s inside leg and weight against the bike, which is listed at 19 kg. Message us if you are unsure.', '/shop/dhz-16-400w-electric-balance-bike/', 'Compare the DHZ 400W')]],
  ['wired-bikes-electric-balance-bike-mk-ii', 'wired electric balance bike', [],
    'Wired Electric Balance Bike Mk II, 12 Inch', 'Wired Electric Balance Bike Mk II | $899.95',
    'Wired electric balance bike Mk II with 12 inch wheels, a low seat and suspension forks for new young riders. Order online, delivered Australia-wide.', [
      f('Who is the Wired electric balance bike for?', 'The listing describes it for riders with little or no balance bike experience, with 12 inch wheels and a low 360mm seat.', ...BAL)]],
  ['ycf-12-electric-balance-bike', 'ycf electric balance bike', [],
    'YCF Electric Balance Bike, 12 Inch', 'YCF Electric Balance Bike 12 Inch | $799',
    'YCF electric balance bike, 12 inch: 170W motor, listed 12 km/h, suited to children aged 3 to 5. Order online with delivery Australia-wide.', [
      f('What age suits the YCF electric balance bike?', 'The listing suits children aged 3 to 5, with a 170W motor and a 12 km/h listed top speed. Contact us for current stock timing.', '/shop/ycf-16-electric-balance-bike/', 'Compare the YCF 16 inch')]],
];

const FOCUS = require('./curate-products-focus.cjs');
const ACRONYM = /^(ktm|sx|rtr|etm|mxr|ecr|fr|sm|kke|oset|niu|cpx|tc|mt|bmx|dnm|qs|ace|ebmx)$/;
const cap = (s) => s.split(' ').map((w) => (/\d/.test(w) || ACRONYM.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
const norm = (k) => String(k).toLowerCase().replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
const compact = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '');
const intent = (raw) => (/transactional/i.test(raw) ? 'T' : /commercial/i.test(raw) ? 'C' : /navigational/i.test(raw) ? 'N' : /informational/i.test(raw) ? 'I' : '-');
const file = path.join(R, 'src/config/product-keywords.json');
const out = JSON.parse(fs.readFileSync(file, 'utf8'));
const posts = JSON.parse(fs.readFileSync(path.join(R, 'src/config/post-keywords.json'), 'utf8'));
const seoSrc = fs.readFileSync(path.join(R, 'src/config/seo.ts'), 'utf8');
const ts = require(path.join(R, 'node_modules/typescript'));
const mod = { exports: {} };
new Function('module', 'exports', 'require', ts.transpileModule(seoSrc, { compilerOptions: { module: 'commonjs', target: 'es2020' } }).outputText)(mod, mod.exports, require);
const owners = new Map();
const own = (k, w) => k && owners.set(norm(k), (owners.get(norm(k)) || new Set()).add(w));
for (const [u, s] of Object.entries(mod.exports.PAGE_SEO)) [s.main, ...s.primary].forEach((k) => own(k, 'page ' + u));
for (const [u, s] of Object.entries(posts)) [s.primary, ...s.secondary].forEach((k) => own(k, 'post ' + u));
// focus batch: title, H1, meta and FAQs are built from the product's own listing
const tsLoad = {};
function loadTs(file) { if (tsLoad[file]) return tsLoad[file].exports; const m = (tsLoad[file] = { exports: {} });
  new Function('module', 'exports', 'require', ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: 'commonjs', target: 'es2020', esModuleInterop: true } }).outputText)(m, m.exports, (r) => { if (!r.startsWith('.') && !r.startsWith('@/')) return require(r);
    const p = r.startsWith('@/') ? path.resolve(R, r.slice(2)) : path.resolve(path.dirname(file), r); if (r.endsWith('.json')) return require(p);
    for (const e of ['.ts', '.tsx', '/index.ts']) if (fs.existsSync(p + e)) return loadTs(p + e); return require(p); });
  return m.exports; }
const { PRODUCTS } = loadTs(path.join(R, 'src/config/site.ts'));
const FACT = [['motorPeak', 'motor'], ['motor', 'motor'], ['battery', 'battery'], ['capacity', 'capacity'], ['topSpeed', 'top speed'], ['travel', 'travel'], ['weight', 'weight'], ['wheelSize', 'wheels'], ['current', 'current'], ['outputCurrent', 'output'], ['compatibility', 'fits'], ['lumens', 'output'], ['diameter', 'diameter'], ['teeth', 'teeth'], ['pitch', 'pitch'], ['length', 'length']];
const focusSlugs = new Set();
for (const [slug, primary, secondary, D, label] of FOCUS) {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) { M.push([slug, primary, secondary, D, D, D, []]); continue; }
  focusSlugs.add(slug);
  const short = p.name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const price = '$' + p.price.toLocaleString('en-AU');
  const facts = [];
  for (const [k, l] of FACT) {
    const v = p.specs && p.specs[k];
    if (!v || facts.length >= 2 || facts.some((x) => x.startsWith(l))) continue;
    let t = String(v).replace(/\s*\([^)]*\)/g, '').replace(/^Up to/, 'up to');
    if (l === 'motor') t = t.replace(/\s+motor$/i, '');
    facts.push((l === 'teeth' ? 'size' : l) + ' ' + t);
  }
  const plain = (x) => compact(x.replace(/\bfor\b/gi, ''));
  const named = plain(short).includes(plain(D)); // product name already carries the keyword
  const h1 = named ? short : D + ': ' + short;
  const leads = (t) => compact(t).startsWith(compact(primary));
  const title = [...(named && leads(short) ? [short + ' | ' + price] : []), D + ': ' + label + ' | ' + price, D + ' | ' + price, D].find((t) => t.length <= 60);
  const tails = [' Order online with delivery Australia-wide.', ' Order online, delivered Australia-wide.', ' Delivered Australia-wide.'];
  const lead = named && compact(short).includes(compact(primary)) ? short : D + ': ' + short;
  const heads = [lead + (facts.length ? ', ' + facts.join(', ') : '') + ', ' + price + ' AUD.', lead + (facts[0] ? ', ' + facts[0] : '') + ', ' + price + ' AUD.', lead + ', ' + price + ' AUD.', D + ': ' + label + ', ' + price + ' AUD.', D + ', ' + price + ' AUD.'];
  let meta = '';
  for (const h of heads) { for (const t of [...tails.map((t) => t + ' Pay by crypto or PayID and save 10%.'), ...tails]) if ((h + t).length >= 110 && (h + t).length <= 158) { meta = h + t; break; } if (meta) break; }
  const listing = 'This listing is the ' + short + (facts.length ? ', with ' + facts.join(' and ') : '') + '.';
  const faqs = [f(named ? 'How much is the ' + short + '?' : D + ': how much is the ' + short + '?', BUY, '/shipping-and-delivery/', 'Shipping and delivery details'),
    ...secondary.map((k) => {
      if (k.endsWith(' price')) return f('What is the ' + cap(k.slice(0, -6)) + ' price?', BUY, '/shipping-and-delivery/', 'Shipping and delivery details');
      const speed = p.specs && p.specs.topSpeed;
      if (k.endsWith(' top speed') && speed) return f('What is the ' + cap(k.slice(0, -10)) + ' top speed?', 'The listed top speed of the ' + short + ' is ' + speed + '.', '/shop/', 'Browse the full shop');
      return f('What should I check when shopping for ' + cap(k) + '?', listing + ' Check the specifications on this page, or message us before ordering.', '/shop/', 'Browse the full shop');
    })];
  M.push([slug, primary, secondary, h1, title, meta, faqs]);
}
const curated = new Set(M.map((m) => m[0]));
for (const [u, s] of Object.entries(out)) if (!curated.has(u)) [s.primary, ...s.secondary].forEach((k) => own(k.keyword, 'product ' + u));

const errors = [];
const mine = new Map();
let full = 0, bankKw = 0;
for (const [slug, primary, secondary, h1, title, meta, faqs] of M) {
  if (!out[slug]) { errors.push('unknown slug ' + slug); continue; }
  const info = (k) => {
    const e = bank.get(k);
    if (!e) { errors.push(`${slug}: not in bank: ${k}`); return {}; }
    const i = intent(e.raw);
    const focus = focusSlugs.has(slug);
    if (!focus && !/[TC]/.test(i)) errors.push(`${slug}: intent ${i}: ${k}`);
    if (e.kd > 28 || (e.vol < 10 && !(focus && /[TC]/.test(i)))) errors.push(`${slug}: KD ${e.kd} vol ${e.vol}: ${k}`);
    if (owners.has(norm(k))) errors.push(`${slug}: "${k}" already owned by ${[...owners.get(norm(k))]}`);
    if (mine.has(norm(k))) errors.push(`${slug}: "${k}" also given to ${mine.get(norm(k))}`);
    mine.set(norm(k), slug);
    bankKw++;
    return { keyword: k, volume: e.vol, kd: e.kd, intent: i, source: 'bank', ...(focus && !/[TC]/.test(i) ? { focus: true } : {}) };
  };
  const entry = { primary: info(primary), secondary: secondary.map(info), faq: out[slug].faq, curated: { h1, title, meta, faqs } };
  const short = h1.split(/[:,(]/)[0].trim();
  const model = out[slug].faq[0] ? out[slug].faq[0].keyword.replace(/ range$/, '') : short;
  for (const kw of [`${model} price`, `buy ${model}`, `${model} for sale`, `${model} specs`, `${model} warranty`]) {
    if (entry.secondary.length >= 5) break;
    if (!entry.secondary.some((s) => norm(s.keyword) === norm(kw))) entry.secondary.push({ keyword: kw, source: 'name' });
  }
  if (secondary.length >= 5) full++;
  if (title.length > 60) errors.push(`${slug}: title ${title.length}`);
  if (!compact(title).startsWith(compact(primary))) errors.push(`${slug}: title not primary led`);
  if (meta.length < 110 || meta.length > 158) errors.push(`${slug}: meta ${meta.length}`);
  if (!compact(meta).includes(compact(primary))) errors.push(`${slug}: meta lacks primary`);
  if (!compact(h1.replace(/\bfor\b/gi, '')).includes(compact(primary.replace(/\bfor\b/gi, '')))) errors.push(`${slug}: h1 lacks primary`);
  for (const k of secondary) if (!faqs.some((q) => compact(q.question).includes(compact(k))) && faqs.length < 5) errors.push(`${slug}: no FAQ carries "${k}"`);
  out[slug] = entry;
}
if (errors.length) { console.error(errors.join('\n')); console.error(errors.length + ' problem(s); nothing written'); process.exit(1); }
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log('curated products', M.length, '| bank keywords', bankKw, '| with full 5 bank secondaries', full);
