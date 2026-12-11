import { getImage } from 'astro:assets';

export interface ResponsiveSource {
  /** Value for `srcset` (url + width descriptors). */
  srcset: string;
  /** Fallback `src` (the middle size). */
  src: string;
  /** Intrinsic size of the fallback, for width/height attributes. */
  width: number;
  height: number;
}

/** Build a webp srcset from one imported image at several widths. */
export async function responsiveSource(
  src: ImageMetadata,
  widths: number[],
  quality = 72,
): Promise<ResponsiveSource> {
  const usable = widths.filter((w) => w <= src.width);
  const list = usable.length ? usable : [src.width];
  const images = await Promise.all(
    list.map((width) => getImage({ src, width, format: 'webp', quality })),
  );
  const mid = images[Math.min(1, images.length - 1)];
  return {
    srcset: images.map((img, i) => `${img.src} ${list[i]}w`).join(', '),
    src: mid.src,
    width: Number(mid.attributes.width),
    height: Number(mid.attributes.height),
  };
}
