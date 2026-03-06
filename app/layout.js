import './globals.css'
import Providers from './providers'

export const metadata = {
  // ── Core ──
  title: {
    default: 'Le Bordeaux | French Bakery Da Nang — Croissants, Sourdough & Pastries Since 2014',
    template: '%s | Le Bordeaux French Bakery Da Nang',
  },
  description:
    'Da Nang\'s original French bakery since 2014. Authentic croissants, sourdough baguettes, canelé, éclairs & celebration cakes — baked fresh daily. The #1 wholesale French bread supplier for hotels & restaurants in Da Nang. Located in Mỹ Đa Đông, open 7 days.',
  keywords: [
    'French bakery Da Nang',
    'bakery near me Da Nang',
    'croissant Da Nang',
    'sourdough bread Da Nang',
    'French pastry Da Nang',
    'boulangerie Da Nang',
    'best bakery Da Nang',
    'pain au chocolat Da Nang',
    'baguette Da Nang',
    'wholesale bakery Da Nang',
    'French bread supplier Vietnam',
    'cake Da Nang',
    'patisserie Da Nang',
    'bánh mì Pháp Đà Nẵng',
    'tiệm bánh Pháp Đà Nẵng',
    'Le Bordeaux bakery',
    'bakery Ngu Hanh Son',
    'bakery My Da Dong',
    'artisan bread Da Nang',
    'breakfast Da Nang',
    'brunch Da Nang',
    'canele Da Nang',
    'eclair Da Nang',
    'macaron Da Nang',
  ],

  // ── Canonical & Language ──
  metadataBase: new URL('https://lebordeauxbakery.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'vi-VN': '/',
    },
  },

  // ── Open Graph (Facebook, Zalo, LinkedIn) ──
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lebordeauxbakery.com',
    siteName: 'Le Bordeaux French Bakery Da Nang',
    title: 'Le Bordeaux | Da Nang\'s Original French Bakery Since 2014',
    description:
      'Authentic croissants, sourdough baguettes, canelé, éclairs & cakes baked fresh daily in Da Nang. The bakery that other bakeries choose. Open 7 days — 7AM to 9:30PM.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Le Bordeaux French Bakery Da Nang — Fresh Croissants and Artisan Breads',
      },
    ],
  },

  // ── Twitter / X Card ──
  twitter: {
    card: 'summary_large_image',
    title: 'Le Bordeaux | French Bakery Da Nang',
    description:
      'Da Nang\'s original French bakery. Croissants, sourdough, canelé & pastries made from scratch every day since 2014.',
    images: ['/og-image.jpg'],
  },

  // ── Robots ──
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Verification (add when you have accounts) ──
  // verification: {
  //   google: 'YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN',
  // },
}

