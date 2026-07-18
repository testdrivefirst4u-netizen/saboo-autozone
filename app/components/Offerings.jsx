"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const offerings = [
  {
    id: 1,
    category: "AFTERMARKET",
    title: "Re-AL",
    description:
      "Used vehicle selling, buying and exchanging platform",
    image: "/img/Re-AL.jpeg",
  },
  {
    id: 2,
    category: "TELEMATICS",
    title: "iAlert",
    description:
      "iAlert 3.0 is an industry first cutting edge telematics solutions available across vehicle and fuel platforms",
    image: "/img/iAlert.png",
  },
  {
    id: 3,
    category: "CUSTOMER SUPPORT",
    title: "Vehicle Finance",
    description:
      "Enjoy simple and hassle-free finance options for your trucks with maximum funding options",
    image: "/img/Vehicle_Finance.jpg",
  },
];

export default function Offerings() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-4xl font-semibold mb-10">
          Our Offerings
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {offerings.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-lg transition"
            >
              
              {/* Image */}
              <div className="relative h-52 w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">

                <p className="text-blue-600 text-xs tracking-widest font-semibold mb-2">
                  {item.category}
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Button */}
                <button className="flex items-center gap-2 border rounded-full px-5 py-2 text-sm hover:bg-gray-100 transition">
                  Learn More
                  <ArrowRight size={16} />
                </button>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}