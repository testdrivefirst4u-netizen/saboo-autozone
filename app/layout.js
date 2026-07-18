// app/layout.js
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ToastContainer } from 'react-toastify';
import PathBasedLayout from './components/PathBasedLayout';
import StructuredData from './components/StructuredData';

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

export const metadata = {
  metadataBase: new URL('https://sabooautozone.com'),
  title: 'Saboo AutoZone | Ashok Leyland Dealer in Hyderabad & Telangana',
  description:
    'Saboo AutoZone is an authorised Ashok Leyland dealer in Hyderabad, offering light commercial vehicles, trucks, buses, finance, insurance, and expert vehicle servicing across Telangana.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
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
