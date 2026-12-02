import { AditiMemoryPhoto } from './types';

export const ADITI_MEMORY_PHOTOS: AditiMemoryPhoto[] = [
  {
    id: 1,
    baseName: 'aditi-01',
    fileSrc: '/images/aditi/04552fcdfab405e868db1cc1a884e6b2.webp',
    focalY: 0.72,
    title: 'Quiet Elegance',
    subtitle: 'Memory 01',
    caption: 'Even a simple quiet evening becomes unforgettable when you are sitting right there.',
  },
  {
    id: 2,
    baseName: 'aditi-02',
    fileSrc: '/images/aditi/IMG-20261128-WA0018.jpg',
    focalY: 0.72,
    title: 'Pure Radiance',
    subtitle: 'Memory 02',
    caption: 'Golden sunlight, effortless poise, and that signature charm you carry everywhere.',
  },
  {
    id: 3,
    baseName: 'aditi-03',
    fileSrc: '/images/aditi/IMG-20261128-WA0162.jpg',
    focalY: 0.72,
    title: 'Incomparable Grace',
    subtitle: 'Memory 03',
    caption: 'Some glances make time slow down without saying a single word.',
  },
  {
    id: 4,
    baseName: 'aditi-04',
    fileSrc: '/images/aditi/IMG20261026152534.jpg',
    focalY: 0.55,
    title: 'Serenity in Sunlight',
    subtitle: 'Memory 04',
    caption: 'Peaceful skies, soft smiles, and a presence that makes every place feel special.',
  },
  {
    id: 5,
    baseName: 'aditi-05',
    fileSrc: '/images/aditi/IMG_20261019_213253_353.webp',
    focalY: 0.52,
    title: 'Starlight & Celebration',
    subtitle: 'Memory 05',
    caption: 'Under glowing lights, your happiness shines brighter than everything around you.',
  },
  {
    id: 6,
    baseName: 'aditi-06',
    fileSrc: '/images/aditi/WhatsApp%20Image%202026-12-01%20at%2012.45.19%20PM.jpeg',
    focalY: 0.68,
    title: 'Unfiltered Magic',
    subtitle: 'Memory 06',
    caption: 'Bright colors, natural warmth, and memories I never want to fade.',
  },
];

const SUPPORTED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
const resolvedCache = new Map<string, string | null>();

function checkImageLoads(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0 && img.naturalHeight > 0 ? url : null);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/**
 * Resolves explicit personal photo path first, then falls back cleanly across
 * `/images/aditi` and `/assets/images/aditi` without ever showing AI-generated faces.
 */
export async function resolveAditiPhotoUrl(photo: AditiMemoryPhoto): Promise<string | null> {
  const cacheKey = `${photo.baseName}:${photo.fileSrc ?? ''}`;
  if (resolvedCache.has(cacheKey)) {
    return resolvedCache.get(cacheKey) ?? null;
  }

  if (photo.fileSrc) {
    const directMatch = await checkImageLoads(photo.fileSrc);
    if (directMatch) {
      resolvedCache.set(cacheKey, directMatch);
      return directMatch;
    }
  }

  const candidateUrls: string[] = [];
  for (const folder of ['/images/aditi', '/assets/images/aditi', '/images']) {
    for (const ext of SUPPORTED_EXTENSIONS) {
      candidateUrls.push(`${folder}/${photo.baseName}.${ext}`);
    }
  }

  const results = await Promise.all(candidateUrls.map(checkImageLoads));
  const match = results.find((url): url is string => url !== null) ?? null;
  resolvedCache.set(cacheKey, match);
  return match;
}
