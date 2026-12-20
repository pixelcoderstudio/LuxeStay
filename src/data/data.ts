// ─────────────────────────────────────────────────────────────
// LuxeStay demo data — EDIT ME
// All hotels, rooms, destinations, offers, reviews & articles
// live here. No database / backend required.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: "LuxeStay",
  tagline: "Exceptional Stays. Unforgettable Moments.",
  email: "hello@luxestay.example",
  phone: "+1 (800) 555-0199",
  address: "12 Heritage Avenue, Mayfair District — Demo Office",
};

const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=${w}`;

export const IMG = {
  hero: "https://images.pexels.com/photos/31817160/pexels-photo-31817160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1900",
  hero2: px(24807133, 1900),
  baliVilla: px(34790496),
  santorini: px(164435),
  maldives: px(9080918),
  dubai: px(15478194),
  london: px(36156076),
  istanbul: px(39367810),
  baliTemple: px(35823226),
  pools: [
    px(34790496), px(23696832), px(24807133), px(12387908), px(9845436),
    px(2992314), px(31817160), px(12610509), px(36486483), px(28226576),
  ],
  rooms: [
    px(2736388), px(40624417), px(7546281), px(6434592), px(3688261),
    px(6920603), px(6434582), px(2736384), px(17301475), px(6466496),
  ],
  lobbies: [px(40495030), px(14036245), px(40624474), px(3923427), px(29870245), px(17926435)],
};

export type Hotel = {
  id: string; name: string; destination: string; country: string; region: string;
  type: string; stars: number; rating: number; reviewsCount: number; price: number; oldPrice?: number;
  image: string; gallery: string[]; amenities: string[]; description: string;
  longDescription: string; featured?: boolean; popular: number; tag?: string;
  checkIn: string; checkOut: string; address: string;
};

const AMENITY_SETS: Record<string, string[]> = {
  Resort: ["Infinity Pool", "Private Beach", "Spa & Wellness", "Fine Dining", "Concierge", "Fitness Centre", "Airport Transfer"],
  "City Hotel": ["City View", "Rooftop Bar", "Fitness Centre", "Business Lounge", "Concierge", "High-speed Wi-Fi"],
  Boutique: ["Design Suites", "Garden Terrace", "Spa & Wellness", "Fine Dining", "High-speed Wi-Fi", "Pet Friendly"],
  Villa: ["Private Pool", "Chef's Kitchen", "Garden", "Housekeeping", "Airport Transfer"],
  Palace: ["Heritage Palace", "Royal Spa", "Fine Dining", "Butler Service", "Valet Parking", "Fitness Centre"],
  Lodge: ["Mountain View", "Fireplace Lounge", "Spa & Wellness", "Guided Experiences"],
};
const galleryFor = (i: number) => [
  IMG.pools[i % IMG.pools.length],
  IMG.rooms[(i + 2) % IMG.rooms.length],
  IMG.lobbies[i % IMG.lobbies.length],
  IMG.rooms[(i + 5) % IMG.rooms.length],
];

const hotelRows: Array<[string,string,string,string,string,string,number,number,number,number,number,string?]> = [
  // id, name, dest, country, region, type, stars, rating, reviews, price, popular, tag
  ["azure-bay-maldives","Azure Bay Overwater Resort","Maldives","Maldives","Asia","Resort",5,9.6,2841,1240,98,"Overwater Villas"],
  ["le-lumiere-paris","Hôtel Le Lumière","Paris","France","Europe","Boutique",5,9.4,1932,685,95,"Eiffel View"],
  ["palm-jumeirah-dubai","The Palm Meridian","Dubai","UAE","Middle East","Resort",5,9.5,3210,920,97,"Beachfront"],
  ["roma-imperial","Roma Imperial Grand","Rome","Italy","Europe","Palace",5,9.3,1764,540,88],
  ["kensington-london","The Kensington House","London","United Kingdom","Europe","City Hotel",5,9.2,2104,610,91],
  ["bali-sanctuary","Ubud Jungle Sanctuary","Bali","Indonesia","Asia","Villa",5,9.7,2567,480,96,"Private Pool"],
  ["santorini-caldera","Caldera Cliff Suites","Santorini","Greece","Europe","Boutique",5,9.5,1689,760,94,"Caldera View"],
  ["marina-singapore","Marina Skyline Hotel","Singapore","Singapore","Asia","City Hotel",5,9.3,2984,580,93],
  ["shibuya-tokyo","Shibuya Skyline Tower","Tokyo","Japan","Asia","City Hotel",5,9.1,2341,520,90],
  ["geneva-lake","Lake Geneva Grand","Switzerland","Switzerland","Europe","Palace",5,9.4,1543,890,89],
  ["bangkok-riverside","Chao Phraya Riverside","Bangkok","Thailand","Asia","Resort",5,9.0,1876,340,84],
  ["barcelona-eixample","Casa Eixample Boutique","Barcelona","Spain","Europe","Boutique",4,9.1,1320,390,86],
  ["manhattan-reserve","The Manhattan Reserve","New York","United States","Americas","City Hotel",5,9.2,2765,720,92],
  ["venice-canal","Canale Grande Palace","Venice","Italy","Europe","Palace",5,9.6,1654,815,95,"Canal View"],
  ["phuket-cliff","Andaman Cliff Resort","Phuket","Thailand","Asia","Resort",5,9.3,2011,420,87],
  ["cappadocia-cave","Cappadocia Cave Suites","Cappadocia","Türkiye","Middle East","Boutique",4,9.5,1788,360,93,"Cave Suites"],
  ["kyoto-ryokan","Kyoto Garden Ryokan","Kyoto","Japan","Asia","Boutique",5,9.6,1245,645,92,"Garden Ryokan"],
  ["istanbul-bosphorus","Bosphorus Heritage Hotel","Istanbul","Türkiye","Middle East","Palace",5,9.3,2098,470,90],
  ["algarve-cliffs","Algarve Cliff Retreat","Algarve","Portugal","Europe","Resort",4,8.9,987,310,78],
  ["cape-town-vine","Winelands Manor Cape Town","Cape Town","South Africa","Africa","Villa",5,9.2,1102,395,82],
  ["zermatt-alpine","Zermatt Alpine Lodge","Zermatt","Switzerland","Europe","Lodge",5,9.4,1430,780,88,"Ski-in Lodge"],
  ["marrakech-riad","Marrakech Riad Palace","Marrakech","Morocco","Africa","Palace",5,9.1,1318,350,85],
  ["queenstown-lake","Queenstown Lake Lodge","Queenstown","New Zealand","Oceania","Lodge",4,9.3,876,455,80],
  ["rio-copacabana","Copacabana Ocean Hotel","Rio de Janeiro","Brazil","Americas","Resort",4,8.8,1640,290,76],
];

export const HOTELS: Hotel[] = hotelRows.map((r, i) => ({
  id: r[0], name: r[1], destination: r[2], country: r[3], region: r[4], type: r[5],
  stars: r[6], rating: r[7], reviewsCount: r[8], price: r[9],
  oldPrice: i % 4 === 0 ? Math.round(r[9] * 1.28) : undefined,
  popular: r[10], tag: r[11],
  image: IMG.pools[i % IMG.pools.length],
  gallery: galleryFor(i),
  amenities: AMENITY_SETS[r[5]] || AMENITY_SETS.Boutique,
  description: `A ${r[6]}-star ${r[5].toLowerCase()} in ${r[2]}, ${r[3]}, with thoughtful suites and warmly personal hospitality for travellers who collect moments, not things.`,
  longDescription: `Set in the heart of ${r[2]}, ${r[1]} blends ${r[5].toLowerCase()} elegance with warm, personal service. Wake to light-filled interiors, spend slow afternoons by the pool or in the spa, and end the day with considered dining inspired by local produce. Every detail — from the scent in the lobby to the turndown ritual — is designed to make your stay feel effortless and unmistakably LuxeStay.`,
  featured: i % 4 === 0 || i < 3,
  checkIn: "15:00", checkOut: "11:00",
  address: `1 ${r[2]} Promenade, ${r[2]}, ${r[3]} (demo address)`,
}));

// force distinct hero images for a few signature hotels
HOTELS[0].image = IMG.maldives; HOTELS[1].image = IMG.pools[2]; HOTELS[2].image = IMG.dubai;
HOTELS[5].image = IMG.baliVilla; HOTELS[6].image = IMG.santorini; HOTELS[4].image = IMG.london;
HOTELS[17].image = IMG.istanbul;

// ── Rooms ────────────────────────────────────────────────────
export type Room = {
  id: string; name: string; hotelId: string; category: string; price: number; oldPrice?: number;
  size: number; capacity: number; bed: string; view: string; image: string; gallery: string[];
  description: string; amenities: string[]; floor: string; breakfast: boolean;
};

const roomSpecs: Array<[string,string,number,number,number,string,string,number,boolean]> = [
  ["Classic Garden Room","Standard",180,32,2,"King Bed","Garden View",2,true],
  ["Deluxe City Room","Deluxe",260,38,2,"King Bed","City View",4,true],
  ["Executive Lounge Room","Executive",340,44,2,"King Bed","Skyline View",6,true],
  ["Premium Ocean Suite","Suite",520,68,3,"King + Sofa Bed","Ocean View",8,true],
  ["Presidential Signature Suite","Presidential",1250,140,5,"2 King Beds","Panoramic View",12,true],
  ["Family Residence","Suite",460,72,4,"King + 2 Twins","Pool View",3,true],
  ["Romantic Honeymoon Suite","Suite",610,64,2,"Canopy King","Sunset View",5,true],
  ["Heritage Terrace Room","Deluxe",295,40,2,"Queen Bed","Terrace View",4,false],
  ["Junior Panorama Suite","Suite",430,54,3,"King Bed","Panoramic View",7,true],
  ["Essential Comfort Room","Standard",150,28,2,"Queen Bed","Courtyard View",1,false],
  ["Business Executive Room","Executive",320,42,2,"King Bed","City View",9,true],
  ["Grand Deluxe Two-Bedroom","Deluxe",480,66,4,"King + Twin","Garden View",4,true],
  ["Royal Heritage Suite","Presidential",1480,165,6,"2 King + Daybed","Heritage View",11,true],
  ["Wellness Spa Suite","Suite",560,60,2,"King Bed","Spa Garden View",6,true],
  ["Elegant Twin Room","Standard",195,34,2,"2 Twin Beds","Pool View",2,true],
  ["Skyline Penthouse","Presidential",1890,180,6,"King + 2 Twins","360° Skyline",15,true],
  ["Classic King Room","Standard",170,30,2,"King Bed","City View",3,false],
  ["Signature Corner Suite","Suite",590,70,3,"King Bed","Corner View",10,true],
  ["Coastal Garden Pavilion","Deluxe",285,42,2,"King Bed","Garden View",3,true],
  ["Old Town Residence","Executive",365,48,2,"King Bed","Heritage View",6,true],
  ["Lakeside Wellness Room","Standard",225,36,2,"Queen Bed","Lake View",2,false],
  ["Private Pool Villa Suite","Suite",760,92,4,"King + Daybed","Private Pool",1,true],
  ["Grand Horizon Penthouse","Presidential",2150,210,6,"2 King Beds","Ocean Panorama",19,true],
  ["Alpine Fireside Retreat","Deluxe",510,58,3,"King + Sofa Bed","Mountain View",5,true],
];

export const ROOMS: Room[] = roomSpecs.map((s, i) => {
  const hotel = HOTELS[i % HOTELS.length];
  const base = s[0].toLowerCase().replace(/[^a-z0-9]+/g,"-");
  return {
    id: `${hotel.id}-${base}`,
    name: s[0], hotelId: hotel.id, category: s[1],
    price: Math.round(s[2] * (hotel.price / 500) * 0.9 + s[2] * 0.25 / 5) || s[2],
    oldPrice: i % 5 === 0 ? Math.round(s[2] * 1.25) : undefined,
    size: s[3], capacity: s[4], bed: s[5], view: s[6], floor: `Floor ${s[7]}`,
    breakfast: s[8],
    image: IMG.rooms[i % IMG.rooms.length],
    gallery: [IMG.rooms[i % IMG.rooms.length], IMG.rooms[(i+3)%IMG.rooms.length], IMG.lobbies[i%IMG.lobbies.length]],
    description: `The ${s[0]} pairs ${hotel.name}'s signature calm with generous proportions, layered textures and light that changes beautifully through the day. Expect crisp Frette-style linen, a spa-like bathroom and thoughtful details — from a curated minibar to blackout serenity at night.`,
    amenities: ["High-speed Wi-Fi","55\" Smart TV","Rain Shower","Coffee & Tea Ritual","In-room Safe","Blackout Curtains","Iron & Board","24h Room Service"],
  };
});
// keep prices sane / readable
ROOMS.forEach((r,i)=>{ r.price = roomSpecs[i][2] + (i%3)*15; });

