'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';



export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[600px] w-full overflow-hidden bg-gray-900">
      {/* Background with slow Ken Burns zoom */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <Image
          src="/img/banner1.webp"
          alt="Ashok Leyland commercial vehicles at Saboo AutoZone"
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

    </section>
  );
}
