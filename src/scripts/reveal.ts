/**
 * Scroll reveal. Mark an element `data-reveal` to fade it up once as it nears the
 * viewport, or a container `data-reveal-stagger` to fade its children up in sequence.
 * Styles live in global.css and only apply when <html> has the `js` class, so content
 * stays visible without JavaScript.
 */
export function initReveal() {
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-stagger]'));
  if (!targets.length) return;

  // Index children for the stagger delay (capped in CSS so long lists never feel slow).
  for (const el of targets) {
    if (el.hasAttribute('data-reveal-stagger')) {
      Array.from(el.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
    }
  }

  const show = (el: Element) => el.classList.add('is-in');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(show);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  targets.forEach((el) => io.observe(el));
}