export const roomById = (id:string)=>ROOMS.find(r=>r.id===id);
export const hotelById = (id:string)=>HOTELS.find(h=>h.id===id);
export const roomsForHotel = (hotelId:string)=>ROOMS.filter(r=>r.hotelId===hotelId);

// ── Destinations ─────────────────────────────────────────────
export type Destination = { id:string; name:string; country:string; region:string; image:string; description:string; hotels:number; rating:number; priceFrom:number; tag:string; };
const destRows: Array<[string,string,string,string,number,string]> = [
  ["Dubai","UAE","Middle East","Futuristic skyline, desert serenity and beachfront grand hotels.",128,"Iconic Luxury"],
  ["Paris","France","Europe","Haussmann elegance, palace gardens and the best morning croissants on earth.",214,"Romantic"],
  ["Maldives","Maldives","Asia","Overwater villas, glass-clear lagoons and barefoot luxury.",46,"Overwater Villas"],
  ["Bali","Indonesia","Asia","Jungle sanctuaries, temple mornings and surf-to-spa days.",96,"Wellness"],
  ["London","United Kingdom","Europe","Mayfair refinement with museums, theatres and afternoon tea.",187,"Classic"],
  ["Istanbul","Türkiye","Middle East","Two continents, one unforgettable Bosphorus sunset.",88,"Heritage"],
  ["Rome","Italy","Europe","Eternal history served with espresso and golden hour light.",142,"Historic"],
  ["Singapore","Singapore","Asia","Gardens in the sky and a skyline that never sleeps.",74,"Modern"],
  ["Tokyo","Japan","Asia","Neon districts, quiet gardens and impeccable hospitality.",121,"Refined"],
  ["Switzerland","Switzerland","Europe","Alpine lakes, grand rail journeys and mountain air.",63,"Alpine"],
  ["Bangkok","Thailand","Asia","Riverfront temples, street-food legends and rooftop evenings.",105,"Vibrant"],
  ["Barcelona","Spain","Europe","Gaudí colours, Mediterranean light and long lunches.",92,"Artful"],
  ["Santorini","Greece","Europe","Whitewashed cliffs above the deepest blue in Europe.",38,"Sunsets"],
  ["New York","United States","Americas","Skyline energy with Broadway glamour, day and night.",198,"Iconic"],
  ["Venice","Italy","Europe","Canals, palazzi and mornings before the crowds arrive.",57,"Romantic"],
  ["Phuket","Thailand","Asia","Andaman beaches, cliff resorts and island lunches.",69,"Beach Escape"],
  ["Cappadocia","Türkiye","Middle East","Cave suites and sunrise balloons over fairy chimneys.",29,"Extraordinary"],
  ["Kyoto","Japan","Asia","Zen gardens, tea houses and maple-lined lanes.",44,"Serene"],
];
const destImages = [IMG.dubai, IMG.lobbies[1], IMG.maldives, IMG.baliTemple, IMG.london, IMG.istanbul, IMG.lobbies[5], IMG.pools[3], IMG.rooms[9], IMG.pools[4], IMG.lobbies[0], IMG.pools[1], IMG.santorini, IMG.rooms[3], IMG.pools[0], IMG.pools[8], IMG.lobbies[3], IMG.rooms[5]];
export const DESTINATIONS: Destination[] = destRows.map((d,i)=>({
  id:d[0].toLowerCase().replace(/\s+/g,"-"), name:d[0], country:d[1], region:d[2], description:d[3],
  hotels:d[4], rating:+(8.8 + (i%8)*0.12).toFixed(1), priceFrom:180+(i%6)*65, tag:d[5],
  image: i===2?IMG.maldives: i===10?IMG.london: destImages[i% destImages.length],
}));

