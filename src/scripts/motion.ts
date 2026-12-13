/**
 * Site-wide motion boot, loaded once from the base layout.
 * Re-runs on every Astro page load (initial + view transitions) and tears down before swaps.
 */
import { initReveals } from '@/lib/motion/reveal';
import { initCounters } from '@/lib/motion/count';

declare global {
  interface Window {
    __rkMotionReady?: boolean;
  }
}
window.__rkMotionReady = true;

document.addEventListener('astro:page-load', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stopReveals = initReveals();
  const stopCounters = initCounters(document, reduced);
  document.addEventListener(
    'astro:before-swap',
    () => {
      stopReveals();
      stopCounters();
    },
    { once: true },
  );
});

// Scroll-linked effects (parallax, progress lines, the hero's recede) are native CSS
// scroll-driven animations: see src/styles/motion.css. No JavaScript runs on scroll for them.
