import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { site } from '../data/projects';
import { GradStar, asset, Arrow, Logo } from './ui';
import { LangSwitch } from './LangSwitch';
import { useI18n } from '../i18n';
import { useTheme } from '../theme';

const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Ícone do Instagram (traço, herda a cor do texto). */
function InstaIcon({ size = 22 }: { size?: number }) {
  return (
    <svg className="igico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Nav() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const [active, setActive] = useState('');
  const home = pathname === '/';
  const close = () => setOpen(false);
  const to = (id: string) => ({ pathname: '/', hash: `#${id}` });

  // item do menu ativo conforme a seção na tela (Home) ou a página atual
  useEffect(() => {
    if (!home) { setActive(pathname.startsWith('/sobre') ? 'sobre-page' : pathname.startsWith('/projetos') ? 'projetos' : ''); return; }
    const ids = ['projetos', 'servicos', 'ferramentas', 'sobre', 'experiencia', 'contato'];
    const onScroll = () => {
      const y = scrollY + innerHeight * 0.35;
      let cur = '';
      ids.forEach(id => { const el = document.getElementById(id); if (el && el.offsetTop <= y) cur = id; });
      setActive(cur);
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, [home, pathname, hash]);

  const cur = (k: string) => (active === k ? { 'aria-current': 'true' as const } : {});
  return (
    <header className={`nav${open ? ' open' : ''}`} id="top">
      <Link className="nav__logo" to="/" aria-label={t('nav.home')} onClick={close}><Logo /></Link>
      <nav className="nav__links" aria-label={t('nav.aria')}>
        <Link to="/projetos" onClick={close} {...cur('projetos')}>{t('nav.projects')}</Link>
        <Link to={to('servicos')} onClick={close} {...cur('servicos')}>{t('nav.services')}</Link>
        <Link to={to('ferramentas')} onClick={close} {...cur('ferramentas')}>{t('nav.tools')}</Link>
        <Link to="/sobre" onClick={close} {...cur('sobre-page')}>{t('nav.about')}</Link>
        <Link to={to('experiencia')} onClick={close} {...cur('experiencia')}>{t('nav.experience')}</Link>
        <Link to={to('contato')} onClick={close} {...cur('contato')}>{t('nav.contact')}</Link>
        <a className="nav__igrow" href={site.instagram} target="_blank" rel="noopener noreferrer" onClick={close}><InstaIcon size={20} /> Instagram</a>
        <div className="nav__lang"><span className="label">{t('lang.label')}</span><LangSwitch /></div>
      </nav>
      <div className="nav__end">
        <LangSwitch className="nav__langbar" />
        <a className="nav__ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram @biatriz.io" title="Instagram"><InstaIcon /></a>
        <Link className="btn btn--dark nav__cta" to={to('contato')} onClick={close}>{t('nav.cta')} <Arrow d="ne" /></Link>
        <button className="nav__burger" aria-label={open ? t('nav.close') : t('nav.open')} aria-expanded={open} onClick={() => setOpen(o => !o)}><span /><span /></button>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  const to = (id: string) => ({ pathname: '/', hash: `#${id}` });
  const letters = [...'beatriz vieira'];
  return (
    <footer className="footer" id="rodape">
      <i className="fstar spin" style={{ right: '-2%', top: '42%', width: 'min(420px,32vw)' }}><GradStar id="g1" /></i>
      <i className="fstar spin-r" style={{ left: '42%', top: '-6%', width: 120 }}><GradStar id="g2" /></i>
      <div className="footer__top">
        <Link className="footer__logo" to="/" aria-label="biatriz"><Logo cls="wm--foot" /></Link>
        <div className="footer__tools">
          <a className="footer__ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram @biatriz.io" title="Instagram"><InstaIcon /></a>
          <LangSwitch variant="dark" className="footer__lang" />
        </div>
      </div>
      <div className="fgrid">
        <div><span className="label">{t('foot.pages')}</span>
          <Link to="/">{t('foot.home')}</Link><Link to="/projetos">{t('nav.projects')}</Link><Link to={to('servicos')}>{t('nav.services')}</Link><Link to={to('ferramentas')}>{t('nav.tools')}</Link><Link to="/sobre">{t('nav.about')}</Link><Link to={to('experiencia')}>{t('nav.experience')}</Link><Link to={to('contato')}>{t('nav.contact')}</Link></div>
        <div><span className="label">{t('foot.social')}</span>
          <a href={site.instagram} target="_blank" rel="noopener">Instagram <Arrow d="ne" /></a><a href={site.behance} target="_blank" rel="noopener">Behance <Arrow d="ne" /></a><a href={site.linkedin} target="_blank" rel="noopener">LinkedIn <Arrow d="ne" /></a><a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp <Arrow d="ne" /></a></div>
        <div><span className="label">{t('foot.contact')}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a><a href={site.whatsapp} target="_blank" rel="noopener">{site.phone}</a><a href={asset('curriculo-beatriz.pdf')} download>{t('hero.cv')} <Arrow d="down" /></a></div>
        <div><span className="label">{t('foot.studio')}</span><p>{t('foot.based')}</p><p>{t('foot.remote')}</p></div>
      </div>
      <div className="fname" aria-label="beatriz vieira">
        {letters.map((ch, i) => (ch === ' ' ? <span className="sp" aria-hidden="true" key={i} /> : <span aria-hidden="true" key={i}>{ch}</span>))}
      </div>
      <div className="fbar"><span>{t('foot.copy')}</span><a href="#top" onClick={e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }}>{t('foot.top')} <Arrow d="up" /></a></div>
    </footer>
  );
}

/** Rola para o topo/âncora ao trocar de página, revela elementos ao rolar e move os títulos-fantasma. */
function PageEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - 70 : 0, behavior: 'instant' as ScrollBehavior });
    html.style.scrollBehavior = '';
  }, [pathname, hash]);

  useEffect(() => {
    const els = [...document.querySelectorAll('.reveal, .fall')];
    document.querySelectorAll('.fall').forEach((el, i) => (el as HTMLElement).style.setProperty('--d', `${(i % 3) * 0.45}s`));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
    }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const ghosts = [...document.querySelectorAll<HTMLElement>('.ghost')];
    if (!ghosts.length || reduce) return;
    if (matchMedia('(pointer: coarse)').matches) return;          // celular: sem parallax no scroll (menos trabalho por frame)
    let tick = false;
    const upd = () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; step(); }); };
    const step = () => ghosts.forEach(g => {
      const r = g.parentElement!.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2) / innerHeight - 0.5;
      g.style.transform = `translateX(calc(-50% + ${p * -120}px))`;
    });
    addEventListener('scroll', upd, { passive: true }); step();
    return () => removeEventListener('scroll', upd);
  }, [pathname]);

  return null;
}