// ── Experiences ──────────────────────────────────────────────
export type Experience = { id:string; title:string; category:string; image:string; description:string; hotel:string; duration:string; price:number; };
const expCats = ["Spa & Wellness","Fine Dining","Beach Escapes","Adventure","Romantic","Family","Cultural","Luxury Retreats"];
export const EXPERIENCES: Experience[] = [
  ["Sunrise Spa Ritual","Spa & Wellness",IMG.lobbies[2],"A dawn treatment voiced in warm oils, steam and silence overlooking the water.","Azure Bay Overwater Resort","90 min",145],
  ["Chef's Table at Dusk","Fine Dining",IMG.lobbies[1],"Six courses, one candlelit counter and the chef telling the story of every plate.","The Palm Meridian","2.5 hrs",210],
  ["Private Lagoon Picnic","Beach Escapes",IMG.maldives,"Barefoot catering on a sandbank with snorkelling between courses.","Azure Bay Overwater Resort","Half day",320],
  ["Summit Sunrise Hike","Adventure",IMG.pools[4],"Guided alpine ascent ending with breakfast above the clouds.","Zermatt Alpine Lodge","5 hrs",95],
  ["Venetian Gondola Evening","Romantic",IMG.santorini,"A private gondola, strings on board and aperitivo as the canal lights come on.","Canale Grande Palace","1.5 hrs",260],
  ["Family Jungle Adventure","Family",IMG.baliVilla,"Waterfalls, rice terraces and a gentle trek designed for curious young explorers.","Ubud Jungle Sanctuary","4 hrs",75],
  ["Kyoto Tea Ceremony","Cultural",IMG.rooms[5],"A tea master hosts you in a centuries-old pavilion beside maple gardens.","Kyoto Garden Ryokan","75 min",88],
  ["Desert Dune Retreat","Luxury Retreats",IMG.dubai,"Falcons, dunes and a private dinner under a cathedral of stars.","The Palm Meridian","Full day",540],
  ["Hammam Heritage Ritual","Spa & Wellness",IMG.lobbies[3],"Marble, steam and centuries-old ritual in a palace hammam.","Bosphorus Heritage Hotel","2 hrs",175],
  ["Balloon Over Fairy Chimneys","Adventure",IMG.santorini,"Float at sunrise, then land to a champagne breakfast in the valley.","Cappadocia Cave Suites","3 hrs",290],
  ["Rooftop Cinema Nights","Family",IMG.pools[8],"Open-air films, blankets and popcorn with the skyline as your backdrop.","Marina Skyline Hotel","Evening",45],
  ["Blossom Bloom Concierge","Romantic",IMG.rooms[8],"Hand-tied blooms, handwritten notes and a picnic arranged in secret.","Kyoto Garden Ryokan","Custom",180],
].map((e,i)=>({ id:`exp-${i+1}`, title:e[0] as string, category:e[1] as string, image:e[2] as string, description:e[3] as string, hotel:e[4] as string, duration:e[5] as string, price:e[6] as number }));
export { expCats };

