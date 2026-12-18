import Link from 'next/link';

// Rendered (with a real 404 status) for any URL that doesn't match a page,
// vehicle slug or blog post. Next.js adds noindex automatically.
export const metadata = {
  title: 'Page Not Found | Saboo AutoZone',
  description:
    'The page you are looking for could not be found. Explore Ashok Leyland vehicles, showrooms and services at Saboo AutoZone, Hyderabad.',
};

const links = [
  { href: '/vehicles', label: 'All Vehicles' },
  { href: '/showrooms', label: 'Showrooms' },
  { href: '/book-a-service', label: 'Book a Service' },
  { href: '/contact', label: 'Contact Us' },
];

export default function NotFound() {
  return (
    <main className='min-h-[70vh] flex items-center justify-center px-4 py-20 bg-gray-50'>
      <div className='max-w-xl text-center'>
        <p className='text-sm font-bold uppercase tracking-widest text-[#9E2A31]'>Error 404</p>
        <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mt-3'>
          We couldn&apos;t find that page
        </h1>
        <p className='text-gray-600 mt-4'>
          The link may be outdated or the page may have moved. Try one of these instead, or call
          us on{' '}
          <a href='tel:+919100255555' className='font-semibold text-[#9E2A31]'>
            +91 91002 55555
          </a>
          .
        </p>

        <Link
          href='/'
          className='inline-flex items-center justify-center mt-8 px-6 py-3 rounded-full bg-[#9E2A31] text-white font-semibold hover:bg-[#7f2127] transition'
        >
          Back to Home
        </Link>

        <ul className='flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 text-sm'>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className='text-gray-700 underline hover:text-[#9E2A31]'>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
