import Hero from './components/Hero.jsx';
import RequestCallback from './components/Forms/homepageForm.jsx';
import CardSlider from './components/cardSlider/CardSlider.jsx';
import Services from './components/Services.jsx';
import BlogSection from './components/BlogSection.jsx';
import Testimonials from './components/Testimonials.jsx';
import Offerings from './components/Offerings.jsx';
import CoreValues from './components/CoreValues'
import HomePromoPopup from './components/HomePromoPopup.jsx';
import { getAllBanners } from '../lib/getBanners';
import { getCurrentFestival } from '../lib/festivalCalendar';

// Banners are managed from /admin/banners; revalidate periodically so
// changes go live without needing a full redeploy.
export const revalidate = 60;

export function generateMetadata() {
  const now = new Date();
  const year = now.getFullYear();
  const festival = getCurrentFestival(now);

  const title = `Saboo AutoZone | Ashok Leyland Commercial Vehicle Dealer in Hyderabad & Telangana ${year}`;
  const ogTitle = `Saboo AutoZone | Ashok Leyland Dealer in Hyderabad & Telangana`;
  const description = `Saboo AutoZone is an authorised Ashok Leyland dealer in Hyderabad, offering a wide range of light commercial vehicles (LCVs), trucks, buses, finance, insurance, and expert vehicle servicing across Telangana. Grab special ${festival.name} ${year} offers today.`;
  const ogDescription = `Explore Ashok Leyland commercial vehicles with Saboo AutoZone. Authorised dealer for trucks, buses, finance, insurance, and servicing across Hyderabad & Telangana. Special ${festival.name} ${year} offers now on.`;

  return {
    title,
    description,
    keywords: [
      'Ashok Leyland dealer Hyderabad',
      'Ashok Leyland commercial vehicles Telangana',
      'Ashok Leyland truck showroom',
      'Ashok Leyland bus dealer Hyderabad',
      'Ashok Leyland service Hyderabad',
      'Saboo AutoZone',
      'Ashok Leyland finance and insurance',
      `${festival.name} offers ${year}`,
      `Ashok Leyland ${festival.name} offer ${year}`,
    ],
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: 'https://sabooautozone.com',
      siteName: 'Saboo AutoZone',
      images: [
        {
          url: '/img/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Saboo AutoZone - Ashok Leyland Dealer Hyderabad',
        },
      ],
      type: 'website',
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: ['/img/og-image.jpg'],
    },
    alternates: {
      canonical: 'https://sabooautozone.com',
    },
  };
}

export default async function Home() {
  const banners = await getAllBanners();

  return (
    <main>
      {/* <HomePromoPopup /> */}
      <Hero banners={banners} />
      <RequestCallback />
      <CardSlider />
      <Offerings />
      <CoreValues />
      <Services />
      <BlogSection />
      <Testimonials />
    </main>
  );
}
