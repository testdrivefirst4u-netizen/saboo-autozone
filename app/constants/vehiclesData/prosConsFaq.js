const OUTLET_COUNT = 12;

const isBus = (title = '') => /bus/i.test(title);
const isCNG = (title = '') => /cng/i.test(title);

// Strips embedded HTML (e.g. "<br />") so generated copy reads cleanly.
const plainText = (value = '') => String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

export function getVehicleProsCons(vehicle = {}) {
  const { title = 'this vehicle', values = {} } = vehicle;
  const bus = isBus(title);
  const cng = isCNG(title);

  const pros = [];
  if (values.payload) {
    pros.push(`Strong payload capacity of ${plainText(values.payload)}, built for demanding daily loads.`);
  }
  if (values.engine) {
    pros.push(`${plainText(values.engine)} engine engineered for reliable, everyday performance.`);
  }
  pros.push(
    bus
      ? 'Spacious, safety-focused cabin designed for daily passenger transport.'
      : 'Compact dimensions that make it easier to maneuver through congested city routes.'
  );
  if (cng) {
    pros.push('CNG powertrain option for lower running costs and reduced emissions.');
  }
  pros.push(
    `Backed by Saboo AutoZone's network of ${OUTLET_COUNT} sales & service outlets across Hyderabad and Telangana.`
  );
  pros.push('Sales, finance, insurance and after-sales service all available under one roof.');

  const cons = [];
  cons.push(
    cng
      ? 'Requires access to CNG refuelling infrastructure, which can be limited in some areas.'
      : 'Diesel powertrain, so running costs are tied to diesel fuel prices.'
  );
  cons.push(
    bus
      ? 'Purpose-built for passenger transport — not suited for cargo or goods carriage.'
      : 'Purpose-built for goods transport — not intended for passenger use.'
  );
  cons.push(
    'Servicing and genuine parts need to be sourced from authorized Ashok Leyland outlets to stay warranty-compliant.'
  );

  return { pros: pros.slice(0, 5), cons: cons.slice(0, 4) };
}

export function getVehicleFAQs(vehicle = {}) {
  const { title = 'this vehicle', price, values = {} } = vehicle;

  const faqs = [];

  if (price) {
    faqs.push({
      question: `What is the on-road price of the Ashok Leyland ${title} in Hyderabad?`,
      answer: `The Ashok Leyland ${title} is priced ${plainText(price).replace(/^starting from/i, 'starting from')} in Hyderabad. The final on-road price can vary by outlet, RTO charges and insurance premium — get an exact quote from your nearest Saboo AutoZone showroom or use the enquiry form on this page.`,
    });
  }

  if (values.payload) {
    faqs.push({
      question: `What is the payload capacity of the ${title}?`,
      answer: `The ${title} has a payload capacity of ${plainText(values.payload)}. For variant-specific figures, check the technical specifications table above or speak to your nearest showroom.`,
    });
  }

  if (values.engine || values.power) {
    faqs.push({
      question: `What engine and power does the ${title} come with?`,
      answer: `The ${title} is powered by a ${plainText(values.engine) || 'BS6-compliant'} engine${
        values.power ? ` delivering ${plainText(values.power)}` : ''
      }.`,
    });
  }

  faqs.push({
    question: `Can I get vehicle finance for the ${title}?`,
    answer: `Yes. Saboo AutoZone offers commercial vehicle finance with flexible tenures and competitive interest rates for the ${title}. You can share your loan requirements on our Finance page and our team will get back to you.`,
  });

  faqs.push({
    question: `Is insurance available for the ${title}?`,
    answer: `Yes. Saboo AutoZone offers both new and renewal insurance policies for the ${title}, with cashless and easy claim settlement support.`,
  });

  faqs.push({
    question: `Where can I book a test drive or service for the ${title}?`,
    answer: `You can book a test drive or service appointment for the ${title} at any of Saboo AutoZone's ${OUTLET_COUNT} outlets across Hyderabad and Telangana, or by submitting the enquiry form on this page. Call 91002 55555 for immediate assistance.`,
  });

  return faqs;
}
