import { useI18n } from './index';
import { caseInfoPT, type CaseInfo } from './caseinfo.pt';
import { caseInfoEN } from './caseinfo.en';
import { caseInfoES } from './caseinfo.es';

export type { CaseInfo };
const dicts = { pt: caseInfoPT, en: caseInfoEN, es: caseInfoES } as const;

/** Conteúdo estruturado do case (pitch, desafio, o que fiz, entrega) no idioma atual, com fallback para o português. */
export function useCaseInfo(slug?: string): CaseInfo | undefined {
  const { lang } = useI18n();
  if (!slug) return undefined;
  return dicts[lang][slug] || caseInfoPT[slug];
}