// ── Offers ───────────────────────────────────────────────────
export type Offer = { id:string; title:string; category:string; image:string; description:string; discount:string; price:number; oldPrice:number; nights:string; validUntil:string; code:string; hotelId:string; };
export const OFFERS: Offer[] = [
  { id:"offer-1", title:"Weekend Icon Escape", category:"Weekend Getaways", image:IMG.santorini, description:"Two nights in a caldera-view suite with sunset aperitivo, late checkout and breakfast in bed.", discount:"Save 25%", price:899, oldPrice:1199, nights:"2 nights", validUntil:"30 Sep 2026", code:"WEEKEND25", hotelId:"santorini-caldera" },
  { id:"offer-2", title:"Maldives Honeymoon Idyll", category:"Honeymoon", image:IMG.maldives, description:"Overwater villa, private sandbank lunch, couples spa ritual and a sunset dolphin cruise.", discount:"Save 30%", price:3480, oldPrice:4970, nights:"5 nights", validUntil:"15 Nov 2026", code:"HONEYMOON30", hotelId:"azure-bay-maldives" },
  { id:"offer-3", title:"Parisian Palace Week", category:"Luxury Packages", image:IMG.lobbies[1], description:"Seven nights near the river with a private Seine dinner cruise and atelier shopping concierge.", discount:"Save 20%", price:2740, oldPrice:3425, nights:"7 nights", validUntil:"31 Oct 2026", code:"PARIS20", hotelId:"le-lumiere-paris" },
  { id:"offer-4", title:"Family Jungle Reset", category:"Family", image:IMG.baliVilla, description:"Family villa with pool, kids' nature club, cooking class and complimentary connecting room nights.", discount:"Save 22%", price:1560, oldPrice:2000, nights:"4 nights", validUntil:"20 Dec 2026", code:"FAMILY22", hotelId:"bali-sanctuary" },
  { id:"offer-5", title:"Dubai Skyline Signature", category:"Luxury Packages", image:IMG.dubai, description:"Beachfront suite, desert safari at golden hour and rooftop dinner overlooking the marina.", discount:"Save 18%", price:1890, oldPrice:2305, nights:"3 nights", validUntil:"12 Oct 2026", code:"DUBAI18", hotelId:"palm-jumeirah-dubai" },
  { id:"offer-6", title:"Alpine Serenity Retreat", category:"Weekend Getaways", image:IMG.pools[4], description:"Lake-view lodge, thermal spa access and a private mountain picnic prepared by the kitchen.", discount:"Save 28%", price:760, oldPrice:1056, nights:"2 nights", validUntil:"08 Nov 2026", code:"ALPINE28", hotelId:"zermatt-alpine" },
];

