import { useEffect, useRef } from 'react';
import { Arrow, asset } from './ui';
import { Px, Hand } from './BrandBits';
import { useI18n, type Key } from '../i18n';
import '../herolens.css';

const TOOLS = ['figma-color', 'notion', 'claude', 'adobecreativecloud', 'vscode', 'github'];
const STAR = 'M12 0C12.8 7.2 16.8 11.2 24 12 16.8 12.8 12.8 16.8 12 24 11.2 16.8 7.2 12.8 0 12 7.2 11.2 11.2 7.2 12 0Z';

const Star = ({ cls }: { cls: string }) => <svg className={`hl__star ${cls}`} viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>;
const Letters = ({ text, row }: { text: string; row: number }) => <>{[...text].map((c, i) => <span className="hl__ch" data-r={row} key={i}><span className="hl__ci">{c}</span></span>)}</>;

/**
 * Hero "design ⇄ código": o nome reage ao cursor (peso, elevação, cor oficial) e uma lente
 * revela o mesmo hero em código. Mascotes e post-it com as animações da marca flutuam ao redor.
 * O hero anterior continua em Home.tsx (função Hero) como alternativa.
 */
export function HeroLens() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const code = $('.hl__code'), ring = $('.hl__ring'), pre = $('.hl__main'), bg = $('.hl__bg'), title = $('.hl__name');
    const c1 = $('#hl-c1'), c2 = $('#hl-c2'), nm = $('.hl__nm');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fls = [...root.querySelectorAll<HTMLElement>('.hl__fl')];
    const letters = [...root.querySelectorAll<HTMLElement>('.hl__ch')].map(o => ({
      o, i: o.firstElementChild as HTMLElement, ri: Number(o.dataset.r), e: 0, dir: Math.random() < .5 ? -1 : 1,
    }));

    // fundo de código (preenche a lente fora do nome)
    const snip = ['const portfolio = {', '  nome: "beatriz vieira ramos",', '  cargo: ["UI Designer", "Product Designer", "Webdesigner & Front-end"],', '  stack: ["Figma", "Notion", "Claude", "VS Code", "GitHub"],', '  local: "Aracaju, SE",', '};', '', 'function projetos() {', '  return pesquisa → layout → protótipo → código;', '}', '', '.btn:hover { background: var(--pink); }', '@media (max-width: 980px) { .hl__fl { display: none } }', ''];
    // cada linha é longa o bastante para cobrir a tela inteira (a lente mostra código também à direita)
    bg.textContent = Array.from({ length: 70 }, (_, i) => {
      let line = '', k = i;
      while (line.length < 320) { line += '  ' + snip[k % snip.length].padEnd(58); k += 3; }
      return line;
    }).join('\n');

    // o nome em código ocupa exatamente a largura/posição do título
    const align = () => {
      pre.style.transform = 'none';
      const row = letters.filter(l => l.ri === 0);
      const first = row[0].o.getBoundingClientRect(), last = row[row.length - 1].o.getBoundingClientRect();
      const rw = last.right - first.left;
      nm.style.width = rw + 'px';
      c1.style.fontSize = c2.style.fontSize = (rw / (row.length * 0.56)).toFixed(1) + 'px';
      const T = title.getBoundingClientRect(), a = c1.getBoundingClientRect(), b = c2.getBoundingClientRect();
      pre.style.transform = `translate(${first.left - a.left}px, ${(T.top + T.height / 2) - (a.top + b.bottom) / 2}px)`;
    };
    align();
    document.fonts?.ready.then(align);
    const ro = new ResizeObserver(align);
    ro.observe(root);

    let W = innerWidth;
    const BASE = () => Math.max(78, Math.min(150, W * .1));
    const m = { x: W / 2, y: 300, tx: W / 2, ty: 300 };
    const L = { x: W / 2, y: 300, r: 0, tr: 0 };
    let active = false, last = 0, down = false, visible = true, raf = 0;

    const onMove = (e: PointerEvent) => {
      m.tx = e.clientX; m.ty = e.clientY; active = true; last = performance.now();
      L.tr = down ? BASE() * 2.2 : ((e.target as Element).closest('.hl__sel') ? BASE() * 1.3 : BASE());
    };
    const onLeave = () => { active = false; };
    const onDown = () => { down = true; L.tr = BASE() * 2.2; };
    const onUp = () => { down = false; L.tr = BASE(); };
    const onResize = () => { W = innerWidth; };
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    addEventListener('pointerup', onUp);
    addEventListener('resize', onResize);

    const frame = (t: number) => {
      const h = root.getBoundingClientRect();
      if (!active || t - last > 3200) {                       // sem cursor: percurso automático sobre o nome
        const T = title.getBoundingClientRect();
        m.tx = T.left + T.width * (.5 + .42 * Math.sin(t / 1700));
        m.ty = T.top + T.height * (.5 + .3 * Math.sin(t / 2300));
        L.tr = BASE();
      }
      m.x += (m.tx - m.x) * .13; m.y += (m.ty - m.y) * .13;
      L.x += (m.tx - L.x) * .16; L.y += (m.ty - L.y) * .16; L.r += (L.tr - L.r) * .14;

      root.style.setProperty('--gx', (m.x - h.left) + 'px'); root.style.setProperty('--gy', (m.y - h.top) + 'px');
      code.style.setProperty('--x', (L.x - h.left) + 'px'); code.style.setProperty('--y', (L.y - h.top) + 'px'); code.style.setProperty('--r', Math.max(0, L.r) + 'px');
      ring.style.width = ring.style.height = (Math.max(0, L.r) * 2) + 'px';
      ring.style.transform = `translate(${L.x - h.left - L.r}px, ${L.y - h.top - L.r}px)`;
      ring.style.opacity = L.r > 12 ? '1' : '0';

      const reach = Math.max(180, W * .17);
      for (const l of letters) {
        const r = l.o.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - m.x, (r.top + r.height / 2 - m.y) * .75);
        const f = Math.max(0, 1 - d / reach), e = f * f * (3 - 2 * f);
        l.e += (e - l.e) * .18;
        l.i.style.fontWeight = String(Math.round(760 + 140 * l.e));
        l.i.style.transform = `translateY(${(-14 * l.e).toFixed(1)}px) rotate(${(l.dir * 5 * l.e).toFixed(2)}deg)`;
        l.i.classList.toggle('is-hot', l.e > .38);             // cor oficial do hover (blossom / tinta)
      }
      const px = (m.x - W / 2) / W, py = (m.y - h.top - h.height / 2) / h.height;
      for (const f of fls) { const k = Number(f.dataset.k) || 0; f.style.transform = `translate(${(px * k).toFixed(1)}px, ${(py * k).toFixed(1)}px)`; }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };
    if (!reduce) raf = requestAnimationFrame(frame);

    // só anima enquanto o hero está na tela
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    });
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      root.removeEventListener('pointermove', onMove); root.removeEventListener('pointerleave', onLeave); root.removeEventListener('pointerdown', onDown);
      removeEventListener('pointerup', onUp); removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="hl" ref={ref} aria-label={t('hero.aria')}>
      <h1 className="sr">{t('hero.h1')}</h1>
      <div className="hl__frame" aria-hidden="true">Hero / Desktop 1600</div>

      <span className="hl__status"><i aria-hidden="true" />{t('hero.status')}</span>
      <p className="hl__roles"><span>UI Designer</span><i aria-hidden="true">✦</i><span>Product Designer</span><i aria-hidden="true">✦</i><span>Webdesigner &amp; Front-end</span></p>

      <div className="hl__sel" aria-hidden="true">
        <i className="hl__h" /><i className="hl__h" /><i className="hl__h" /><i className="hl__h" />
        <div className="hl__name">
          <span className="hl__l1"><Letters text="beatriz" row={0} /></span>
          <span className="hl__l2"><Letters text="vieira" row={1} /></span>
        </div>
        <span className="hl__pill">Lexend · ExtraBold</span>
      </div>

      <div className="hl__actions">
        <a className="btn btn--dark" href="#projetos">{t('hero.projects')} <Arrow d="down" /></a>
        <a className="btn btn--outline" href={asset('curriculo-beatriz.pdf')} download>{t('hero.cv')}</a>
      </div>
      <div className="hl__tools" aria-hidden="true">
        <span className="label">{t('hero.daily')}</span>
        {TOOLS.map(n => <span className="hl__tool" key={n}><img src={asset(`img/tools/${n}.svg`)} alt="" /></span>)}
      </div>

      {/* mascotes e post-it flutuando ao redor, com as animações da marca */}
      <div className="hl__fl hl__fl--heart" data-k="-30" aria-hidden="true"><Px k="heart" style={{ left: 0, top: 0 }} delay={1} /></div>
      <div className="hl__fl hl__fl--hand" data-k="26" aria-hidden="true"><Hand style={{ right: 0, top: 0 }}>oi!</Hand></div>
      <div className="hl__fl hl__fl--ghost" data-k="34" aria-hidden="true"><Px k="ghost" style={{ right: 0, top: 0 }} delay={3} /></div>
      <div className="hl__fl hl__fl--slime" data-k="-22" aria-hidden="true"><Px k="slime" style={{ left: 0, top: 0 }} delay={2} /></div>
      <div className="hl__fl hl__fl--todo" data-k="-16" aria-hidden="true">
        <div className="hl__todo"><b>{t('hero.todo.title')}</b>{(['hero.todo.1', 'hero.todo.2', 'hero.todo.3', 'hero.todo.4'] as Key[]).map(k => <span key={k}>✓ {t(k)}</span>)}</div>
      </div>
      <div className="hl__fl hl__fl--s1" data-k="40" aria-hidden="true"><Star cls="hl__star--b" /></div>
      <div className="hl__fl hl__fl--s2" data-k="-36" aria-hidden="true"><Star cls="hl__star--l" /></div>
      <div className="hl__fl hl__fl--s3" data-k="24" aria-hidden="true"><Star cls="hl__star--b hl__star--sm" /></div>

      <div className="hl__hint" aria-hidden="true"><Star cls="hl__star--b hl__star--xs" />{t('hero.hint')}</div>

      {/* camada de código revelada pela lente */}
      <div className="hl__code" aria-hidden="true" data-nosnippet>
        <pre className="hl__bg" />
        <pre className="hl__main"><span className="ln">01</span><span className="c">{'<!-- hero · beatriz vieira ramos -->'}</span>{'\n'}
