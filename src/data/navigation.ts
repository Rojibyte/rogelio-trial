import { site } from './site';

export interface NavLink {
  label: string;
  href: string;
  /** Breakpoints where the design drops this link from the footer. */
  hideOn?: ('tablet' | 'desktop')[];
}

/** Desktop header links. */
export const primaryNav: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Locations', href: '#locations' },
];

/** Full list shown in the mobile / tablet menu. */
export const menuNav: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Service area', href: '#locations' },
  { label: 'FAQ', href: '#faq' },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Services',
    links: [
      { label: 'Septic pumping', href: '#services', hideOn: ['desktop'] },
      { label: 'Septic repair', href: '#services' },
      { label: 'New septic systems', href: '#services' },
      { label: 'Drain fields', href: '#services' },
      { label: 'Aerobic systems', href: '#services' },
      { label: 'Pumps & lift stations', href: '#services' },
      { label: 'Risers & lids', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '#about' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Service area', href: '#locations' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Get a free estimate', href: site.estimateHref, hideOn: ['tablet'] },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
];
