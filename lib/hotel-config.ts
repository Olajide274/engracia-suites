export const siteConfig = {
  name: "Villa Engracia Suites",
  shortName: "V.E.S",
  tagline: "The Place of Luxury and Comfort",
  address: "15A Bourmediene Road, High Cost, Kaduna, Nigeria",
  rc: "3769855",
  phones: ["09063129141", "07019539957"],
  whatsapp: "2349063129141",
  developerWhatsapp: "2348165212254",
  lat: 10.459732,
  lng: 7.445609,
  images: {
    courtyard: { src: "/images/hero-1-courtyard.jpg", alt: "Sunlit paved courtyard walkway at Villa Engracia Suites, framed by the hotel building and a leafy mango tree" },
    gate: { src: "/images/hero-2-gate.jpg", alt: "Villa Engracia Suites entrance with its black and gold ornamental sliding gate" },
    building: { src: "/images/hero-3-building.jpg", alt: "Corner view of the three-storey Villa Engracia Suites building and paved parking area" },
    rooftop: { src: "/images/hero-4-rooftop.jpg", alt: "Rooftop lounge terrace with orange seating, a pergola and open views" },
    corridor: { src: "/images/corridor.jpg", alt: "Polished marble-look guest corridor with ornate doors and warm wall sconces" },
    deluxe: { src: "/images/room-deluxe.jpg", alt: "Deluxe suite with a king bed, taupe tufted headboard and plush lounge seating" },
    executive: { src: "/images/room-executive.jpg", alt: "Executive room with a neatly made bed, flat-screen TV and work desk" },
    standardA: { src: "/images/room-standard-a.jpg", alt: "Standard room with white linens and a peach channel-tufted headboard" },
    standardB: { src: "/images/room-standard-b.jpg", alt: "Standard room with a beige panel headboard and upholstered peach bed bench" },
    standardC: { src: "/images/room-standard-c.jpg", alt: "Standard room bed with peach tufted headboard, reading lamps and dark wood trim" },
  },
  rooms: [
    { name: "Deluxe Suite", price: "₦55,000", description: "Room to settle in, slow down and enjoy a little more space.", images: ["deluxe"], amenities: ["Air-conditioning", "Smart TV", "Free Wi-Fi", "En-suite"] },
    { name: "Executive Room", price: "₦40,000", description: "A considered stay with a comfortable bed and a dedicated work desk.", images: ["executive"], amenities: ["Air-conditioning", "Smart TV", "Free Wi-Fi", "Work desk", "Mini-fridge", "En-suite"] },
    { name: "Standard Room", price: "₦35,000", description: "A welcoming, restful room with all the essentials for your stay.", images: ["standardA", "standardB", "standardC"], amenities: ["Air-conditioning", "Smart TV", "Free Wi-Fi", "En-suite"] },
  ],
} as const;

export const hotel = siteConfig;

export type HotelImageKey = keyof typeof siteConfig.images;
