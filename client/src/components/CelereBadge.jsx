import React from 'react';
import { useI18n } from '../i18n';

const URL = 'https://celeredigitalstudio.com';
const link = (medium) => `${URL}/?utm_source=elfogon&utm_medium=${medium}&utm_campaign=credito`;

// Sello de autoría de CÉLERE // Digital Studio (quien diseñó y programó la web y el TPV).
// variant "card": bloque destacado al pie de la web pública.
// variant "inline": línea discreta para el panel del personal.
export const CelereBadge = ({ variant = 'card' }) => {
  const { t } = useI18n();

  if (variant === 'inline') {
    return (
      <a
        href={link('panel')}
        target="_blank"
        rel="noopener"
        className="group inline-flex items-center gap-2 text-[11px] text-stone-400 hover:text-white transition py-2"
        aria-label={`${t('celere.system')} CÉLERE Digital Studio`}
      >
        <span>{t('celere.system')}</span>
        <img src="/assets/celere-logo.svg" alt="CÉLERE Digital Studio" className="h-3.5 w-auto opacity-80 group-hover:opacity-100 transition" />
      </a>
    );
  }

  return (
    <a
      href={link('footer')}
      target="_blank"
      rel="noopener"
      className="group mt-3 w-full max-w-sm flex items-center gap-3.5 rounded-2xl border border-stone-800 hover:border-stone-500 bg-black/40 hover:bg-black/60 px-4 py-3 transition text-left"
    >
      <span className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition">
        <img src="/assets/celere-isotipo.svg" alt="" aria-hidden="true" className="w-7 h-7" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-[10px] uppercase tracking-[0.18em] text-stone-400">{t('celere.label')}</span>
        <img src="/assets/celere-logo.svg" alt="CÉLERE Digital Studio" className="h-6 w-auto mt-1" />
      </span>
      <span className="text-[11px] font-semibold text-stone-300 group-hover:text-white whitespace-nowrap transition">
        {t('celere.cta')} →
      </span>
    </a>
  );
};
