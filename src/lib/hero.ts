import { hero } from '../data/home';
import { responsiveSource } from './images';

/** One hero photo (technician shot) is used at every breakpoint. */
export const heroSizes = '(min-width: 1100px) 1014px, 100vw';

export async function getHeroImages() {
  return responsiveSource(hero.desktopPhoto, [800, 1024, 1536], 70);
}
