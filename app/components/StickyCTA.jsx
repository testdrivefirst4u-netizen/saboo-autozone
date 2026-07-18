'use client';

import { MessageCircle, Phone } from 'lucide-react';

const WHATSAPP_LINK =
  'https://wa.me/919100255555?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Ashok%20Leyland%20commercial%20vehicles.';
const CALL_LINK = 'tel:+919100255555';

export default function StickyCTA() {
  return (
    <>
      {/* Desktop floating dock */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <MessageCircle size={26} />
        </a>
        <a
          href={CALL_LINK}
          aria-label="Call Saboo AutoZone"
          className="w-14 h-14 rounded-full bg-[#9E2A31] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <Phone size={22} />
        </a>
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
        <a
          href={CALL_LINK}
          className="flex items-center justify-center gap-2 bg-[#9E2A31] text-white py-3 text-sm font-semibold uppercase"
        >
          <Phone size={16} /> Call Now
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 text-sm font-semibold uppercase"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
    </>
  );
}
