'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function VehicleFAQ({ title, faqs = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (faqs.length === 0) return null;

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-14">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          {title || 'Frequently Asked Questions'}
        </h2>
      </div>

      <div className="max-w-4xl space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-[#f2f4f7] rounded-2xl border border-gray-200 transition"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="flex items-center justify-between w-full gap-4 px-5 py-4 text-left hover:bg-gray-50 rounded-2xl transition"
              >
                <span className="font-semibold text-gray-900">
                  {faq.question}
                </span>
                {isOpen ? (
                  <Minus size={20} className="text-red-700 shrink-0" />
                ) : (
                  <Plus size={20} className="text-red-700 shrink-0" />
                )}
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  isOpen ? 'max-h-[400px] px-5 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
