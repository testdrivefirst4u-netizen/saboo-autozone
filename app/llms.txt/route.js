import { getAllVehicles } from '../../lib/getVehicle';
import { getAllBlogs } from '../../lib/getBlogs';

const BASE_URL = 'https://sabooautozone.com';

// Regenerate periodically rather than on every request — mirrors the
// sitemap.xml approach, and CMS edits also trigger revalidation directly
// via the vehicles/blogs API routes.
export const revalidate = 3600;

function groupBy(items, keyFn) {
  return items.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ||= []).push(item);
    return acc;
  }, {});
}

export async function GET() {
  const [vehicles, blogs] = await Promise.all([getAllVehicles(), getAllBlogs()]);

  const lcv = vehicles.filter((v) => (v.category || 'LCV') === 'LCV');
  const electric = vehicles.filter((v) => v.category === 'Electric');
  const lcvByType = groupBy(lcv, (v) => v.type || 'SCV Goods Carrier');

  const vehicleSection = Object.entries(lcvByType)
    .map(([type, list]) => {
      const lines = list
        .map((v) => `- [${v.title}](${BASE_URL}/${v.slug})${v.price ? `: ${v.price}` : ''}`)
        .join('\n');
      return `### ${type}\n\n${lines}`;
    })
    .join('\n\n');

  const electricSection =
    electric.length > 0
      ? `### Electric (Switch Mobility)\n\n${electric
          .map((v) => `- [${v.title}](${BASE_URL}/${v.slug})${v.price ? `: ${v.price}` : ''}`)
          .join('\n')}`
      : '';

  const blogSection = blogs
    .map((b) => `- [${b.title}](${BASE_URL}/blogs/${b.slug}): ${b.excerpt || ''}`)
    .join('\n');

  const content = `# Saboo AutoZone

> Saboo AutoZone is an authorised Ashok Leyland dealer in Hyderabad, Telangana, offering light commercial vehicles (LCVs), Switch Mobility electric vehicles, trucks, buses, finance, insurance, and vehicle servicing across showroom and service outlets in Hyderabad and Telangana.

Official website: ${BASE_URL}
Phone: +91 91002 55555
Email: sales@sabooautozone.com

## Vehicles

- [Browse the full catalog](${BASE_URL}/vehicles)
- [Compare vehicles side-by-side](${BASE_URL}/compare)

${vehicleSection}

${electricSection}

## Guides

${blogSection || '- No guides published yet.'}

## Company

- [About Saboo AutoZone](${BASE_URL}/about)
- [Contact](${BASE_URL}/contact)
- [Showroom locations](${BASE_URL}/showrooms)
- [Service outlets](${BASE_URL}/service-outlets)
- [Awards & recognition](${BASE_URL}/awards)

## Services

- [Vehicle finance](${BASE_URL}/finance)
- [Vehicle insurance](${BASE_URL}/insurance)
- [Book a service](${BASE_URL}/book-a-service)
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
