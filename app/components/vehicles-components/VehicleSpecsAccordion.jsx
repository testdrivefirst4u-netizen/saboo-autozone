'use client'

import { useState } from "react"
import Image from "next/image"
import { Plus, Minus, ArrowRight } from "lucide-react"

export default function VehicleSpecsAccordion({
  title,
  subtitle,
  vehicleImage,
  vehicleColor,
  specs
}) {

  const [active, setActive] = useState(0)

  const toggle = (index) => {
    setActive(active === index ? null : index)
  }

  return (
    <section className=" py-16">

      <div className="max-w-[1300px] mx-auto px-4">

        {/* Title */}
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl md:text-4xl font-semibold mb-3">
            {title}
          </h2>

          <p className="text-gray-600 text-lg">
            {subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Vehicle Image */}
          <div className="text-center lg:sticky lg:top-24">

            <div className="relative w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]">

              <Image
                src={vehicleImage}
                alt="vehicle"
                fill
                className="object-contain"
              />

            </div>

            {vehicleColor && (
              <p className="text-blue-700 mt-4 font-medium">
                {vehicleColor}
              </p>
            )}

          </div>


          {/* Accordion */}
          <div className="space-y-4">

            {specs.map((item, index) => (

              <div
                key={index}
                className="bg-[#f2f4f7] rounded-3xl border border-gray-200 transition"
              >

                {/* Header */}
                <button
                  onClick={() => toggle(index)}
                  className="flex items-center justify-between w-full px-6 py-5 hover:bg-gray-50 rounded-3xl transition"
                >

                  <div className="flex items-center gap-4">

                    <Image
                      src="/icons/acc-icon.svg"
                      alt="accordion icon"
                      width={26}
                      height={26}
                    />

                    <span className="font-semibold text-blue-900 text-lg">
                      {item.title}
                    </span>

                  </div>

                  {active === index ? (
                    <Minus size={22} className="text-blue-900" />
                  ) : (
                    <Plus size={22} className="text-blue-900" />
                  )}

                </button>


                {/* Content */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    active === index ? "max-h-[600px] px-6 pb-6" : "max-h-0"
                  }`}
                >

                  {active === index && (

                    <div className="space-y-6 pt-2">

                      {item.rows.map((row, i) => (

                        <div key={i}>

                          <p className="text-gray-500 text-sm mb-1">
                            {row.label}
                          </p>

                          <p className="text-lg md:text-xl font-semibold text-black">
                            {row.value}
                          </p>

                        </div>

                      ))}

                      {/* CTA */}
                      <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-full px-6 py-4 w-full hover:bg-white transition">

                        Know more about {item.title}

                        <ArrowRight size={18} />

                      </button>

                    </div>

                  )}

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  )
}