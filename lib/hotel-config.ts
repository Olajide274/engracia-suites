export const siteConfig = {
  name: "Villa Engracia Suites",
  shortName: "V.E.S",
  tagline: "The Place of Luxury and Comfort",
  address: "15A Bourmediene Road, High Cost, Kaduna, Nigeria",
  rc: "3769855",
  phones: ["09063129141", "07019539957"],
  whatsapp: "2349063129141",
  email: "villaengraciasuites@gmail.com",
  instagram: "https://instagram.com/villaengracia",
  developerWhatsapp: "2348165212254",
  lat: 10.4614414,
  lng: 7.4448113,
  mapsUrl: "https://maps.app.goo.gl/o23vDN3HkyxjB22Q9",
  images: {
    courtyard: { src: "/images/hero-1-courtyard.jpg", alt: "Sunlit paved courtyard walkway at Villa Engracia Suites, framed by the hotel building and a leafy mango tree" },
    gate: { src: "/images/hero-2-gate.jpg", alt: "Villa Engracia Suites entrance with its black and gold ornamental sliding gate" },
    building: { src: "/images/hero-3-building.jpg", alt: "Corner view of the three-storey Villa Engracia Suites building and paved parking area" },
    rooftop: { src: "/images/hero-4-rooftop.jpg", alt: "Rooftop lounge terrace with orange seating, a pergola and open views" },
    corridor: { src: "/images/corridor.jpg", alt: "Polished marble-look guest corridor with ornate doors and warm wall sconces" },
    deluxe: { src: "/images/room-deluxe.jpg", alt: "Executive Suite with a feature ceiling, lounge seating area and a king bed" },
    executive: { src: "/images/room-executive.jpg", alt: "Super Deluxe room with a work desk, mini-fridge and smart TV" },
    standardA: { src: "/images/room-standard-a.jpg", alt: "Deluxe room with white linens, a tufted headboard and reading lights" },
    standardB: { src: "/images/room-standard-b.jpg", alt: "Deluxe room with a tufted headboard and air-conditioning" },
    standardC: { src: "/images/room-standard-c.jpg", alt: "Deluxe room with a tufted headboard, reading lights and air-conditioning" },
  },
  rooms: [
    { name: "Deluxe", price: "₦35,000", description: "Cosy, well-appointed room with a tufted headboard, reading lights and air-conditioning.", images: ["standardA", "standardB", "standardC"], amenities: ["Air-conditioning", "Smart TV", "Free Wi-Fi", "En-suite"] },
    { name: "Super Deluxe", price: "₦40,000", description: "Comfortable room with a work desk, mini-fridge and smart TV.", images: ["executive"], amenities: ["Air-conditioning", "Smart TV", "Free Wi-Fi", "Work desk", "Mini-fridge", "En-suite"] },
    { name: "Executive Suite", price: "₦55,000", description: "Spacious suite with a feature ceiling, lounge seating area and a king bed.", images: ["deluxe"], amenities: ["Air-conditioning", "Smart TV", "Free Wi-Fi", "En-suite"] },
  ],
} as const;

export const hotel = siteConfig;

export type HotelImageKey = keyof typeof siteConfig.images;
