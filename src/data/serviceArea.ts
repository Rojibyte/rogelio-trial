import inspection from '../assets/photos/inspection.jpg';
import goose from '../assets/photos/job-goose-creek.jpg';
import mountPleasant from '../assets/photos/job-mount-pleasant.jpg';
import moncks from '../assets/photos/job-moncks-corner.jpg';

export const serviceArea = {
  eyebrow: 'Locations',
  title: 'Recent jobs around the Lowcountry.',
  intro: 'A few jobs from the last month. Pins mark the neighborhood, not the house.',
  caption:
    'Based in Summerville. We also serve Ladson, Hanahan, North Charleston, Charleston, James Island and nearby.',
  mapLabel:
    'Illustrated map of the Lowcountry around Summerville, SC, with pins for recent jobs in Ravenel, Goose Creek, Mount Pleasant and Moncks Corner.',
};

/** Coordinates are in the design's 640 x 640 map space (top-left origin). */
export const mapTowns = [
  { name: 'North Charleston', x: 348, y: 377 },
  { name: 'Hanahan', x: 314, y: 322 },
  { name: 'Charleston', x: 380, y: 445 },
  { name: 'James Island', x: 365, y: 490 },
  { name: 'Ladson', x: 250, y: 263 },
] as const;

export const mapHomeBase = { name: 'Summerville', x: 191, y: 228 };

export const mapPins = [
  { n: 1, name: 'Ravenel', x: 139, y: 450, lx: 173, ly: 456 },
  { n: 2, name: 'Goose Creek', x: 322, y: 250, lx: 356, ly: 255 },
  { n: 3, name: 'Mount Pleasant', x: 440, y: 399, lx: 474, ly: 405 },
  { n: 4, name: 'Moncks Corner', x: 311, y: 76, lx: 345, ly: 81 },
] as const;

export const mapLabels = [
  { text: 'Atlantic Ocean', x: 436, y: 588, size: 14, spacing: 0.84 },
  { text: 'Lake Moultrie', x: 236, y: 0, size: 13, spacing: 0.78 },
] as const;

export const jobs = [
  { n: 1, town: 'Ravenel', when: '2 days ago', title: 'Tank pumped and inspected', text: '1,000 gallon tank, three years since the last pump. Lids found, tank pumped, baffles checked.', photo: inspection, alt: 'A technician inspecting an open septic tank' },
  { n: 2, town: 'Goose Creek', when: 'Last week', title: 'Drain field repair', text: 'Soggy yard over the leach lines. Two failed laterals dug out and replaced.', photo: goose, alt: 'A trench with perforated drain field pipes laid in gravel' },
  { n: 3, town: 'Mount Pleasant', when: '2 weeks ago', title: 'Risers and lids installed', text: 'Buried lids brought up to grade, so the next pump-out takes minutes.', photo: mountPleasant, alt: 'Two green tank lids set at ground level in a lawn' },
  { n: 4, town: 'Moncks Corner', when: '3 weeks ago', title: 'Lift station pump replaced', text: 'High-water alarm going off. Swapped the effluent pump and float switch.', photo: moncks, alt: 'A technician lowering a new effluent pump into a lift station' },
] as const;

export const jobsCta = { label: 'See more jobs', href: '#' };
