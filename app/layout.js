// app/layout.js
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ToastContainer } from 'react-toastify';
import PathBasedLayout from './components/PathBasedLayout';
import StructuredData from './components/StructuredData';

const GA4_ID = 'G-GN2T2ZNS4W';
const GOOGLE_ADS_ID = 'AW-585309476';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  name: 'Saboo AutoZone',
  url: 'https://sabooautozone.com',
  logo: 'https://sabooautozone.com/img/logo.webp',
  image: 'https://sabooautozone.com/img/logo.webp',
  telephone: '+91 91002 55555',
  email: 'sales@sabooautozone.com',
  areaServed: {
    '@type': 'State',
    name: 'Telangana',
  },
  brand: {
    '@type': 'Brand',
    name: 'Ashok Leyland',
  },
};

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export function generateMetadata() {
  const year = new Date().getFullYear();

  // Sitewide fallback for any page that doesn't define its own metadata
  // (e.g. /awards, /thank-you, /login). Pages with festive copy of their
  // own (home, /vehicles, Dost Plus) override this — see lib/festiveSeo.js.
  const title = `Ashok Leyland Dealer Hyderabad & Telangana ${year} | Saboo AutoZone`;
  const description = `Saboo AutoZone, authorised Ashok Leyland dealer in Hyderabad. Explore Dost, Bada Dost, Partner trucks & MiTR buses with finance, insurance & service.`;
  const keywords = [
    'Ashok Leyland dealer Hyderabad',
    'Ashok Leyland dealer Telangana',
    'Saboo AutoZone',
    'Ashok Leyland commercial vehicles Telangana',
    'Ashok Leyland truck showroom Hyderabad',
    'Ashok Leyland LCV Hyderabad',
    'Ashok Leyland bus dealer Hyderabad',
    'Ashok Leyland finance and insurance',
    'Ashok Leyland service Hyderabad',
  ];

  return {
    metadataBase: new URL('https://sabooautozone.com'),
    title,
    description,
    keywords,
    verification: {
      google: 'DxNTOhZ0ueSDcflVIKKPBW-Nt5VjM9oje9pYwvNjLq0',
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: 'https://sabooautozone.com',
      siteName: 'Saboo AutoZone',
      title,
      description,
      images: [
        {
          url: '/img/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Saboo AutoZone — Authorised Ashok Leyland Dealer',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/img/og-image.jpg'],
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* One gtag.js loader shared by both GA4 and Google Ads — config
            both destinations off the same dataLayer instead of loading the
            library twice. */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA4_ID}');
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>
        <StructuredData data={organizationSchema} />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        <PathBasedLayout>{children}</PathBasedLayout>
      </body>
    </html>
  );
}
