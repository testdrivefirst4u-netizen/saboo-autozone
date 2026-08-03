import Banner from '../../components/vehicles-components/Banner';
import VehicleCatalogSections from '../../components/vehicles-components/VehicleCatalogSections';
import { getAllVehicles } from '../../../lib/getVehicle';
import { VehiclesMeta } from '../../meta';

// Vehicle content only changes via the admin CMS, which already calls
// revalidatePath('/vehicles') on save/delete — this time-based window is
// just a safety net. Without it, every visit re-fetched the full catalog.
export const revalidate = 3600;

export const metadata = {
  title: VehiclesMeta.Vehicles.title,
  description: VehiclesMeta.Vehicles.description,
  keywords: VehiclesMeta.Vehicles.keywords,
  alternates: {
    canonical: 'https://sabooautozone.com/vehicles',
  },
  openGraph: {
    title: VehiclesMeta.Vehicles.title,
    description: VehiclesMeta.Vehicles.description,
    url: 'https://sabooautozone.com/vehicles',
    siteName: 'Saboo AutoZone',
    images: [
      {
        url: VehiclesMeta.Vehicles.image,
        width: 1200,
        height: 630,
        alt: 'Ashok Leyland Light Commercial Vehicles in Hyderabad',
      },
    ],
    type: 'website',
  },
};

export default async function Page() {
  const vehicles = await getAllVehicles();

  return (
    <div>
      <Banner
        imageSrc='/img/vehicles-banner.webp'
        altText='vehicles-banner'
        breadcrumbTitle='Light Commercial Vehicles (LCV)'
      />
      <VehicleCatalogSections vehicles={vehicles} />
    </div>
  );
}