// ── Reviews (sample demo content) ────────────────────────────
export type Review = { id:string; guest:string; country:string; hotel:string; destination:string; rating:number; date:string; title:string; text:string; category:string; avatar:string; };
const reviewers = ["Amelia Hart","Liam O'Connor","Sofia Marchetti","Kenji Tanaka","Isabelle Fournier","Omar Haddad","Elena Petrova","James Whitmore","Priya Sharma","Lucas Meyer","Ava Lindqvist","Mateo Rossi","Hannah Kim","Oliver Grant"];
export const REVIEWS: Review[] = reviewers.map((n,i)=>{
  const h = HOTELS[i % HOTELS.length];
  return {
    id:`rev-${i+1}`, guest:n, country:["United Kingdom","Ireland","Italy","Japan","France","UAE","...","United States","India","","Sweden","Italy","South Korea","Canada"][i]||"United States",
    hotel:h.name, destination:h.destination, rating:+(9.8 - (i%5)*0.3).toFixed(1),
    date:`${["Jan","Feb","Mar","Apr","May","Jun"][i%6]} 2026`,
    title:["Impeccable from arrival to farewell","The breakfast alone is worth returning for","Pure calm, beautifully designed","Service that anticipates everything","Our favourite stay this year","A masterclass in hospitality","Worth every penny"][i%7],
    text:"From the warm welcome at check-in to the smallest detail in the room, everything felt considered. Staff remembered our names, the space was spotless, and the location made exploring effortless. We have already booked our return.",
    category:["Rooms","Service","Dining","Location","Cleanliness","Value"][i%6],
    avatar:`https://i.pravatar.cc/120?img=${i+8}`,
  };
});

