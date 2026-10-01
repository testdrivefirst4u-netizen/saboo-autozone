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
import { getFestivePhase, getHomepageFestiveMeta, withFestiveKeywords } from '../lib/festiveSeo';

// Banners are managed from /admin/banners; revalidate periodically so
// changes go live without needing a full redeploy.
export const revalidate = 60;

const BASE_TITLE = 'Ashok Leyland Dealer Hyderabad & Telangana | Saboo AutoZone';
const BASE_DESCRIPTION =
  'Saboo AutoZone, authorised Ashok Leyland dealer in Hyderabad. Explore Dost, Bada Dost, Partner trucks & MiTR buses with finance, insurance & service.';
const BASE_KEYWORDS = [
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

export function generateMetadata() {
  const now = new Date();
  const year = now.getFullYear();
  const phase = getFestivePhase(now);

  const { title, description } = phase
    ? getHomepageFestiveMeta(phase, year)
    : { title: BASE_TITLE, description: BASE_DESCRIPTION };

  return {
    title,
    description,
    keywords: withFestiveKeywords(BASE_KEYWORDS, Boolean(phase)),
    openGraph: {
      title,
      description,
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
      title,
      description,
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
