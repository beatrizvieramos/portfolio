import { Link, useParams } from 'react-router-dom';
import { projects, site } from '../data/projects';
import { ContactStage, TypeOn } from '../components/ContactStage';
import { hasPage } from '../components/ProjectCard';
import { useI18n, useProjectText } from '../i18n';
import { useCaseInfo } from '../i18n/caseinfo';
import { Scene, asset, Arrow } from '../components/ui';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NotFound from './NotFound';

const navList = projects.filter(p => hasPage(p) || p.live);
const Dots = () => <><i style={{ background: '#FF5F57' }} /><i style={{ background: '#FEBC2E' }} /><i style={{ background: '#28C840' }} /></>;

export default function ProjectPage() {
  const { slug } = useParams();
  const { t } = useI18n();
  const p = projects.find(x => x.slug === slug && hasPage(x));
  const txt = useProjectText(p);
  const info = useCaseInfo(p?.slug);
  useDocumentTitle(p ? `${p.title} | Beatriz Vieira Ramos` : t('case.notFound'), info?.brief || txt.lead);
  if (!p || !p.case) return <NotFound />;
  const c = p.case;
  const img = (f: string) => asset(`img/cases/${p.slug}/${f}.jpg`);
  const next = navList[(navList.indexOf(p) + 1) % navList.length];

  return (
    <main>
      <section className="case-hero"><span className="label">{t('case.project')} · {txt.cat}</span><h1 className="h1">{p.title}</h1>
        {info && <p className="case-hero__pitch">{info.pitch}</p>}
        {(c.site || c.behance) && <div className="case-links">
          {c.site && <a className="btn btn--pink case-site" href={c.site} target="_blank" rel="noopener">{t('case.site')} <Arrow d="ne" /></a>}
          {c.play && <a className="btn btn--dark case-play" href={c.play} target="_blank" rel="noopener">{t('case.play')} <Arrow d="ne" /></a>}
          {c.behance && <a className="btn btn--dark case-behance" href={c.behance} target="_blank" rel="noopener">{t('case.behance')} <Arrow d="ne" /></a>}
        </div>}
      </section>
      <section className="case-meta case-meta--4">
        <div><span className="label">{t('case.type')}</span><span className="h4">{p.study ? t('case.typeStudy') : t('case.typeReal')}</span></div>
        <div><span className="label">{t('case.category')}</span><span className="h4">{txt.cat}</span></div>
        <div><span className="label">{t('case.role')}</span><span className="h4">{(txt.role && txt.role.length ? txt.role : txt.tags).join(' · ')}</span></div>
        <div><span className="label">{t('case.tools')}</span><span className="h4">{(c.tools && c.tools.length ? c.tools : ['Figma']).join(' · ')}</span></div>
      </section>
      <section className="case-scene">
        {c.video
          ? <div className="case-video"><video src={asset(c.video.src)} poster={asset(c.video.poster)} autoPlay muted loop playsInline preload="metadata" aria-label={t('case.videoAria', { title: p.title })} /></div>
          : <Scene p={p} />}
      </section>
      {info ? (
        <section className="case-brief">
          <div><span className="case-brief__n">01</span><h2 className="h3">{t('case.challenge')}</h2><p>{info.brief}</p></div>
          <div><span className="case-brief__n">02</span><h2 className="h3">{t('case.did')}</h2><ul>{info.did.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div><span className="case-brief__n">03</span><h2 className="h3">{t('case.delivery')}</h2><ul>{info.out.map(x => <li key={x}>{x}</li>)}</ul></div>
        </section>
      ) : (
        <section className="case-overview"><div><div className="h3"><span className="g">/</span>{t('case.overview')}</div></div>
          <div className="body"><p className="h4">{txt.lead}</p>{(txt.paras || []).map(x => <p key={x}>{x}</p>)}</div></section>
      )}
      <section className="shots"><div className="sec-head" style={{ marginBottom: 0 }}><div className="h3"><span>/</span>{t('case.screens')}</div></div>
        {(c.desktop || []).map((g, gi) => (
          <figure className="reveal" key={g.cap}><figcaption className="label">{txt.caps[gi] || g.cap}</figcaption>
            {g.device
              ? <div className={`devices devices--${g.device}`}>{g.files.map(f => <div className="device" key={f}><img src={img(f)} alt={t('case.imgAlt', { title: p.title, cap: txt.caps[gi] || g.cap })} loading="lazy" /></div>)}</div>
              : g.split
              ? <div className="browser-stack">{g.files.map(f => <div className="browser" key={f}><div className="browser__bar"><Dots /></div><img key={f} src={img(f)} alt={t('case.imgAlt', { title: p.title, cap: txt.caps[gi] || g.cap })} loading="lazy" /></div>)}</div>
              : <div className="browser"><div className="browser__bar"><Dots /></div>{g.files.map(f => <img key={f} src={img(f)} alt={t('case.imgAlt', { title: p.title, cap: txt.caps[gi] || g.cap })} loading="lazy" />)}</div>}</figure>
        ))}
        {c.mobile && c.mobile.length > 0 && (
          <figure className="reveal"><figcaption className="label">{txt.mobileCap || t('case.mobile')}</figcaption>
            <div className="phones">{c.mobile.map(f => <div className="phone" key={f}><img src={img(f)} alt={t('case.imgAltMobile', { title: p.title })} loading="lazy" /></div>)}</div></figure>
        )}
      </section>
      <section className="wrap case-nav">
        <div className="case-close">
          <div className="case-close__txt">
            <span className="label">{t('case.nextLabel')}</span>
            {next.live
              ? <a className="case-next" href={next.live} target="_blank" rel="noopener"><span className="case-next__t h3">{next.title} <Arrow d="ne" /></span></a>
              : <Link className="case-next" to={`/projetos/${next.slug}`}><span className="case-next__t h3">{next.title} <Arrow d="ne" /></span></Link>}
            <Link className="btn btn--outline case-back" to="/projetos"><Arrow d="left" /> {t('case.back')}</Link>
          </div>
          <div className="case-close__img" aria-hidden="true"><Scene p={next} /></div>
        </div>
      </section>
      <ContactStage>{on => (<>
          <TypeOn on={on} text={t('about.type')} hi={t('about.typeHi')} />
          <div className="btns">
            <a className="btn btn--pink" href={`mailto:${site.email}`}>{t('common.email')} <Arrow d="ne" /></a>
            <a className="btn btn--light" href={site.linkedin} target="_blank" rel="noopener">LinkedIn <Arrow d="ne" /></a>
            <a className="btn btn--light" href={asset('curriculo-beatriz.pdf')} download>{t('cta.cv')} <Arrow d="down" /></a>
            <a className="btn btn--light" href={site.behance} target="_blank" rel="noopener">Behance <Arrow d="ne" /></a>
            <a className="btn btn--light" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp <Arrow d="ne" /></a></div>
        </>)}</ContactStage>
    </main>
  );
}
