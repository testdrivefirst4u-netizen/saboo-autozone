"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const values = [
  {
    title: "Innovation",
    icon: "/core-values/Innovation_icon.png",
    image: "/core-values/Innovation.png",
  },
  {
    title: "Customer Centricity",
    icon: "/core-values/Customer_Centricity_icon.png",
    image: "/core-values/Customer_Centricity.png",
  },
  {
    title: "Trust",
    icon: "/core-values/Trust_icon.png",
    image: "/core-values/Trust.png",
  },
  {
    title: "Partnership",
    icon: "/core-values/Partnership_icon.png",
    image: "/core-values/Partnership.png",
  },
  {
    title: "Agility",
    icon: "/core-values/Agility_icon.png",
    image: "/core-values/Agility.png",
  },
];

export default function CoreValues() {
  return (
    <section className="py-16 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl font-semibold mb-10">
          Our Core Values
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {values.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative group h-[320px] rounded-2xl overflow-hidden cursor-pointer"
            >

              {/* Background Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-6 left-0 right-0 text-center text-white">

                <div className="flex justify-center mb-2">
                  <Image
                    src={item.icon}
                    alt="icon"
                    width={30}
                    height={30}
                  />
                </div>

                <p className="text-lg font-semibold">
                  {item.title}
                </p>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}