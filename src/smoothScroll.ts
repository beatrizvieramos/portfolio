/** Scroll suave com inércia (como a referência / Lenis), sem dependências. Só mouse/trackpad; respeita "reduzir movimento". */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const LERP = 0.065, WHEEL = 0.85;
  let target = scrollY, cur = scrollY, raf = 0;
  const max = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const jump = (y: number) => scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
  const innerScrollable = (el: Element | null) => {
    for (; el && el !== document.body; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
    }
    return false;
  };
  const tick = () => {
    if (Math.abs(scrollY - cur) > 40) { target = cur = scrollY; raf = 0; return; } // salto externo (âncora, troca de página)
    cur += (target - cur) * LERP;
    if (Math.abs(target - cur) < 0.4) { cur = target; jump(cur); raf = 0; return; }
    jump(cur);
    raf = requestAnimationFrame(tick);
  };
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented || innerScrollable(e.target as Element)) return;
    e.preventDefault();
    if (!raf) { target = cur = scrollY; }
    const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    target = Math.min(max(), Math.max(0, target + d * WHEEL));
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: false });
  addEventListener('scroll', () => { if (!raf) target = cur = scrollY; }, { passive: true });
}
