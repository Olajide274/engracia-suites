import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { hotel } from '@/lib/hotel-config'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.villaengraciasuites.com.ng'),
  alternates: { canonical: '/' },
  icons: { icon: "/logo-globe.png", apple: "/logo-globe.png" },
  title: `${hotel.name} | Hotel in High Cost, Kaduna`,
  description: 'Discover Deluxe, Super Deluxe and Executive Suite rooms at Villa Engracia Suites, alongside welcoming dining and a rooftop bar in Kaduna, Nigeria.',
  openGraph: {
    title: `${hotel.name} | Hotel in High Cost, Kaduna`,
    description: 'Explore Deluxe, Super Deluxe and Executive Suite accommodation, restaurant and rooftop bar in Kaduna, Nigeria.',
    url: 'https://www.villaengraciasuites.com.ng',
    siteName: hotel.name,
    type: 'website',
    images: [{ url: "/logo-globe.png", alt: "Villa Engracia Suites red globe logo" }],
  },
  twitter: { card: 'summary_large_image', title: hotel.name, description: 'Deluxe, Super Deluxe and Executive Suite rooms in Kaduna, Nigeria.', images: ["/logo-globe.png"] },
  generator: 'v0.app',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'Hotel', name: `${hotel.name} (${hotel.shortName})`,
    description: hotel.tagline,
    address: { '@type': 'PostalAddress', streetAddress: '15A Bourmediene Road, High Cost', addressLocality: 'Kaduna', addressRegion: 'Kaduna State', addressCountry: 'NG' },
    telephone: hotel.phones.map((phone) => `+234${phone.slice(1)}`), email: hotel.email, sameAs: [hotel.instagram, 'https://www.facebook.com/profile.php?id=61596736490272'], priceRange: '₦35,000–₦55,000',
    image: Object.values(hotel.images).map((image) => image.src), url: 'https://www.villaengraciasuites.com.ng',
    geo: { '@type': 'GeoCoordinates', latitude: hotel.lat, longitude: hotel.lng },
    hasMap: hotel.mapsUrl,
    amenityFeature: ['Air-conditioning', 'Free Wi-Fi', 'Restaurant', 'Bar & Rooftop Lounge', 'Secure Gated Parking', '24/7 Security', 'Power Backup', 'Room Service', 'CCTV', 'Smart TV'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    containsPlace: hotel.rooms.map((room) => ({ '@type': 'HotelRoom', name: room.name, description: room.description, image: room.images.map((key) => hotel.images[key].src), offers: { '@type': 'Offer', price: Number(room.price.replace(/[^\d]/g, '')), priceCurrency: 'NGN' } })),
  }
  return <html lang="en"><body className={`${inter.variable} ${playfair.variable} antialiased`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
