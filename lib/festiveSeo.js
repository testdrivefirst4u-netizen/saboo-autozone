// Drives the festive-season swap for homepage / vehicles-listing / Dost Plus
// metadata. Exact Dussehra & Diwali dates are looked up per year — add the
// next year's pair here annually (e.g. from drikpanchang.com) to keep the
// phase switch pinpoint-accurate; unlisted years fall back to the nearest
// known year's month/day, which keeps things reasonably timed even if not
// calendar-perfect.
const FESTIVE_DATES = {
  2026: { dussehra: { month: 10, day: 20 }, diwali: { month: 11, day: 8 } },
};
const FALLBACK_YEAR = 2026;

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getFestiveDatesForYear(year) {
  const md = FESTIVE_DATES[year] || FESTIVE_DATES[FALLBACK_YEAR];
  return {
    dussehra: new Date(year, md.dussehra.month - 1, md.dussehra.day),
    diwali: new Date(year, md.diwali.month - 1, md.diwali.day),
  };
}

const DAY = 24 * 60 * 60 * 1000;

// null | 'generic' | 'dussehra' | 'diwali'
export function getFestivePhase(now = new Date()) {
  const today = startOfDay(now);
  const { dussehra, diwali } = getFestiveDatesForYear(today.getFullYear());

  const seasonStart = new Date(dussehra.getTime() - 25 * DAY);
  const dussehraPhaseStart = new Date(dussehra.getTime() - 10 * DAY);
  const diwaliPhaseEnd = new Date(diwali.getTime() + 5 * DAY);

  if (today < seasonStart || today > diwaliPhaseEnd) return null;
  if (today < dussehraPhaseStart) return 'generic';
  if (today <= dussehra) return 'dussehra';
  return 'diwali';
}

export const FESTIVE_KEYWORDS = [
  'Ashok Leyland festive offers Hyderabad',
  'Dussehra offers Ashok Leyland',
  'Ayudha Puja offers commercial vehicle',
  'Diwali offers Ashok Leyland',
  'Dost festive offer',
  'Bada Dost offer Hyderabad',
  'Dost Plus offer Hyderabad',
  'Partner truck offer',
  'MiTR bus offer',
  'commercial vehicle finance offer',
  'Saboo AutoZone',
];

export function withFestiveKeywords(baseKeywords, isFestive) {
  if (!isFestive) return baseKeywords;
  return [...new Set([...baseKeywords, ...FESTIVE_KEYWORDS])];
}

// Homepage: swaps between a generic festive message, a Dussehra-specific
// one as Dussehra approaches, and a Diwali-specific one once Dussehra has
// passed.
export function getHomepageFestiveMeta(phase, year) {
  if (phase === 'dussehra') {
    return {
      title: `Dussehra Offers ${year} on Ashok Leyland Vehicles | Saboo AutoZone`,
      description: `Start your business this Dussehra ${year} with a new Ashok Leyland vehicle. Special offers on Dost, Bada Dost, Partner & MiTR at Saboo AutoZone, Hyderabad.`,
    };
  }
  if (phase === 'diwali') {
    return {
      title: `Diwali Offers ${year} on Ashok Leyland Vehicles | Saboo AutoZone`,
      description: `Light up your business this Diwali ${year} with a new Ashok Leyland vehicle. Special offers on Dost, Bada Dost, Partner & MiTR at Saboo AutoZone, Hyderabad.`,
    };
  }
  return {
    title: `Festive Offers ${year} on Ashok Leyland Vehicles | Saboo AutoZone`,
    description: `Celebrate this ${year} festive season with Ashok Leyland offers in Hyderabad at Saboo AutoZone. Special deals on Dost, Bada Dost & Partner. Enquire today.`,
  };
}

// All Vehicles (/vehicles): one generic festive message for the whole
// festive window (no Dussehra/Diwali split).
export function getVehiclesFestiveMeta(year) {
  return {
    title: `Ashok Leyland Festive Offers ${year} in Hyderabad | Saboo AutoZone`,
    description: `Get festive offers, easy finance and exchange support on Ashok Leyland Dost, Bada Dost, Partner trucks & MiTR buses at Saboo AutoZone, Hyderabad this ${year} festive season.`,
  };
}

// Dost Plus vehicle page: one generic festive message for the whole
// festive window.
export function getDostPlusFestiveMeta(year) {
  return {
    title: `Ashok Leyland Dost Plus Festive Offer ${year} | Saboo AutoZone`,
    description: `Get ${year} festive offers on Ashok Leyland Dost Plus in Hyderabad. Easy finance, exchange support and quick delivery options at Saboo AutoZone. Enquire now.`,
  };
}
