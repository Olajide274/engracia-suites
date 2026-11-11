import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { hotel } from '@/lib/hotel-config'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata: Metadata = {
  icons: { icon: "/logo-globe.png", apple: "/logo-globe.png" },
  title: `${hotel.name} | The Place of Luxury and Comfort`,
  description: 'Discover elegant accommodation, restaurant and rooftop bar at Villa Engracia Suites, 15A Bourmediene Road, High Cost, Kaduna, Nigeria.',
  openGraph: {
    title: `${hotel.name} | The Place of Luxury and Comfort`,
    description: 'Accommodation, restaurant and rooftop bar in Kaduna, Nigeria.',
    type: 'website',
    images: [{ url: "/logo-globe.png", alt: "Villa Engracia Suites red globe logo" }],
  },
  twitter: { card: 'summary_large_image', title: hotel.name, description: hotel.tagline, images: ["/logo-globe.png"] },
  generator: 'v0.app',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'Hotel', name: `${hotel.name} (${hotel.shortName})`,
    description: hotel.tagline,
    address: { '@type': 'PostalAddress', streetAddress: '15A Bourmediene Road, High Cost', addressLocality: 'Kaduna', addressCountry: 'NG' },
    telephone: hotel.phones.map((phone) => `+234${phone.slice(1)}`), priceRange: '₦35,000–₦55,000',
    image: Object.values(hotel.images).map((image) => image.src), url: 'https://example.com',
    geo: { '@type': 'GeoCoordinates', latitude: 'PLACEHOLDER', longitude: 'PLACEHOLDER' },
    amenityFeature: ['Air-conditioning', 'Free Wi-Fi', 'Restaurant', 'Bar & Rooftop Lounge', 'Secure Gated Parking', '24/7 Security', 'Power Backup', 'Room Service', 'CCTV', 'Smart TV'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
  }
  return <html lang="en"><body className={`${inter.variable} ${playfair.variable} antialiased`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
