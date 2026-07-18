'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Product() {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">
        {/* Left Content */}
        <div>
          <h6
            className="uppercase tracking-wider mb-3 font-light"
            style={{ color: '#faa730' }}
          >
            our products
          </h6>
          <h4 className="text-2xl font-semibold mb-3">
            <Link href="/vehicles" className="text-gray-900 hover:text-orange-500">
              Light Commercial Vehicles (LCV)
            </Link>
          </h4>
          <p className="text-gray-600 leading-relaxed">
            Ashok Leyland's footprint in the Commercial Vehicle sector is
            enhanced by the Light Commercial Vehicle (LCV) vertical, which
            provides client solutions ranging from 1.25 T to 5 T and 13 seats to
            40 seats. The Future Ready i-GEN 6 Technology powers the LCV series
            in the BS6 Era. Our vehicles are designed with excellent ergonomics,
            driver comfort, and safety in mind, so they aren't just for
            transporting things, but also for providing a great customer
            experience.
          </p>
        </div>

        {/* Right Vehicle Card */}
        <div className="rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Vehicle Image */}
            <Link href="/bada-dost-i4-on-road-price-in-hyderabad">
              <Image
                src="/img/Ashok-Leyland-Bada-Dost-i4.webp"
                alt="Dost i4"
                width={500}
                height={350}
                className="w-full object-cover"
              />
            </Link>

            {/* Vehicle Info */}
            <div className="bg-gray-50 p-4 flex flex-col justify-between">
              <div>
                <h5 className="text-center text-lg font-semibold mb-2">
                  BADA DOST i4
                </h5>

                {/* Payload & GVW */}
                <div className="flex justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/img/payload.webp"
                      alt="payload"
                      width={24}
                      height={24}
                    />
                    <span className="text-gray-600 text-sm">1860 kg</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image
                      src="/img/gvw.webp"
                      alt="gvw"
                      width={24}
                      height={24}
                    />
                    <span className="text-gray-600 text-sm">3490 kg</span>
                  </div>
                </div>

                {/* Power & Engine */}
                <div className="flex justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/img/power.webp"
                      alt="power"
                      width={24}
                      height={24}
                    />
                    <span className="text-gray-600 text-sm">80 HP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image
                      src="/img/engine.webp"
                      alt="engine"
                      width={24}
                      height={24}
                    />
                    <span className="text-gray-600 text-sm">1478 cc</span>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <Link href="/bada-dost-i4-on-road-price-in-hyderabad">
                <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
                  Explore
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
