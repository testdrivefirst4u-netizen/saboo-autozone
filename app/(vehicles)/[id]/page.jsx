import { getVehicleBySlug } from '../../../lib/getVehicle';
import { VEHICLE_SEO_DEFAULTS } from '../../../lib/vehicleSeoDefaults';
import { getFestivePhase, getDostPlusFestiveMeta, withFestiveKeywords } from '../../../lib/festiveSeo';
import { getVehicleProsCons, getVehicleFAQs } from '../../constants/vehiclesData/prosConsFaq';
import { getVehicleSpecStrip, getVehicleFeaturePills } from '../../constants/vehiclesData/specStrip';
import StructuredData from '../../components/StructuredData';
import Banner from '../../components/vehicles-components/Banner';

// "₹ 8.65 Lakh* onwards" -> 865000. Returns undefined (no fabricated
// price) when the field is blank or doesn't contain a parseable number.
function parsePriceINR(priceStr) {
  const match = String(priceStr || '').match(/(\d+(\.\d+)?)/);
  if (!match) return undefined;
  return Math.round(Number(match[1]) * 100000);
}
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

// Vehicle content only changes via the admin CMS, which already calls
// revalidatePath() on save/delete — this time-based window is just a
// safety net. Without it the page had no cache config at all, so every
// visit re-ran the Mongoose lookup and re-rendered from scratch.
export const revalidate = 3600;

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

  const defaults = VEHICLE_SEO_DEFAULTS[vehicle.slug];

  // Dost Plus gets a festive-season title/description swap on top of its
  // normal default, same as the homepage and /vehicles — see lib/festiveSeo.js.
  const festive =
    vehicle.slug === 'dost-plus-on-road-price-in-hyderabad' && getFestivePhase()
      ? getDostPlusFestiveMeta(new Date().getFullYear())
      : null;

  const title =
    vehicle.seo?.title ||
    festive?.title ||
    defaults?.title ||
    `Ashok Leyland ${vehicle.title} Price in Hyderabad | Mileage & Specs`;
  const description =
    vehicle.seo?.description ||
    festive?.description ||
    defaults?.description ||
    `Ashok Leyland ${vehicle.title} on-road price in Hyderabad. Check technical specifications, mileage, features at Saboo AutoZone showrooms. Call 91002 55555 for best offers.`;
  const keywords =
    vehicle.seo?.keywords ||
    withFestiveKeywords((defaults?.keywords || '').split(', ').filter(Boolean), Boolean(festive)).join(', ') ||
    undefined;

  return {
    title,
    description,
    keywords: keywords || undefined,
    alternates: {
      canonical: `https://sabooautozone.com/${vehicle.slug}`,
    },
    openGraph: {
      title,
      description,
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

  const priceINR = parsePriceINR(vehicle.price);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Ashok Leyland ${vehicle.title}`,
    description: vehicle.desc,
    image: [vehicle.image, vehicle.banner].filter(Boolean),
    brand: { '@type': 'Brand', name: vehicle.category === 'Electric' ? 'Switch Mobility' : 'Ashok Leyland' },
    ...(priceINR && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: priceINR,
        availability: 'https://schema.org/InStock',
        url: `https://sabooautozone.com/${vehicle.slug}`,
        seller: { '@type': 'AutoDealer', name: 'Saboo AutoZone' },
      },
    }),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sabooautozone.com' },
      { '@type': 'ListItem', position: 2, name: 'Vehicles', item: 'https://sabooautozone.com/vehicles' },
      { '@type': 'ListItem', position: 3, name: vehicle.title, item: `https://sabooautozone.com/${vehicle.slug}` },
    ],
  };

  return (
    <div>
      <StructuredData data={[faqSchema, productSchema, breadcrumbSchema]} />
      <Banner
        imageSrc={vehicle.banner}
        altText={vehicle.alt}
        breadcrumbTitle={vehicle.breadcrumb}
      />
      <div className='max-w-6xl mx-auto px-4 my-5'>
        <VehicleIntroCard
          image={vehicle.image}
          altText={vehicle.alt}
          modelName={vehicle.title}
          price={vehicle.price}
          variants={vehicle.variants}
          brochureLink={vehicle.brochure}
          description={vehicle.desc}
          colors={vehicle.colors}
          colorImages={vehicle.colorImages}
        />
        <VehicleHighlights
          title={`Ashok Leyland ${vehicle.title} Highlights`}
          subtitle="A quick look at what makes it stand out."
          values={vehicle.values}
          image={vehicle.image}
        />
        <VehicleSpecsStrip
          title={vehicle.title}
          slug={vehicle.slug}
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
            vehicleColor={vehicle.colors?.[0]?.name}
            variants={vehicle.variants}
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