// ── Blog ─────────────────────────────────────────────────────
export type Article = { id:string; title:string; category:string; excerpt:string; image:string; author:string; role:string; date:string; readTime:string; featured?:boolean; content:string[]; };
const blogTitles: Array<[string,string,string]> = [
  ["The Art of the Slow Morning: Luxury Hotels Redefining Breakfast","Dining","Food"],
  ["Santorini Beyond the Postcard: A Local's Guide to the Caldera","Destination Guides","Travel"],
  ["How to Choose a Suite: Size, Light and the Details That Matter","Rooms & Suites","Hotel"],
  ["Maldives, Thoughtfully: A Beginner's Guide to Overwater Luxury","Destination Guides","Travel"],
  ["The Rise of the Private Pool Villa","Hotel Design","Hotel"],
  ["48 Hours in Kyoto: Gardens, Tea and Quiet Luxury","Destination Guides","Travel"],
  ["Spa Rituals Around the World Worth Travelling For","Wellness","Wellness"],
  ["Paris in Autumn: Palace Hotels and Golden Light","Destination Guides","Travel"],
  ["Packing Like a Professional: The Carry-On Edit","Travel Tips","Travel"],
  ["Inside the World's Most Beautiful Hotel Lobbies","Hotel Design","Hotel"],
  ["Honeymoon, Perfected: Five Stays for a First Trip Together","Romance","Travel"],
  ["Business Travel, Beautifully: Executive Floors Explained","Travel Tips","Hotel"],
];
export const ARTICLES: Article[] = blogTitles.map((b,i)=>({
  id:`article-${i+1}`, title:b[0], category:b[1],
  excerpt:"Insider notes from our concierges, chefs and designers — honest guidance for travellers who care about how a place feels, not just how it photographs.",
  image:[IMG.santorini,IMG.pools[0],IMG.rooms[0],IMG.maldives,IMG.baliVilla,IMG.rooms[5],IMG.lobbies[3],IMG.lobbies[1],IMG.pools[2],IMG.lobbies[0],IMG.maldives,IMG.dubai][i],
  author:["Clara Beaumont","Daniel Reyes","Amara Chen","Felix Moreau"][i%4],
  role:["Editor-in-Chief","Travel Writer","Wellness Editor","Design Correspondent"][i%4],
  date:`${10+i*2} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"][i%8]} 2026`, readTime:`${5+(i%5)} min read`,
  featured:i===0,
  content:[
    "There is a particular quality of light that luxury travellers chase — the hour when a place stops performing and simply reveals itself. The hotels in this story understand that light, and they design around it: west-facing terraces for golden evenings, east-facing breakfast rooms for slow, bright mornings.",
    "Start with location, but stay for the ritual. The best properties layer small, repeated gestures into a stay — a handwritten note, a tea poured exactly as you like it, a concierge who remembers the name of the village you loved yesterday. None of this photographs well. All of it is remembered.",
    "Our practical advice: book the room category one step above your instinct, arrive one day earlier than planned, and tell the hotel why you are coming. Anniversary, recovery, reunion — good hotels quietly choreograph around the occasion, and the difference is unmistakable by checkout.",
    "Finally, leave space. The most coveted luxury today is not a bigger suite but an emptier afternoon. Build yours in deliberately: a pool hour with no agenda, a walk with no destination. The memories that endure are rarely the scheduled ones.",
  ],
}));

