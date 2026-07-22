"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Download, Phone, ChevronDown, ArrowRight } from "lucide-react";
import Modal from "../Modal";
import VehicleForm from "../Forms/vehicleForm";

const BRAND = "#9E2A31";

const COLOR_NAMES = {
  "#fff": "White",
  "#ffffff": "White",
  "#a8a8a8": "Silver",
  "#e7d9c9": "Beige",
  "#f1ddb7": "Beige",
  "#1a4797": "Blue",
  "#8a8c8e": "Grey",
  "#00ffff": "Cyan",
};

const colorName = (hex) => COLOR_NAMES[hex?.toLowerCase()] || "Custom";

// Colors used to be plain hex strings; the CMS now stores { name, hex } so
// admins can set a real name. This keeps both shapes working — older
// static-fallback vehicles still ship as plain strings.
const normalizeColor = (c) =>
  typeof c === "string"
    ? { name: colorName(c), hex: c }
    : { name: c?.name?.trim() || colorName(c?.hex), hex: c?.hex };

export default function VehicleIntroCard({
  image,
  altText = "Vehicle Image",
  brand = "Ashok Leyland",
  modelName,
  subTitle = "Ex-Showroom price in Hyderabad",
  price,
  variants = [],
  brochureLink,
  description,
  colors = [],
  colorImages = {},
}) {
  const [language, setLanguage] = useState("1");
  const normalizedColors = colors.map(normalizeColor);
  const [selectedColor, setSelectedColor] = useState(normalizedColors[0]?.hex || null);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    const getLang = () => localStorage.getItem("language") || "1";
    setLanguage(getLang());

    // Listen for language changes instead of polling
    const handleStorageChange = () => setLanguage(getLang());
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const disclaimer =
    language === "2"
      ? "ధరలు ఎప్పుడైనా మార్పుకు లోబడి ఉంటాయి, చివరి ధర షోరూమ్‌లో భాగస్వామ్యం చేయబడుతుంది"
      : language === "3"
      ? "कीमतों में किसी भी समय परिवर्तन किया जा सकता है, अंतिम कीमत शोरूम में साझा की जाएगी"
      : "Prices are subject to change at any time, final price will be shared at showroom.";

  const displayPrice = (variants[selectedVariant]?.price || '').trim() || price;
  const displayImage = (selectedColor && colorImages[selectedColor]) || image;
  const hasColorPhoto = Boolean(selectedColor && colorImages[selectedColor]);
  const selectedColorName =
    normalizedColors.find((c) => c.hex === selectedColor)?.name || colorName(selectedColor);

  return (
    <div className="rounded-3xl border border-gray-100 shadow-sm bg-white p-5 md:p-8 mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left: Image + Colors */}
        <div>
          <div
            key={displayImage}
            className="rounded-2xl bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-8 flex items-center justify-center animate-fadeIn"
          >
            <Image
              src={displayImage}
              alt={altText}
              width={600}
              height={400}
              className="w-full h-auto max-h-[360px] object-contain"
              priority
            />
          </div>

          {normalizedColors.length > 0 && (
            <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
              <span className="text-sm text-gray-500">
                Colour:{" "}
                <span className="font-medium text-gray-800">
                  {selectedColorName}
                </span>
                {!hasColorPhoto && (
                  <span className="text-gray-400"> (reference image)</span>
                )}
              </span>
              <div className="flex gap-3">
                {normalizedColors.map((color, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedColor(color.hex)}
                    aria-label={`View in ${color.name}`}
                    aria-pressed={selectedColor === color.hex}
                    title={color.name}
                    className={`w-7 h-7 rounded-full border-2 transition-all duration-200 ${
                      selectedColor === color.hex
                        ? "scale-110 ring-2 ring-offset-2"
                        : "border-gray-300 hover:scale-105 hover:border-gray-400"
                    }`}
                    style={{
                      backgroundColor: color.hex,
                      borderColor: selectedColor === color.hex ? BRAND : undefined,
                      "--tw-ring-color": BRAND,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Content */}
        <div className="flex flex-col">
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: BRAND }}
          >
            {brand}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 leading-tight">
            {modelName}
          </h1>
          <p className="text-sm text-gray-500 mt-1">{subTitle}</p>

          {displayPrice && (
            <div className="mt-4">
              <span
                className="text-2xl md:text-3xl font-extrabold"
                style={{ color: BRAND }}
              >
                {displayPrice}
              </span>
              <sup className="text-sm ml-0.5" style={{ color: BRAND }}>
                *
              </sup>
              <p className="text-xs text-gray-400 italic mt-1">
                * {disclaimer}
              </p>
            </div>
          )}

          {variants.length > 0 && (
            <div className="mt-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Variant
              </span>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {variants.map((variant, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedVariant(idx)}
                    aria-pressed={selectedVariant === idx}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                      selectedVariant === idx
                        ? "text-white shadow-sm"
                        : "text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                    style={
                      selectedVariant === idx
                        ? { backgroundColor: BRAND, borderColor: BRAND }
                        : undefined
                    }
                  >
                    {variant.name || `Variant ${idx + 1}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {description && (
            <div className="mt-4">
              <p
                className={`text-gray-600 text-sm leading-relaxed ${
                  expanded ? "" : "line-clamp-3"
                }`}
              >
                {description}
              </p>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-1 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                style={{ color: BRAND }}
              >
                {expanded ? "Read less" : "Read more"}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold uppercase text-white rounded-md transition hover:opacity-90"
              style={{ backgroundColor: BRAND }}
            >
              Get On Road Price
              <ArrowRight size={16} />
            </button>

            {brochureLink && (
              <a
                href={brochureLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold uppercase rounded-md border transition hover:bg-gray-50"
                style={{ borderColor: BRAND, color: BRAND }}
              >
                <Download size={16} /> Brochure
              </a>
            )}

            <a
              href="tel:+919100255555"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition"
            >
              <Phone size={16} /> 91002 55555
            </a>
          </div>
        </div>
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} className="max-w-lg">
        <VehicleForm
          title={`Get On Road Price of ${modelName}`}
          image={image}
          vehicleName={modelName}
          compact
        />
      </Modal>
    </div>
  );
}
