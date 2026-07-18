import ThankYouContent from './ThankYouContent';

// Post-submission confirmation page — no unique content of its own, so it's
// kept out of the index rather than given a canonical.
export const metadata = {
  title: 'Thank You | Saboo AutoZone',
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYou() {
  return <ThankYouContent />;
}
