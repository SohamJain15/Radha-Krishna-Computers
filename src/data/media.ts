/**
 * Central media map. Components reference media by key, never by path, so footage and
 * photographs can be swapped here without touching markup.
 *
 * Videos are produced from /assets by `npm run media` (scripts/process-media.mjs).
 */

export interface VideoAsset {
  webm: string;
  mp4: string;
  poster: string;
  posterJpg: string;
  width: number;
  height: number;
  /** Plain description used for captions / accessible names. */
  description: string;
}

const video = (id: string, width: number, height: number, description: string): VideoAsset => ({
  webm: `/media/video/${id}.webm`,
  mp4: `/media/video/${id}.mp4`,
  poster: `/media/video/${id}-poster.webp`,
  posterJpg: `/media/video/${id}-poster.jpg`,
  width,
  height,
  description,
});

export const videos = {
  heroShop: video(
    'hero-shop',
    478,
    850,
    'A walk through the Radhe Krishna store: the illuminated signboard, product shelves, service desks and workstations.',
  ),
  // Installation footage — client names, live camera feeds and burned-in captions removed (4:5 crops).
  cctvIndustrial: video('cctv-industrial', 540, 675, 'Dome and bullet cameras mounted along the roof columns of an industrial shed.'),
  cctvFactory: video('cctv-factory', 540, 676, 'IP cameras fixed to the steel girders of a factory.'),
  cctvOffice: video('cctv-office', 430, 538, 'A walk through a newly fitted office: cabins, workstations, cabling and ceiling cameras.'),
  cctvBuilding: video('cctv-building', 540, 676, 'Bullet cameras over shopfront shutters and a dome camera inside a lift.'),
  cctvResidence: video('cctv-residence', 400, 500, 'Wall-mounted cameras along the boundary of a private residence at night.'),
} as const;

export type VideoKey = keyof typeof videos;
