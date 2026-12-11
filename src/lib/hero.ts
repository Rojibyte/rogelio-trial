import { hero } from '../data/home';
import { responsiveSource } from './images';

/** Hero photos are art-directed: technician shot on desktop, truck shot on tablet and mobile. */
export const heroBreakpoint = '(min-width: 1100px)';
export const heroSizes = {
  // Desktop photo is cover-cropped to a 720 x 676 box, so it renders ~1014px wide.
  desktop: '1014px',
  wide: '(min-width: 768px) 1030px, 800px',
};

export async function getHeroImages() {
  const [desktop, wide] = await Promise.all([
    responsiveSource(hero.desktopPhoto, [1024, 1536], 70),
    responsiveSource(hero.widePhoto, [800, 1100, 1792], 70),
  ]);
  return { desktop, wide };
}
