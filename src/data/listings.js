const neighborhoods = [
  "Maple Grove",
  "Riverside Heights",
  "Oakwood Park",
  "Cedar Hollow",
  "Lakeview Terrace",
  "Sunset Ridge",
  "Birchwood Commons",
  "Hilltop Crossing",
];

const propertyTypes = ["House", "Condo", "Townhome", "Multi-Family"];

const streetNames = [
  "Willow Creek Dr",
  "Autumn Breeze Ln",
  "Harbor View Ct",
  "Meadowlark Ave",
  "Sterling Oaks Blvd",
  "Quail Run Rd",
  "Pinnacle Point Way",
  "Clearwater Cir",
];

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

// Real Unsplash photos (free to use), sized via Unsplash's own image params.
function unsplash(photoId, width, height) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

const EXTERIOR_HOUSE_PHOTOS = [
  "1580587771525-78b9dba3b914",
  "1600596542815-ffad4c1539a9",
  "1628012209120-d9db7abf7eab",
  "1706808849780-7a04fbac83ef",
  "1613977257363-707ba9348227",
  "1627141234469-24711efb373c",
  "1628744448840-55bdb2497bd4",
  "1771366260867-7e07094579d7",
  "1721815693498-cc28507c0ba2",
  "1776186243408-3c0489503faa",
  "1748063578185-3d68121b11ff",
  "1783125127199-860da9744dcc",
  "1757524492552-d47a66a2b63e",
  "1783125127341-81112b795c23",
  "1706808849777-96e0d7be3bb7",
];

const APARTMENT_BUILDING_PHOTOS = [
  "1515263487990-61b07816b324",
  "1619994121345-b61cd610c5a6",
  "1638973140785-3b918e290682",
  "1610286986642-057ece0c3656",
  "1643906652169-a750f3f70848",
  "1571236673892-13d222da2019",
  "1775733924031-521cd86c69cc",
  "1626273947634-823f04de159e",
  "1545324418-cc1a3fa10c00",
  "1624204386084-dd8c05e32226",
  "1579632652768-6cb9dcf85912",
  "1516501312919-d0cb0b7b60b8",
  "1592276040264-e10344a6a10e",
  "1432297984334-707d34c4163a",
  "1542309175-9b88d743f89f",
];

const INTERIOR_PHOTOS = [
  "1649083048770-82e8ffd80431",
  "1758565811178-6341e9999f48",
  "1781794902242-f8578908d640",
  "1646987916641-1f3c8992daa2",
  "1502005097973-6a7082348e28",
  "1602872029708-84d970d3382b",
  "1758565811176-ccd94357a844",
  "1649083048337-4aeb6dda80bb",
  "1724582586529-62622e50c0b3",
  "1593696140826-c58b021acf8b",
  "1758565810954-7c97ad680715",
  "1649083048597-d7b4f1e8a386",
  "1784358582386-dd244e28a2e0",
  "1648475236583-2e25a6cbf3bd",
  "1554995207-c18c203602cb",
];

const AGENT_PHOTOS = [
  "1609436132311-e4b0c9370469",
  "1600878459138-e1123b37cb30",
  "1494790108377-be9c29b29330",
  "1780733058439-b8952315e59c",
  "1780733057950-0dc9055ddae9",
  "1764971591006-b6eb67a8f0cb",
];

export const agents = Array.from({ length: 6 }).map((_, i) => {
  const id = i + 1;
  const rand = seededRandom(id * 37);
  const firstNames = ["Dana", "Marcus", "Priya", "Elena", "Tomas", "Yuki"];
  const lastNames = ["Caldwell", "Nguyen", "Fitzgerald", "Okafor", "Russo", "Tanaka"];
  const yearsExperience = 5 + Math.floor(rand() * 15);
  return {
    id,
    name: `${firstNames[i]} ${lastNames[i]}`,
    title: "Licensed Real Estate Agent",
    phone: `(713) 555-01${10 + i}`,
    email: `${firstNames[i].toLowerCase()}.${lastNames[i].toLowerCase()}@triscapassets.example`,
    photo: unsplash(AGENT_PHOTOS[i], 300, 300),
    bio: `${firstNames[i]} has ${yearsExperience} years of experience helping buyers and sellers across the metro area, specializing in ${neighborhoods[(id * 2) % neighborhoods.length]} and surrounding communities.`,
    yearsExperience,
    listingsSold: 50 + Math.floor(rand() * 400),
    rating: (4 + rand()).toFixed(1),
  };
});

export const listings = Array.from({ length: 24 }).map((_, i) => {
  const id = i + 1;
  const rand = seededRandom(id * 13);
  const beds = 2 + Math.floor(rand() * 4);
  const baths = 1 + Math.floor(rand() * 3);
  const sqft = 1000 + Math.floor(rand() * 3000);
  const price = 180000 + Math.floor(rand() * 820000);
  const type = propertyTypes[id % propertyTypes.length];
  const neighborhood = neighborhoods[id % neighborhoods.length];
  const street = streetNames[id % streetNames.length];
  const agent = agents[id % agents.length];
  const listingType = id % 5 === 0 ? "rent" : "buy";

  return {
    id,
    address: `${1000 + id * 7} ${street}`,
    city: "Houston",
    state: "TX",
    zip: `770${10 + (id % 80)}`,
    neighborhood,
    price: listingType === "rent" ? 1200 + Math.floor(rand() * 2800) : price,
    listingType,
    beds,
    baths,
    sqft,
    type,
    yearBuilt: 1975 + Math.floor(rand() * 48),
    lotSize: (0.1 + rand() * 0.8).toFixed(2),
    description: `A beautifully maintained ${type.toLowerCase()} in ${neighborhood} featuring ${beds} bedrooms, ${baths} bathrooms, and ${sqft.toLocaleString()} sq ft of living space. Enjoy an open-concept layout, updated finishes, and a private backyard perfect for entertaining. Conveniently located near parks, schools, and shopping.`,
    amenities: [
      "Updated kitchen",
      "Hardwood floors",
      "Attached garage",
      "Central air & heat",
      "Fenced backyard",
      "In-unit laundry",
      "Walk-in closets",
      "Covered patio",
    ].filter((_, idx) => (id + idx) % 3 !== 0),
    images: (() => {
      const exteriorPool =
        type === "Condo" || type === "Multi-Family"
          ? APARTMENT_BUILDING_PHOTOS
          : EXTERIOR_HOUSE_PHOTOS;
      return [
        unsplash(exteriorPool[id % exteriorPool.length], 900, 600),
        unsplash(INTERIOR_PHOTOS[id % INTERIOR_PHOTOS.length], 900, 600),
        unsplash(INTERIOR_PHOTOS[(id + 5) % INTERIOR_PHOTOS.length], 900, 600),
        unsplash(INTERIOR_PHOTOS[(id + 10) % INTERIOR_PHOTOS.length], 900, 600),
        unsplash(exteriorPool[(id + 7) % exteriorPool.length], 900, 600),
        unsplash(INTERIOR_PHOTOS[(id + 3) % INTERIOR_PHOTOS.length], 900, 600),
      ];
    })(),
    agentId: agent.id,
    status: id % 11 === 0 ? "Pending" : "Active",
    latitude: 29.7 + rand() * 0.3,
    longitude: -95.5 + rand() * 0.3,
  };
});

export function getListingById(id) {
  return listings.find((listing) => listing.id === Number(id));
}

export function getAgentById(id) {
  return agents.find((agent) => agent.id === Number(id));
}

export function getListingsByAgent(id) {
  return listings.filter((listing) => listing.agentId === Number(id));
}

export { neighborhoods, propertyTypes };
