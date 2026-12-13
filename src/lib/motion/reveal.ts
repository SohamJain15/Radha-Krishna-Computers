/**
 * Scroll reveals without a library: one IntersectionObserver adds `.is-in` once per element.
 * Styles live in src/styles/motion.css. Works identically on mobile; costs ~1 KB.
 */
export function initReveals(root: ParentNode = document): () => void {
  const els = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (!els.length) return () => {};

  // Index children of stagger groups so CSS can offset their delays.
  els
    .filter((el) => el.dataset.reveal === 'stagger')
    .forEach((el) => [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--si', String(i))));

  const pending = new Set(els);
  const reveal = (el: Element) => {
    if (!pending.delete(el as HTMLElement)) return;
    el.classList.add('is-in');
    io.unobserve(el);
    el.dispatchEvent(new CustomEvent('reveal', { bubbles: false }));
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  els.forEach((el) => io.observe(el));

  // A jump (anchor link, Home/End, restored scroll position) can carry an element from below the
  // fold to above it without it ever intersecting; reveal anything that is now above the viewport.
  let tick: ReturnType<typeof setTimeout> | 0 = 0;
  const sweep = () => {
    tick = 0;
    for (const el of pending) if (el.getBoundingClientRect().bottom < 0) reveal(el);
    if (!pending.size) window.removeEventListener('scroll', onScroll);
  };
  const onScroll = () => {
    if (!tick) tick = setTimeout(sweep, 120);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  return () => {
    io.disconnect();
    window.removeEventListener('scroll', onScroll);
    if (tick) clearTimeout(tick);
  };
}
