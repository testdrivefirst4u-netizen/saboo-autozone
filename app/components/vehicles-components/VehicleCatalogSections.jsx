'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Modal from '../Modal';
import QuickBookForm from '../Forms/quickBookForm';

const SECTIONS = [
  {
    key: 'scv-goods',
    title: 'SCV Goods Carrier',
    subtitle: 'Compact, agile vehicles built for last-mile delivery in tight city lanes.',
    match: (v) => (v.category || 'LCV') === 'LCV' && (v.type || 'SCV Goods Carrier') === 'SCV Goods Carrier',
  },
  {
    key: 'lcv-goods',
    title: 'LCV Goods Carrier',
    subtitle: 'Bigger payloads and longer hauls for growing businesses.',
    match: (v) => (v.category || 'LCV') === 'LCV' && v.type === 'LCV Goods Carrier',
  },
  {
    key: 'lcv-passenger',
    title: 'LCV Passenger',
    subtitle: 'School and staff buses built for safety and reliability.',
    match: (v) => (v.category || 'LCV') === 'LCV' && v.type === 'LCV Passenger',
  },
  {
    key: 'electric',
    title: 'Electric',
    subtitle: 'Switch Mobility’s electric lineup — zero tailpipe emissions.',
    match: (v) => v.category === 'Electric',
  },
];

function VehicleCard({ vehicle, onBookNow }) {
  return (
    <div className='rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col'>
      <Link href={`/${vehicle.slug}`} className='block relative h-48 bg-[#eee]'>
        {vehicle.image && (
          <Image
            src={vehicle.image}
            alt={vehicle.title}
            fill
            sizes='(max-width: 768px) 90vw, 320px'
            className='object-cover'
          />
        )}
      </Link>
      <div className='p-5 flex flex-col flex-1'>
        <p className='font-semibold text-lg truncate'>{vehicle.title}</p>
        <p className='text-gray-500 text-sm mt-1'>{vehicle.price || 'Price on request'}</p>
        <div className='flex gap-2 mt-4 mt-auto pt-4'>
          <Link
            href={`/${vehicle.slug}`}
            className='flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-[#9E2A31] border border-[#9E2A31] rounded-full hover:bg-[#9E2A31]/5 transition'
          >
            Explore
          </Link>
          <button
            type='button'
            onClick={() => onBookNow(vehicle.title)}
            className='flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-white bg-[#9E2A31] rounded-full hover:bg-[#7f2127] transition'
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function VehicleCatalogSections({ vehicles = [] }) {
  const [bookingVehicle, setBookingVehicle] = useState(null);

  const sections = SECTIONS.map((section) => ({
    ...section,
    vehicles: vehicles.filter(section.match),
  })).filter((section) => section.vehicles.length > 0);

  if (sections.length === 0) {
    return (
      <div className='max-w-6xl mx-auto px-4 py-20 text-center text-gray-400'>
        No vehicles to show right now.
      </div>
    );
  }

  return (
    <div className='max-w-6xl mx-auto px-4 py-14 space-y-16'>
      {sections.map((section) => (
        <section key={section.key}>
          <div className='mb-6'>
            <h2 className='text-3xl md:text-4xl font-semibold text-gray-900'>{section.title}</h2>
            <p className='text-gray-600 text-lg mt-2'>{section.subtitle}</p>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {section.vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.slug} vehicle={vehicle} onBookNow={setBookingVehicle} />
            ))}
          </div>
        </section>
      ))}

      <Modal open={Boolean(bookingVehicle)} onClose={() => setBookingVehicle(null)} className='max-w-lg'>
        <QuickBookForm vehicleName={bookingVehicle} onSuccess={() => setBookingVehicle(null)} />
      </Modal>
    </div>
  );
}
