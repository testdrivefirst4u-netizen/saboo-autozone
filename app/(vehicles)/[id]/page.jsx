import { getVehicleBySlug } from '../../../lib/getVehicle';
import { getVehicleProsCons, getVehicleFAQs } from '../../constants/vehiclesData/prosConsFaq';
import { getVehicleSpecStrip, getVehicleFeaturePills } from '../../constants/vehiclesData/specStrip';
import Banner from '../../components/vehicles-components/Banner';
import VehicleIntroCard from '../../components/vehicles-components/VehicleIntroCard';
import VehicleForm from '../../components/Forms/vehicleForm';
import VehicleHighlights from '../../components/vehicles-components/VehicleHighlights';
import Vehicle360Viewer from '../../components/vehicles-components/Vehicle360Viewer';
import VehicleSpecsAccordion from '../../components/vehicles-components/VehicleSpecsAccordion';
import VehicleProsCons from '../../components/vehicles-components/VehicleProsCons';
import VehicleFAQ from '../../components/vehicles-components/VehicleFAQ';
import VehicleSpecsStrip from '../../components/vehicles-components/VehicleSpecsStrip';
import VehicleDealerStats from '../../components/vehicles-components/VehicleDealerStats';
import VehicleUseCases from '../../components/vehicles-components/VehicleUseCases';

// ✅ Dynamic metadata
export async function generateMetadata({ params }) {
  const { id } = await params;
  const vehicle = await getVehicleBySlug(id);

  if (!vehicle) {
    return {
      title: 'Vehicle Not Found | Saboo AutoZone',
      description: 'Sorry, the vehicle you are looking for does not exist.',
    };
  }

  return {
    title: vehicle.seo?.title || `Ashok Leyland ${vehicle.title} Price in Hyderabad | Mileage & Specs`,
    description:
      vehicle.seo?.description ||
      `Ashok Leyland ${vehicle.title} on-road price in Hyderabad. Check technical specifications, mileage, features at Saboo AutoZone showrooms. Call 91002 55555 for best offers.`,
    keywords: vehicle.seo?.keywords || undefined,
    openGraph: {
      title: vehicle.seo?.title || `Ashok Leyland ${vehicle.title} - Price & Specifications`,
      description: vehicle.seo?.description || vehicle.desc,
      images: [vehicle.image],
    },
  };
}

export default async function VehiclePage({ params }) {
  const { id } = await params;
  const vehicle = await getVehicleBySlug(id);

  if (!vehicle) {
    return (
      <div className='text-center py-20'>
        <h1 className='text-2xl font-semibold'>Vehicle not found</h1>
      </div>
    );
  }

  const exteriorImages =
    vehicle.exteriorImages && vehicle.exteriorImages.length > 0
      ? vehicle.exteriorImages
      : [vehicle.image].filter(Boolean);

  const { pros, cons } = getVehicleProsCons(vehicle);
  const faqs = getVehicleFAQs(vehicle);
  const specStrip = getVehicleSpecStrip(vehicle);
  const featurePills = getVehicleFeaturePills(vehicle);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Banner
        imageSrc={vehicle.banner}
        altText={vehicle.alt}
        breadcrumbTitle={vehicle.breadcrumb}
      />
      <div className='max-w-6xl mx-auto px-4 my-5'>
        <VehicleHighlights
          title={`Ashok Leyland ${vehicle.title} Highlights`}
          subtitle="A quick look at what makes it stand out."
          values={vehicle.values}
          image={vehicle.image}
        />
        <VehicleSpecsStrip
          title={vehicle.title}
          brochureLink={vehicle.brochure}
          specs={specStrip}
          image={vehicle.image}
          exteriorImages={exteriorImages}
          interiorImages={vehicle.interiorImages}
        />
        <div id='specifications' className='scroll-mt-24'>
          <VehicleSpecsAccordion
            title='Know Your Vehicle'
            subtitle="Check out all the new variants and their key features"
            vehicleImage={vehicle.image}
            vehicleColor='Casablanca White'
            specs={vehicle.specsData}
          />
        </div>

        <VehicleDealerStats brochureLink={vehicle.brochure} />
        <VehicleUseCases
          title={vehicle.title}
          image={vehicle.banner || vehicle.image}
          pills={featurePills}
        />


        <VehicleFAQ
          title={`${vehicle.title} - Frequently Asked Questions`}
          faqs={faqs}
        />




      </div>
    </div>
  );
}
