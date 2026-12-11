/** Placeholder reviews. Replace with real Google reviews. */
export interface Review {
  title: string;
  text: string;
  name: string;
  initials: string;
  place: string;
}

export const reviewsIntro = {
  eyebrow: 'Reviews',
  rating: '4.9',
  summary: '4.9 from 120+ Google reviews',
  googleUrl: '#',
};

export const featuredReview = {
  quote: 'Truck in my driveway by lunch. No surprises on the bill.',
  text: 'Called at 7 in the morning with water backing up into the shower. They pumped the tank, showed me the cracked baffle and fixed it the same day. Fair price, no surprises.',
  name: 'Dana M.',
  initials: 'DM',
  place: 'Summerville, SC. Pumping and repair',
};

export const reviews: Review[] = [
  { title: 'Closed on our house on time.', text: 'We needed a septic inspection before closing. They came out in two days, walked me through every part of the system and sent the report that night.', name: 'Marcus T.', initials: 'MT', place: 'Goose Creek, SC. Inspection' },
  { title: 'Our yard is dry again.', text: 'The drain field had been soggy for months. They found the problem in one visit and left the yard looking like nobody had been there.', name: 'Linda W.', initials: 'LW', place: 'Moncks Corner, SC. Drain field' },
  { title: 'Honest about what we needed.', text: 'Another company quoted us a new system. These guys pumped the tank, swapped the filter and told us we were fine. Saved us thousands.', name: 'Tom H.', initials: 'TH', place: 'Walterboro, SC. Pumping' },
  { title: 'Showed up when they said.', text: 'Window was two hours and they called when they were ten minutes out. The crew was polite and the whole thing took under an hour.', name: 'Priya S.', initials: 'PS', place: 'Ladson, SC. Pumping' },
  { title: 'Fixed the alarm the same day.', text: 'Our high water alarm went off on a Saturday. They had a new float and pump in by the afternoon and explained what failed.', name: 'James R.', initials: 'JR', place: 'Hanahan, SC. Pump repair' },
  { title: 'Lids at ground level, finally.', text: 'No more digging up the yard every few years. They installed risers and the next pump out took minutes.', name: 'Carla B.', initials: 'CB', place: 'Mount Pleasant, SC. Risers and lids' },
  { title: 'Clear price before they started.', text: 'The quote was in writing and the final bill matched it exactly. I would call them again without checking anyone else.', name: 'Ben K.', initials: 'BK', place: 'North Charleston, SC. Repair' },
];
