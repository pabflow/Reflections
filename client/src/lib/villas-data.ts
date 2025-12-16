export interface Villa {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  pricePerNight: number;
  capacity: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqM: number;
  features: string[];
  images: string[];
  coverImage: string;
}

export const villasData: Villa[] = [
  {
    id: "1",
    slug: "beachfront-romance",
    title: "Beachfront Romance Villa",
    shortDescription: "Perfect for honeymooners, featuring a private courtyard pool and direct beach access.",
    fullDescription: "Our Beachfront Romance Villas are designed with couples in mind. Wake up to the sound of the waves and step directly onto the white sands of Muri Lagoon. The villa features a private courtyard with a swimming pool, a spa pool, and a spacious outdoor living area. Inside, enjoy a four-poster super king bed, a luxurious marble bathroom, and state-of-the-art entertainment systems.",
    pricePerNight: 1200,
    capacity: 2,
    bedrooms: 1,
    bathrooms: 1,
    sizeSqM: 150,
    features: ["Private Pool", "Beachfront", "Spa Pool", "King Bed", "Full Kitchen", "Daily Servicing", "Welcome Hamper"],
    images: [
      "/attached_assets/image_1764238329234.png",
      "/attached_assets/stock_images/luxury_villa_exterio_3d9c59e7.jpg"
    ],
    coverImage: "/attached_assets/image_1764238329234.png"
  },
  {
    id: "2",
    slug: "platinum-beachfront",
    title: "Platinum Beachfront Villa",
    shortDescription: "Our most exclusive accommodation with panoramic lagoon views and ultimate privacy.",
    fullDescription: "The Platinum Beachfront Villa offers the ultimate in luxury and seclusion. Positioned for the best views of the lagoon, this villa features an expansive deck, a larger private pool, and a waterfall feature. The interior is finished with premium materials and features a separate media room, a gourmet kitchen, and a bathroom that opens to a private garden.",
    pricePerNight: 1600,
    capacity: 2,
    bedrooms: 1,
    bathrooms: 1.5,
    sizeSqM: 200,
    features: ["Panoramic Views", "Large Private Pool", "Waterfall Feature", "Media Room", "Premium Bar", "Private Chef Option"],
    images: [
      "/attached_assets/image_1764238304946.png",
      "/attached_assets/stock_images/rarotonga_beach_lago_4eff0d6c.jpg"
    ],
    coverImage: "/attached_assets/image_1764238304946.png"
  },
  {
    id: "3",
    slug: "ultimate-pool-villa",
    title: "Ultimate Pool Villa",
    shortDescription: "Spacious two-bedroom sanctuary designed for families or friends traveling together.",
    fullDescription: "Ideal for two couples or a family, the Ultimate Pool Villa offers two identical master bedrooms, each with its own ensuite marble bathroom. The central living area opens onto a huge deck with a swimming pool and spa. Surrounded by lush tropical gardens, this villa offers privacy while still being just steps from the beach.",
    pricePerNight: 2200,
    capacity: 4,
    bedrooms: 2,
    bathrooms: 2,
    sizeSqM: 250,
    features: ["Two Master Suites", "Large Central Pool", "Tropical Gardens", "BBQ Area", "Spacious Lounge", "Dual Ensuites"],
    images: [
      "/attached_assets/image_1764238508162.png",
      "/attached_assets/stock_images/luxury_villa_exterio_d2d13d28.jpg"
    ],
    coverImage: "/attached_assets/image_1764238508162.png"
  }
];
