import Banner from '../../components/vehicles-components/Banner';
import AwardsGallery from './AwardsGallery';
import { buildMetadata } from '../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Awards & Recognitions | Saboo AutoZone',
  description:
    'Explore the awards and recognitions earned by Saboo AutoZone for excellence in Ashok Leyland commercial vehicle sales, service, and customer satisfaction in Hyderabad & Telangana.',
  keywords:
    'Saboo AutoZone Awards, Ashok Leyland Dealer Awards, Hyderabad, Telangana, Best Dealer, Customer Satisfaction, Recognitions',
  path: '/awards',
  image: '/img/awards-banner.webp',
  imageAlt: 'Saboo AutoZone Awards',
});

export default function Awards() {
  return (
    <>
      <Banner
        imageSrc='/img/awards-banner.webp'
        altText='Saboo AutoZone awards and recognitions from Ashok Leyland'
        breadcrumbTitle='Awards'
      />
      <div className='container mx-auto px-4 mt-10'>
        <h1 className='text-3xl font-bold text-gray-800'>Awards &amp; Recognitions</h1>
        <p className='text-gray-600 mt-2 max-w-3xl'>
          Recognitions earned by Saboo AutoZone from Ashok Leyland and our partners for sales,
          service and customer satisfaction.
        </p>
      </div>
      <AwardsGallery />
    </>
  );
}
