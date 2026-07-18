import { CheckCircle2, MinusCircle } from 'lucide-react';

export default function VehicleProsCons({ title, pros = [], cons = [] }) {
  if (pros.length === 0 && cons.length === 0) return null;

  return (
    <section className="py-14">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          {title || 'Pros & Cons'}
        </h2>
        <p className="text-gray-600 text-lg mt-2">
          A quick, honest look at what to expect.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pros */}
        <div className="bg-green-50/60 border border-green-100 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-4">
            What's Good
          </h3>
          <ul className="space-y-3">
            {pros.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                <CheckCircle2
                  size={18}
                  className="text-green-600 shrink-0 mt-0.5"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-amber-800 mb-4">
            Things to Know
          </h3>
          <ul className="space-y-3">
            {cons.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                <MinusCircle
                  size={18}
                  className="text-amber-600 shrink-0 mt-0.5"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
