// Per-vehicle SEO fallback used when the CMS record (vehicle.seo in
// MongoDB, editable from /admin/vehicles) hasn't set its own title/
// description/keywords for that slug yet. The admin-entered value always
// wins — see generateMetadata() in app/(vehicles)/[id]/page.jsx.
export const VEHICLE_SEO_DEFAULTS = {
  'bada-dost-i2-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Bada Dost i2 Price Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Bada Dost i2 price in Hyderabad, variants & features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Bada Dost i2 price in Hyderabad, Bada Dost i2 on road price Hyderabad, Ashok Leyland Bada Dost i2, Bada Dost i2 features, Bada Dost i2 finance, Bada Dost i2 EMI, Bada Dost i2 test drive Hyderabad, Bada Dost i2 offers, Saboo AutoZone Bada Dost i2',
  },
  'dost-plus-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Dost Plus Price in Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Dost Plus price in Hyderabad, variants & features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Dost Plus price in Hyderabad, Dost Plus on road price Hyderabad, Ashok Leyland Dost Plus, Dost Plus features, Dost Plus finance, Dost Plus EMI, Dost Plus test drive Hyderabad, Dost Plus offers, Saboo AutoZone Dost Plus',
  },
  'dost-strong-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Dost Strong Price Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Dost Strong price in Hyderabad, variants & features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Dost Strong price in Hyderabad, Dost Strong on road price Hyderabad, Ashok Leyland Dost Strong, Dost Strong features, Dost Strong finance, Dost Strong EMI, Dost Strong test drive Hyderabad, Dost Strong offers, Saboo AutoZone Dost Strong',
  },
  'dost-plus-cng-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Dost Plus CNG Price Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Dost Plus CNG price in Hyderabad, CNG LCV features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Dost Plus CNG price in Hyderabad, Dost Plus CNG on road price Hyderabad, Ashok Leyland Dost Plus CNG, Dost Plus CNG features, Dost Plus CNG finance, Dost Plus CNG EMI, Dost Plus CNG test drive Hyderabad, Dost Plus CNG offers, Saboo AutoZone Dost Plus CNG',
  },
  'dost-cng-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Dost CNG Price in Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Dost CNG price in Hyderabad, CNG LCV features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Dost CNG price in Hyderabad, Dost CNG on road price Hyderabad, Ashok Leyland Dost CNG, Dost CNG features, Dost CNG finance, Dost CNG EMI, Dost CNG test drive Hyderabad, Dost CNG offers, Saboo AutoZone Dost CNG',
  },
  'bada-dost-i4-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Bada Dost i4 Price Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Bada Dost i4 price in Hyderabad, variants & features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Bada Dost i4 price in Hyderabad, Bada Dost i4 on road price Hyderabad, Ashok Leyland Bada Dost i4, Bada Dost i4 features, Bada Dost i4 finance, Bada Dost i4 EMI, Bada Dost i4 test drive Hyderabad, Bada Dost i4 offers, Saboo AutoZone Bada Dost i4',
  },
  'dost-lite-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland Dost LiTE Price in Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Dost LiTE price in Hyderabad, variants & features. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Dost LiTE price in Hyderabad, Dost LiTE on road price Hyderabad, Ashok Leyland Dost LiTE, Dost LiTE features, Dost LiTE finance, Dost LiTE EMI, Dost LiTE test drive Hyderabad, Dost LiTE offers, Saboo AutoZone Dost LiTE',
  },
  'partner-4-tyre-commercial-truck-on-road-price-in-hyderabad': {
    title: 'Partner 4 Tyre Truck Price in Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Partner 4 tyre truck price in Hyderabad, features & variants. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Partner 4 Tyre price in Hyderabad, Partner 4 Tyre on road price Hyderabad, Ashok Leyland Partner 4 Tyre, Partner 4 Tyre features, Partner 4 Tyre finance, Partner 4 Tyre EMI, Partner 4 Tyre test drive Hyderabad, Partner 4 Tyre offers, Saboo AutoZone Partner 4 Tyre',
  },
  'partner-6-tyre-commercial-truck-on-road-price-in-hyderabad': {
    title: 'Partner 6 Tyre Truck Price in Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland Partner 6 tyre truck price in Hyderabad, features & variants. Get easy finance, exchange support & book a test drive at Saboo AutoZone.',
    keywords:
      'Partner 6 Tyre price in Hyderabad, Partner 6 Tyre on road price Hyderabad, Ashok Leyland Partner 6 Tyre, Partner 6 Tyre features, Partner 6 Tyre finance, Partner 6 Tyre EMI, Partner 6 Tyre test drive Hyderabad, Partner 6 Tyre offers, Saboo AutoZone Partner 6 Tyre',
  },
  'mitr-staff-bus-on-road-price-in-hyderabad': {
    title: 'Ashok Leyland MiTR Bus Price in Hyderabad | Saboo AutoZone',
    description:
      'Check Ashok Leyland MiTR staff & school bus price in Hyderabad, seating & features. Get finance options and enquire at Saboo AutoZone.',
    keywords:
      'MiTR Bus price in Hyderabad, MiTR Bus on road price Hyderabad, Ashok Leyland MiTR Bus, MiTR Bus features, MiTR Bus finance, MiTR Bus EMI, MiTR Bus test drive Hyderabad, MiTR Bus offers, Saboo AutoZone MiTR Bus',
  },
};
