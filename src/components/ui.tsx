import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Project } from '../data/projects';
import { useI18n } from '../i18n';

export type Vars = CSSProperties & { [k: `--${string}`]: string | number };

const COLORS: Record<string, string> = { pink: 'var(--pink)', green: 'var(--green)', ink: 'var(--ink)', paper: 'var(--paper)' };
const STAR_PATH = 'M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z';

export const asset = (p: string) => `/assets/${p}`;

export function Spark({ c, s = 28, cls = '', style }: { c: string; s?: number; cls?: string; style?: Vars }) {
  const st: Vars = { '--s': `${s}px`, ...style };
  return (
    <i className={`spark ${cls}`} style={st}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR_PATH} style={{ fill: COLORS[c] || c }} /></svg>
    </i>
  );
}

export function GradStar({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#CDB8F0" /><stop offset="1" stopColor="#2344E8" /></linearGradient></defs>
      <path d={STAR_PATH} fill={`url(#${id})`} />
    </svg>
  );
}

export const SecTitle = ({ ghost, title }: { ghost: string; title: ReactNode }) => (
  <div className="sec-title"><span className="ghost" aria-hidden="true">{ghost}</span><h2 className="h2"><span>/</span>{title}</h2></div>
);

export const SecHead = ({ label }: { label: ReactNode }) => (
  <div className="sec-head"><div className="h3"><span>/</span>{label}</div></div>
);

export function Scene({ p }: { p: Project }) {
  const win = (cls: string, f: string) => <span className={`win ${cls}`}><img src={asset(`img/mock/${f}.jpg`)} alt="" loading="lazy" /></span>;
  const st: Vars = { '--bg': p.bg };
  return (
    <div className={`scene${p.dark ? ' scene--dark' : ''}`} style={st}>
      <div className="scene__inner">{p.scene.b ? <>{win('win--a', p.scene.a)}{win('win--b', p.scene.b)}</> : win('win--solo', p.scene.a)}</div>
    </div>
  );
}

export function Band({ rev }: { rev?: boolean }) {
  const { t } = useI18n();
  const WORDS = ['Product Design', 'Front-end', 'Webdesigner', 'Design Systems', t('band.ai')];
  return (
    <div className={`band${rev ? ' band--rev' : ''}`} aria-hidden="true">
      <div className="band__track">
        {[0, 1, 2, 3].map(i => WORDS.map(t => <span key={`${i}${t}`} style={{ display: 'contents' }}><span>{t}</span><Spark c="pink" s={28} /></span>))}
      </div>
    </div>
  );
}

export const Ext = (p: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a target="_blank" rel="noopener" {...p} />;

const ARROWS = {
  ne: 'M1.6 8.4 8.4 1.6M3.2 1.6H8.4V6.8',
  right: 'M1 5H9M5.6 1.6 9 5 5.6 8.4',
  left: 'M9 5H1M4.4 1.6 1 5 4.4 8.4',
  down: 'M5 1V9M1.6 5.6 5 9 8.4 5.6',
  up: 'M5 9V1M1.6 4.4 5 1 8.4 4.4',
} as const;

/** Seta em SVG (mesmo desenho fino do layout), no tamanho do texto. */
export function Arrow({ d = 'ne' }: { d?: keyof typeof ARROWS }) {
  return (
    <svg className="arrow" viewBox="0 0 10 10" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><path d={ARROWS[d]} /></svg>
  );
}

/** Logo "biatriz": Lexend Bold minúsculo; as duas estrelinhas da marca ficam no lugar do ponto dos dois "i". */
export function Logo({ cls = '' }: { cls?: string }) {
  const i = (c: string) => <span className={`wm__i ${c}`}>ı<svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR_PATH} /></svg></span>;
  return <span className={`wm ${cls}`} aria-hidden="true"><span className="wm__t">b{i('wm__i--a')}atr{i('wm__i--b')}z</span></span>;
}

export type DollPose = 'center' | 'left' | 'right' | 'down';
export const DOLL_POSES: { id: DollPose; label: string }[] = [
  { id: 'center', label: 'neutra' }, { id: 'right', label: 'feliz' }, { id: 'left', label: 'piscadinha' }, { id: 'down', label: 'olhos fechados' },
];

/** Boneca animada: segue o mouse (inclinação + troca de expressão), respira, pisca sozinha.
 *  Mesmo modelo da boneca anterior (posição do mouse escolhe o quadro), agora com as 4 expressões da nova marca. */
