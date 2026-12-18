import { notFound } from 'next/navigation';
import { getVehicleBySlug, getAllVehicles } from '../../../lib/getVehicle';
import {
  buildMetadata,
  breadcrumbSchema as buildBreadcrumbSchema,
  absoluteUrl,
  ORGANIZATION_ID,
  SITE_NAME,
} from '../../../lib/seo';
import { VEHICLE_SEO_DEFAULTS } from '../../../lib/vehicleSeoDefaults';
import { getFestivePhase, getDostPlusFestiveMeta, withFestiveKeywords } from '../../../lib/festiveSeo';
import { getVehicleProsCons, getVehicleFAQs } from '../../constants/vehiclesData/prosConsFaq';
import { getVehicleSpecStrip, getVehicleFeaturePills } from '../../constants/vehiclesData/specStrip';
import StructuredData from '../../components/StructuredData';
import Banner from '../../components/vehicles-components/Banner';

// "₹ 8.65 Lakh* onwards" -> 865000. Returns undefined (no fabricated
// price) when the field is blank or doesn't contain a parseable number.
// Also copes with "₹ 8,65,000" and "1.2 Crore" style entries from the CMS.
function parsePriceINR(priceStr) {
  const str = String(priceStr || '').replace(/,/g, '');
  const match = str.match(/(\d+(\.\d+)?)/);
  if (!match) return undefined;
  const amount = Number(match[1]);
  if (!amount) return undefined;
  if (/crore|\bcr\b/i.test(str)) return Math.round(amount * 10000000);
  if (/lakh|lac/i.test(str)) return Math.round(amount * 100000);
  // No unit: a small number is lakhs ("8.65"), a large one is rupees.
  return amount >= 10000 ? Math.round(amount) : Math.round(amount * 100000);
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

// Pre-render every published vehicle at build time. Without this the route
// was fully dynamic — the revalidate window above never applied and every
// visit (and every crawl) waited on a fresh MongoDB lookup. Slugs published
// later are still rendered on first request and then cached.
export async function generateStaticParams() {
  const vehicles = await getAllVehicles();
  return vehicles.filter((v) => v.slug).map((v) => ({ id: v.slug }));
}

// ✅ Dynamic metadata
export async function generateMetadata({ params }) {
  const { id } = await params;
  const vehicle = await getVehicleBySlug(id);

  if (!vehicle) {
    return {
      title: 'Page Not Found | Saboo AutoZone',
      robots: { index: false, follow: true },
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

  return buildMetadata({
    title,
    description,
    keywords: keywords || undefined,
    path: `/${vehicle.slug}`,
    image: vehicle.image || vehicle.banner,
    imageAlt: vehicle.alt || `Ashok Leyland ${vehicle.title}`,
  });
}

export default async function VehiclePage({ params }) {
  const { id } = await params;
  const vehicle = await getVehicleBySlug(id);

  // Real 404 (not a 200 "not found" page) so mistyped/retired URLs don't
  // get indexed as thin duplicate pages.
  if (!vehicle) {
    notFound();
  }

  const pageUrl = absoluteUrl(`/${vehicle.slug}`);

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
    ...(vehicle.desc && { description: vehicle.desc }),
    url: pageUrl,
    category: 'Commercial Vehicle',
    image: [vehicle.image, vehicle.banner].filter(Boolean).map((src) => absoluteUrl(src)),
    brand: { '@type': 'Brand', name: vehicle.category === 'Electric' ? 'Switch Mobility' : 'Ashok Leyland' },
    ...(priceINR && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: priceINR,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        url: pageUrl,
        seller: { '@type': 'AutoDealer', '@id': ORGANIZATION_ID, name: SITE_NAME },
      },
    }),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: vehicle.title, path: `/${vehicle.slug}` },
  ]);

  // FAQPage with zero questions is invalid markup — only emit it when the
  // page actually shows FAQs.
  const schemas = [faqs.length > 0 ? faqSchema : null, productSchema, breadcrumbSchema].filter(Boolean);

  return (
    <div>
      <StructuredData data={schemas} />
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
