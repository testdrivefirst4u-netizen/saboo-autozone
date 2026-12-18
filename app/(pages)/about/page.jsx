import React from 'react';
import Banner from '../../components/vehicles-components/Banner';
import { SeoData } from '../../meta';
import { buildMetadata } from '../../../lib/seo';
import { showroomLocation } from '../../constants/showrooms-outlets/showrooms';
import { serviceLocation } from '../../constants/showrooms-outlets/service-location';

export const metadata = buildMetadata({
  title: SeoData.About.title,
  description: SeoData.About.description,
  keywords: SeoData.About.keywords,
  path: '/about',
  image: SeoData.About.image,
  imageAlt: 'About Saboo AutoZone',
});



export default function Page() {
  return (
    <>
      <Banner
        imageSrc='/img/vehicles-banner.webp'
        altText='Ashok Leyland commercial vehicles at Saboo AutoZone, Hyderabad'
        breadcrumbTitle='About Us'
      />

      <div className='container mx-auto my-10 px-4 text-gray-700'>
        <h1 className='text-3xl font-bold text-gray-800 mb-6'>About Saboo AutoZone</h1>
        <p className='mb-4'>
          Saboo Autozone Pvt. Ltd. headquartered in Hyderabad, Telangana, is an
          automotive services company that operates Ashok Leyland light
          commercial vehicle dealerships. First established its dealerships in
          Hyderabad during 2013 they have gone on to sell 15,000+ Vehicles,
          establishing itself as a mainstay of the LCV sector of Hyderabad.
        </p>
        <p className='mb-4'>
          With an excellent track record for the impeccable quality of our
          service and customer satisfaction, we look forward to growing in a
          dynamic business environment and keep up with the need to anticipate
          and embrace change, and continuously reinvent ourselves. The Saboo
          Autozone family has grown to 250+ employees that operate{' '}
          {showroomLocation.length} Dealerships and {serviceLocation.length} Service outlets in
          and around Hyderabad.
        </p>
        <p className='mb-4'>
          Saboo Autozone leadership comprises of seasoned automobile
          entrepreneurs with more than 4 decades of experience dealing in the
          domain of automobiles in Hyderabad. Directors of Saboo Autozone Pvt.
          Ltd. are Deepal Saboo Adeppa and Meetal Boob.
        </p>
      </div>
    </>
  );
}