export function Doll({ track = 'self', fixed }: { track?: 'self' | 'parent'; fixed?: DollPose }) {
  const box = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<DollPose>(fixed ?? 'center');
  const [blink, setBlink] = useState(false);
  const [smile, setSmile] = useState(false);
  const tgt = useRef({ x: 0, y: 0 }), cur = useRef({ x: 0, y: 0 });
  const poseRef = useRef<DollPose>(pose);
  poseRef.current = pose;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = track === 'parent' ? (el.closest('section') ?? el) : el;
    const move = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const dy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      tgt.current = { x: dx, y: dy };
      if (!fixed) setPose(dy > 0.45 ? 'down' : dx < -0.3 ? 'left' : dx > 0.3 ? 'right' : 'center');
    };
    const leave = () => { tgt.current = { x: 0, y: 0 }; if (!fixed) setPose('center'); };
    host.addEventListener('mousemove', move as EventListener);
    host.addEventListener('mouseleave', leave);
    let raf = 0, t = 0;
    const tick = () => {
      cur.current.x += (tgt.current.x - cur.current.x) * 0.12;
      cur.current.y += (tgt.current.y - cur.current.y) * 0.12;
      el.style.setProperty('--dx', cur.current.x.toFixed(3));
      el.style.setProperty('--dy', cur.current.y.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    const loop = () => {
      t = window.setTimeout(() => { if (fixed || poseRef.current === 'center') { if (Math.random() < 0.55) { setBlink(true); window.setTimeout(() => setBlink(false), 150); } else { setSmile(true); window.setTimeout(() => setSmile(false), 1700); } } loop(); }, 2200 + Math.random() * 2200);
    };
    if (!reduce) { raf = requestAnimationFrame(tick); loop(); }
    return () => { cancelAnimationFrame(raf); clearTimeout(t); host.removeEventListener('mousemove', move as EventListener); host.removeEventListener('mouseleave', leave); };
  }, [track, fixed]);

  const base: DollPose = fixed ?? pose;
  const show: DollPose = base === 'center' ? (blink ? 'down' : smile ? 'right' : base) : base;
  return (
    <div ref={box} className="doll" aria-hidden="true">
      <div className="doll__in">
        {DOLL_POSES.map(p => <img key={p.id} src={asset(`img/doll/${p.id}.png`)} className={show === p.id ? 'on' : ''} alt="" draggable={false} />)}
      </div>
    </div>
  );
}

const TURN_FRAMES = 51, TURN_CENTER = 19;
/** Boneca em vídeo (Magnific): a posição horizontal do mouse escolhe o quadro, da esquerda para a direita.
 *  Mesmo modelo da boneca anterior (sequência de quadros). Sem mouse/pointer fino ou com reduced-motion, fica de frente. */
export function DollTurn() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [ok, setOk] = useState(true);
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const host = c.closest('section') ?? c;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const imgs: HTMLImageElement[] = [];
    let last = -1, raf = 0, dead = false, bgSet = false, loaded = 0;
    const tgt = { v: TURN_CENTER }, cur = { v: TURN_CENTER };
    const draw = (i: number) => {
      const im = imgs[i];
      if (!ctx || !im || !im.complete || !im.naturalWidth) return;
      ctx.drawImage(im, 0, 0, c.width, c.height); last = i;
      if (!bgSet) { const d = ctx.getImageData(4, 4, 1, 1).data; (c.parentElement as HTMLElement).style.background = `rgb(${d[0]},${d[1]},${d[2]})`; bgSet = true; }
    };
    for (let i = 0; i < TURN_FRAMES; i++) {
      const im = new Image();
      im.onload = () => { loaded++; if (i === TURN_CENTER && last < 0) draw(i); };
      im.onerror = () => { if (!dead && i === 0) setOk(false); };
      im.src = asset(`img/doll-turn/f${String(i).padStart(3, '0')}.jpg`);
      imgs.push(im);
    }
    const move = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      const x = 1 - Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); // espelhado: mouse à direita → ela olha para a direita
      tgt.v = x < 0.5 ? (x / 0.5) * TURN_CENTER : TURN_CENTER + ((x - 0.5) / 0.5) * (TURN_FRAMES - 1 - TURN_CENTER);
    };
    const leave = () => { tgt.v = TURN_CENTER; };
    if (!reduce) { host.addEventListener('mousemove', move as EventListener); host.addEventListener('mouseleave', leave); }
    const tick = () => {
      cur.v += (tgt.v - cur.v) * 0.2;
      const i = Math.round(cur.v);
      if (i !== last) draw(i);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { dead = true; cancelAnimationFrame(raf); host.removeEventListener('mousemove', move as EventListener); host.removeEventListener('mouseleave', leave); };
  }, []);
  if (!ok) return <Doll track="parent" />;
  return <canvas ref={cv} className="doll-turn" width={560} height={746} aria-hidden="true" />;
}
