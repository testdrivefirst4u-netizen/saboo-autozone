'use client';

import { ImCheckmark } from 'react-icons/im';
import { BsArrowRight } from 'react-icons/bs';
import Link from 'next/link';
import { useEffect } from 'react';

export default function ThankYouContent() {
  useEffect(() => {
    // Optional: Trigger confetti animation when page loads
    import('canvas-confetti').then((module) => {
      module.default({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      });
    });

    // Fires once, only here — this is the actual lead-form conversion page.
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-585309476/_7IxCNjljqsDEKS6jJcC',
        value: 1.0,
        currency: 'INR',
      });
    }
  }, []);

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 via-white to-green-50 p-6 relative overflow-hidden">

      {/* Background decorative circles */}
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-green-200 rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-green-300 rounded-full opacity-30 animate-pulse"></div>

  <div className="relative bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl p-12 max-w-lg w-full border border-green-100 text-center transform transition duration-700 hover:scale-105">

  {/* Floating background circles */}
  <div className="absolute -top-20 -left-20 w-40 h-40 bg-green-200 rounded-full opacity-30 animate-pulse"></div>
  <div className="absolute -bottom-20 -right-20 w-52 h-52 bg-green-300 rounded-full opacity-20 animate-pulse"></div>

  {/* Animated Checkmark */}
  <div className="flex justify-center items-center mb-6">
    <div className="w-28 h-28 flex items-center justify-center rounded-full bg-green-100 shadow-inner animate-bounce">
      <ImCheckmark className="text-green-600 text-6xl" />
    </div>
  </div>

  {/* Title */}
  <h1 className="text-5xl font-extrabold text-gray-800 mb-4 animate-fadeIn">
    Thank You!
  </h1>

  {/* Message */}
  <p className="text-lg text-gray-700 mb-8 leading-relaxed">
    Your enquiry has been successfully submitted.<br />
    Our team will get in touch with you shortly.
  </p>

  {/* Button */}
  <Link
    href="/"
    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white text-lg font-semibold rounded-2xl shadow-lg hover:from-green-700 hover:to-green-600 transform transition duration-300 hover:scale-105"
  >
    Back to Home <BsArrowRight className="text-xl" />
  </Link>

</div>

    </main>
  );
}
