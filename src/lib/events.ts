// Resolves the file names in src/data/events.ts to imported images, and fails
// the build when one is missing.
import type { EventPhoto } from '../data/events';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/events/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export interface ResolvedPhoto {
  src: ImageMetadata;
  alt: string;
}

export function eventImage(dir: string, file: string): ImageMetadata {
  const mod = files[`../assets/events/${dir}/${file}`];
  if (!mod) throw new Error(`events.ts: no image src/assets/events/${dir}/${file}`);
  return mod.default;
}

export function resolvePhotos(dir: string, photos: EventPhoto[]): ResolvedPhoto[] {
  return photos.map((p) => ({ src: eventImage(dir, p.file), alt: p.alt }));
}
