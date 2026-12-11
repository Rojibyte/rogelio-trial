/** Business-wide facts. The phone number is real; everything else is placeholder copy from the design. */
export const site = {
  name: 'CS Septic & Services',
  shortName: 'CS Septic',
  tagline: 'Septic pumping, repair and new systems in the Lowcountry, SC',
  description:
    'Local septic pumping, inspections and repairs for homes across the Lowcountry, SC. Upfront pricing and no surprise fees. Call 843-617-2763.',
  phone: { display: '843-617-2763', href: 'tel:+18436172763', e164: '+18436172763' },
  address: { street: '100 Main St', locality: 'Summerville', region: 'SC' },
  hours: 'Mon to Sat, 7am to 6pm',
  license: 'SC DES License #10427',
  areaServed: 'Lowcountry, SC',
  founded: 2012,
  /** Where every "Get a free estimate" button points. */
  estimateHref: '#estimate',
} as const;
