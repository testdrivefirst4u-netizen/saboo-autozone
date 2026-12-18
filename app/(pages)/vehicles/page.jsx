import Banner from '../../components/vehicles-components/Banner';
import VehicleCatalogSections from '../../components/vehicles-components/VehicleCatalogSections';
import { getAllVehicles } from '../../../lib/getVehicle';
import { VehiclesMeta } from '../../meta';
import { buildMetadata } from '../../../lib/seo';
import { getFestivePhase, getVehiclesFestiveMeta, withFestiveKeywords } from '../../../lib/festiveSeo';

// Vehicle content only changes via the admin CMS, which already calls
// revalidatePath('/vehicles') on save/delete — this time-based window is
// just a safety net. Without it, every visit re-fetched the full catalog.
export const revalidate = 3600;

export function generateMetadata() {
  const phase = getFestivePhase();
  const { title, description } = phase
    ? getVehiclesFestiveMeta(new Date().getFullYear())
    : { title: VehiclesMeta.Vehicles.title, description: VehiclesMeta.Vehicles.description };
  const keywords = withFestiveKeywords(
    VehiclesMeta.Vehicles.keywords.split(', '),
    Boolean(phase)
  ).join(', ');

  return buildMetadata({
    title,
    description,
    keywords,
    path: '/vehicles',
    image: VehiclesMeta.Vehicles.image,
    imageAlt: 'Ashok Leyland Light Commercial Vehicles in Hyderabad',
  });
}

export default async function Page() {
  const vehicles = await getAllVehicles();

  return (
    <div>
      <Banner
        imageSrc='/img/vehicles-banner.webp'
        altText='Ashok Leyland light commercial vehicles at Saboo AutoZone, Hyderabad'
        breadcrumbTitle='Light Commercial Vehicles (LCV)'
      />
      <div className='max-w-6xl mx-auto px-4 pt-12'>
        <h1 className='text-3xl md:text-4xl font-bold text-gray-900'>
          Ashok Leyland Commercial Vehicles in Hyderabad
        </h1>
        <p className='text-gray-600 text-lg mt-2 max-w-3xl'>
          Browse the full Ashok Leyland range at Saboo AutoZone — compare models, check prices
          and book a test drive.
        </p>
      </div>
      <VehicleCatalogSections vehicles={vehicles} />
    </div>
  );
}