const CURSOR_STAR = 'M16 2C16.9 10.4 21.6 15.1 30 16C21.6 16.9 16.9 21.6 16 30C15.1 21.6 10.4 16.9 2 16C10.4 15.1 15.1 10.4 16 2Z';

/** Cursor próprio: estrela da marca; cresce sobre links e botões. Só com mouse. */
function StarCursor() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const d = el.current;
    if (!d) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, on = false;
    const move = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; x = tx; y = ty; document.documentElement.classList.add('has-star'); d.style.opacity = '1'; }
      const t = e.target as Element | null;
      d.classList.toggle('big', !!t?.closest?.('a,button,[role="button"],.tab,.card,.nav__burger,summary,label,.ch'));
    };
    const leave = () => { d.style.opacity = '0'; };
    const enter = () => { if (on) d.style.opacity = '1'; };
    const tick = () => {
      x += (tx - x) * 0.45; y += (ty - y) * 0.45;
      d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
      document.documentElement.classList.remove('has-star');
    };
  }, []);
  return (
    <div ref={el} className="star-cursor" aria-hidden="true">
      <svg viewBox="0 0 32 32"><path d={CURSOR_STAR} fill="#F4A6C8" stroke="var(--cursor-stroke)" strokeWidth="2" strokeLinejoin="round" /></svg>
    </div>
  );
}

/** Ícone do botão de tema: sol (claro) e lua (escuro) com estrelinhas da marca; cruzam com giro suave. */
function ThemeIcon() {
  return (
    <svg className="themebtn__ico" viewBox="0 0 24 24" aria-hidden="true">
      <g className="themebtn__sun">
        <circle cx="12" cy="12" r="4.2" fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.6" />
        <g stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" />
        </g>
      </g>
      <g className="themebtn__moon">
        <path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M17.5 3.5c.25 1.6 1 2.35 2.6 2.6-1.6.25-2.35 1-2.6 2.6-.25-1.6-1-2.35-2.6-2.6 1.6-.25 2.35-1 2.6-2.6Z" fill="var(--green)" />
      </g>
    </svg>
  );
}

/** Botão de tema (claro/escuro): círculo de 44px, logo abaixo do botão de contato. */
function ThemeToggle({ hidden }: { hidden: boolean }) {
  const { t } = useI18n();
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button type="button" className="themebtn" aria-pressed={dark} aria-label={t('theme.aria')} title={t(dark ? 'theme.light' : 'theme.dark')} onClick={toggle} tabIndex={hidden ? -1 : 0}>
      <ThemeIcon />
    </button>
  );
}

/** Dock fixo no canto inferior direito: contato (estrela da marca → WhatsApp) em cima e tema embaixo. Some com o rodapé / botões do case. */
function Dock() {
  const { t, wa } = useI18n();
  const { pathname } = useLocation();
  const [hide, setHide] = useState(false);

  // some quando o rodapé ou os botões de navegação do case estão na tela (evita cobrir "Voltar ao topo" etc.)
  useEffect(() => {
    const targets = [...document.querySelectorAll('#rodape, .case-nav')];
    if (!targets.length) { setHide(false); return; }
    const seen = new Set<Element>();
    const io = new IntersectionObserver(es => {
      es.forEach(e => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setHide(seen.size > 0);
    });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className={`dock${hide ? ' is-hidden' : ''}`}>
      <a className="fab" href={wa} target="_blank" rel="noopener noreferrer" aria-label={t('fab.aria')} tabIndex={hide ? -1 : 0}>
        <svg className="fab__star" viewBox="0 0 32 32" aria-hidden="true"><path d={CURSOR_STAR} fill="#2344E8" /></svg>
        <span className="fab__label">{t('fab.label')}</span>
      </a>
      <ThemeToggle hidden={hide} />
    </div>
  );
}

export function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
      <PageEffects />
      <StarCursor />
      <Dock />
    </>
  );
}

