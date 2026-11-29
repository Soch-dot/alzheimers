import React from 'react';
import { useI18n } from '../i18n';
import { SpeakButton } from './SpeakButton';

export const GuideView: React.FC = () => {
  const { t, tArray } = useI18n();
  const tips = tArray('guide.tipsList');

  const fullText = [
    t('guide.privacyTitle'),
    t('guide.privacyBody'),
    t('guide.mmseTitle'),
    t('guide.mmseBody'),
    t('guide.tipsTitle'),
    ...tips,
  ].join('. ');

  return (
    <div className="cg-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">{t('guide.title')}</h2>
          <p className="text-sm cg-text-muted mt-1">{t('guide.subtitle')}</p>
        </div>
        <SpeakButton text={fullText} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="cg-subtle rounded-2xl p-5 space-y-2 border-l-4 border-l-emerald-500">
          <h3 className="text-base font-bold">{t('guide.privacyTitle')}</h3>
          <p className="text-sm cg-text-muted leading-relaxed">{t('guide.privacyBody')}</p>
        </div>
        <div className="cg-subtle rounded-2xl p-5 space-y-2 border-l-4 border-l-blue-500">
          <h3 className="text-base font-bold">{t('guide.mmseTitle')}</h3>
          <p className="text-sm cg-text-muted leading-relaxed">{t('guide.mmseBody')}</p>
        </div>
      </div>

      <div className="cg-subtle rounded-2xl p-5 space-y-3">
        <h3 className="text-base font-bold">{t('guide.tipsTitle')}</h3>
        <ul className="space-y-2 text-sm cg-text-muted list-disc pl-5">
          {tips.map((tip, i) => (
            <li key={i} className="leading-relaxed">
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
