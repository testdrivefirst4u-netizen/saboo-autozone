// app/layout.js
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ToastContainer } from 'react-toastify';
import PathBasedLayout from './components/PathBasedLayout';
import StructuredData from './components/StructuredData';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  PHONE_E164,
  EMAIL,
  ORGANIZATION_ID,
  WEBSITE_ID,
  SOCIAL_LINKS,
} from '../lib/seo';

const GA4_ID = 'G-GN2T2ZNS4W';
const GOOGLE_ADS_ID = 'AW-585309476';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: 'Saboo Autozone Pvt. Ltd.',
  description:
    'Authorised Ashok Leyland dealer in Hyderabad & Telangana for light commercial vehicles, trucks and buses, with finance, insurance, spare parts and service.',
  url: SITE_URL,
  logo: `${SITE_URL}/img/logo.webp`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  telephone: PHONE_E164,
  email: EMAIL,
  foundingDate: '2013',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'State',
    name: 'Telangana',
  },
  brand: {
    '@type': 'Brand',
    name: 'Ashok Leyland',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: PHONE_E164,
    email: EMAIL,
    contactType: 'sales',
    areaServed: 'IN',
  },
  sameAs: Object.values(SOCIAL_LINKS),
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'en-IN',
  publisher: { '@id': ORGANIZATION_ID },
};

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport = {
  themeColor: '#9E2A31',
};

export function generateMetadata() {
  const year = new Date().getFullYear();

  // Sitewide fallback for any page that doesn't define its own metadata.
  // Every public page builds its own via buildMetadata() in lib/seo.js —
  // deliberately no canonical or og:url here, so a page that forgets to
  // set them doesn't silently claim to be the homepage.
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
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title,
    description,
    keywords,
    verification: {
      google: 'DxNTOhZ0ueSDcflVIKKPBW-Nt5VjM9oje9pYwvNjLq0',
    },
    icons: {
      // /favicon.ico is emitted automatically from app/favicon.ico.
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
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
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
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
        <StructuredData data={[organizationSchema, websiteSchema]} />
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
