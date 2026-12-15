import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { useInView } from '../hooks/useInView';
import { Scene, Arrow } from './ui';
import { useI18n, useProjectText, type Key } from '../i18n';
import { useCaseInfo } from '../i18n/caseinfo';

// Cada projeto cai em UM grupo: estudos pessoais só aparecem em "Todos" e "Case de Estudo" (nunca em Sites/Produtos/Ferramentas), inclusive os novos.
export const groupOf = (p: Project) => (p.study ? 'estudos' : p.cat === 'Produto' ? 'produtos' : p.cat === 'Ferramenta' ? 'ferramentas' : 'sites');
export const FILTERS: readonly (readonly [string, Key])[] = [['all', 'filter.all'], ['sites', 'filter.sites'], ['produtos', 'filter.products'], ['ferramentas', 'filter.tools'], ['estudos', 'filter.studies']];
/** Frase curta do card: primeira frase do resumo do case, cortada em ~120 caracteres. */
export const pitchOf = (lead?: string) => {
  if (!lead) return '';
  const first = lead.split(/(?<=[.!?])\s/)[0];
  if (first.length <= 120) return first;
  const cut = first.slice(0, 118).replace(/\s+\S*$/, '');
  return cut.replace(/[,;:\s]+$/, '') + '…';
};
export const hasPage = (p: Project) => !p.live && !!p.case;

type Phase = 'idle' | 'loading' | 'ready';

/** Card com animação de carregamento ao rolar: esqueleto (shimmer) → conteúdo. */
export function ProjectCard({ p, index = 0 }: { p: Project; index?: number }) {
  const [ref, seen] = useInView<HTMLAnchorElement>(0.12);
  const [phase, setPhase] = useState<Phase>('idle');
  const { t } = useI18n();
  const txt = useProjectText(p);
  const info = useCaseInfo(p.slug);
  const pitch = txt.pitch || info?.pitch || '';

  useEffect(() => {
    if (!seen) return;
    setPhase('loading');
    const t = window.setTimeout(() => setPhase('ready'), 650 + (index % 2) * 140);
    return () => clearTimeout(t);
  }, [seen, index]);

  const inner = (
    <>
      <div className="scene-wrap" style={{ position: 'relative' }}>
        <Scene p={p} /><span className={`badge${p.study ? ' badge--study' : ''}`}>{p.study ? t('badge.study') : txt.cat}</span><span className="linkpill">{t('common.link')} <Arrow d="ne" /></span>
      </div>
      <div className="card__info"><span className="card__title">{p.title}</span><span className="card__arrow" aria-hidden="true"><Arrow d="ne" /></span></div>
      {pitch && <p className="card__pitch">{pitch}</p>}
      <div className="chips">{txt.tags.map(g => <span className="chip" key={g}>{g}</span>)}</div>
      <span className="skel" aria-hidden="true"><i className="skel__img" /><i className="skel__bar" /><i className="skel__bar skel__bar--s" /></span>
    </>
  );
  const cls = `card card--${phase}`;
  const label = `${p.title}: ${p.live ? t('common.openSite') : t('common.viewProject')}`;
  return p.live
    ? <a ref={ref} className={cls} href={p.live} target="_blank" rel="noopener" aria-label={label}>{inner}</a>
    : <Link ref={ref} className={cls} to={`/projetos/${p.slug}`} aria-label={label}>{inner}</Link>;
}
