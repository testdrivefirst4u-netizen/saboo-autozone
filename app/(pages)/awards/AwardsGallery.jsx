'use client';

import { useState } from 'react';
import Image from 'next/image';

// Images inside /public/img/awards
const images = [
  '/img/awards/Ashok-Leyland-Best-Consumer-Satisfaction-Index-Catogory-A-Saboo-AutoZone (2).webp',
  '/img/awards/Ashok-Leyland-Best-Consumer-Satisfaction-Index-Catogory-A-Saboo-AutoZone.webp',
  '/img/awards/Ashok-Leyland-Best-Consumer-Satisfaction-Index-Saboo-AutoZone.webp',
  '/img/awards/Ashok-Leyland-Dealer-of-the-Year-Saboo-AutoZone.webp',
  '/img/awards/Ashok-Leyland-Highest-Market-Share-Dost (2).webp',
  '/img/awards/Ashok-Leyland-Highest-Market-Share-Dost.webp',
  '/img/awards/Ashok-Leyland-Light-Commercial-Trucks-Award.webp',
  '/img/awards/Ashok-Leyland-Service-Market-Share-Award.webp',
  '/img/awards/Ashok-Leyland-Spare-Parts-Sales-Award.webp',
  '/img/awards/Best-CSI-Award-Saboo-Auto-Zone.webp',
  '/img/awards/Certificate-Of-Achievement-Cost-Estimate- Award-from-Ashok-Leyland.webp',
  '/img/awards/Certification-of-Achievement-Highest-Market-Share-Dost-Award-from-Ashok-Leyland.jpg',
  '/img/awards/Certification-of-Achievement-Highest-Vehicle-Sales-Partner-and-Mitr-Award-from-Ashok-Leyland.webp',
  '/img/awards/Certification-of-Appreciation-Best-Consumer-Satisfaction-Index-Award-from-Ashok-Leyland.webp',
  '/img/awards/Certification-of-Appreciation-Best-Service-Performance.webp',
  '/img/awards/Certification-of-Appreciation-Dealer-of-the-Year.webp',
  '/img/awards/Certification-of-Appreciation-Highest-Market-Share-Award-from-Ashok-Leyland.webp',
  '/img/awards/Certification-of-Appreciation-Highest-Vehicle-Sales.webp',
  '/img/awards/Digit-Insurance-Award-Saboo-AutoZone.webp',
  '/img/awards/Highest-Market-Sale-Award-from-Ashok-Leyland-Dost.webp',
  '/img/awards/Highest-Vehicle-Sales-Saboo-AutoZone.webp',
  '/img/awards/No-Show-Recovery-Award-from-Ashok-Leyland.webp',
  '/img/awards/Parts-Offtake- Award-from-Ashok-Leyland.webp',
  '/img/awards/Saboo-AutoZone-Ashok-Leyland-Excellence-Awards.webp',
];

// '/img/awards/Ashok-Leyland-Dealer-of-the-Year-Saboo-AutoZone (2).webp'
//   -> 'Ashok Leyland Dealer of the Year Saboo AutoZone'
function altFromSrc(src) {
  return src
    .split('/')
    .pop()
    .replace(/\.[a-z]+$/i, '')
    .replace(/\s*\(\d+\)$/, '')
    .replace(/[-\s]+/g, ' ')
    .replace('Catogory', 'Category') // typo baked into two file names
    .trim();
}

export default function AwardsGallery() {
  const [currentImage, setCurrentImage] = useState(null);

  return (
    <>
      <div className='container mx-auto my-10 px-4'>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
          {images.map((src, index) => (
            <div
              key={index}
              className='cursor-pointer overflow-hidden rounded-lg shadow-sm hover:shadow-md transition'
              onClick={() => setCurrentImage(src)}
            >
              <Image
                src={src}
                alt={altFromSrc(src)}
                width={500}
                height={400}
                className='w-full h-auto object-cover hover:scale-105 transition-transform'
              />
            </div>
          ))}
        </div>
      </div>

      {/* Custom Modal Viewer */}
      {currentImage && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/80'
          onClick={() => setCurrentImage(null)}
        >
          <div className='relative max-w-4xl w-full px-4'>
            <Image
              src={currentImage}
              alt={altFromSrc(currentImage)}
              width={1200}
              height={800}
              className='w-full h-auto rounded-lg shadow-lg'
            />
            <button
              type='button'
              aria-label='Close'
              className='absolute top-2 right-2 text-white text-3xl'
              onClick={() => setCurrentImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
