import './globals.css';
import Script from 'next/script';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export const metadata = {
  metadataBase: new URL('https://vunisexsalon.in'),
  title: {
    default: 'V Unisex Salon Saket Delhi | Hair, Skin, Bridal & Beauty Services | 4.9★',
    template: '%s | V Unisex Salon Saket Delhi',
  },
  description: 'V Unisex Salon in Saket, New Delhi — Premium unisex salon offering haircuts, hair colour, keratin, bridal makeup, facials, waxing, nail art & men\'s grooming. L\'Oréal Professionnel partner. Book via WhatsApp: +91 99902 85515.',
  keywords: 'unisex salon saket delhi, hair salon j block saket, bridal makeup delhi, keratin treatment delhi, salon near me saket, v unisex salon, best salon saket new delhi, loreal salon delhi',
  authors: [{ name: 'V Unisex Salon — Manocha Brothers' }],
  openGraph: {
    title: 'V Unisex Salon Saket | Premium Hair & Beauty',
    description: "Delhi's top-rated unisex salon in Saket. 4.9★ rated. L'Oréal Professionnel partner. Hair, Bridal, Skin, Nails & Spa.",
    type: 'website',
    url: 'https://vunisexsalon.in/',
    siteName: 'V Unisex Salon',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://vunisexsalon.in/',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "name": "V Unisex Salon",
    "image": "",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shop No. 10, Mini Market, 27, J Block, Saket",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi",
      "postalCode": "110017",
      "addressCountry": "IN"
    },
    "telephone": "+919990285515",
    "openingHours": "Mo-Su 08:30-21:00",
    "priceRange": "₹₹",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "126"
    }
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link sr-only">Skip to content</a>
        <ScrollProgress />
        <Navbar />
        <main id="main">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />

        {/* AOS Library */}
        <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css" />
        <Script src="https://unpkg.com/aos@2.3.4/dist/aos.js" strategy="afterInteractive" />
        <Script id="aos-init" strategy="afterInteractive">
          {`
            document.addEventListener('DOMContentLoaded', function() {
              if (typeof AOS !== 'undefined') {
                AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
              }
            });
            setTimeout(function() {
              if (typeof AOS !== 'undefined') {
                AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
              }
            }, 500);
          `}
        </Script>
      </body>
    </html>
  );
}
