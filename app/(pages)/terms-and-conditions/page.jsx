import React from 'react';
import { buildMetadata } from '../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | Saboo AutoZone',
  description:
    "Saboo AutoZone's privacy policy — how we collect, use, and protect the personal information you share with us as an authorised Ashok Leyland dealer in Hyderabad.",
  path: '/terms-and-conditions',
});

export default function PrivacyPolicy() {
  return (
    <>
      <main className='container mx-auto px-5 py-10'>
        {/* Title */}
        <h1 className='text-3xl font-bold text-gray-800 mb-6'>
          Privacy Policy
        </h1>

        {/* Section 1 */}
        <section className='mb-8'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>
            Saboo Autozone (Ashok Leyland) Statement of Privacy
          </h2>
          <p className='text-sm text-gray-600 leading-relaxed'>
            At Saboo Autozone we take your privacy seriously. Please read the
            following to learn more about our terms and conditions.
          </p>
        </section>

        {/* Section 2 */}
        <section className='mb-8'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>
            What the terms and conditions cover
          </h2>
          <div className='space-y-3 text-sm text-gray-600 leading-relaxed'>
            <p>
              This policy covers Saboo Autozone's (Ashok Leyland) treatment of
              personally identifiable information collected when you are on the
              Saboo Autozone (Ashok Leyland) site and when you use our services.
              This policy also covers Saboo Autozone's (Ashok Leyland) treatment
              of any personally identifiable information that Saboo Autozone
              shares with you.
            </p>
            <p>
              This policy does not apply to the practices of companies that
              Saboo Autozone (Ashok Leyland) does not own, control, or employ.
            </p>
            <p>
              By providing your contact details, I hereby authorize Saboo
              Autozone to contact me. This authorization will override my
              registration on the NCPR. You have expressly authorized Saboo
              Autozone to contact you in the future through calls, SMS, or
              emails to inform you about our products.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className='mb-8'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>
            Information Collection and Use
          </h2>
          <div className='space-y-3 text-sm text-gray-600 leading-relaxed'>
            <p>
              Saboo Autozone (Ashok Leyland) collects personally identifiable
              information when you register for a Saboo Autozone (Ashok Leyland)
              account and when you choose our services and promotions.
              Additionally, Saboo Autozone (Ashok Leyland) may receive
              personally identifiable information from our business partners.
            </p>
            <p>
              When you register with Saboo Autozone (Ashok Leyland), we ask for
              your name, email address, birth date, gender, occupation,
              industry, and personal interests. Once you register with Saboo
              Autozone (Ashok Leyland) and sign in to our services, you are not
              anonymous to us.
            </p>
            <p>
              Saboo Autozone (Ashok Leyland) uses the information for three
              general purposes: to fulfill your requests for certain products
              and services, and to contact you about specials and new products.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className='mb-8'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>
            Information Sharing and Disclosure
          </h2>
          <div className='space-y-3 text-sm text-gray-600 leading-relaxed'>
            <p>
              Saboo Autozone (Ashok Leyland) will not sell or rent your
              Personally Identifiable Information to anyone. We will only send
              Personally Identifiable Information about you in the following
              situations:
            </p>
            <ul className='list-disc list-inside space-y-1'>
              <li>When we have your consent to share the information.</li>
              <li>
                When we need to share your information to provide the product or
                service you have requested.
              </li>
              <li>
                When we respond to subpoenas, court orders, or legal processes.
              </li>
              <li>
                When we find that your actions on the website violate the Saboo
                Autozone (Ashok Leyland) terms and conditions or any usage
                guidelines for specific products or services.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5 */}
        <section className='mb-8'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>Security</h2>
          <p className='text-sm text-gray-600 leading-relaxed'>
            Your Saboo Autozone (Ashok Leyland) account information is
            password-protected for your privacy and security. We have taken
            adequate measures to secure access to your personal data.
          </p>
        </section>

        {/* Section 6 */}
        <section className='mb-8'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>
            Changes to this Policy
          </h2>
          <p className='text-sm text-gray-600 leading-relaxed'>
            Saboo Autozone (Ashok Leyland) may edit this policy from time to
            time. If we make any substantial changes, we will notify you by
            posting a prominent announcement on our pages.
          </p>
        </section>
      </main>
    </>
  );
}