// ── FAQs ─────────────────────────────────────────────────────
export type Faq = { q:string; a:string; category:string };
export const FAQS: Faq[] = [
  {category:"Reservations",q:"How do I make a reservation on LuxeStay?",a:"Choose a hotel, select a room, pick your dates and complete the booking wizard. This demo template calculates an estimated total instantly — no payment is processed and no real reservation is created."},
  {category:"Reservations",q:"Can I modify my dates after booking?",a:"In a live deployment you would edit via the confirmation link. Here, simply restart the booking wizard with your new dates — everything recalculates instantly."},
  {category:"Reservations",q:"Will I receive a confirmation?",a:"The wizard shows a demo confirmation summary with a reference code. No email is sent in this template — connect your booking system to enable real confirmations."},
  {category:"Check-in & Check-out",q:"What are the standard check-in and check-out times?",a:"Check-in is typically from 15:00 and check-out by 11:00 local hotel time. Early arrival and late departure can be requested as add-ons during booking."},
  {category:"Check-in & Check-out",q:"Is early check-in available?",a:"Subject to availability. Add a late check-out or note your arrival time in special requests and the hotel will do its best."},
  {category:"Cancellation",q:"What is the cancellation policy?",a:"Demo policy: free cancellation up to 72 hours before arrival. Always confirm the policy shown on your chosen hotel page before completing a real booking."},
  {category:"Payments",q:"Do I pay online on LuxeStay?",a:"No — this is a frontend demonstration. Prices shown are illustrative estimates including sample taxes. A production version would connect a PCI-compliant payment provider."},
  {category:"Payments",q:"Which currencies are shown?",a:"Hotel and room prices are stored as sample USD values. Use the header currency selector to view fixed, illustrative conversions to EUR, GBP, AED, JPY or INR. These rates are not live exchange quotes."},
  {category:"Rooms",q:"What's the difference between a suite and a presidential suite?",a:"Suites add a separate living space. Presidential suites are residence-scale with multiple bedrooms, dining for guests and dedicated host service."},
  {category:"Rooms",q:"Can I request a specific bed configuration?",a:"Yes — note it in special requests during booking, or choose a room whose standard configuration matches your party."},
  {category:"Hotel Facilities",q:"Do hotels offer airport transfers?",a:"Most LuxeStay properties offer private transfers as an add-on in the booking wizard."},
  {category:"Hotel Facilities",q:"Is parking available?",a:"Many city properties offer valet parking. Check the amenities list on each hotel page."},
  {category:"Special Requests",q:"Can you arrange flowers, champagne or a cake?",a:"Absolutely — add celebration extras in the booking wizard or mention them in special requests and our concierge will prepare them."},
  {category:"Special Requests",q:"Are the hotels pet-friendly?",a:"Select properties welcome pets. Filter by 'Pet Friendly' on the hotels page. Pet policies shown are demo data."},
];

