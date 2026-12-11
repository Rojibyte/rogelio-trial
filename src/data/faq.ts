/** Only the first answer is in the design; the rest are placeholder copy. */
export const faq = {
  eyebrow: 'Common questions',
  title: 'Septic questions, answered straight.',
  intro: 'Short, plain answers from the crew that does this every day. Do not see yours? Call us and ask.',
  items: [
    { q: 'How often should I pump my septic tank?', a: 'Most family homes need a pump-out every 3 to 5 years. A bigger household, a smaller tank or heavy water use means sooner. We check your tank size and sludge level, then give you a schedule that fits.' },
    { q: 'How much does septic pumping cost?', a: 'Price depends on tank size and how easy it is to reach the lids. We give you a clear number up front, with a free estimate, so there are no surprises on the bill.' },
    { q: 'What are the warning signs of a failing system?', a: 'Slow drains, gurgling pipes, sewage smells, soggy or unusually green patches over the drain field, and water backing up are all signs to call. The sooner we look, the smaller the repair tends to be.' },
    { q: 'What is an aerobic septic system?', a: 'An aerobic system adds air to the tank so bacteria break waste down faster and cleaner. It uses an aerator and sometimes a pump, so it needs regular service to keep the alarm quiet and the system healthy.' },
    { q: 'Do I need to be home for the service?', a: 'Not usually. If we can reach the lids and the gate is open, we can pump while you are out and leave a note on what we found. For repairs and inspections it helps to have someone there.' },
    { q: 'Can you inspect a system before I buy or sell a home?', a: 'Yes. We inspect the tank, lines and drain field, then send a plain-English report, often the same day. It is a good way to avoid surprises at closing.' },
  ],
} as const;

export const estimate = {
  eyebrow: 'Free estimate',
  title: 'Get your free estimate today.',
  intro: 'Tell us what is going on and we will call you back to set a time. Every estimate is free, with upfront pricing and no surprise fees.',
  privacy: 'We only use your details to schedule your estimate. No spam.',
  submit: 'Get a free estimate',
  fields: {
    name: { label: 'Full name', placeholder: 'Your name' },
    phone: { label: 'Phone', placeholder: '555-010-0100' },
    address: { label: 'Address or ZIP', placeholder: 'Where is the property?' },
    service: { label: 'Service needed', placeholder: 'Choose a service' },
    message: { label: 'What is going on?', placeholder: 'Slow drains, a smell, a full tank, anything helps' },
  },
};

export const footer = {
  blurb: 'Septic pumping, repair and new systems for homes across the Lowcountry, SC.',
  blurbMore: 'Upfront pricing, no surprise fees.',
};
