'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <div className="section bg-[#F2F6F9] text-gray-800">
      <div className="container mx-auto px-4">{/* <TopFooter /> */}</div>
      <MiddleFooter />
      <DownFooter />
    </div>
  );
};

const MiddleFooter = () => {
  return (
    <div className="container mx-auto px-4 text-gray-900 py-8">
      <div className="flex flex-wrap justify-between">
        
        {/* Social Media */}
        <div className="w-full md:w-1/5 mb-4 md:mb-0">
          <h2 className="text-lg font-semibold mb-4">SOCIAL MEDIA</h2>
          <div className="flex flex-wrap space-x-4 mt-4 items-center">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <div className="bg-white rounded-full p-2">
                <FaFacebook className="h-6 w-6 text-[#9E2A31]" />
              </div>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <div className="bg-white rounded-full p-2">
                <FaXTwitter className="h-6 w-6 text-[#9E2A31]" />
              </div>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <div className="bg-white rounded-full p-2">
                <FaInstagram className="h-6 w-6 text-[#9E2A31]" />
              </div>
            </a>
          </div>
          <div className="flex flex-wrap mt-4">
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <div className="bg-white rounded-full p-2">
                <FaYoutube className="h-6 w-6 text-[#9E2A31]" />
              </div>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <div className="bg-white rounded-full p-2 ml-4">
                <FaLinkedin className="h-6 w-6 text-[#9E2A31]" />
              </div>
            </a>
          </div>
        </div>

        {/* Vehicles Column 1 */}
        <div className="w-full md:w-1/5 mb-4 md:mb-0">
          <h2 className="text-lg font-semibold mb-4">VEHICLES</h2>
          <ul>
            <li><Link href="/bada-dost-i2-on-road-price-in-hyderabad" className="block py-1">Bada Dost i2</Link></li>
            <li><Link href="/dost-plus-on-road-price-in-hyderabad" className="block py-1">Dost Plus</Link></li>
            <li><Link href="/dost-strong-on-road-price-in-hyderabad" className="block py-1">Dost Strong</Link></li>
            <li><Link href="/dost-plus-cng-on-road-price-in-hyderabad" className="block py-1">Dost Plus CNG</Link></li>
            <li><Link href="/dost-cng-on-road-price-in-hyderabad" className="block py-1">Dost CNG</Link></li>
          </ul>
        </div>

        {/* Vehicles Column 2 */}
        <div className="w-full md:w-1/5 mb-4 md:mb-0">
          <h2 className="text-lg font-semibold mb-4">VEHICLES</h2>
          <ul>
            <li><Link href="/bada-dost-i4-on-road-price-in-hyderabad" className="block py-1">Bada Dost i4</Link></li>
            <li><Link href="/dost-lite-on-road-price-in-hyderabad" className="block py-1">Dost LiTE</Link></li>
            <li><Link href="/partner-4-tyre-commercial-truck-on-road-price-in-hyderabad" className="block py-1">Partner 4 Tyre</Link></li>
            <li><Link href="/partner-6-tyre-commercial-truck-on-road-price-in-hyderabad" className="block py-1">Partner 6 Tyre</Link></li>
            <li><Link href="/mitr-staff-bus-on-road-price-in-hyderabad" className="block py-1">MiTR Staff/School Bus</Link></li>
          </ul>
        </div>

        {/* Others Column 1 */}
        <div className="w-full md:w-1/5 mb-4 md:mb-0">
          <h2 className="text-lg font-semibold mb-4">OTHERS</h2>
          <ul>
            <li><Link href="/about" className="block py-1">About Us</Link></li>
            <li><Link href="/contact" className="block py-1">Contact Us</Link></li>
            <li><Link href="/outlets" className="block py-1">Outlets</Link></li>
            <li><Link href="/book-a-service" className="block py-1">Service</Link></li>
            <li><Link href="/awards" className="block py-1">Awards</Link></li>
            <li><Link href="/terms-and-conditions" className="block py-1">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Others Column 2 */}
        <div className="w-full md:w-1/5">
          <h2 className="text-lg font-semibold mb-4">OTHERS</h2>
          <ul>
            <li><Link href="/vehicles" className="block py-1">All Vehicles</Link></li>
            <li><Link href="/services" className="block py-1">Services</Link></li>
            <li><Link href="/finance" className="block py-1">Finance</Link></li>
            <li><Link href="/insurance" className="block py-1">Insurance</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const DownFooter = () => {
  return (
    <div className="flex flex-col bg-[#9E2A31] text-white">
      <div className="flex-grow items-center">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 border-gray-700 p-2 text-center">
          <p>
            &copy; {new Date().getFullYear()} Saboo Autozone. All rights reserved.
          </p>
          <span className="flex items-center gap-2">
            Developed by
            <a href="https://www.broaddcast.com/" target="_blank" rel="noopener noreferrer">
              <Image
                src="/broaddcast.svg"
                alt="Broaddcast"
                width={103}
                height={35}
                className="h-6 w-auto"
              />
            </a>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
