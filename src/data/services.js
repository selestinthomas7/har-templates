import { neighborhoods } from "./listings";

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function unsplash(photoId, width, height) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

// Real Unsplash portrait photos, distinct from the ones used for listing agents.
const PRO_PHOTOS = [
  "1699899657680-421c2c2d5064",
  "1701096374092-bb70915fdc5c",
  "1609371497456-3a55a205d5eb",
  "1780732997580-df3992363434",
  "1685760259914-ee8d2c92d2e0",
  "1659481993364-4512775ed911",
  "1689600944138-da3b150d9cb8",
  "1652471943570-f3590a4e52ed",
  "1652471949169-9c587e8898cd",
  "1560250097-0b93528c311a",
  "1648474484044-bb82df2f5a1f",
  "1588178454780-441fa5b99fa5",
  "1622902141397-a89655353bec",
  "1585846416120-3a7354ed7d39",
  "1500648767791-00dcc994a43e",
  "1519085360753-af0119f7cbe7",
  "1705645930353-0e335311ef20",
  "1718209881007-c0ecdfc00f9d",
  "1642257859842-c95f9fa8121d",
  "1718209881006-f6e313e2e109",
  "1640531005390-38bd92755d6a",
  "1614023342667-6f060e9d1e04",
  "1672748341520-6a839e6c05bb",
  "1732395805034-e0bf859665e5",
  "1742844019488-12a9356a7ace",
];

export const serviceCategories = [
  {
    slug: "architect",
    label: "Architects",
    icon: "📐",
    description: "Design plans, renovations, and new-build layouts.",
  },
  {
    slug: "general-contractor",
    label: "General Contractors",
    icon: "🏗️",
    description: "Full-scope builds, remodels, and project management.",
  },
  {
    slug: "plumber",
    label: "Plumbers",
    icon: "🔧",
    description: "Repairs, repiping, fixture installs, and leak fixes.",
  },
  {
    slug: "electrician",
    label: "Electricians",
    icon: "💡",
    description: "Wiring, panel upgrades, and lighting installation.",
  },
  {
    slug: "hvac",
    label: "AC & HVAC Technicians",
    icon: "❄️",
    description: "Heating and cooling installation, repair, and tune-ups.",
  },
  {
    slug: "roofer",
    label: "Roofing Contractors",
    icon: "🏠",
    description: "Roof repair, replacement, and storm damage inspections.",
  },
  {
    slug: "painter",
    label: "Painters",
    icon: "🎨",
    description: "Interior and exterior painting and finishing.",
  },
  {
    slug: "landscaper",
    label: "Landscapers",
    icon: "🌳",
    description: "Lawn care, hardscaping, and yard design.",
  },
  {
    slug: "interior-designer",
    label: "Interior Designers",
    icon: "🛋️",
    description: "Space planning, styling, and furnishing.",
  },
  {
    slug: "home-inspector",
    label: "Home Inspectors",
    icon: "🔍",
    description: "Pre-sale and pre-purchase property inspections.",
  },
  {
    slug: "mover",
    label: "Movers",
    icon: "📦",
    description: "Local and long-distance moving and packing services.",
  },
  {
    slug: "pest-control",
    label: "Pest Control",
    icon: "🐜",
    description: "Inspection, treatment, and prevention services.",
  },
];

const companySuffixes = ["Pros", "Solutions", "Services", "& Sons", "Group", "Experts"];
const firstNames = [
  "Carlos", "Monique", "Hiroshi", "Fatima", "Declan", "Amara",
  "Luis", "Natasha", "Owen", "Priyanka", "Jamal", "Siobhan",
];
const lastNames = [
  "Reyes", "Dubois", "Tanaka", "Haddad", "Murphy", "Obi",
  "Alvarez", "Petrov", "Bennett", "Rao", "Carter", "Byrne",
];

export const serviceProviders = serviceCategories.flatMap((category, catIdx) =>
  Array.from({ length: 3 }).map((_, i) => {
    const id = catIdx * 3 + i + 1;
    const rand = seededRandom(id * 53);
    const nameIdx = (catIdx * 3 + i) % firstNames.length;
    const name = `${firstNames[nameIdx]} ${lastNames[(nameIdx + catIdx) % lastNames.length]}`;
    const yearsExperience = 3 + Math.floor(rand() * 20);

    return {
      id,
      categorySlug: category.slug,
      name,
      company: `${lastNames[(nameIdx + catIdx) % lastNames.length]} ${category.label.replace(/s$/, "")} ${companySuffixes[id % companySuffixes.length]}`,
      photo: unsplash(PRO_PHOTOS[id % PRO_PHOTOS.length], 300, 300),
      phone: `(713) 555-02${10 + id}`,
      email: `${name.split(" ")[0].toLowerCase()}@${category.slug.replace(/-/g, "")}pros.example`,
      yearsExperience,
      rating: (4 + rand()).toFixed(1),
      reviewsCount: 10 + Math.floor(rand() * 140),
      serviceAreas: [
        neighborhoods[id % neighborhoods.length],
        neighborhoods[(id + 3) % neighborhoods.length],
      ],
      bio: `${name} has ${yearsExperience} years of experience providing ${category.label.toLowerCase()} services across the Houston metro area, known for reliable, on-time work.`,
    };
  })
);

export function getProvidersByCategory(slug) {
  return serviceProviders.filter((provider) => provider.categorySlug === slug);
}

export function getCategoryBySlug(slug) {
  return serviceCategories.find((category) => category.slug === slug);
}