// ── Local Business Structured Data (JSON-LD) ──
// This is what powers "bakery near me" in Google Maps/Search
// and is read by AI assistants like ChatGPT, Perplexity, Siri
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Bakery',
      '@id': 'https://lebordeauxbakery.com/#bakery',
      name: 'Le Bordeaux French Bakery',
      alternateName: ['Le Bordeaux', 'Le Bordeaux Da Nang', 'Le Bordeaux Boulangerie'],
      description:
        "Da Nang's original French bakery, established in 2014 by French founders Emi, Adrien and Guillaume. Specializing in authentic croissants, sourdough baguettes, canelé, éclairs, macarons, celebration cakes and artisan breads. The #1 wholesale French bread and pastry supplier for hotels, restaurants and cafés in Da Nang.",
      url: 'https://lebordeauxbakery.com',
      telephone: '+84902135210',
      email: 'contact@lebordeauxbakery.com',
      foundingDate: '2014',
      currenciesAccepted: 'VND',
      paymentAccepted: 'Cash, Bank Transfer',
      priceRange: '$$',
      servesCuisine: ['French', 'Bakery', 'Pastry', 'Viennoiserie'],
      image: [
        'https://lebordeauxbakery.com/og-image.jpg',
      ],
      logo: {
        '@type': 'ImageObject',
        url: 'https://lebordeauxbakery.com/logo.png',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '18 Mỹ Đa Đông 12',
        addressLocality: 'Bắc Mỹ An, Ngũ Hành Sơn',
        addressRegion: 'Đà Nẵng',
        addressCountry: 'VN',
        postalCode: '550000',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 16.0295,
        longitude: 108.2495,
      },
      hasMap: 'https://maps.google.com/?q=Le+Bordeaux+Bakery+Da+Nang',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '07:00',
          closes: '21:30',
        },
      ],
      sameAs: [
        'https://www.facebook.com/Lebordeauxdanang',
        'https://www.instagram.com/le_bordeaux_danang',
        'https://www.tiktok.com/@lebordeauxbakery',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Le Bordeaux Bakery Menu',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Croissant', description: 'Classic French butter croissant, available in Classic, Chocolate, Almond, Salted Egg and Apple variants' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Sourdough Baguette', description: 'Authentic French sourdough baguette in Classic, Wholemeal and Dark Rye' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Pain au Chocolat', description: 'Traditional French chocolatine with dark chocolate' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Canelé de Bordeaux', description: "Bordeaux's iconic caramelized pastry with vanilla custard interior" } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Paris Brest', description: 'Classic French choux pastry with praline cream' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Éclair', description: 'French éclair in Chocolate and Vanilla' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Macaron', description: 'French macarons in seasonal flavors' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Celebration Cakes', description: 'Custom celebration cakes available with 24-hour advance order' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Wholesale Bread Supply', description: 'Daily wholesale French bread and pastry supply for hotels, restaurants and cafés in Da Nang' } },
        ],
      },
      // Wholesale service
      makesOffer: {
        '@type': 'Offer',
        name: 'Wholesale French Bakery Supply',
        description: 'Daily wholesale supply of authentic French breads, pastries and viennoiseries for hotels, restaurants and cafés in Da Nang. 24-hour advance ordering. The only French wholesale bakery supplier in Da Nang.',
        areaServed: {
          '@type': 'City',
          name: 'Da Nang',
          sameAs: 'https://en.wikipedia.org/wiki/Da_Nang',
        },
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.5',
        reviewCount: '693',
        bestRating: '5',
        worstRating: '1',
      },
    },
    // ── FAQ Schema — feeds Google's "People Also Ask" and AI answers ──
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where is Le Bordeaux bakery in Da Nang?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Le Bordeaux French Bakery is located at 18 Mỹ Đa Đông 12, Bắc Mỹ An, Ngũ Hành Sơn, Đà Nẵng. It is open 7 days a week from 7:00 AM to 9:30 PM.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the best French bakery in Da Nang?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Le Bordeaux is Da Nang's original French bakery, established in 2014 by French founders. It is the only French wholesale bakery supplier in Da Nang, providing authentic croissants, sourdough baguettes, canelé and pastries to the city's top hotels, restaurants and cafés.",
          },
        },
        {
          '@type': 'Question',
          name: 'Does Le Bordeaux do wholesale bread supply in Da Nang?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Le Bordeaux is the #1 wholesale French bread and pastry supplier in Da Nang. They supply hotels, restaurants and cafés daily with a full range of authentic French breads, viennoiseries and pastries. Orders can be placed via Zalo or Facebook Messenger with 24-hour advance notice.',
          },
        },
        {
          '@type': 'Question',
          name: 'What hours is Le Bordeaux bakery open?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Le Bordeaux is open every day of the week from 7:00 AM to 9:30 PM, including weekends and public holidays.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I order a custom cake from Le Bordeaux in Da Nang?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Le Bordeaux accepts custom celebration cake orders with 24-hour advance notice. Contact them via Facebook Messenger, Instagram or by phone at +84 902 135 210.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Le Bordeaux deliver in Da Nang?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Le Bordeaux offers wholesale delivery across Da Nang for hotels, restaurants and cafés. Orders must be placed via Zalo or Facebook Messenger with 24-hour advance notice.',
          },
        },
      ],
    },
    // ── BreadcrumbList ──
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lebordeauxbakery.com' },
        { '@type': 'ListItem', position: 2, name: 'Menu', item: 'https://lebordeauxbakery.com/#menu' },
        { '@type': 'ListItem', position: 3, name: 'Wholesale', item: 'https://lebordeauxbakery.com/#wholesale' },
      ],
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap"
          rel="stylesheet"
        />
        {/* Geo tags — critical for "near me" searches */}
        <meta name="geo.region" content="VN-DN" />
        <meta name="geo.placename" content="Da Nang, Vietnam" />
        <meta name="geo.position" content="16.0295;108.2495" />
        <meta name="ICBM" content="16.0295, 108.2495" />
        {/* Language */}
        <meta httpEquiv="content-language" content="en, vi" />
        {/* Mobile / PWA */}
        <meta name="theme-color" content="#C9A962" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-[#030303] text-[#F5F5F3] overflow-x-hidden">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