// ── Booking add-ons & calculator ─────────────────────────────
export const ADDONS = [
  { id:"breakfast", name:"Champagne Breakfast in Bed", price:65, per:"per room / stay", icon:"☀" },
  { id:"transfer", name:"Private Airport Transfer", price:95, per:"per transfer", icon:"✈" },
  { id:"spa", name:"Couples Spa Ritual", price:180, per:"per booking", icon:"✿" },
  { id:"late", name:"Guaranteed Late Check-out (16:00)", price:45, per:"per room", icon:"◷" },
  { id:"flowers", name:"Celebration Flowers & Champagne", price:120, per:"per booking", icon:"❀" },
  { id:"extrabed", name:"Extra Bed & Cot Setup", price:40, per:"per stay", icon:"▣" },
];

export type Currency = "USD" | "EUR" | "GBP" | "AED" | "JPY" | "INR";
export const CURRENCIES: { code:Currency; label:string; rate:number; locale:string }[] = [
  { code:"USD", label:"US Dollar", rate:1, locale:"en-US" },
  { code:"EUR", label:"Euro", rate:0.92, locale:"de-DE" },
  { code:"GBP", label:"Pound Sterling", rate:0.79, locale:"en-GB" },
  { code:"AED", label:"UAE Dirham", rate:3.67, locale:"en-AE" },
  { code:"JPY", label:"Japanese Yen", rate:150, locale:"ja-JP" },
  { code:"INR", label:"Indian Rupee", rate:83, locale:"en-IN" },
];
export const money = (n:number, currency:Currency="USD") => {
  const option = CURRENCIES.find(c=>c.code===currency) || CURRENCIES[0];
  return new Intl.NumberFormat(option.locale, { style:"currency", currency, maximumFractionDigits:0 }).format(n * option.rate);
};
export function calcPrice(roomPrice:number, nights:number, rooms:number, addons:string[], guests=2, promo?:Offer|null){
  const perNight = roomPrice * rooms;
  const roomSubtotal = perNight * Math.max(nights,1);
  const selectedAddons = ADDONS.filter(a=>addons.includes(a.id));
  const addonsTotal = selectedAddons.reduce((sum, addon)=>sum + addon.price * (addon.per.includes("room") ? rooms : 1), 0);
  const discountRate = promo ? Number(promo.discount.match(/\d+/)?.[0] || 0) / 100 : 0;
  const discount = Math.round(roomSubtotal * discountRate);
  const taxableSubtotal = roomSubtotal - discount;
  const serviceFee = Math.round(taxableSubtotal * 0.05);
  const taxes = Math.round((taxableSubtotal + addonsTotal) * 0.12);
  const total = taxableSubtotal + addonsTotal + serviceFee + taxes;
  return { nights:Math.max(nights,1), perNight, roomSubtotal, addonsTotal, discount, discountRate, serviceFee, taxes, total, guests };
}
export const nightsBetween = (a:string,b:string)=>{
  if(!a||!b) return 1;
  const d = Math.round((new Date(b).getTime()-new Date(a).getTime())/86400000);
  return Math.max(d,0);
};
export const fmtDate = (s:string)=> s ? new Date(s+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}) : "—";
export const ALL_AMENITIES = [...new Set(HOTELS.flatMap(h=>h.amenities))].sort();
