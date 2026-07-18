"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Services",
    desc: "Saboo Autozone is happy to be one of the most well-known service centers in the area, offering comprehensive car inspections.",
    img: "/img/services.webp",
    href: "/services",
  },
  {
    title: "Spare Parts",
    desc: "Genuine Saboo Autozone accessories provide the highest level of safety, appearance, stability, and performance.",
    img: "/img/spare-parts.webp",
    href: "/contact",
  },
  {
    title: "Finance",
    desc: "When you're looking for a new vehicle, Saboo Autozone can help you find the greatest Light Commercial Vehicle financing choices, offers, and discounts.",
    img: "/img/finance.webp",
    href: "/finance",
  },
];

const Services = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#9E2A31]">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-2">
            Our professional and well-trained staff is ready to assist
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className="group h-full bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#9E2A31]/10 flex items-center justify-center mb-5 group-hover:bg-[#9E2A31]/15 transition-colors">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2 leading-relaxed flex-1">{item.desc}</p>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A31] mt-5">
                  Learn More
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
