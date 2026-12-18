import Link from 'next/link';
import { IoIosHome } from 'react-icons/io';
import { getAllVehicles } from '../../../lib/getVehicle';
import { buildMetadata } from '../../../lib/seo';
import CompareClient from '../../components/vehicles-components/CompareClient';

// Vehicle content only changes via the admin CMS, which already calls
// revalidatePath('/vehicles') on save/delete — this time-based window is
// just a safety net. Each distinct ?vehicles= combination gets its own
// cache entry, so repeat visits to the same comparison (shared links,
// back button) skip the DB round-trip entirely.
export const revalidate = 3600;

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const slugs = (sp.vehicles || '').split(',').filter(Boolean);

  if (slugs.length >= 2) {
    const vehicles = await getAllVehicles();
    // Keep only slugs that really exist, de-duplicated, so junk query
    // strings can't mint new "canonical" URLs.
    const matched = [...new Set(slugs)]
      .map((slug) => vehicles.find((v) => v.slug === slug))
      .filter(Boolean);

    if (matched.length >= 2) {
      const names = matched.map((v) => v.title);
      return buildMetadata({
        title: `Compare ${names.join(' vs ')} | Saboo AutoZone`,
        description: `Side-by-side comparison of ${names.join(', ')} — power, payload, GVW, engine and pricing. Ashok Leyland commercial vehicles at Saboo AutoZone, Hyderabad.`,
        // Sorted so "A vs B" and "B vs A" share one canonical URL.
        path: `/compare?vehicles=${matched.map((v) => v.slug).sort().join(',')}`,
        image: matched[0].image,
        imageAlt: `Compare ${names.join(' vs ')}`,
      });
    }
  }

  return buildMetadata({
    title: 'Compare Ashok Leyland Vehicles | Saboo AutoZone',
    description:
      'Compare Ashok Leyland Dost, Bada Dost and Partner models side by side on features and specifications. Find the right vehicle for your business.',
    keywords:
      'compare Ashok Leyland Dost, Dost Plus vs Bada Dost, Ashok Leyland LCV comparison, Dost Strong vs Dost Plus',
    path: '/compare',
  });
}

export default async function ComparePage({ searchParams }) {
  const sp = await searchParams;
  const slugs = (sp.vehicles || '').split(',').filter(Boolean);
  const allVehicles = await getAllVehicles();

  return (
    <div>
      <div className="bg-gradient-to-br from-[#9E2A31] to-[#7f2127] py-14">
        <div className="max-w-7xl mx-auto px-4">
          <ol className="flex items-center text-sm text-white/70 mb-4">
            <li>
              <Link href="/" className="flex items-center gap-1 hover:text-white">
                <IoIosHome className="text-lg" />
                Home
              </Link>
            </li>
            <li className="mx-2">/</li>
            <li className="text-white">Compare</li>
          </ol>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Compare Vehicles</h1>
          <p className="text-white/80 mt-2 max-w-xl">
            Pick up to 4 vehicles to see power, payload, GVW, engine and pricing side by side.
          </p>
        </div>
      </div>

      <CompareClient allVehicles={allVehicles} initialSelectedSlugs={slugs} />
    </div>
  );
}
