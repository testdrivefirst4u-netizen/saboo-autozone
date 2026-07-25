import { VEHICLE_SHOWCASE_HTML } from './emailTemplateHtml/vehicleShowcase';

// Starter templates seeded into the emailTemplates collection the first
// time anyone opens the template picker. Deliberately generic with
// [bracketed] placeholders — an admin picks one, fills in the specifics,
// then sends. Never pre-filled with real offers/prices we haven't verified.
export const DEFAULT_EMAIL_TEMPLATES = [
  {
    name: 'Ashok Leyland Market — All Vehicles',
    subject: 'Build Your Business With Ashok Leyland — Best Prices in Hyderabad',
    message: VEHICLE_SHOWCASE_HTML,
    isHtml: true,
  },
  {
    name: 'New Vehicle Launch',
    subject: 'New Arrival: [Vehicle Name] Now Available at Saboo AutoZone',
    message: `Dear Customer,

We're excited to announce the arrival of the [Vehicle Name] at Saboo AutoZone, your authorised Ashok Leyland dealer in Hyderabad.

[Add a short description of the vehicle, its key features, and pricing here.]

Visit our showroom or book a test drive today to experience it firsthand.

Warm regards,
Team Saboo AutoZone`,
  },
  {
    name: 'Festive Season Offer',
    subject: 'Special Festive Offers on Ashok Leyland Vehicles',
    message: `Dear Customer,

This festive season, Saboo AutoZone brings you special offers on select Ashok Leyland commercial vehicles.

[Add offer details, eligible models, and validity dates here.]

Contact us today to know more or book your vehicle before the offer ends.

Warm regards,
Team Saboo AutoZone`,
  },
  {
    name: 'Finance & EMI Offer',
    subject: 'Easy Finance Options for Your Next Commercial Vehicle',
    message: `Dear Customer,

Looking to buy your next commercial vehicle? Saboo AutoZone offers easy finance options with attractive EMI plans in partnership with leading financiers.

[Add interest rate, down payment, or EMI details here.]

Reach out to our team to check your eligibility and get started.

Warm regards,
Team Saboo AutoZone`,
  },
  {
    name: 'Service Reminder',
    subject: "Time for Your Vehicle's Scheduled Service",
    message: `Dear Customer,

This is a friendly reminder that your vehicle may be due for its scheduled service.

Regular maintenance helps keep your vehicle running efficiently and avoids costly repairs down the line. Our certified service centre is ready to help.

[Add service package details or a special service offer here.]

Book your service slot today by replying to this email or calling us.

Warm regards,
Team Saboo AutoZone`,
  },
  {
    name: 'Thank You / Follow-up',
    subject: 'Thank You for Your Interest in Ashok Leyland Vehicles',
    message: `Dear Customer,

Thank you for reaching out to Saboo AutoZone. We appreciate your interest in Ashok Leyland vehicles.

[Add any follow-up details, next steps, or answers to common questions here.]

If you have any questions, feel free to reply to this email or call us directly — we're happy to help.

Warm regards,
Team Saboo AutoZone`,
  },
];
