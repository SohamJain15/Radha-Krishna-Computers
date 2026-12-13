/**
 * Count-up for verified figures: <span data-count="15">15</span>.
 * Markup always holds the final value (correct without JS, for crawlers and reduced motion);
 * the animation only runs once the number scrolls into view.
 */
export function initCounters(root: ParentNode = document, reduced = false): () => void {
  const els = [...root.querySelectorAll<HTMLElement>('[data-count]')].filter((el) => /^\d+$/.test(el.dataset.count ?? ''));
  if (!els.length || reduced) return () => {};

  const frames = new Set<number>();
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) frames.add(requestAnimationFrame(tick));
    };
    el.textContent = '0';
    frames.add(requestAnimationFrame(tick));
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => io.observe(el));
  return () => {
    io.disconnect();
    frames.forEach(cancelAnimationFrame);
  };
}
