import type { ImageAsset } from '@/types/content';
import { projectImageSizes } from './projectImageSizes';

const projectImageUrls = import.meta.glob<string>('../assets/images/portfolio/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const imageUrls: Record<string, string> = {};

for (const [path, url] of Object.entries(projectImageUrls)) {
  const match = /portfolio\/([^/]+)\/([^/]+)\.webp$/.exec(path);

  if (match?.[1] && match[2]) {
    imageUrls[`${match[1]}/${match[2]}`] = url;
  }
}

/**
 * Resolves a numbered artwork file from a project folder and pairs it with its
 * smaller 800w export. Dimensions come from the generated size manifest so the
 * card, gallery, and lightbox can reserve the right space before the image loads.
 */
export function projectImage(project: string, name: string): ImageAsset {
  const src = imageUrls[`${project}/${name}`];

  if (!src) {
    throw new Error(`Missing project image: ${project}/${name}`);
  }

  const src800 = imageUrls[`${project}/${name}-800`];
  const dimensions = projectImageSizes[`${project}/${name}`];
  const [width, height] = dimensions?.full ?? [1400, 990];
  const smallWidth = dimensions?.small[0];

  const srcSet = [`${src} ${width}w`];

  if (src800 && smallWidth && smallWidth < width) {
    srcSet.unshift(`${src800} ${smallWidth}w`);
  }

  return {
    src,
    srcSet: srcSet.join(', '),
    width,
    height,
  };
}