<span className="ln">02</span><span className="p">{'<'}</span><span className="tg">section</span> <span className="a">class</span><span className="p">=</span><span className="s">"hero"</span><span className="p">{'>'}</span>{'\n'}
<span className="ln">03</span>{'  '}<span className="p">{'<'}</span><span className="tg">p</span> <span className="a">class</span><span className="p">=</span><span className="s">"roles"</span><span className="p">{'>'}</span>UI Designer ✦ Product Designer ✦ Webdesigner &amp; Front-end<span className="p">{'</'}</span><span className="tg">p</span><span className="p">{'>'}</span>{'\n'}
<span className="ln">04</span>{'  '}<span className="p">{'<'}</span><span className="tg">h1</span> <span className="a">class</span><span className="p">=</span><span className="s">"hero-title"</span><span className="p">{'>'}</span>{'\n'}
<span className="ln">05</span>{'    '}<span className="hl__nm"><span className="hl__big" id="hl-c1">beatriz</span><span className="hl__big hl__big--b" id="hl-c2">vieira</span></span>{'\n'}
<span className="ln">07</span>{'  '}<span className="p">{'</'}</span><span className="tg">h1</span><span className="p">{'>'}</span>{'\n'}
<span className="ln">08</span>{'  '}<span className="p">{'<'}</span><span className="tg">a</span> <span className="a">class</span><span className="p">=</span><span className="s">"btn"</span> <span className="a">href</span><span className="p">=</span><span className="s">"#projetos"</span><span className="p">{'>'}</span>Ver projetos ↓<span className="p">{'</'}</span><span className="tg">a</span><span className="p">{'>'}</span>{'\n'}
<span className="ln">09</span><span className="p">{'</'}</span><span className="tg">section</span><span className="p">{'>'}</span>{'\n'}
<span className="ln">10</span>{'\n'}
<span className="ln">11</span><span className="c">/* tokens */</span>{'\n'}
<span className="ln">12</span><span className="k">:root</span> <span className="p">{'{'}</span> <span className="a">--ink</span><span className="p">:</span> <span className="s">#0E0A10</span><span className="p">;</span> <span className="a">--blue</span><span className="p">:</span> <span className="s">#2344E8</span><span className="p">;</span> <span className="a">--lilac</span><span className="p">:</span> <span className="s">#CDB8F0</span><span className="p">;</span> <span className="p">{'}'}</span>{'\n'}
<span className="ln">13</span><span className="k">.hero-title</span> <span className="p">{'{'}</span> <span className="a">font</span><span className="p">:</span> <span className="s">800 14.4vw "Lexend"</span><span className="p">;</span> <span className="a">letter-spacing</span><span className="p">:</span> <span className="s">-.065em</span><span className="p">;</span> <span className="p">{'}'}</span></pre>
      </div>
      <div className="hl__ring" aria-hidden="true"><span><Star cls="hl__star--w hl__star--xs" />&lt;/&gt; código</span></div>
    </section>
  );
}
