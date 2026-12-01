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
    const bg = el.querySelector<HTMLElement>('.cx__bg')!;
    let raf = 0, state = false, mx = -1, my = -1, target = 0, cur = 0, prev = 0;
    // a estrela da marca (4 pontas, lados côncavos) cresce a partir do cursor até cobrir a faixa inteira
    const star = (cx: number, cy: number, R: number) => {
      const pts: string[] = [];
      for (let i = 0; i < 72; i++) {
        const t = (i / 72) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t);
        pts.push((cx + R * Math.sign(c) * Math.abs(c) ** 2.4).toFixed(1) + 'px ' + (cy + R * Math.sign(sn) * Math.abs(sn) ** 2.4).toFixed(1) + 'px');
      }
      return 'polygon(' + pts.join(',') + ')';
    };
    // desenha o quadro atual a partir do progresso suavizado `cur`
    const render = () => {
      const g = Math.min(1, cur / 0.42);
      if (g <= 0.0005) bg.style.clipPath = 'circle(0px at 50% 50%)';
      else if (g >= 0.9995) bg.style.clipPath = 'none';
      else {
        const b = bg.getBoundingClientRect();
        const x = (mx < 0 ? innerWidth / 2 : mx) - b.left;
        const vt = Math.max(b.top, 0), inside = my >= vt + 24 && my <= innerHeight - 24; // cursor fora da faixa visível → meio dela
        const y = (inside ? my : vt + (innerHeight - vt) / 2) - b.top;
        const e = g * g * (3 - 2 * g) * 0.35 + g * 0.65; // leve suavização de início/fim
        bg.style.clipPath = star(x, y, e * Math.hypot(innerWidth, innerHeight) * 1.8);
      }
      el.style.setProperty('--p', cur.toFixed(4));
      const next = cur > 0.5;
      if (next !== state) { state = next; setOn(next); }
    };
    // inércia: o progresso persegue o alvo do scroll (independe do ritmo da roda do mouse e do FPS)
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(64, now - (prev || now)); prev = now;
      cur += (target - cur) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - cur) < 0.0004) cur = target;
      render();
      if (cur !== target || mx >= 0 && cur > 0 && cur < 0.42) raf = requestAnimationFrame(tick); else prev = 0;
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const update = () => {
      const r = el.getBoundingClientRect();
      if (!matchMedia('(min-width:1025px)').matches) { // tablet/mobile: seção fixa; só o texto digita ao entrar na tela
        bg.style.clipPath = 'none';
        const vis = r.top < innerHeight * 0.85 && r.bottom > 0;
        if (vis !== state) { state = vis; setOn(vis); }
        return;
      }
      const run = r.height - innerHeight, lead = innerHeight * 0.75; // começa quando o topo da seção está a 75% da tela
      target = Math.min(1, Math.max(0, (lead - r.top) / (run + lead)));
      req();
    };
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; if (cur > 0 && cur < 0.42) req(); };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    addEventListener('mousemove', move, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', update); removeEventListener('resize', update); removeEventListener('mousemove', move); };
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
