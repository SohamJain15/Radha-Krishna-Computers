/**
 * Media pipeline: turns the raw client footage in /assets into web-ready files.
 *
 *   npm run media            → process every job below
 *   npm run media -- cctv    → only jobs whose id starts with "cctv"
 *
 * Raw files in /assets are never modified.
 *  - Videos → /public/media/video: muted, trimmed, optionally cropped, H.264 (+ VP9 WebM),
 *    "faststart" so playback begins before the download ends, plus WebP/JPEG posters.
 *  - Stills → /src/assets/{shop,installations}: high-quality JPEG frames; Astro then makes responsive AVIF/WebP.
 *
 * What is cut, and why (see docs/STAGE-1-INVENTORY-AND-PLAN.md §6):
 *  - client-name title cards and phone/address end cards (client permission pending),
 *  - shots of live multi-camera monitor walls (would expose a customer's security layout),
 *  - burned-in headers/captions, removed by cropping to 4:5.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const VIDEO_OUT = join(ROOT, 'public', 'media', 'video');
const ASSETS_OUT = join(ROOT, 'src', 'assets');

/**
 * kbps caps the bitrate (handheld, noisy footage makes pure CRF balloon).
 * crop is an ffmpeg crop expression "w:h:x:y" in source pixels.
 * @type {{id:string, src:string, start:number, end:number, poster:number, kbps:number, fps?:number, crop?:string, width?:number}[]}
 */
const videos = [
  // Shop B-roll: drop the last ~6 s (burned-in address caption).
  { id: 'hero-shop', src: 'Videos/shop-broll.mp4', start: 0, end: 35.5, poster: 0.6, kbps: 560, fps: 24 },

  // Industrial shed, 64-camera site (576×1024). Footage only: 5–21 s.
  { id: 'cctv-industrial', src: 'Videos/CCTV/Video-6764.mp4', start: 5, end: 21, poster: 3, kbps: 420, fps: 24, crop: '576:720:0:90', width: 540 },
  // Factory, IP cameras on girders (720×1280): 5–14 s.
  { id: 'cctv-factory', src: 'Videos/CCTV/Video-16476.mp4', start: 5.2, end: 14, poster: 3, kbps: 420, fps: 24, crop: '704:880:8:90', width: 540 },
  // Office fit-out walkthrough + dome cameras (720×1280): 5–13 s.
  { id: 'cctv-office', src: 'Videos/CCTV/Video-4843.mp4', start: 5.2, end: 13.5, poster: 2, kbps: 420, fps: 24, crop: '430:538:145:200', width: 430 },
  // Residential building: shopfront bullets + lift domes (720×1280): 23.3–29.6 s (starts after the monitor-wall shot).
  { id: 'cctv-building', src: 'Videos/CCTV/Video-82925.mp4', start: 23.3, end: 29.6, poster: 4.5, kbps: 420, fps: 24, crop: '640:800:40:100', width: 540 },
  // Private residence at night (1020×574 landscape) — right-of-centre 4:5 crop avoids both text overlays: 17.4–20.3 s.
  { id: 'cctv-residence', src: 'Videos/CCTV/Video-88538.mp4', start: 17.4, end: 20.3, poster: 1, kbps: 420, fps: 24, crop: '400:500:420:28', width: 400 },
];

/** id is the output path under src/assets (= the image key used by <MediaSlot>). @type {{id:string, src:string, t:number, crop?:string}[]} */
const stills = [
  { id: 'shop/shelves', src: 'Videos/shop-broll.mp4', t: 6.5 },
  { id: 'shop/cabinets', src: 'Videos/shop-broll.mp4', t: 12.5 },
  { id: 'shop/service-counter', src: 'Videos/shop-broll.mp4', t: 22.5 },
  { id: 'shop/technician', src: 'Videos/shop-broll.mp4', t: 23.5 },
  { id: 'shop/consultation', src: 'Videos/shop-broll.mp4', t: 26.5 },
  { id: 'shop/cabin', src: 'Videos/shop-broll.mp4', t: 28.5 },
  { id: 'shop/storefront', src: 'Videos/shop-broll.mp4', t: 31.5 },
  { id: 'installations/lift-dome', src: 'Videos/CCTV/Video-82925.mp4', t: 28.2, crop: '640:800:40:100' },
  { id: 'installations/network-rack', src: 'Videos/CCTV/Video-16476.mp4', t: 29.4, crop: '704:880:8:90' },
];

function run(args) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${args.join(' ')}`);
}

const kb = (f) => `${Math.round(statSync(f).size / 1024)} KB`;
const filter = process.argv[2];
const wanted = (id) => !filter || id.startsWith(filter);

mkdirSync(VIDEO_OUT, { recursive: true });
for (const job of videos.filter((j) => wanted(j.id))) {
  const src = join(ROOT, 'assets', job.src);
  const trim = ['-ss', String(job.start), '-to', String(job.end)];
  const vf = [job.crop && `crop=${job.crop}`, job.width && `scale=${job.width}:-2:flags=lanczos`].filter(Boolean).join(',');
  const vfArgs = vf ? ['-vf', vf] : [];
  const fps = job.fps ? ['-r', String(job.fps)] : [];
  const rate = (k) => ['-b:v', `${k}k`, '-maxrate', `${Math.round(k * 1.5)}k`, '-bufsize', `${k * 2}k`];
  const base = join(VIDEO_OUT, job.id);

  run([...trim, '-i', src, '-an', ...vfArgs, ...fps, '-c:v', 'libx264', '-preset', 'slow', ...rate(job.kbps),
    '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${base}.mp4`]);
  run([...trim, '-i', src, '-an', ...vfArgs, ...fps, '-c:v', 'libvpx-vp9', ...rate(Math.round(job.kbps * 0.8)),
    '-row-mt', '1', '-deadline', 'good', '-cpu-used', '3', `${base}.webm`]);
  const posterAt = ['-ss', String(job.start + job.poster), '-i', src, '-frames:v', '1', ...vfArgs];
  run([...posterAt, '-c:v', 'libwebp', '-quality', '78', `${base}-poster.webp`]);
  run([...posterAt, '-q:v', '4', `${base}-poster.jpg`]);

  console.log(`${job.id}: mp4 ${kb(`${base}.mp4`)} · webm ${kb(`${base}.webm`)} · poster ${kb(`${base}-poster.webp`)}`);
}

for (const s of stills.filter((j) => wanted('still') || wanted(j.id))) {
  const out = join(ASSETS_OUT, `${s.id}.jpg`);
  mkdirSync(dirname(out), { recursive: true });
  const crop = s.crop ? ['-vf', `crop=${s.crop}`] : [];
  run(['-ss', String(s.t), '-i', join(ROOT, 'assets', s.src), '-frames:v', '1', ...crop, '-q:v', '2', out]);
  console.log(`still ${s.id}: ${kb(out)}`);
}
