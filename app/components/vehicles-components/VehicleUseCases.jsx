import Image from 'next/image';

export default function VehicleUseCases({ title, image, pills = [] }) {
  if (!image) return null;

  return (
    <section className="py-14">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Vehicle for Various Use
        </h2>
        <p className="text-gray-600 text-lg mt-2">
          Built to perform in the field, on the road, and everywhere in between.
        </p>
      </div>

      <div className="relative h-[340px] sm:h-[420px] md:h-[500px] rounded-3xl overflow-hidden">
        <Image
          src={image}
          alt={title ? `${title} in use` : 'Vehicle in use'}
          fill
          className="object-cover"
        />

        {pills.length > 0 && (
          <div className="absolute inset-0 flex flex-col justify-center gap-3 px-6 sm:px-10 max-w-xs">
            {pills.map((pill) => (
              <span
                key={pill}
                className="bg-white/95 text-[#9E2A31] font-semibold text-sm md:text-base px-5 py-3 rounded-full shadow-lg w-fit"
              >
                {pill}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
