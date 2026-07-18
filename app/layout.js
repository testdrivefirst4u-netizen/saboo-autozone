// app/layout.js
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ToastContainer } from 'react-toastify';
import PathBasedLayout from './components/PathBasedLayout';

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
