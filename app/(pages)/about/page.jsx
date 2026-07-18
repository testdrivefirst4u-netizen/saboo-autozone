import React from 'react';
import Banner from '../../components/vehicles-components/Banner';
import { SeoData } from '../../meta';

export const metadata = {
  title: SeoData.About.title,
  description: SeoData.About.description,
  keywords: SeoData.About.keywords,
  alternates: {
    canonical: 'https://sabooautozone.com/about',
  },
  openGraph: {
    title: SeoData.About.title,
    description: SeoData.About.description,
    url: "https://sabooautozone.com/about",
    siteName: "Saboo AutoZone",
    images: [
      {
        url: SeoData.About.image,
        width: 1200,
        height: 630,
        alt: "About Saboo AutoZone",
      },
    ],
    type: "website",
  },
};



export default function Page() {
  return (
    <>
      <Banner
        imageSrc='/img/vehicles-banner.webp'
        altText='vehicles-banner'
        breadcrumbTitle='Light Commercial Vehicles (LCV)'
      />

      <div className='container mx-auto my-10 px-4 text-gray-700'>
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
          Autozone family has grown to 250+ employees that operate 13
          Dealerships and 6 Service outlets in and around Hyderabad.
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
