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
    email: `${firstNames[i].toLowerCase()}.${lastNames[i].toLowerCase()}@nestwellhomes.example`,
    photo: `https://picsum.photos/seed/agent${id}/300/300`,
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
    images: Array.from({ length: 6 }).map(
      (__, imgIdx) => `https://picsum.photos/seed/listing${id}-${imgIdx}/900/600`
    ),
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
