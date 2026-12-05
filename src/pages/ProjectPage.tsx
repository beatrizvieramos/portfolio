import { Link, useParams } from 'react-router-dom';
import { projects, site } from '../data/projects';
import { ContactStage, TypeOn } from '../components/ContactStage';
import { hasPage } from '../components/ProjectCard';
import { useI18n, useProjectText } from '../i18n';
import { Scene, SecTitle, asset, Arrow } from '../components/ui';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NotFound from './NotFound';

const navList = projects.filter(p => hasPage(p) || p.live);
const Dots = () => <><i style={{ background: '#FF5F57' }} /><i style={{ background: '#FEBC2E' }} /><i style={{ background: '#28C840' }} /></>;
const ChipsBlock = ({ label, arr }: { label: string; arr?: string[] }) => arr && arr.length ? <div className="grp"><span className="label">{label}</span><div className="chips">{arr.map(x => <span className="chip" key={x}>{x}</span>)}</div></div> : null;

export default function ProjectPage() {
  const { slug } = useParams();
  const { t } = useI18n();
  const p = projects.find(x => x.slug === slug && hasPage(x));
  const txt = useProjectText(p);
  useDocumentTitle(p ? `${p.title} | Beatriz Vieira Ramos` : t('case.notFound'), txt.lead);
  if (!p || !p.case) return <NotFound />;
  const c = p.case;
  const img = (f: string) => asset(`img/cases/${p.slug}/${f}.jpg`);
  const next = navList[(navList.indexOf(p) + 1) % navList.length];
  const platforms = [c.desktop && c.desktop.length ? 'Desktop' : '', c.mobile && c.mobile.length ? 'Mobile' : ''].filter(Boolean).join(' + ') || txt.cat;

  const rows: [string, string][] = [[t('case.category'), txt.cat], [t('case.platforms'), platforms], ...(c.tools && c.tools.length ? [[t('case.tools'), c.tools.join(', ')] as [string, string]] : []), [t('case.services'), txt.tags.join(' · ')]];

  return (
    <main>
      <header className="case-hero"><span className="label">{t('case.project')} · {txt.cat}</span><h1 className="h1">{p.title}</h1></header>
      <section className="case-scene">
        {c.video
          ? <div className="case-video"><video src={asset(c.video.src)} poster={asset(c.video.poster)} autoPlay muted loop playsInline preload="metadata" aria-label={t('case.videoAria', { title: p.title })} /></div>
          : <Scene p={p} />}
      </section>
      <section className="wrap case-sheet" aria-label={t('case.sheet')}>
        <SecTitle ghost={t('case.sheet').split(' ')[0].toUpperCase()} title={t('case.sheet')} />
        <div>{rows.map((r, i) => <div className="svc case-row" key={r[0]}><span className="svc__n label">{String(i + 1).padStart(2, '0')}</span><span className="svc__name h3">{r[0]}</span><span className="svc__d">{r[1]}</span></div>)}</div>
        {(c.site || c.behance) && <div className="case-links">
          {c.behance && <a className="btn btn--dark case-behance" href={c.behance} target="_blank" rel="noopener">{t('case.behance')} <Arrow d="ne" /></a>}
          {c.site && <a className="btn btn--pink case-site" href={c.site} target="_blank" rel="noopener">{t('case.site')} <Arrow d="ne" /></a>}
        </div>}
      </section>
      <section className="wrap case-ov" id="visao-geral">
        <SecTitle ghost={t('case.overview').toUpperCase()} title={t('case.overview')} />
        <div className="case-overview"><div className="body"><p className="h4">{txt.lead}</p>{(txt.paras || []).map(x => <p key={x}>{x}</p>)}<ChipsBlock label={t('case.role')} arr={txt.role} /></div></div>
      </section>
      <section className="shots" id="telas"><SecTitle ghost={t('case.screens').toUpperCase()} title={t('case.screens')} />
        {(c.desktop || []).map((g, gi) => (
          <figure className="reveal" key={g.cap}><figcaption className="label">{txt.caps[gi] || g.cap}</figcaption>
            {g.split
              ? <div className="browser-stack">{g.files.map(f => <div className="browser" key={f}><div className="browser__bar"><Dots /></div><img key={f} src={img(f)} alt={t('case.imgAlt', { title: p.title, cap: txt.caps[gi] || g.cap })} loading="lazy" /></div>)}</div>
              : <div className="browser"><div className="browser__bar"><Dots /></div>{g.files.map(f => <img key={f} src={img(f)} alt={t('case.imgAlt', { title: p.title, cap: txt.caps[gi] || g.cap })} loading="lazy" />)}</div>}</figure>
        ))}
        {c.mobile && c.mobile.length > 0 && (
          <figure className="reveal" id="mobile"><figcaption className="label">{txt.mobileCap || t('case.mobile')}</figcaption>
            <div className="phones">{c.mobile.map(f => <div className="phone" key={f}><img src={img(f)} alt={t('case.imgAltMobile', { title: p.title })} loading="lazy" /></div>)}</div></figure>
        )}
      </section>
      <section className="wrap case-next">
        <Link className="btn btn--outline" to="/projetos"><Arrow d="left" /> {t('case.back')}</Link>
        {next.live
          ? <a className="svc case-next__row" href={next.live} target="_blank" rel="noopener"><span className="svc__n label">{t('case.nextLabel')}</span><span className="svc__name h2">{next.title}</span><span className="svc__arrow">↗</span></a>
          : <Link className="svc case-next__row" to={`/projetos/${next.slug}`}><span className="svc__n label">{t('case.nextLabel')}</span><span className="svc__name h2">{next.title}</span><span className="svc__arrow">↗</span></Link>}
      </section>
      <ContactStage>{on => (<>
          <TypeOn on={on} text={t('about.type')} hi={t('about.typeHi')} />
          <div className="btns">
            <a className="btn btn--pink" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp <Arrow d="ne" /></a>
            <a className="btn btn--light" href={site.linkedin} target="_blank" rel="noopener">LinkedIn <Arrow d="ne" /></a>
            <a className="btn btn--light" href={site.behance} target="_blank" rel="noopener">Behance <Arrow d="ne" /></a>
            <a className="btn btn--light" href={`mailto:${site.email}`}>{t('common.email')} <Arrow d="ne" /></a></div>
        </>)}</ContactStage>
    </main>
  );
}
