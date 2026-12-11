import heroDesktop from '../assets/photos/hero-desktop.jpg';
import heroWide from '../assets/photos/hero-wide.jpg';
import inspection from '../assets/photos/inspection.jpg';
import technician from '../assets/photos/technician.jpg';

export const hero = {
  headline: ['Septic', 'pumping,', 'done right.'],
  subhead:
    'Local septic pumping, inspections and repairs for homes across the Lowcountry, SC. One call gets a truck to your driveway.',
  offerTag: 'Free estimates and no trip charge',
  primaryCta: 'Call Now',
  secondaryCta: { label: 'See our services', href: '#services' },
  rating: { score: '4.9', label: '120+ reviews on Google' },
  /** Desktop shows the technician shot; tablet and mobile show the truck. */
  desktopPhoto: heroDesktop,
  widePhoto: heroWide,
  desktopAlt: 'A technician feeding a pump hose into a septic tank in a front yard',
  wideAlt: 'A septic pumping truck parked in the driveway of a home under live oak trees',
  formTitle: 'Free estimate',
  formNote: 'Takes about 30 seconds',
};

export const trust = [
  { icon: 'shield', label: 'Licensed & insured' },
  { icon: 'pin', label: 'Local to South Carolina' },
  { icon: 'bolt', label: 'Fast response' },
] as const;

export const services = {
  eyebrow: 'Our services',
  title: 'Everything your septic system needs, from one local crew.',
  intro:
    'From a quick repair to a brand new system, one local crew handles it. Every visit starts with a free estimate and no trip charge.',
  items: [
    { icon: 'repair', title: 'Septic repair', text: 'Baffles, lines, tanks and leaks fixed fast, so a small problem stays small.', note: 'Most fixed in one visit' },
    { icon: 'newsystem', title: 'New septic systems', text: 'Design, permits and installation for new homes and full system replacements.', note: 'Permits handled' },
    { icon: 'drain', title: 'Drain fields', text: 'Testing, repair and replacement for slow or soggy drain fields before they fail.', note: 'We test before we dig' },
    { icon: 'aerobic', title: 'Aerobic systems', text: 'Service, repair and maintenance for aerobic units, including aerators and alarms.', note: 'Maintenance plans?' },
    { icon: 'pump', title: 'Pumps & lift stations', text: 'Effluent pumps, floats, alarms and lift stations installed, repaired or replaced.', note: 'Alarm going off?' },
    { icon: 'riser', title: 'Risers & lids', text: 'We bring your tank lids up to ground level, so future service is faster and cleaner.', note: 'No more digging' },
  ],
} as const;

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'From your first call to a system that works.',
  photo: inspection,
  photoAlt: 'A technician kneeling at an open septic tank, checking it with a probe and clipboard',
  steps: [
    { icon: 'call', title: 'Call or send the form', text: 'Tell us what is going on. We set a time that works for you.' },
    { icon: 'inspect', title: 'We inspect and quote', text: 'We look over the system and give you a clear price before any work starts.' },
    { icon: 'fix', title: 'We fix it', text: 'Our crew does the work and handles permits where they are needed.' },
    { icon: 'done', title: 'Done and cleaned up', text: 'Your yard is put back the way we found it, with a note on what we did.' },
  ],
} as const;

export const about = {
  eyebrow: 'About us',
  title: 'Your septic crew lives down the road.',
  paragraphs: [
    'CS Septic & Services is a family-run crew based in Summerville, SC. We started in 2012 with one truck and a simple rule: show up when we say, explain the problem in plain words, and leave the yard the way we found it.',
    'When you call, you talk to the people who do the work, not a call center two states away.',
  ],
  stats: [
    { value: '12+', label: 'Years in business' },
    { value: '5,000+', label: 'Tanks pumped' },
    { value: '4.9', label: 'Google rating' },
  ],
  license: 'SC DES licensed #10427 and fully insured.',
  photo: technician,
  photoAlt: 'A CS Septic technician holding a green pump hose beside a tank lid',
  founded: { title: 'Since 2012', text: 'Locally owned and run in Summerville, SC' },
};
