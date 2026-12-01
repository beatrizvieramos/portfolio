import { useEffect, useRef, useState, type ReactNode } from 'react';

const reduce = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Seção de contato com entrada por scroll (inspirada na referência):
 * ao rolar, o fundo escuro cresce de um ponto até preencher a tela toda; depois o conteúdo aparece
 * (título digitando, botões entrando em sequência). `children` recebe `on` (conteúdo visível).
 */
export function ContactStage({ children }: { children: (on: boolean) => ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduce()) { setOn(true); el.style.setProperty('--p', '1'); return; }
    let raf = 0, last = -1, state = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
      if (p !== last) { last = p; el.style.setProperty('--p', p.toFixed(4)); }
      const next = p > 0.5;
      if (next !== state) { state = next; setOn(next); }
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    // o círculo nasce na estrela do mouse: origem = posição do cursor (some a "bolinha" parada; raio começa em 0)
    const move = (e: MouseEvent) => { el.style.setProperty('--ox', e.clientX + 'px'); el.style.setProperty('--oy', e.clientY + 'px'); };
    update();
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    addEventListener('mousemove', move, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', req); removeEventListener('resize', req); removeEventListener('mousemove', move); };
  }, []);

  return (
    <section className="cta cx" id="contato" ref={root} data-on={on}>
      <div className="cx__stage">
        <div className="cx__bg" aria-hidden="true" />
        <div className="wrap cx__body">{children(on)}</div>
      </div>
    </section>
  );
}

/** Digita `text` (uma vez) quando `on` fica verdadeiro; `hi` é o trecho em destaque. */
export function TypeOn({ text, hi, on }: { text: string; hi?: string; on: boolean }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!on) { setN(0); done.current = false; return; } // saiu da seção: apaga e digita de novo na próxima entrada
    if (done.current) return;
    if (reduce()) { setN(text.length); done.current = true; return; }
    let i = 0, t = 0;
    const tick = () => { setN(++i); if (i < text.length) t = window.setTimeout(tick, 55); else done.current = true; };
    t = window.setTimeout(tick, 250);
    return () => clearTimeout(t);
  }, [on, text]);
  const s = text.slice(0, n), k = hi ? text.indexOf(hi) : -1;
  const body = k >= 0 && n > k ? <>{s.slice(0, k)}<span className="g">{s.slice(k)}</span></> : s;
  return <h2 className={`big${on && n < text.length ? ' type-cur' : ''}`} aria-label={text}>{body || ' '}</h2>;
}
