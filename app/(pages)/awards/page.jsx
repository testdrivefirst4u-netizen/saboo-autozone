import Banner from '../../components/vehicles-components/Banner';
import AwardsGallery from './AwardsGallery';

export const metadata = {
  title: 'Awards & Recognitions | Saboo AutoZone',
  description:
    'Explore the awards and recognitions earned by Saboo AutoZone for excellence in Ashok Leyland commercial vehicle sales, service, and customer satisfaction in Hyderabad & Telangana.',
  keywords:
    'Saboo AutoZone Awards, Ashok Leyland Dealer Awards, Hyderabad, Telangana, Best Dealer, Customer Satisfaction, Recognitions',
  alternates: {
    canonical: 'https://sabooautozone.com/awards',
  },
  openGraph: {
    title: 'Awards & Recognitions | Saboo AutoZone',
    description:
      'Celebrating milestones and awards of Saboo AutoZone for outstanding Ashok Leyland dealerships and customer service.',
    url: 'https://sabooautozone.com/awards',
    images: [
      {
        url: 'https://sabooautozone.com/img/awards-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Saboo AutoZone Awards',
      },
    ],
  },
};

export default function Awards() {
  return (
    <>
      <Banner
        imageSrc='/img/awards-banner.webp'
        altText='vehicles-banner'
        breadcrumbTitle='Light Commercial Vehicles (LCV)'
      />
      <AwardsGallery />
    </>
  );
}
